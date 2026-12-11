import { fix } from '../lib/svg.js';

const r = String.raw;
const PI = Math.PI;
// live values keep a fixed 1 decimal (every slider here steps by 0.1), so they never change length
const f1 = (v) => fix(v, 1);
const XY = { xlabel: 'x', ylabel: 'y' };
const piTicks = { xticks: PI / 2, xfmt: (v) => ({ 0: '0', 1: 'π/2', 2: 'π', 3: '3π/2', 4: '2π' })[Math.round(v / (PI / 2))] ?? '' };

// partial sum of the square wave: (4/π) Σ sin(kx)/k over odd k, using n terms
const square = (x, n) => {
  let s = 0;
  for (let j = 0; j < n; j++) {
    const k = 2 * j + 1;
    s += Math.sin(k * x) / k;
  }
  return (4 / PI) * s;
};
const squareTrue = (x) => {
  const m = ((x % (2 * PI)) + 2 * PI) % (2 * PI);
  return m === 0 || m === PI ? 0 : m < PI ? 1 : -1;
};
// peak of the partial sum just after the jump at 0 (the first maximum is near x = π/(2n))
const peakOf = (n) => {
  let best = 0;
  for (let i = 1; i <= 400; i++) best = Math.max(best, square((i / 400) * (PI / n), n));
  return best;
};

// ---- epicycles: complex Fourier coefficients of closed polygon paths
const polyPath = (V, M = 256) => {
  const L = V.map((v, i) => Math.hypot(V[(i + 1) % V.length][0] - v[0], V[(i + 1) % V.length][1] - v[1]));
  const tot = L.reduce((a, b) => a + b, 0), pts = [];
  for (let k = 0; k < M; k++) {
    let d = (k / M) * tot, i = 0;
    while (d > L[i]) { d -= L[i]; i++; }
    const a = V[i], b = V[(i + 1) % V.length], u = d / L[i];
    pts.push([a[0] + u * (b[0] - a[0]), a[1] + u * (b[1] - a[1])]);
  }
  return pts;
};
const SHAPES = [
  ["cuadrado", polyPath([[1, 1], [-1, 1], [-1, -1], [1, -1]])],
  ['star', polyPath(Array.from({ length: 10 }, (_, k) => { const a = Math.PI / 2 + (Math.PI * k) / 5, rr = k % 2 ? 0.45 : 1.2; return [rr * Math.cos(a), rr * Math.sin(a)]; }))],
];
const COEFS = SHAPES.map(([, P]) => {
  const M = P.length, out = [];
  for (let k = -60; k <= 60; k++) {
    let re = 0, im = 0;
    P.forEach(([x, y], j) => { const a = (-2 * Math.PI * k * j) / M; re += x * Math.cos(a) - y * Math.sin(a); im += x * Math.sin(a) + y * Math.cos(a); });
    out.push({ k, re: re / M, im: im / M, mag: Math.hypot(re, im) / M });
  }
  return out.sort((a, b) => b.mag - a.mag);
});
const epi = (s, N, t) => { let x = 0, y = 0; const chain = [[0, 0]]; for (const c of COEFS[s].slice(0, N)) { const a = c.k * t; x += c.re * Math.cos(a) - c.im * Math.sin(a); y += c.re * Math.sin(a) + c.im * Math.cos(a); chain.push([x, y]); } return chain; };
// ---- three waves and their Fourier partial sums
const WAVES = [
  ["cuadrado", (x, n) => square(x, n), (x) => squareTrue(x)],
  ["diente de sierra", (x, n) => { let s = 0; for (let k = 1; k <= 2 * n - 1; k++) s += ((-1) ** (k + 1) * Math.sin(k * x)) / k; return (2 / PI) * s; }, (x) => { const m = ((x % (2 * PI)) + 2 * PI) % (2 * PI); return m < PI ? m / PI : (m - 2 * PI) / PI; }],
  ["triangulo", (x, n) => { let s = 0; for (let j = 0; j < n; j++) { const k = 2 * j + 1; s += ((-1) ** j * Math.sin(k * x)) / (k * k); } return (8 / (PI * PI)) * s; }, (x) => { const m = ((x % (2 * PI)) + 2 * PI) % (2 * PI); return m < PI / 2 ? (2 * m) / PI : m < (3 * PI) / 2 ? 2 - (2 * m) / PI : (2 * m) / PI - 4; }],
];
const rmsErr = (w, n) => { let s = 0; const M = 2000; for (let i = 0; i < M; i++) { const x = (2 * PI * (i + 0.5)) / M; s += (WAVES[w][1](x, n) - WAVES[w][2](x)) ** 2; } return Math.sqrt(s / M); };

// a "mystery" signal for the coefficient detector: 0.8 sin x + 0.5 sin 3x + 0.2 sin 5x
const mystery = (x) => 0.8 * Math.sin(x) + 0.5 * Math.sin(3 * x) + 0.2 * Math.sin(5 * x);
const bCoef = (f, n) => { let t = 0; const N = 2000; for (let i = 0; i < N; i++) { const x = (2 * PI * (i + 0.5)) / N; t += f(x) * Math.sin(n * x); } return (2 * t) / N; };

// a bar of length π, uniformly hot (1) inside, ends held at 0: T = Σ (4/nπ) sin(nx) e^{-n² kt} over odd n
const heatKt = (t) => { const u = Math.min(1, Math.max(0, (t - 0.8) / 7)); return 0.0005 + 0.8 * u * u * u; };
const heatT = (x, kt) => { let s = 0; for (let n = 1; n < 80; n += 2) s += (4 / (n * Math.PI)) * Math.sin(n * x) * Math.exp(-n * n * kt); return s; };

export default {
  id: 'fourier',
  subject: 'math',
  title: "Series de Fourier",
  level: "Avanzado",
  cover: 'fourier',
  tagline: "Construyendo cualquier onda a partir de senos, dibujando círculos y escuchando las matemáticas del timbre.",
  description: r`En 1807, Joseph Fourier hizo una afirmación audaz: cualquier señal repetida, incluso una con esquinas afiladas, se puede construir sumando ondas sinusoidales. Mezcle ondas para que coincidan con los objetivos, observe cómo emerge una onda cuadrada, descubra por qué un violín y una flauta suenan diferentes, aprenda el truco que encuentra la receta, dibuje formas con círculos giratorios y vea cómo la suavidad lo controla todo.`,
  prereq: "Cálculo: integrales",
  chapters: [
    {
      title: "Agregar ondas",
      summary: "Los senos como bloques de construcción.",
      lessons: [
        {
          id: 'mixing',
          title: "Mezclando senos",
          summary: "Armónicos y sus amplitudes.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Armónicos",
              body: r`Toma una onda básica $\sin x$, que se repite cada $2\pi$. Sus **armónicos** son $\sin 2x$, $\sin 3x$, $\sin 4x$,…: se mueven 2, 3, 4… veces más rápido, por lo que **también** repiten cada $2\pi$.

Agregar armónicos con diferentes **amplitudes** (tamaños) crea nuevas formas, todas repitiéndose cada $2\pi$:
$$f(x) = b_1 \sin x + b_2 \sin 2x + b_3 \sin 3x + \dots$$`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Coincidir con el objetivo",
              prompt: r`Ajusta las amplitudes de los primeros tres armónicos hasta que su onda (azul) coincida con el objetivo discontinuo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * PI, ymin: -2, ymax: 2, grid: PI / 2, gridY: 0.5, height: 300, axes: { ...XY, ...piTicks },
                params: {
                  b1: { min: -1.5, max: 1.5, step: 0.1, value: 0.5, label: r`$b_1$`, color: 'blue', format: (v) => f1(v) },
                  b2: { min: -1.5, max: 1.5, step: 0.1, value: 0, label: r`$b_2$`, color: 'teal', format: (v) => f1(v) },
                  b3: { min: -1.5, max: 1.5, step: 0.1, value: 0, label: r`$b_3$`, color: 'coral', format: (v) => f1(v) },
                },
                curves: [
                  { f: (x) => Math.sin(x) + 0.5 * Math.sin(3 * x), color: 'ink', dash: true },
                  { f: (x, p) => p.b1 * Math.sin(x) + p.b2 * Math.sin(2 * x) + p.b3 * Math.sin(3 * x), color: 'blue', width: 4 },
                ],
                readout: (p) => r`$f(x) = ${f1(p.b1)}\sin x ${p.b2 < 0 ? '-' : '+'} ${f1(Math.abs(p.b2))}\sin 2x ${p.b3 < 0 ? '-' : '+'} ${f1(Math.abs(p.b3))}\sin 3x$`,
                goal: (p) => Math.abs(p.b1 - 1) < 1e-6 && Math.abs(p.b2) < 1e-6 && Math.abs(p.b3 - 0.5) < 1e-6,
                hint: "El objetivo tiene dos protuberancias por medio ciclo superpuestas a una grande. ¿Qué armónico se mueve 3 veces?",
                solution: { b1: 1, b2: 0, b3: 0.5 },
              },
              explain: r`El objetivo es $\sin x + 0.5\sin 3x$. La gran onda lenta establece la forma general, y el tercer armónico aplana las partes superiores y añade "hombros". Ya se parece un poco a una onda cuadrada...`,
            },
            {
              type: 'numeric',
              title: "Armónicos de una cuerda",
              prompt: r`La cuerda La al aire de una guitarra vibra a una frecuencia fundamental de 110 Hz. ¿Cuál es la frecuencia de su tercer armónico, en Hz?`,
              unit: 'Hz',
              answer: 330,
              wrong: [{ v: 113, why: "Los armónicos multiplican la frecuencia: 3 × 110." }, { v: 36.7, tol: 0.1, why: "Los armónicos son más rápidos, no más lentos: multiplica por 3." }],
              explain: r`$3 \times 110 = 330$ Hz. Una cuerda pulsada vibra con todos sus armónicos a la vez (110, 220, 330, 440 Hz,…), y la mezcla de sus amplitudes es lo que se escucha como el tono de la guitarra.`,
            },
            {
              type: 'mcq',
              title: "Mismo periodo",
              prompt: r`¿Por qué $\sin x + \sin 2.5x$ **no** es periódico con el período $2\pi$?`,
              choices: [
                { t: r`$\sin 2.5x$ no completa un número entero de ciclos en $2\pi$`, ok: true },
                { t: "Sumar dos senos nunca da una función periódica", why: r`$\sin x + \sin 2x$ repite cada $2\pi$, por ejemplo.` },
                { t: "Su amplitud es demasiado grande.", why: "La amplitud no afecta la periodicidad. Se trata de números enteros de ciclos." },
              ],
              explain: r`En $2\pi$, $\sin 2.5x$ completa 2,5 ciclos, por lo que termina a la mitad de un ciclo. Sólo los múltiplos de **números enteros** $\sin nx$ encajan exactamente. (La suma se repite eventualmente: cada $4\pi$).`,
            },
            {
              type: 'numeric',
              title: "Periodo de una mezcla",
              prompt: r`¿Cuál es el período de $\sin 2x + \sin 3x$? (Indique el período dividido por $\pi$).`,
              hint: r`$\sin 2x$ repite cada $\pi$; $\sin 3x$ repite cada $\frac{2\pi}{3}$. Encuentra la primera vez que sea un número entero de períodos de ambos.`,
              answer: 2,
              explain: r`$\sin 2x$ se repite cada $\pi$ y $\sin 3x$ cada $\frac{2\pi}{3}$. La mezcla se repite cuando ambos lo hacen: el mínimo común múltiplo, $2\pi$. Entonces la respuesta es 2.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Solo armónicos",
              prompt: r`¿Por qué una señal repetida con período $T$ contiene solo frecuencias que son múltiplos de números enteros de $\frac1T$?`,
              choices: [
                { t: r`Solo esas ondas también repiten cada T, por lo que solo ellas pueden sumar algo que se repite cada T`, ok: true },
                { t: r`Otras frecuencias son demasiado silenciosas para escucharlas.`, why: r`No se trata de volumen: otras frecuencias simplemente no encajan en el período.` },
                { t: r`Los instrumentos sólo pueden generar frecuencias de números enteros.`, why: r`Este es un hecho matemático relativo a cualquier señal repetida, no sólo a los instrumentos.` },
              ],
              explain: r`Una onda sinusoidal de frecuencia $\frac{n}{T}$ encaja exactamente en los ciclos $n$ en un período, por lo que se repite cada $T$. Una frecuencia como $\frac{2.5}{T}$ no lo haría, por lo que no puede aparecer. Por eso el espectro de una señal periódica es un conjunto de líneas nítidas y espaciadas uniformemente.`,
            },
          ],
          recap: [
            r`Los armónicos $\sin nx$ (para números enteros $n$) se repiten cada $2\pi$.`,
            "Agregar armónicos con diferentes amplitudes genera nuevas formas periódicas.",
            "Una serie de Fourier es esa suma, posiblemente con infinitos términos.",
          ],
        },
        {
          id: 'square-wave',
          title: "Construyendo una onda cuadrada",
          summary: "Esquinas de curvas suaves.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cada vez más términos",
              body: r`La onda cuadrada salta entre $+1$ y $-1$. Fourier encontró su receta: sólo armónicos **extraños**, con amplitudes que caen como $\tfrac1n$:
$$\text{cuadrado}(x) = \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \frac{\sin 7x}{7} + \dots\right)$$
Añade términos uno por uno.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * PI, ymin: -1.5, ymax: 1.5, grid: PI / 2, gridY: 0.5, height: 300, axes: { xticksBelow: true, xlabelBelow: 'edge', ...XY, ...piTicks },
                params: { n: { min: 1, max: 40, step: 1, value: 1, label: "términos", color: 'violet', format: (v) => `${v}` } },
                curves: [
                  { f: (x) => squareTrue(x), color: 'ink', dash: true },
                  { f: (x, p) => square(x, p.n), color: 'violet', width: 3 },
                ],
                readout: (p) => r`${p.n} término${p.n > 1 ? 's' : ''} (hasta $\sin ${2 * p.n - 1}x$). Altura máxima: $${peakOf(p.n).toFixed(3)}$`,
              },
              after: r`Con más términos, la suma se acerca cada vez más a la onda cuadrada. Pero mire las esquinas: un pequeño **exceso** nunca desaparece. Simplemente se vuelve más estrecho. Ése es el **fenómeno Gibbs**: el pico se sitúa cerca de 1,179, un exceso de alrededor del 9% del salto.`,
            },
            {
              type: 'numeric',
              title: "El quinto armónico.",
              prompt: r`En la serie de ondas cuadradas, ¿cuál es la amplitud de $\sin 5x$? (2 decimales.)`,
              hint: r`El armónico impar $n$th tiene amplitud $\frac{4}{\pi} \cdot \frac1n$. Pon $n = 5$.`,
              lhs: r`$b_5 =$`,
              answer: 4 / (5 * PI),
              tol: 0.006,
              wrong: [{ v: 0.2, tol: 0.006, why: r`No olvides el factor $\frac{4}{\pi}$ delante: $\frac{4}{5\pi}$.` }, { v: 1.27, tol: 0.01, why: r`Ese es $b_1 = \frac4\pi$. El quinto armónico se divide por 5.` }],
              explain: r`$b_5 = \dfrac{4}{\pi} \cdot \dfrac{1}{5} = \dfrac{4}{5\pi} \approx 0.25$.`,
            },
            {
              type: 'mcq',
              title: "Faltan armónicos pares",
              prompt: r`La onda cuadrada no tiene términos $\sin 2x$, $\sin 4x$,…. ¿Por qué podría ser eso?`,
              choices: [
                { t: "La segunda mitad de la onda cuadrada es una copia invertida de su primera mitad, e incluso los armónicos no tienen esa propiedad.", ok: true },
                { t: "Incluso los armónicos son demasiado rápidos para importar", why: r`Se incluyen muchos armónicos impares más rápidos. Se trata de simetría, no de velocidad.` },
                { t: "es una coincidencia", why: "Hay una razón: una simetría que los armónicos pares no pueden compartir." },
              ],
              explain: r`Cambia la onda cuadrada medio período ($\pi$) y cambiará de signo: $f(x + \pi) = -f(x)$. Los armónicos impares comparten esto ($\sin 3(x + \pi) = -\sin 3x$) pero los pares no ($\sin 2(x + \pi) = +\sin 2x$). Las simetrías de una señal indican qué armónicos pueden aparecer.`,
            },
            {
              type: 'numeric',
              title: "Gibbs se excede",
              prompt: r`El pico de las sumas parciales se sitúa cerca de 1,179, mientras que la onda cuadrada en sí sólo llega a 1. ¿Qué fracción del salto total (de $-1$ a $+1$, un salto de 2) es el exceso? (Indique un porcentaje, 1 decimal).`,
              hint: r`El exceso es $1.179 - 1 = 0.179$. Como fracción del salto: $\frac{0.179}{2}$, luego como porcentaje.`,
              unit: '%',
              answer: (0.179 / 2) * 100,
              tol: 0.1,
              wrong: [{ v: 17.9, tol: 0.1, why: "Ese es el exceso como fracción de 1. El salto es 2." }],
              explain: r`$\frac{0.179}{2} \approx 9\%$ del salto. El exceso de Gibbs aparece en **cada** salto de **cada** serie de Fourier, siempre alrededor del 9%, sin importar cuántos términos agregue. Los ingenieros lo ven como un "sonido" cerca de bordes afilados en señales e imágenes filtradas.`,
            },
            {
              type: 'numeric',
              title: "El séptimo armónico",
              prompt: r`En la onda cuadrada $\frac4\pi\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$, ¿qué tamaño tiene el séptimo armónico en relación con el fundamental? (3 decimales).`,
              hint: r`La fundamental tiene $\frac{4}{\pi} \cdot 1$ y el séptimo armónico $\frac{4}{\pi} \cdot \frac17$. Divide uno por el otro.`,
              answer: 1 / 7,
              tol: 0.001,
              explain: r`$\frac17 \approx 0.143$. Las amplitudes que caen como $\frac1n$ son la firma de una forma de onda con saltos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una suma sorprendente",
              prompt: r`En $x = \tfrac{\pi}{2}$, la onda cuadrada es igual a 1 y $\sin\tfrac{n\pi}{2}$ realiza un ciclo de $1, 0, -1, 0, \dots$. Entonces la serie dice $1 = \tfrac4\pi\left(1 - \tfrac13 + \tfrac15 - \tfrac17 + \dots\right)$. ¿Qué aporta eso?`,
              choices: [
                { t: r`$1 - \tfrac13 + \tfrac15 - \tfrac17 + \dots = \tfrac{\pi}{4}$`, ok: true },
                { t: r`$1 - \tfrac13 + \tfrac15 - \tfrac17 + \dots = 1$`, why: r`Hay que dividir el $\frac{4}{\pi}$: la suma es $\frac{\pi}{4}$.` },
                { t: r`$1 - \tfrac13 + \tfrac15 - \tfrac17 + \dots = \tfrac{4}{\pi}$`, why: r`Reorganice $1 = \frac{4}{\pi} \times S$, de modo que $S = \frac{\pi}{4}$.` },
              ],
              explain: r`Entonces $1 - \tfrac13 + \tfrac15 - \dots = \tfrac{\pi}{4}$: la **fórmula de Leibniz para π**, ¡cayendo directamente de una onda cuadrada! Las series de Fourier conectan partes sorprendentemente distantes de las matemáticas.`,
            },
          ],
          recap: [
            r`Onda cuadrada $= \tfrac{4}{\pi}\left(\sin x + \tfrac13\sin 3x + \tfrac15\sin 5x + \dots\right)$: solo armónicos impares.`,
            "Más términos dan un ajuste más cercano, pero persiste un exceso de ~9% en los saltos (Gibbs).",
            "Las simetrías de una señal deciden qué armónicos aparecen.",
          ],
        },
      ],
    },
    {
      title: "Usando Fourier",
      summary: "Sonido, coeficientes y compresión.",
      lessons: [
        {
          id: 'timbre',
          title: "El sonido de los armónicos",
          summary: "Por qué los instrumentos suenan diferentes",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Misma nota, diferente sonido",
              body: r`Una flauta y un violín que tocan el mismo La (440 Hz) comparten la misma frecuencia fundamental, pero suenan completamente diferentes. La diferencia, llamada **timbre**, proviene de **cuánto de cada armónico** (880, 1320, 1760 Hz,…) se mezcla. La lista de amplitudes armónicas es el **espectro** del sonido.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Mezclar un timbre",
              body: r`Cada control deslizante establece la fuerza de un armónico. Observa cómo cambia la forma de onda. (Una onda sinusoidal pura suena suave y parecida a una flauta. Los armónicos más agudos suenan más brillantes y con más zumbidos).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4 * PI, ymin: -3.6, ymax: 3.6, grid: PI, gridY: 1, height: 300, axes: false,
                params: {
                  h1: { min: 0, max: 1, step: 0.1, value: 1, label: '1st', color: 'blue', format: (v) => f1(v) },
                  h2: { min: 0, max: 1, step: 0.1, value: 0, label: '2nd', color: 'teal', format: (v) => f1(v) },
                  h3: { min: 0, max: 1, step: 0.1, value: 0, label: '3rd', color: 'coral', format: (v) => f1(v) },
                  h4: { min: 0, max: 1, step: 0.1, value: 0, label: '4th', color: 'amber', format: (v) => f1(v) },
                  h5: { min: 0, max: 1, step: 0.1, value: 0, label: '5th', color: 'violet', format: (v) => f1(v) },
                },
                curves: [{ f: (x, p) => p.h1 * Math.sin(x) + p.h2 * Math.sin(2 * x) + p.h3 * Math.sin(3 * x) + p.h4 * Math.sin(4 * x) + p.h5 * Math.sin(5 * x), color: 'ink', width: 3 }],
                extra: ({ plot, p, s }) => ['h1', 'h2', 'h3', 'h4', 'h5'].map((k, i) => s('rect', { x: plot.X(4 * PI) - 108 + i * 20, y: plot.Y(-3.5) - 44 * p[k], width: 14, height: 44 * p[k], rx: 3, class: `fl-${['blue', 'teal', 'coral', 'amber', 'violet'][i]}` })),
                readout: () => "Las barras de la esquina muestran el espectro.",
              },
              after: r`Prueba solo con armónicos impares (1.º, 3.º, 5.º): ese sonido hueco y aflautado es como un **clarinete**, que (como tubo cerrado) favorece los armónicos impares. Una mezcla rica de todos los armónicos se acerca más a un **violín** o un instrumento de metal.`,
            },
            {
              type: 'numeric',
              title: "Los armónicos de un clarinete",
              prompt: r`Un clarinete se comporta como un tubo cerrado por un extremo, lo que produce sólo armónicos **extraños**. Si su fundamental es 200 Hz, ¿cuál es la tercera frecuencia en la lista de armónicos que realmente produce?`,
              hint: r`Sólo múltiplos impares de 200 Hz: $1 \times 200$, $3 \times 200$, $5 \times 200$,… ¿Cuál es el tercero en esa lista?`,
              unit: 'Hz',
              answer: 1000,
              wrong: [{ v: 600, why: "Ese es el segundo que produce (3 × 200). La lista va 200, 600, 1000,…" }, { v: 800, why: "4 × 200 es un armónico par, del que carece el clarinete." }],
              explain: r`Solo armónicos impares: $200, 600, 1000, \ldots$ Hz, por lo que el tercero es 1000 Hz (según la numeración habitual, ese es el quinto armónico: $5 \times 200$). Los armónicos pares que faltan le dan al clarinete su sonido hueco y amaderado, muy parecido a una onda cuadrada suavizada, que también tiene sólo armónicos impares.`,
            },
            {
              type: 'numeric',
              title: "El tono de un violín",
              prompt: r`Un violín toca el concierto A a 440 Hz. ¿Cuál es la frecuencia de su tercer armónico?`,
              unit: 'Hz',
              answer: 1320,
              explain: r`$3 \times 440 = 1320$ Hz, una quinta por encima de la octava (un Mi). El equilibrio entre armónicos como este le da carácter a cada instrumento.`,
            },
            {
              type: 'mcq',
              title: "Una flauta de sonido puro",
              prompt: r`Una flauta suena "más pura" que un oboe tocando la misma nota. ¿Qué sugiere eso sobre su espectro?`,
              choices: [
                { t: r`Su sonido es cercano a una única onda sinusoidal, con armónicos más altos débiles.`, ok: true },
                { t: r`Juega a una frecuencia fundamental diferente.`, why: r`Misma nota significa el mismo fundamental; la diferencia está en los armónicos.` },
                { t: r`Tiene armónicos altos más fuertes.`, why: r`Los armónicos agudos y fuertes hacen que el sonido sea más brillante y resonante, como el oboe.` },
              ],
              explain: r`La forma de onda de una flauta es casi sinusoidal, por lo que su espectro está dominado por la fundamental. Los instrumentos de lengüeta producen formas de onda ricas y nítidas con fuertes armónicos, lo que les da su color nasal y zumbante.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Viendo sonido",
              prompt: r`Una aplicación de música muestra un **espectro** en vivo de tu voz con barras altas a 220, 440, 660 y 880 Hz. ¿Cuál es el tono de la nota que estás cantando?`,
              cols: 2,
              choices: [
                { t: "220Hz", ok: true },
                { t: "880Hz", why: "Ese es el armónico más alto mostrado. El tono que escuchamos es el fundamental." },
                { t: "550Hz", why: "Escuchamos lo fundamental, no el promedio." },
                { t: "2200Hz", why: "El tono no es la suma de las frecuencias." },
              ],
              explain: r`Las barras están en $1\times, 2\times, 3\times, 4\times$ 220 Hz: una fundamental de **220 Hz** más sus armónicos. Nuestros oídos perciben lo fundamental como el tono y la mezcla armónica como el carácter de la voz. Tu oído realiza una especie de análisis de Fourier: diferentes puntos a lo largo de tu cóclea responden a diferentes frecuencias.`,
            },
          ],
          recap: [
            "El timbre es la mezcla de armónicos: el espectro.",
            "Lo fundamental marca el tono. Los armónicos marcan el carácter.",
            "El oído separa el sonido en frecuencias, un analizador de Fourier natural.",
          ],
        },
        {
          id: 'coefficients',
          title: "Encontrar la receta",
          summary: "Ortogonalidad e integrales",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Multiplicar y promediar",
              body: r`Aquí está el truco clave. Multiplica dos armónicos, $\sin mx \cdot \sin nx$, y observe el **promedio** durante un período completo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * PI, ymin: -1.3, ymax: 1.3, grid: PI / 2, gridY: 0.5, height: 280, axes: { xticksBelow: true, xlabelBelow: 'edge', ...XY, ...piTicks },
                params: {
                  m: { min: 1, max: 4, step: 1, value: 1, label: '$m$', color: 'blue', format: (v) => `${v}` },
                  n: { min: 1, max: 4, step: 1, value: 2, label: '$n$', color: 'coral', format: (v) => `${v}` },
                },
                curves: [{ f: (x, p) => Math.sin(p.m * x) * Math.sin(p.n * x), color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => {
                  let d = `M${plot.X(0)} ${plot.Y(0)}`;
                  for (let i = 0; i <= 240; i++) {
                    const x = (2 * PI * i) / 240;
                    d += `L${plot.X(x).toFixed(1)} ${plot.Y(Math.sin(p.m * x) * Math.sin(p.n * x)).toFixed(1)}`;
                  }
                  d += `L${plot.X(2 * PI)} ${plot.Y(0)}Z`;
                  return [s('path', { d, class: 'fl-violet-soft', opacity: 0.6 }), s('line', { x1: plot.X(0), x2: plot.X(2 * PI), y1: plot.Y(p.m === p.n ? 0.5 : 0), y2: plot.Y(p.m === p.n ? 0.5 : 0), stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' })];
                },
                readout: (p) => r`promedio de $\sin ${p.m}x \cdot \sin ${p.n}x$ sobre $[0, 2\pi]$: $\;${p.m === p.n ? '\\tfrac12' : '0'}$`,
              },
              after: r`Cuando $m \ne n$, las áreas positiva y negativa se cancelan exactamente: el promedio es **0**. Cuando $m = n$, el producto es $\sin^2 mx$, que nunca es negativo y promedia $\tfrac12$. Los diferentes armónicos son **ortogonales**, como direcciones perpendiculares.`,
            },
            {
              type: 'explain',
              title: "Filtrar un armónico",
              body: r`Supongamos $f(x) = b_1\sin x + b_2\sin 2x + b_3\sin 3x + \dots$. Para encontrar $b_3$, multiplique por $\sin 3x$ y promedie. Cada término tiene un promedio de cero **excepto** $b_3\sin^2 3x$, que promedia $\tfrac{b_3}{2}$. Entonces:
$$b_n = 2 \times \text{media de } f(x)\sin nx = \frac{1}{\pi}\int_0^{2\pi} f(x)\sin nx\,dx$$
Multiplicar por $\sin nx$ actúa como un **filtro** que selecciona solo el armónico $n$th.`,
            },
            {
              type: 'numeric',
              title: "Calcula b₁ para la onda cuadrada.",
              prompt: r`La onda cuadrada es $+1$ en $(0, \pi)$ y $-1$ en $(\pi, 2\pi)$. Calcula $b_1 = \dfrac{1}{\pi}\displaystyle\int_0^{2\pi} f(x)\sin x\,dx$. (2 decimales.)`,
              hint: r`Dividido en $\pi$: $\frac1\pi\left(\int_0^\pi \sin x\,dx - \int_\pi^{2\pi} \sin x\,dx\right)$. Cada integral tiene un tamaño $2$ ($-2$ para la segunda).`,
              lhs: r`$b_1 =$`,
              answer: 4 / PI,
              tol: 0.006,
              wrong: [{ v: 0, why: r`En $(\pi, 2\pi)$, tanto $f$ como $\sin x$ son negativos, por lo que el producto es **positivo** allí también. Las dos mitades se suman en lugar de anularse.` }, { v: 4, why: r`La integral es 4. Divide por $\pi$.` }, { v: 0.64, tol: 0.01, why: r`Cada mitad aporta $\int_0^\pi \sin x\,dx = 2$, por lo que el total es 4. Luego divide por $\pi$.` }],
              explain: r`En $(0, \pi)$: $\int_0^\pi \sin x\,dx = 2$. En $(\pi, 2\pi)$: $\int_\pi^{2\pi} (-1)\sin x\,dx = 2$ también. Entonces $b_1 = \dfrac{4}{\pi} \approx 1.27$, exactamente el coeficiente de la receta de Fourier.`,
            },
            {
              type: 'interactive',
              title: "Un detector de coeficientes",
              body: r`La curva violeta es una señal misteriosa construida a partir de unos pocos armónicos sinusoidales. Elige $n$: la curva sombreada es la señal multiplicada por $\sin nx$ y su promedio (multiplicado por 2) es $b_n$. Encuentra el armónico cuyo coeficiente es **0,5**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * PI, ymin: -1.6, ymax: 1.6, grid: false, height: 280, axes: { ...XY, ...piTicks, yticks: 0.5 },
                params: { n: { min: 1, max: 6, step: 1, value: 2, label: '$n$', color: 'coral' } },
                curves: [{ f: (x) => mystery(x), color: 'violet', width: 3, n: 400 }],
                extra: ({ plot, p, s }) => { let d = `M${plot.X(0)} ${plot.Y(0)}`; for (let i = 0; i <= 300; i++) { const x = (2 * PI * i) / 300; d += `L${plot.X(x).toFixed(1)} ${plot.Y(mystery(x) * Math.sin(p.n * x)).toFixed(1)}`; } d += `L${plot.X(2 * PI)} ${plot.Y(0)}Z`; return [s('path', { d, class: 'fl-coral-soft', opacity: 0.7 })]; },
                readout: (p) => `$b_${p.n} = 2 \\times$ promedio de $f(x)\\sin ${p.n}x$ = **${bCoef(mystery, p.n).toFixed(3)}**`,
                goal: (p) => Math.abs(bCoef(mystery, p.n) - 0.5) < 0.01,
                hint: "Prueba cada n por turno: la mayoría da 0.",
                solution: { n: 3 },
              },
              explain: r`$b_3 = 0.5$. La receta completa es $f(x) = 0.8\sin x + 0.5\sin 3x + 0.2\sin 5x$: el detector lee cada ingrediente por separado, ignorando todos los demás. Esto es exactamente lo que hace un analizador de espectro, o la cóclea del oído, con el sonido.`,
            },
            {
              type: 'numeric',
              title: "Promedio de un cuadrado",
              prompt: r`La receta del coeficiente se basa en promedios como este. ¿Cuál es el valor promedio de $\sin^2 x$ durante un período completo?`,
              answer: 0.5,
              tol: 0.001,
              explain: r`$\sin^2 x = \frac{1 - \cos 2x}{2}$ y $\cos 2x$ promedian cero, dejando $\frac12$. Por eso $b_n = \frac{2}{T}\int f(t)\sin(n\omega t)\,dt$ tiene un factor 2: deshace esta mitad.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El tercer armónico",
              prompt: r`Para la misma onda cuadrada, calcule $b_3 = \dfrac{1}{\pi}\displaystyle\int_0^{2\pi} f(x)\sin 3x\,dx$. ($\int_0^\pi \sin 3x\,dx = \frac23$; 3 decimales.)`,
              lhs: r`$b_3 =$`,
              answer: 4 / (3 * PI),
              tol: 0.002,
              wrong: [{ v: 4 / PI, tol: 0.006, why: "Eso es b₁. Cada mitad ahora aporta 2/3, no 2." }, { v: 0, why: "Eso sucede incluso para n. Para n = 3, las dos mitades se suman nuevamente." }],
              explain: r`Cada mitad contribuye con $\frac23$, por lo que $b_3 = \frac{1}{\pi} \cdot \frac43 = \frac{4}{3\pi} \approx 0.424$. En general, $b_n = \frac{4}{n\pi}$ para $n$ impar y $0$ para $n$ par: exactamente la receta de onda cuadrada.`,
            },
          ],
          recap: [
            r`$\sin mx$ y $\sin nx$ son ortogonales: su producto tiene un promedio de 0 a menos que $m = n$.`,
            r`$b_n = \dfrac{1}{\pi}\int_0^{2\pi} f(x)\sin nx\,dx$ selecciona un armónico.`,
            "Esto funciona como un filtro sintonizado a una frecuencia.",
          ],
        },
        {
          id: 'applications',
          title: "Fourier en todas partes",
          summary: "Calor, compresión y más",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Del calor al JPEG",
              body: r`Fourier inventó su serie para resolver la **ecuación del calor**: cómo se propaga la temperatura a través de una barra de metal. Cada patrón de temperatura de onda sinusoidal simplemente se desvanece a su propio ritmo (los movimientos más rápidos se desvanecen más rápido), por lo que dividir la temperatura inicial en senos resuelve todo el problema.

Hoy, las ideas de Fourier están en todas partes:
- Las imágenes **JPEG** y el audio **MP3** dividen los datos en ondas coseno y descartan las que no puedes ver ni oír.
- **Los escáneres de resonancia magnética** miden las frecuencias de una imagen y utilizan una transformada de Fourier para reconstruir la imagen.
- **Auriculares con cancelación de ruido**, Wi-Fi, análisis de terremotos y mecánica cuántica dependen de frecuencias.`,
            },
            {
              type: 'mcq',
              title: "Meneos que se desvanecen",
              prompt: r`Una barra caliente comienza con un patrón de temperatura hecho de $\sin x$ más un poco de $\sin 10x$. A medida que el calor se propaga, ¿qué sucede?`,
              choices: [
                { t: r`La rápida ondulación del $\sin 10x$ se desvanece mucho antes que la suave parte del $\sin x$.`, ok: true },
                { t: "Ambas partes se desvanecen al mismo ritmo.", why: "Las diferencias de temperatura marcadas y rápidas entre puntos vecinos se igualan más rápidamente." },
                { t: r`La parte $\sin 10x$ crece`, why: "El calor fluye de lo caliente a lo frío, suavizando las cosas. Las ondas sólo se encogen." },
              ],
              explain: r`En la ecuación del calor, el armónico $n$th decae como $e^{-n^2 kt}$. Para $n = 10$ eso es 100 veces más rápido que $n = 1$. Los detalles finos desaparecen primero y la temperatura se suaviza formando una suave curva.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto más rápido?",
              prompt: r`En la ecuación de calor, el armónico $n$th se desvanece como $e^{-n^2 kt}$. ¿Cuántas veces más rápido se desvanece el tercer armónico que el primero?`,
              unit: '×',
              answer: 9,
              wrong: [{ v: 3, why: r`La tarifa depende de $n^2$, no de $n$.` }],
              explain: r`$3^2 = 9$ es veces más rápido: en el momento en que la forma suave de $\sin x$ se reduce a la mitad, la ondulación de $\sin 3x$ se ha reducido a la mitad 9 veces, reduciéndose a aproximadamente $\frac{1}{500}$. Por eso el calor suaviza tan rápidamente las diferencias bruscas de temperatura.`,
            },
            { /*anim:fourier*/
              type: 'explain',
              kicker: "Explora",
              title: "Viendo los meneos desvanecerse",
              body: r`Una barra de metal comienza uniformemente caliente y sus dos extremos se mantienen fríos. Su temperatura (arriba) es una suma de Fourier de $\sin x, \sin 3x, \sin 5x, \ldots$. Las barras en la parte inferior muestran cuánto de cada armónico queda a medida que se propaga el calor.`,
              widget: {
                kind: 'graph', xmin: -0.3, xmax: 6.6, ymin: -0.75, ymax: 4.7, grid: false, axes: false, height: 360, maxWidth: 560,
                animate: { param: 't', speed: 1, max: 10, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const kt = heatKt(p.t), X = (x) => plot.X((6 * x) / Math.PI), els = [], pts = [];
                  // temperature profile, 0 to 1.2 drawn from y = 2.3 to 4.5
                  const PY = (T) => plot.Y(2.3 + 1.8 * T);
                  els.push(s('line', { x1: X(0), x2: X(Math.PI), y1: PY(0), y2: PY(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  for (let i = 0; i <= 150; i++) { const x = (Math.PI * i) / 150; pts.push(`${i ? 'L' : 'M'}${X(x).toFixed(1)} ${PY(heatT(x, kt)).toFixed(1)}`); }
                  els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 }));
                  // the bar itself, coloured by temperature
                  for (let i = 0; i < 48; i++) {
                    const x = (Math.PI * (i + 0.5)) / 48, T = Math.min(1, Math.max(0, heatT(x, kt)));
                    els.push(s('rect', { x: X((Math.PI * i) / 48), y: plot.Y(2.0), width: X(Math.PI / 48) - X(0) + 0.6, height: plot.Y(1.55) - plot.Y(2.0), style: `fill:color-mix(in srgb, var(--coral) ${Math.round(100 * T)}%, var(--blue))` }));
                  }
                  // harmonic sizes
                  for (let k = 0; k < 8; k++) {
                    const n = 2 * k + 1, b = (4 / (n * Math.PI)) * Math.exp(-n * n * kt), bx = 0.4 + 0.75 * k, h = 1.0 * b / (4 / Math.PI);
                    els.push(s('rect', { x: plot.X(bx - 0.22), y: plot.Y(h), width: plot.X(0.44) - plot.X(0), height: Math.max(0, plot.Y(0) - plot.Y(h)), class: 'fl-violet', opacity: 0.8 }));
                    els.push(s('text', { x: plot.X(bx), y: plot.Y(0) + 16, 'text-anchor': 'middle', class: 'tick', text: String(n) }));
                  }
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(6.2), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  return els;
                },
                readout: (p) => { const kt = heatKt(p.t); return `$kt = ${fix(kt, 3)}$ · {violet:armónico 1}: ${fix(100 * Math.exp(-kt), 1)}% restante · {violet:armónico 3}: ${fix(100 * Math.exp(-9 * kt), 1)}% restante`; },
              },
              after: r`Cada armónico se desvanece por sí solo, el $n$th como el $e^{-n^2 kt}$: los bordes afilados (hechos de armónicos altos) desaparecen casi de inmediato, y pronto el perfil de la barra es solo un único arco suave, $\sin x$, que se hunde lentamente. Así es exactamente como Fourier resolvió la ecuación del calor en 1807: dividir la temperatura inicial en armónicos, dejar que cada uno decaiga a su propio ritmo y volver a sumarlos.`,
            },
            {
              type: 'numeric',
              title: "Manteniendo los grandes coeficientes",
              prompt: r`JPEG divide una imagen en bloques de píxeles de 8 × 8 y describe cada bloque mediante 64 coeficientes de frecuencia. Si, para un bloque liso, solo vale la pena conservar 10 coeficientes, ¿en qué factor se comprime ese bloque?`,
              unit: '×',
              answer: 6.4,
              tol: 0.01,
              explain: r`$\frac{64}{10} = 6.4$ veces más pequeño. Las regiones suaves (cielo, piel) necesitan pocos coeficientes; los bordes nítidos necesitan más, razón por la cual JPEG muestra leves ondulaciones, "artefactos", junto a un texto nítido.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Construyendo una onda cuadrada",
              body: r`Una onda cuadrada es la suma $\frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$. Añade términos uno a la vez y observe cómo se afina la aproximación.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6.3, ymin: -1.5, ymax: 1.5, grid: false, height: 260, axes: { xticks: 1, yticks: 0.5 },
                params: { n: { min: 1, max: 40, step: 1, value: 1, label: "términos", color: 'violet' } },
                curves: [{ f: (x) => (Math.sin(x) >= 0 ? 1 : -1), color: 'muted', dash: true, n: 600 }, { f: (x, p) => { let s = 0; for (let k = 0; k < p.n; k++) s += Math.sin((2 * k + 1) * x) / (2 * k + 1); return (4 / Math.PI) * s; }, color: 'violet', width: 2.5, n: 900 }],
                readout: (p) => { let top = 0; for (let i = 1; i < 2000; i++) { const x = (Math.PI * i) / 2000; let s = 0; for (let k = 0; k < p.n; k++) s += Math.sin((2 * k + 1) * x) / (2 * k + 1); top = Math.max(top, (4 / Math.PI) * s); } return `frecuencia más alta ${2 * p.n - 1}× · sobreimpulso cerca del salto: **${((top - 1) * 100).toFixed(1)}%**`; },
              },
              after: r`Cada término añade detalles más finos y las partes planas rápidamente se vuelven planas. Pero cerca de los saltos la curva siempre se sobrepasa en aproximadamente un 9%, sin importar cuántos términos se agreguen (el fenómeno de Gibbs). La compresión elimina los pequeños términos de alta frecuencia: se pierde algo de nitidez en los bordes, como en un JPEG muy comprimido.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Por qué funciona la compresión",
              prompt: r`JPEG almacena cada pequeño bloque de una fotografía como una suma de patrones de cosenos, desde suaves hasta finamente rayados. ¿Cuáles descarta primero para ahorrar espacio?`,
              choices: [
                { t: "Los patrones más finos y de alta frecuencia, que el ojo nota menos", ok: true },
                { t: "Los patrones más suaves y de baja frecuencia.", why: "Estos llevan el brillo y las formas generales. Perderlos arruinaría la imagen." },
                { t: "Una selección aleatoria", why: "JPEG es más inteligente: se centra en los detalles a los que nuestros ojos son menos sensibles." },
              ],
              explain: r`La mayor parte de la información importante de una fotografía se encuentra en las bajas frecuencias. Nuestros ojos son débiles para ver variaciones muy finas, por lo que JPEG mantiene esos coeficientes aproximadamente o los elimina. Es por eso que las imágenes muy comprimidas se ven en bloques y manchadas alrededor de bordes afilados, un primo del timbre de Gibbs que se ve en los saltos de la onda cuadrada.`,
            },
          ],
          recap: [
            "Fourier creó su serie para resolver la ecuación del calor.",
            "En el flujo de calor, los armónicos altos se desvanecen más rápido.",
            "JPEG, MP3, MRI y muchos más dependen de la división de señales en frecuencias.",
          ],
        },
      ],
    },
    {
      title: "Círculos y Esquinas",
      summary: "Dibujar con epiciclos y cómo la suavidad controla la convergencia.",
      lessons: [
        {
          id: 'epicycles',
          title: "Dibujar con círculos",
          summary: "Las flechas giratorias trazan cualquier forma",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Un punto en una rueda",
              prompt: r`Un punto recorre una circunferencia de radio 1 con velocidad constante. ¿Qué hacen sus coordenadas $x$ y $y$ a lo largo del tiempo?`,
              choices: [
                { t: "Trazan un coseno y una onda sinusoidal.", ok: true },
                { t: "Ellos crecen constantemente", why: "Suben y bajan a medida que gira la punta, repitiendo cada vuelta." },
                { t: "Uno permanece fijo mientras el otro cambia.", why: "Ambos cambian: la sombra del movimiento circular en cada eje es una onda sinusoidal." },
              ],
              explain: r`$x = \cos t$, $y = \sin t$: el movimiento circular son dos ondas sinusoidales en ángulo recto. Entonces, las ondas sinusoidales y los círculos giratorios son la misma cosa vista de diferentes maneras, y una suma de ondas sinusoidales es una cadena de círculos, cada uno de los cuales gira sobre el borde del anterior.`,
            },
            {
              type: 'explain',
              title: "Flechas sobre flechas",
              body: r`Trate un punto $(x, y)$ en el plano como el número complejo $x + iy$. Una flecha de longitud $r$ que gira $k$ veces por vuelta es $c\,e^{ikt}$. Una **serie de Fourier compleja** escribe cualquier camino cerrado como una suma de dichas flechas:
$$z(t) = \sum_k c_k\,e^{ikt},$$
con $k = 0, \pm1, \pm2, \ldots$ (giro $k$ negativo en el sentido de las agujas del reloj). Cada flecha se une a la punta de la anterior, y la última punta traza la forma. Los astrónomos antiguos hicieron algo similar con los **epiciclos**: círculos que se desplazaban sobre círculos para modelar las trayectorias circulares de los planetas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Epiciclos en el trabajo",
              body: r`La cadena de círculos giratorios (el más grande primero) traza la curva del coral. Elige una forma y agrega círculos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.5, ymax: 1.5, grid: false, axes: false, maxWidth: 420,
                animate: { param: 't', speed: 1, autoplay: true },
                params: {
                  s: { min: 0, max: 1, step: 1, value: 0, label: "forma", color: 'blue', format: (v) => SHAPES[v][0] },
                  N: { min: 1, max: 60, step: 1, value: 5, label: "círculos", color: 'coral' },
                },
                extra: ({ plot, p, s }) => {
                  const P = SHAPES[p.s][1], els = [];
                  els.push(s('path', { d: P.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  const tr = [];
                  for (let i = 0; i <= 240; i++) tr.push(epi(p.s, p.N, (2 * Math.PI * i) / 240).slice(-1)[0]);
                  els.push(s('path', { d: tr.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }));
                  const ch = epi(p.s, p.N, (p.t * 0.6) % (2 * Math.PI));
                  ch.slice(0, -1).forEach(([x, y], i) => {
                    const [x2, y2] = ch[i + 1], rr = Math.hypot(x2 - x, y2 - y);
                    if (rr > 0.004) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: plot.X(rr) - plot.X(0), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 1, opacity: 0.45 }));
                    els.push(s('line', { x1: plot.X(x), y1: plot.Y(y), x2: plot.X(x2), y2: plot.Y(y2), stroke: 'var(--blue)', 'stroke-width': 1.5 }));
                  });
                  const [ex, ey] = ch[ch.length - 1];
                  els.push(s('circle', { cx: plot.X(ex), cy: plot.Y(ey), r: 5, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => `Círculo ${p.N}${p.N > 1 ? 's' : ''}, girando a ${COEFS[p.s].slice(0, Math.min(p.N, 6)).map((c) => c.k).join(', ')}${p.N > 6 ? ', …' : ''} vueltas por vuelta`,
              },
              after: r`Un puñado de círculos ya da una versión redondeada de la forma; Las esquinas necesitan muchos círculos pequeños y rápidos, del mismo modo que los saltos de la onda cuadrada necesitan muchos armónicos. Con suficientes círculos puedes dibujar cualquier cosa, desde una estrella hasta un retrato.`,
            },
            {
              type: 'mcq',
              title: "¿Estaban equivocados los antiguos?",
              prompt: r`El modelo de los planetas de Ptolomeo (alrededor del año 150 d.C.) utilizaba círculos montados sobre círculos y predijo bien las posiciones planetarias durante más de mil años. ¿Por qué finalmente fue reemplazado?`,
              choices: [
                { t: "Suficientes epiciclos pueden adaptarse a casi cualquier movimiento, por lo que el ajuste bien explica poco; Las elipses de Kepler y la gravedad de Newton explicaron por qué", ok: true },
                { t: "Los epiciclos no pueden reproducir movimientos circulares.", why: "Pueden reproducirlos muy bien; para eso fueron diseñados exactamente." },
                { t: "Usó muy pocos círculos para ser preciso.", why: "Siempre se pueden agregar más círculos. El problema más profundo era que describía sin explicar." },
              ],
              explain: r`Como muestra el trabajo de Fourier, **cualquier** camino periódico puede construirse a partir de círculos, por lo que un buen ajuste demuestra poco sobre la causa subyacente. Las tres leyes de Kepler, y luego la ley de gravedad de Newton, explicaban el movimiento con una sola regla simple. Un modelo que puede adaptarse a cualquier cosa corre el riesgo de no explicar nada, la misma lección que el sobreajuste.`,
            },
            {
              type: 'mcq',
              title: "Dibujando un cuadrado",
              prompt: r`¿Cuántas flechas giratorias necesita un dibujo de epiciclo de Fourier para trazar un cuadrado **exactamente**, con esquinas y todo?`,
              choices: [
                { t: r`Infinitas: las esquinas afiladas necesitan frecuencias cada vez más altas`, ok: true },
                { t: r`Cuatro, uno por lado`, why: r`Cada flecha se mueve en círculo; Los lados rectos y las esquinas afiladas necesitan una cantidad infinita para anular la curvatura.` },
                { t: r`dos`, why: r`Dos círculos dan curvas suaves (como elipses), nunca esquinas.` },
              ],
              explain: r`Las formas suaves necesitan pocos círculos; las esquinas y los bordes rectos necesitan una cantidad infinita, y las amplitudes se reducen lentamente. En la práctica, unas pocas docenas dan un cuadrado convincente, con pequeños movimientos cerca de las esquinas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿En qué dirección y a qué velocidad?",
              prompt: r`En una serie compleja de Fourier, el término $c_{-3}e^{-3it}$ es una flecha que gira en el sentido de las agujas del reloj. ¿Cuántas vueltas completas da mientras se traza el dibujo una vez?`,
              unit: "vueltas",
              answer: 3,
              wrong: [{ v: -3, why: "El signo menos indica la dirección (en el sentido de las agujas del reloj). Cuenta el número de vueltas: 3." }, { v: 1, why: r`$e^{-3it}$ gira una vez cada vez que $3t$ aumenta en $2\pi$, lo que sucede 3 veces cuando $t$ pasa de 0 a $2\pi$.` }],
              explain: r`Como $t$ va de 0 a $2\pi$, el ángulo $-3t$ va a $-6\pi$: tres vueltas en el sentido de las agujas del reloj. Los coeficientes de un cuadrado solo son distintos de cero para $k = 1, -3, 5, -7, 9, \ldots$, por lo que sus círculos alternan direcciones, cada cuatro frecuencias. Ese patrón proviene de la simetría cuádruple del cuadrado.`,
            },
          ],
          recap: [
            "El movimiento circular son dos ondas sinusoidales; una suma de senos es una cadena de círculos giratorios.",
            r`Serie compleja de Fourier: $z(t) = \sum c_k e^{ikt}$ dibuja cualquier camino cerrado.`,
            "Las esquinas necesitan muchos círculos pequeños y rápidos; encajar con suficientes círculos explica poco por sí solo.",
          ],
        },
        {
          id: 'smoothness',
          title: "Esquinas y Suavidad",
          summary: "¿Qué tan rápido se desvanecen los armónicos?",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿Cuál es más fácil?",
              prompt: r`Salta una onda cuadrada; una onda triangular tiene esquinas pero no saltos. ¿Cuál espera que necesite menos ondas sinusoidales para aproximarse bien?`,
              choices: [
                { t: "La onda triangular", ok: true },
                { t: "la onda cuadrada", why: "Los saltos son las características más difíciles de construir a partir de ondas sinusoidales suaves." },
                { t: "Necesitan el mismo numero", why: "Las formas más suaves necesitan menos armónicos altos." },
              ],
              explain: r`Las curvas suaves están hechas de ondas suaves, por lo que cuanto más suave sea el objetivo, menos necesitará los armónicos rápidos y ondulantes. Midamos cuánto.`,
            },
            {
              type: 'interactive',
              title: "Tres olas",
              body: r`Compara las ondas cuadrada, en diente de sierra y triangular, construidas a partir de los primeros armónicos distintos de cero. La lectura proporciona el **error cuadrático medio**, un tamaño típico de la brecha. Obtenga el error de la onda triangular por debajo de **0,01** utilizando la menor cantidad de términos posible.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * PI, ymin: -1.5, ymax: 1.5, grid: PI / 2, gridY: 0.5, height: 280, axes: { ...XY, ...piTicks },
                params: {
                  w: { min: 0, max: 2, step: 1, value: 2, label: "ola", color: 'blue', format: (v) => WAVES[v][0] },
                  n: { min: 1, max: 20, step: 1, value: 1, label: "términos", color: 'coral' },
                },
                curves: [{ f: (x, p) => WAVES[p.w][2](x), color: 'ink', dash: true }, { f: (x, p) => WAVES[p.w][1](x, p.n), color: 'coral', width: 2.5, n: 500 }],
                readout: (p) => `Error RMS con término ${p.n}${p.n > 1 ? 's' : ''}: **${rmsErr(p.w, p.n).toFixed(4)}**`,
                goal: (p) => p.w === 2 && rmsErr(2, p.n) < 0.01 && p.n <= 5,
                hint: "Elige la onda triangular y agregue términos uno a la vez.",
                solution: { w: 2, n: 5 },
              },
              explain: r`La onda triangular se acerca a 0,01 con sólo 5 términos (hasta $\sin 9x$), mientras que la onda cuadrada todavía tiene un error de aproximadamente 0,1 incluso con 20 términos. Las amplitudes del triángulo caen como $\frac{1}{n^2}$; las amplitudes cuadradas y de diente de sierra solo como $\frac1n$.`,
            },
            {
              type: 'explain',
              title: "Suavidad y decadencia",
              body: r`El tamaño de los coeficientes de Fourier de una función revela qué tan suave es:

::: key
- **Saltos** (cuadrado, diente de sierra): los coeficientes caen como $\frac{1}{n}$.
- **Esquinas** pero sin saltos (triángulo): como $\frac{1}{n^2}$.
- Cada nivel extra de suavidad gana otro poder de $\frac1n$; Las funciones periódicas perfectamente suaves tienen coeficientes que caen más rápido que cualquier potencia.
:::

Esta es la razón por la que la compresión funciona tan bien en imágenes y sonidos fluidos, y por la que los bordes nítidos son costosos de almacenar.`,
            },
            {
              type: 'numeric',
              title: "El tercer armónico del triángulo.",
              prompt: r`La onda triangular es $\frac{8}{\pi^2}\left(\sin x - \frac{\sin 3x}{9} + \frac{\sin 5x}{25} - \cdots\right)$. ¿Cuál es el tamaño de su coeficiente $\sin 3x$? (3 decimales).`,
              hint: r`El coeficiente $\sin 3x$ es $\frac{8}{\pi^2} \times \frac19$ (su tamaño, ignorando el signo menos).`,
              answer: 8 / (9 * PI * PI),
              tol: 0.001,
              wrong: [{ v: 4 / (3 * PI), tol: 0.002, why: r`Ese es el $b_3$ de la onda cuadrada. El triángulo es $\frac{8}{\pi^2} \cdot \frac19$.` }, { v: 1 / 9, tol: 0.002, why: r`Incluya el factor $\frac{8}{\pi^2} \approx 0.81$.` }],
              explain: r`$\frac{8}{9\pi^2} \approx 0.090$, comparado con $\frac{4}{3\pi} \approx 0.424$ para la onda cuadrada. En el noveno armónico, el coeficiente del triángulo es aproximadamente 0,01, el del cuadrado todavía es aproximadamente 0,14.`,
            },
            {
              type: 'numeric',
              title: "Triángulo versus cuadrado",
              prompt: r`Los armónicos de una onda triangular caen como $\frac{1}{n^2}$ (una onda cuadrada como $\frac1n$). ¿Qué tamaño tiene el quinto armónico de la onda triangular en relación con su fundamental?`,
              answer: 0.04,
              tol: 0.001,
              explain: r`$\frac{1}{5^2} = \frac{1}{25} = 0.04$, frente a $\frac15 = 0.2$ para la onda cuadrada. Las curvas (torceduras) son más suaves que los saltos, por lo que los armónicos desaparecen más rápido.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Energía en los armónicos.",
              body: r`**El teorema de Parseval** dice que el valor al cuadrado promedio de una onda es igual a la mitad de la suma de sus coeficientes al cuadrado. El valor al cuadrado de la onda cuadrada es siempre 1 y sus coeficientes son $\frac{4}{\pi n}$ para $n$ impar, por lo que
$$1 = \frac12 \cdot \frac{16}{\pi^2}\left(1 + \frac19 + \frac{1}{25} + \frac{1}{49} + \cdots\right).$$`,
              prompt: r`¿Qué es $1 + \frac19 + \frac{1}{25} + \frac{1}{49} + \cdots$ (la suma de cuadrados impares)? (4 decimales.)`,
              answer: (PI * PI) / 8,
              tol: 0.0001,
              wrong: [{ v: (PI * PI) / 6, tol: 0.0002, why: r`Esa es la suma de **todos** los cuadrados. La reorganización da $\frac{2\pi^2}{16} = \frac{\pi^2}{8}$ para los impares.` }, { v: 16 / (PI * PI), tol: 0.001, why: r`Resuelve para la suma: es igual a $\frac{2\pi^2}{16}$.` }],
              hint: r`Reorganizar: suma $= \frac{2\pi^2}{16}$.`,
              explain: r`La suma es $\frac{\pi^2}{8} \approx 1.2337$. Los cuadrados pares suman una cuarta parte del total ($\frac14 + \frac{1}{16} + \cdots$ es $\frac14$ de todo), por lo que la suma completa $1 + \frac14 + \frac19 + \cdots = \frac43 \cdot \frac{\pi^2}{8} = \frac{\pi^2}{6}$: el famoso **problema de Basilea**, resuelto por primera vez por Euler en 1734, aquí surge de una onda cuadrada.`,
            },
          ],
          recap: [
            "Las funciones más suaves tienen coeficientes de Fourier que se desvanecen más rápido.",
            "Saltos: alrededor de 1/n. Esquinas: aproximadamente 1/n². Suave: más rápido que cualquier potencia.",
            r`El teorema de Parseval convierte la onda cuadrada en $\sum \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
          ],
        },
      ],
    },
  ],
};
