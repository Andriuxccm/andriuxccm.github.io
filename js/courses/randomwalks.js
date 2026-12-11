import { fix } from '../lib/svg.js';
const r = String.raw;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const walkCache = new Map();
function walks(seed, n = 400, k = 8) {
  const key = `${seed}`;
  if (walkCache.has(key)) return walkCache.get(key);
  const u = rng(seed * 101 + 7);
  const out = Array.from({ length: k }, () => {
    let x = 0;
    const path = [0];
    for (let i = 0; i < n; i++) path.push((x += u() < 0.5 ? 1 : -1));
    return path;
  });
  walkCache.set(key, out);
  return out;
}
// 2D lattice walk
const walk2Cache = new Map();
function walk2(seed) {
  if (walk2Cache.has(seed)) return walk2Cache.get(seed);
  const u = rng(seed * 313 + 11), pts = [[0, 0]];
  let x = 0, y = 0;
  for (let i = 0; i < 4000; i++) { const r4 = Math.floor(u() * 4); if (r4 === 0) x++; else if (r4 === 1) x--; else if (r4 === 2) y++; else y--; pts.push([x, y]); }
  walk2Cache.set(seed, pts);
  return pts;
}
// a cloud of 600 one-dimensional walkers, positions recorded at every step up to 400
const CLOUD = (() => { let c = null; return () => { if (c) return c; const u = rng(4242), W = 600, T = 400; c = []; const pos = new Array(W).fill(0); c.push([...pos]); for (let t = 1; t <= T; t++) { for (let i = 0; i < W; i++) pos[i] += u() < 0.5 ? 1 : -1; c.push([...pos]); } return c; }; })();
// probability of being back at the origin after 2n steps, in 1, 2 and 3 dimensions, and the expected number of returns so far
const LF = (() => { const a = [0]; for (let i = 1; i <= 400; i++) a.push(a[i - 1] + Math.log(i)); return a; })();
const P1 = (n) => Math.exp(LF[2 * n] - 2 * LF[n] - 2 * n * Math.LN2);
const P3 = (n) => { let t = 0; for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) t += Math.exp(LF[2 * n] - 2 * (LF[i] + LF[j] + LF[n - i - j]) - 2 * n * Math.log(6)); return t; };
const RET = (() => { let E = null; return () => { if (E) return E; E = [[0], [0], [0]]; for (let n = 1; n <= 100; n++) { const a = P1(n); E[0].push(E[0][n - 1] + a); E[1].push(E[1][n - 1] + a * a); E[2].push(E[2][n - 1] + P3(n)); } return E; }; })();
// coin-flip games of 200 flips: the fraction of time player A is ahead
const leadWalk = (seed) => { const u = rng(seed * 977 + 5), w = [0]; for (let i = 0; i < 200; i++) w.push(w[i] + (u() < 0.5 ? 1 : -1)); return w; };
const aheadFrac = (w) => { let a = 0; for (let i = 1; i < w.length; i++) if (w[i] > 0 || w[i - 1] > 0) a++; return a / (w.length - 1); };
const ARCSINE = (() => { let h = null; return () => { if (h) return h; h = new Array(20).fill(0); for (let s = 1; s <= 4000; s++) { const f = aheadFrac(leadWalk(1000 + s)); h[Math.min(19, Math.floor(f * 20))]++; } return h; }; })();
// a square plate: top edge at 100°, other edges at 0°. Exact steady temperature, and random walkers on a 20 × 20 grid
const plateT = (x, y) => { let t = 0; for (let n = 1; n < 120; n += 2) t += (Math.sin(n * Math.PI * x) * Math.exp(n * Math.PI * (y - 1)) * (1 - Math.exp(-2 * n * Math.PI * y))) / (1 - Math.exp(-2 * n * Math.PI)) / n; return (400 / Math.PI) * t; };
const plateWalks = (px, py, count = 400) => {
  const i0 = Math.round(px * 20), j0 = Math.round(py * 20), u = rng(i0 * 101 + j0 * 7 + 3), paths = [];
  let hot = 0;
  for (let w = 0; w < count; w++) {
    let i = i0, j = j0;
    const path = w < 6 ? [[i, j]] : null;
    while (i > 0 && i < 20 && j > 0 && j < 20) { const r4 = Math.floor(u() * 4); if (r4 === 0) i++; else if (r4 === 1) i--; else if (r4 === 2) j++; else j--; if (path) path.push([i, j]); }
    if (j === 20) hot++;
    if (path) paths.push([path, j === 20]);
  }
  return { est: (100 * hot) / count, paths, snapped: [i0 / 20, j0 / 20] };
};
const COLS = ['blue', 'coral', 'teal', 'violet', 'amber', 'pink', 'blue', 'coral'];

// a big grain (radius 0.9, mass 25) among 90 small molecules (mass 1) in a 10 × 10 box; only grain–molecule and wall collisions
let BROWN_SIM = null;
const brownSim = () => {
  if (BROWN_SIM) return BROWN_SIM;
  let seed = 3;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const L = 10, R = 0.9, M = 25, n = 90, dt = 0.004, sub = 5;
  let X = 5, Y = 5, VX = 0, VY = 0;
  const xs = [], ys = [], vx = [], vy = [];
  for (let i = 0; i < n; i++) {
    let x, y;
    do { x = 0.2 + 9.6 * rnd(); y = 0.2 + 9.6 * rnd(); } while (Math.hypot(x - X, y - Y) < R + 0.2);
    const a = 2 * Math.PI * rnd(), sp = 2 + 2 * rnd();
    xs.push(x); ys.push(y); vx.push(sp * Math.cos(a)); vy.push(sp * Math.sin(a));
  }
  const frames = [];
  for (let f = 0; f < 1500; f++) {
    for (let k = 0; k < sub; k++) {
      X += VX * dt; Y += VY * dt;
      if (X < R) { X = R; VX = Math.abs(VX); } if (X > L - R) { X = L - R; VX = -Math.abs(VX); }
      if (Y < R) { Y = R; VY = Math.abs(VY); } if (Y > L - R) { Y = L - R; VY = -Math.abs(VY); }
      for (let i = 0; i < n; i++) {
        xs[i] += vx[i] * dt; ys[i] += vy[i] * dt;
        if (xs[i] < 0) { xs[i] = -xs[i]; vx[i] = -vx[i]; } if (xs[i] > L) { xs[i] = 2 * L - xs[i]; vx[i] = -vx[i]; }
        if (ys[i] < 0) { ys[i] = -ys[i]; vy[i] = -vy[i]; } if (ys[i] > L) { ys[i] = 2 * L - ys[i]; vy[i] = -vy[i]; }
        const dx = xs[i] - X, dy = ys[i] - Y, d = Math.hypot(dx, dy);
        if (d < R) {
          const nx = dx / d, ny = dy / d, rel = (vx[i] - VX) * nx + (vy[i] - VY) * ny;
          if (rel < 0) { const J = ((2 * M) / (M + 1)) * rel; vx[i] -= J * nx; vy[i] -= J * ny; VX += (J / M) * nx; VY += (J / M) * ny; }
          xs[i] = X + R * nx; ys[i] = Y + R * ny;
        }
      }
    }
    frames.push({ X, Y, m: xs.map((x, i) => [x, ys[i]]) });
  }
  return (BROWN_SIM = frames);
};
const brownFrame = (t) => Math.min(1499, Math.floor(t * 30));

export default {
  id: 'randomwalks',
  subject: 'math',
  title: "Paseos aleatorios",
  level: "Avanzado",
  cover: 'randomwalks',
  tagline: "Vagabundos lanzando monedas, jugadores, granos de polen, pájaros perdidos y caminantes que resuelven ecuaciones.",
  description: r`Da un paso hacia la izquierda o hacia la derecha con solo lanzar una moneda. ¿Dónde terminas? Los paseos aleatorios describen la fortuna de los jugadores, el movimiento del polen en el agua, los precios de las acciones y las moléculas en difusión. Descubra la ley de la raíz cuadrada, la ruina del jugador y por qué una persona borracha siempre encuentra su hogar, pero un pájaro borracho puede que no.`,
  prereq: "Distribuciones de probabilidad",
  chapters: [
    {
      title: "Caminando al azar",
      summary: "La ley de la raíz cuadrada.",
      lessons: [
        {
          id: 'walk',
          title: "El paseo del borracho",
          summary: "¿Hasta dónde llegas?",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Ocho caminantes",
              body: r`Cada caminante comienza en 0 y, cada segundo, lanza una moneda: cara, un paso a la derecha (arriba en el gráfico); cruz, un paso a la izquierda (abajo). Aquí hay 8 andadores para 400 pasos. Prueba diferentes días aleatorios.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 400, ymin: -60, ymax: 60, grid: 50, gridY: 20, height: 330, axes: { xlabel: "pasos", ylabel: "posición", yAt: -60 },
                params: { seed: { min: 1, max: 30, step: 1, value: 1, label: "nuevos caminantes", color: 'blue', format: (v) => `#${v}` } },
                curves: [{ f: () => 0, color: 'muted', width: 1.5 }, { f: (x) => 2 * Math.sqrt(x), color: 'ink', dash: true }, { f: (x) => -2 * Math.sqrt(x), color: 'ink', dash: true }],
                extra: ({ plot, p, s }) => walks(p.seed).map((path, j) => s('path', { d: path.map((v, i) => `${i ? 'L' : 'M'}${plot.X(i).toFixed(1)} ${plot.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${COLS[j]})`, 'stroke-width': 1.6, opacity: 0.8 })),
                readout: (p) => {
                  const ends = walks(p.seed).map((w) => w[w.length - 1]);
                  const rms = Math.sqrt(ends.reduce((a, b) => a + b * b, 0) / ends.length);
                  return `posiciones finales: ${ends.join(', ')} · media cuadrática: **${rms.toFixed(1)}** (√400 = 20)`;
                },
              },
              after: r`En promedio, los caminantes terminan en 0: es tan probable que vayan hacia la izquierda como hacia la derecha. Pero un caminante típico se desvía en $\sqrt{n}$ pasos desde el principio. Después de 400 pasos, son aproximadamente 20. Las curvas discontinuas en $\pm 2\sqrt n$ contienen aproximadamente el 95% de los caminantes en cualquier momento.`,
            },
            {
              type: 'numeric',
              title: "La ley de la raíz cuadrada",
              prompt: r`Un caminante aleatorio toma 10,000 pasos de longitud 1. ¿A qué distancia aproximadamente del inicio terminan normalmente?`,
              unit: "pasos",
              answer: 100,
              wrong: [{ v: 0, why: "Esa es la posición promedio. La distancia típica desde el inicio no es cero." }, { v: 10000, why: "¡Solo si cada paso fuera por el mismo camino! Los pasos aleatorios se cancelan parcialmente." }, { v: 5000, why: r`Los pasos aleatorios cancelan más que eso: la distancia típica es $\sqrt{n}$.` }],
              explain: r`La distancia típica (media cuadrática) es de pasos $\sqrt{10{,}000} = 100$. Cada paso es $\pm 1$ de forma independiente, por lo que la varianza de la posición es $n$ y la desviación estándar es $\sqrt n$. Para llegar 10 veces más lejos, un caminante aleatorio necesita 100 veces más pasos.`,
            },
            {
              type: 'numeric',
              title: "Volver a cero",
              prompt: r`¿Cuál es la probabilidad de que un caminante vuelva a 0 después de exactamente **4** pasos? (Dé un decimal).`,
              answer: 6 / 16,
              tol: 0.002,
              wrong: [{ v: 0.5, why: r`Cuenta los caminos: de las secuencias de pasos igualmente probables del $2^4 = 16$, ¿cuáles tienen dos pasos en cada sentido?` }, { v: 1 / 16, tol: 0.002, why: "Hay más de una forma: los dos pasos correctos pueden ser 2 de los 4." }],
              hint: r`Necesitas 2 pasos a la derecha y 2 a la izquierda, en cualquier orden: $\binom42$ de las 16 secuencias.`,
              explain: r`$\binom42 = 6$ de las secuencias $16$ vuelve a 0, por lo que la probabilidad es $\frac{6}{16} = 0.375$. Después de los pasos $2n$, llega $\binom{2n}{n}/4^n \approx \frac{1}{\sqrt{\pi n}}$: estar exactamente al principio se vuelve cada vez más raro, poco a poco.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un paseo en el plano",
              body: r`Ahora el caminante camina hacia el norte, sur, este u oeste al azar. El círculo discontinuo tiene radio $\sqrt n$. Desliza el número de pasos y prueba diferentes paseos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -80, xmax: 80, ymin: -80, ymax: 80, grid: false, axes: false, maxWidth: 440,
                params: { n: { min: 10, max: 4000, step: 10, value: 1000, label: "pasos", color: 'violet' }, seed: { min: 1, max: 30, step: 1, value: 1, label: "nuevo paseo", color: 'blue', format: (v) => `#${v}` } },
                curves: [{ param: { x: (t, p) => Math.sqrt(p.n) * Math.cos(t), y: (t, p) => Math.sqrt(p.n) * Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'ink', dash: true }],
                extra: ({ plot, p, s }) => { const w = walk2(p.seed).slice(0, p.n + 1), [ex, ey] = w[w.length - 1]; return [s('path', { d: 'M' + w.map(([x, y]) => `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('L'), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 1.2, opacity: 0.75 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-ink' }), s('circle', { cx: plot.X(ex), cy: plot.Y(ey), r: 6, class: 'fl-coral' })]; },
                readout: (p) => { const [ex, ey] = walk2(p.seed)[p.n]; return `distancia desde el inicio: **${Math.hypot(ex, ey).toFixed(1)}** · $\\sqrt{n} = ${Math.sqrt(p.n).toFixed(1)}$`; },
              },
              after: r`La ley de la raíz cuadrada se cumple en cualquier dimensión: después de $n$ pasos unitarios, la distancia cuadrática media es exactamente $\sqrt n$, porque las distancias al cuadrado de los pasos independientes se suman. El paseo también vuelve sobre sí mismo constantemente, abarrotando su propio barrio.`,
            },
            {
              type: 'numeric',
              title: "Comprobando la ley",
              prompt: r`Un caminante en una cuadrícula da 2 pasos, cada uno hacia el norte, sur, este u oeste al azar. ¿Cuál es la **distancia promedio al cuadrado** desde el inicio? (Casos: el segundo paso deshace el primero; lo repite; o gira 90°.)`,
              answer: 2,
              tol: 0.001,
              wrong: [{ v: 4, why: r`Eso es sólo cuando ambos pasos van en el mismo sentido (probabilidad $\frac14$). Promedio de todos los casos.` }, { v: 1.5, tol: 0.001, why: r`Comprueba el caso de giro: dos escalones perpendiculares terminan a $\sqrt2$ de distancia, una distancia al cuadrado de 2, con probabilidad $\frac12$.` }],
              explain: r`Regreso al inicio (probabilidad $\frac14$): $0$. Misma dirección dos veces ($\frac14$): $2^2 = 4$. Un giro en ángulo recto ($\frac12$): $1^2 + 1^2 = 2$. Promedio: $0 + 1 + 1 = 2$, exactamente el número de pasos. Esa es la ley de la raíz cuadrada: distancia media al cuadrado $= n$, por lo que la distancia típica es $\sqrt n$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una hora de deambular",
              prompt: r`Un excursionista perdido en la niebla da un paso de 0,5 m por segundo en una dirección aleatoria. ¿Aproximadamente cuánto tiempo hasta que normalmente estén a 30 m de donde comenzaron?`,
              unit: 's',
              answer: 3600,
              relTol: 0.02,
              wrong: [{ v: 60, why: "Eso si cada paso fuera del mismo modo. Los pasos aleatorios necesitan el cuadrado: (30 / 0,5)² pasos." }, { v: 900, why: r`Distancia $= 0.5\sqrt n$, entonces $\sqrt n = 60$: $n = 3600$.` }],
              hint: r`Distancia típica $= 0.5\sqrt n$ metros después de los pasos $n$.`,
              explain: r`$0.5\sqrt n = 30$ da $\sqrt n = 60$, por lo que $n = 3600$ da pasos: **una hora** para alejarse 30 m, una distancia que un caminante decidido recorre en 25 segundos. (Las personas realmente perdidas tienden a caminar en círculos en lugar de hacerlo al azar, pero tampoco llegan muy lejos).`,
            },
          ],
          recap: [
            "Un paseo aleatorio simétrico tiene un promedio de 0, pero normalmente se desvía de √n desde el principio.",
            "Variación de la posición después de n pasos: n.",
            "Diez veces la distancia son cien veces los pasos.",
          ],
        },
        {
          id: 'ruin',
          title: "La ruina del jugador",
          summary: "Por qué la casa siempre gana",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Caminando hacia un límite",
              body: r`Un jugador comienza con \$$k$ y apuestas \$1 a la vez en una moneda justa, deteniéndose cuando alcanzan un objetivo de \$$N$ o arruinarse. Su fortuna es un paseo aleatorio entre dos fronteras.

Debido a que el juego es justo, la fortuna **esperada** del jugador nunca cambia. Si $p$ es la probabilidad de alcanzar \$$N$ antes de \$0, entonces la fortuna final esperada es $pN + (1 - p) \cdot 0 = k$, entonces
$$p = \frac{k}{N}$$`,
            },
            {
              type: 'numeric',
              title: "¿Doblar o pasar?",
              prompt: r`A partir de \$20, un jugador apuesta \$1 a la vez en una moneda justa, con el objetivo de alcanzar \$100. ¿Cuál es la probabilidad de que tengan éxito antes de arruinarse?`,
              hint: r`Por una moneda justa, la posibilidad de alcanzar \$$N$ antes \$0, a partir de \$$k$, es $\frac{k}{N}$.`,
              answer: 0.2,
              tol: 0.001,
              wrong: [{ v: 0.5, why: r`El juego es limpio, pero el objetivo está lejos. Utilice $p = k/N = 20/100$.` }, { v: 0.8, why: "Ésa es la probabilidad de arruinarse." }],
              explain: r`$p = \dfrac{20}{100} = 0.2$. Así que el 80% de las veces, el jugador lo pierde todo, aunque cada apuesta sea perfectamente justa. Alcanzar \$100 ocurre con la frecuencia suficiente (20% × \$100 = \$20) para que el promedio quede parejo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una moneda un poco injusta",
              body: r`Ahora cada apuesta \$1 se gana con una probabilidad $p$, no necesariamente $\frac12$. La curva muestra la probabilidad de alcanzar \$100 antes de \$0, por cada cantidad inicial. Empuje $p$ justo debajo de $\frac12$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 100, ymin: 0, ymax: 1, grid: false, height: 300, axes: { xlabel: "dinero inicial (dólares)", ylabel: "posibilidad de llegar a 100", xticks: 20, yticks: 0.25 },
                params: { p: { min: 0.45, max: 0.55, step: 0.005, value: 0.49, label: '$p$', color: 'coral', format: (v) => v.toFixed(3) }, k: { min: 0, max: 100, step: 1, value: 50, label: "empezar", color: 'blue', format: (v) => `\\$${v}` } },
                curves: [{ f: (x) => x / 100, color: 'muted', dash: true }, { f: (x, p) => { if (Math.abs(p.p - 0.5) < 1e-9) return x / 100; const q = (1 - p.p) / p.p; return (1 - q ** x) / (1 - q ** 100); }, color: 'coral', width: 3 }],
                points: [{ x: (p) => p.k, y: (p) => { if (Math.abs(p.p - 0.5) < 1e-9) return p.k / 100; const q = (1 - p.p) / p.p; return (1 - q ** p.k) / (1 - q ** 100); }, color: 'blue' }],
                readout: (p) => { const q = (1 - p.p) / p.p, v = Math.abs(p.p - 0.5) < 1e-9 ? p.k / 100 : (1 - q ** p.k) / (1 - q ** 100); return `comenzando con \\$${p.k}: **${(100 * v).toFixed(1)}%** probabilidad de alcanzar \\$100 (moneda justa: ${p.k}%)`; },
              },
              after: r`Con $q = 1 - p$, la respuesta exacta es $\dfrac{1 - (q/p)^k}{1 - (q/p)^{100}}$. Una pequeña ventaja, combinada con los cientos de apuestas que se requieren en un juego largo, dobla la línea dramáticamente.`,
            },
            {
              type: 'numeric',
              title: "Cuarenta y nueve por ciento",
              prompt: r`Con $p = 0.49$, un jugador que comienza con \$50 apunta a \$100 con apuestas \$1. ¿Cuál es la probabilidad de éxito? (Utilice la curva o la fórmula; 2 decimales).`,
              hint: r`Aquí $\frac qp = \frac{0.51}{0.49}$. Coloque $k = 50$ y $N = 100$ en $\frac{1 - (q/p)^k}{1 - (q/p)^N}$.`,
              answer: 1 / (1 + (0.51 / 0.49) ** 50),
              tol: 0.006,
              wrong: [{ v: 0.49, why: r`Esa es la posibilidad de ganar una apuesta. En muchas apuestas, la ventaja se agrava: utilice la curva en \$50.` }, { v: 0.5, why: "Eso sería cierto para una moneda justa. Una ventaja del 1% en tu contra lo cambia mucho." }],
              explain: r`Aproximadamente **0,12**, frente a los 0,5 de una moneda justa. Sorprendentemente, la mejor estrategia en un juego injusto es el **juego en negrita**: apuesta todos los \$50 a la vez y ganarás con una probabilidad de 0,49. Las apuestas pequeñas le dan tiempo a la ventaja de la casa para derribarlo.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto dura?",
              prompt: r`Para una moneda justa, el número esperado de apuestas hasta que finalice el juego (en \$0 o \$N) es $k(N - k)$. Comenzando con \$20 y apuntando a \$100, ¿cuántas apuestas dura el juego en promedio?`,
              unit: "apuestas",
              answer: 1600,
              wrong: [{ v: 80, why: r`Ese es $N - k$. Multiplicar por $k$: $20 \times 80$.` }, { v: 2000, why: r`$k(N - k) = 20 \times 80$.` }],
              explain: r`$20 \times 80 = 1600$ apuesta, aunque el jugador comienza a sólo 20 pasos de la ruina. Es nuevamente la ley de la raíz cuadrada: una caminata aleatoria toma aproximadamente $d^2$ pasos para recorrer una distancia $d$. Las partidas más largas empiezan en el medio: apuestas $50 \times 50 = 2500$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Contra el casino",
              prompt: r`En la ruleta real, las probabilidades están ligeramente en contra del jugador en cada apuesta. ¿Qué le sucede a un jugador que sigue jugando contra un casino con enormes reservas?`,
              choices: [
                { t: "Es casi seguro que eventualmente se arruinarán.", ok: true },
                { t: "Se equilibrarán a largo plazo", why: "Con un borde negativo, el camino se desplaza hacia abajo y el casino efectivamente no tiene límite superior." },
                { t: "Eventualmente ganarán a lo grande, ya que la suerte se iguala.", why: "La suerte no \"compensa\" una desventaja inherente: la deriva es implacable." },
              ],
              explain: r`Con una pequeña ventaja negativa por apuesta, el camino **se desplaza** hacia abajo. Contra un oponente con dinero esencialmente ilimitado (por lo que el límite superior está efectivamente infinitamente lejos), la probabilidad de una eventual ruina se acerca a 1. Incluso en un juego limpio, la ruina es segura contra un oponente infinitamente rico, porque $k/N \to 0$ como $N \to \infty$.`,
            },
          ],
          recap: [
            r`Juego limpio con límites 0 y $N$, comenzando en $k$: $P(\text{alcance } N) = k/N$.`,
            "Incluso los juegos justos suelen arruinar a los jugadores que buscan grandes objetivos.",
            "Con una ventaja desfavorable, la ruina es prácticamente segura.",
          ],
        },
      ],
    },
    {
      title: "Paseos en la naturaleza",
      summary: "Difusión y dimensión.",
      lessons: [
        {
          id: 'brownian',
          title: "Movimiento browniano",
          summary: "Polen agitado y difusión.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Prueba de átomos",
              body: r`En 1827, el botánico Robert Brown vio pequeñas partículas de granos de polen que se agitaban inquietas en el agua. En 1905, Einstein lo explicó: las partículas son bombardeadas por moléculas de agua invisibles, por lo que realizan un paseo aleatorio. Predijo qué tan lejos se alejarían:
$$\text{distancia típica} \propto \sqrt{t}$$
En 1908, Jean Perrin confirmó la predicción y la utilizó para estimar el tamaño de las moléculas, convenciendo a los escépticos restantes de que los átomos son reales.`,
            },
            { /*anim:randomwalks*/
              type: 'explain',
              kicker: "Explora",
              title: "Empujado por moléculas",
              body: r`Un {amber:grain} se encuentra en una caja de {blue:moléculas} de rápido movimiento, cada una de las cuales es 25 veces más ligera. Cada pocos momentos una molécula lo golpea de un lado u otro. Después de un tiempo las moléculas se desvanecen, dejando lo que mostraría un microscopio: el grano y su rastro {coral:}.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 10, grid: false, axes: false, maxWidth: 380,
                animate: { param: 't', speed: 1, max: 50, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const F = brownSim(), k = brownFrame(p.t), f = F[k], els = [], fade = Math.min(1, Math.max(0, (p.t - 18) / 3));
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(10), width: plot.X(10) - plot.X(0), height: plot.Y(0) - plot.Y(10), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2 }));
                  const tr = [];
                  for (let j = 0; j <= k; j += 3) tr.push(`${j ? 'L' : 'M'}${plot.X(F[j].X).toFixed(1)} ${plot.Y(F[j].Y).toFixed(1)}`);
                  tr.push(`L${plot.X(f.X).toFixed(1)} ${plot.Y(f.Y).toFixed(1)}`);
                  els.push(s('path', { d: tr.join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
                  if (fade < 1) els.push(s('path', { d: f.m.map(([x, y]) => `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`).join(''), stroke: 'var(--blue)', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 1 - fade }));
                  els.push(s('circle', { cx: plot.X(f.X), cy: plot.Y(f.Y), r: plot.X(0.9) - plot.X(0), class: 'fl-amber', opacity: 0.85, stroke: 'var(--amber)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => { const F = brownSim(), k = brownFrame(p.t); return `El grano se ha desviado de las unidades ${fix(Math.hypot(F[k].X - 5, F[k].Y - 5), 2)} desde donde empezó.`; },
              },
              after: r`Cada golpe le da al grano pesado sólo una pequeña patada, pero las patadas nunca se equilibran perfectamente, por lo que deambula en un camino aleatorio. Nunca ves las moléculas, sólo su efecto combinado. Einstein calculó hasta dónde debía desplazarse el grano en un tiempo determinado, y en 1908 Jean Perrin lo midió con un microscopio y lo utilizó para contar moléculas: el número que obtuvo resolvió el debate sobre si los átomos son reales.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una nube que se extiende",
              body: r`Libera a 600 caminantes desde el mismo punto, como una gota de tinte. Las barras muestran dónde están después de los pasos $t$ y la curva es una curva en forma de campana con desviación estándar $\sqrt t$.`,
              widget: {
                kind: 'graph', xmin: -60, xmax: 60, ymin: 0, ymax: 0.3, grid: false, height: 280, axes: { xlabel: "posición", xticks: 20, yticks: 1, xAt: -60 },
                params: { t: { min: 1, max: 400, step: 1, value: 25, label: "tiempo", color: 'violet', format: (v) => `${v} pasos` } },
                curves: [{ f: (x, p) => (2 * Math.exp(-(x * x) / (2 * p.t))) / Math.sqrt(2 * Math.PI * p.t), color: 'coral', width: 2.5, n: 300 }],
                extra: ({ plot, p, s }) => { const pos = CLOUD()[p.t], cnt = new Map(); for (const x of pos) cnt.set(x, (cnt.get(x) || 0) + 1); const w = Math.max(1, plot.X(2) - plot.X(0) - 1); return [...cnt].filter(([x]) => Math.abs(x) <= 60).map(([x, c]) => { const hgt = Math.min(0.3, c / 600); return s('rect', { x: plot.X(x) - w / 2, y: plot.Y(hgt), width: w, height: plot.Y(0) - plot.Y(hgt), class: 'fl-blue', opacity: 0.8 }); }); },
                readout: (p) => { const pos = CLOUD()[p.t], rms = Math.sqrt(pos.reduce((a, x) => a + x * x, 0) / pos.length); return `extensión de la nube (rms): **${rms.toFixed(1)}** · $\\sqrt t = ${Math.sqrt(p.t).toFixed(1)}$`; },
              },
              after: r`La nube permanece centrada pero se extiende como $\sqrt t$, adoptando la forma de campana de la **distribución normal**. Este es el teorema del límite central en acción, y es exactamente la solución de la **ecuación de difusión**, que describe el calor que se propaga a través del metal y el perfume que se propaga por una habitación.`,
            },
            {
              type: 'numeric',
              title: "Tiempo de difusión",
              prompt: r`Una gota de tinte se difunde 1 mm en aproximadamente 10 minutos en agua sin gas. ¿Aproximadamente cuánto tiempo se tardaría en difundir 10 mm (sin agitar)?`,
              hint: r`El tiempo de difusión crece con el **cuadrado** de la distancia. 10 veces más lejos lleva $10^2$ veces más tiempo.`,
              unit: "minutos",
              answer: 1000,
              relTol: 0.01,
              wrong: [{ v: 100, why: r`La distancia crece como $\sqrt t$, por lo que el tiempo crece como la distancia al cuadrado: $10^2 = 100$ veces más.` }, { v: 31.6, tol: 0.5, why: "Eso trata el tiempo como algo que crece como √distancia. Es al revés: tiempo ∝ distancia², por lo que 10² = 100 veces más." }],
              explain: r`Tiempo $\propto$ distancia², por lo que 10 veces la distancia toma 100 veces el tiempo: alrededor de **1000 minutos**, casi 17 horas. Por eso se revuelve el té: la difusión por sí sola es rápida en distancias pequeñas (como dentro de una célula), pero dolorosamente lenta en centímetros.`,
            },
            {
              type: 'numeric',
              title: "La fórmula de Einstein",
              prompt: r`Einstein demostró que la distancia media cuadrática movida en una dirección es $\langle x^2 \rangle = 2Dt$, donde $D$ es el **coeficiente de difusión**. Para azúcar en agua, $D \approx 5 \times 10^{-10}$ m²/s. ¿Aproximadamente cuánto tiempo le toma al azúcar esparcirse 1 mm ($10^{-3}$ m)?`,
              unit: 's',
              answer: 1000,
              relTol: 0.02,
              wrong: [{ v: 2000, why: r`Resuelve $t = \frac{x^2}{2D}$: el 2 va en el denominador.` }, { v: 1e6, why: r`Cuadrar la distancia: $(10^{-3})^2 = 10^{-6}$ m².` }],
              hint: r`$t = \dfrac{x^2}{2D} = \dfrac{10^{-6}}{10^{-9}}$.`,
              explain: r`$t = \dfrac{10^{-6}}{2 \times 5 \times 10^{-10}} = 1000$ s, aproximadamente 17 minutos, de acuerdo con la gota de tinte. Perrin midió $\langle x^2 \rangle$ en busca de pequeñas cuentas bajo un microscopio; Dado que $D$ depende del tamaño de las moléculas, eso dio uno de los primeros recuentos precisos de átomos en un mol (número de Avogadro).`,
            },
            {
              type: 'numeric',
              title: "Difundir un metro",
              prompt: r`Una pequeña molécula en agua tiene $D \approx 10^{-9}$ m²/s, y para extenderse una distancia $x$ se necesitan aproximadamente $\frac{x^2}{2D}$. ¿Cuántos **años** para esparcir 1 m? (Número entero más cercano).`,
              hint: r`$\frac{x^2}{2D} = \frac{1}{2 \times 10^{-9}}$ segundos. Un año es aproximadamente $3.16 \times 10^7$ s.`,
              unit: "años",
              answer: 1 / (2e-9) / 3.156e7,
              tol: 0.6,
              explain: r`$\frac{1}{2 \times 10^{-9}} = 5 \times 10^8$ s, alrededor de **16 años**. La difusión es rápida a través de una célula (milisegundos), pero imposible en distancias cotidianas, razón por la cual su cuerpo necesita un sistema circulatorio y por qué es útil agitar el té.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dentro de una celda",
              prompt: r`¿Por qué las células pequeñas pueden depender de la difusión para mover las moléculas, mientras que los animales grandes necesitan corazones y vasos sanguíneos?`,
              choices: [
                { t: "El tiempo de difusión crece con el cuadrado de la distancia, por lo que es rápido en micrómetros pero irremediablemente lento en centímetros.", ok: true },
                { t: "Las moléculas se difunden más rápido en las células pequeñas.", why: "La velocidad de difusión es aproximadamente la misma. Lo que difiere es la distancia." },
                { t: "Los animales grandes tienen fluidos más espesos.", why: "La clave es la ley del cuadrado: duplicar la distancia cuadriplica el tiempo." },
              ],
              explain: r`Una pequeña molécula se difunde a través de una célula de 10 µm en aproximadamente una vigésima de segundo. Cruzar 10 cm, 10.000 veces más, llevaría 100 millones de veces más: unos dos meses. Los sistemas circulatorios transportan moléculas mediante flujo a través de largas distancias, dejando la difusión para el último pequeño paso.`,
            },
          ],
          recap: [
            "El movimiento browniano es un paseo aleatorio impulsado por colisiones moleculares.",
            r`Distancia $\propto \sqrt t$, entonces tiempo distancia $\propto$².`,
            "La difusión es rápida a escala de células y lenta a escala de cuerpos.",
          ],
        },
        {
          id: 'polya',
          title: "Perdido en tres dimensiones",
          summary: "Teorema de Pólya",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "¿Volverás?",
              body: r`Un caminante aleatorio en una cuadrícula infinita avanza hacia un punto vecino aleatorio cada segundo. ¿Volverán algún día al punto de partida?

En 1921, George Pólya dio una respuesta sorprendente:
- En una **línea** (1D) o en un **plano** (2D): **sí**, con probabilidad 1. Eventualmente regresan (infinitamente a menudo, de hecho).
- En el espacio **3D**: solo una probabilidad de **34%**. La mayoría de los caminantes se alejan para siempre.`,
            },
            {
              type: 'numeric',
              title: "Dos pasos y atrás",
              prompt: r`En una cuadrícula 2D, ¿cuál es la probabilidad de que un caminante regrese al inicio después de exactamente 2 pasos?`,
              hint: r`El primer paso puede llegar a cualquier parte. El segundo debe deshacerlo: 1 de las 4 direcciones.`,
              answer: 0.25,
              tol: 0.001,
              wrong: [{ v: 0.5, why: "Eso es para una línea. En una cuadrícula, el segundo paso debe deshacer el primero: 1 opción entre 4." }, { v: 1 / 16, tol: 0.002, why: "El primer paso puede ser cualquier cosa. Sólo que el segundo paso tiene que ser exactamente al revés." }],
              explain: r`Cualquiera que sea el primer paso, el segundo debe ser exactamente lo contrario: probabilidad $\frac14$. En una línea es $\frac12$; en 3D es $\frac16$. Más direcciones significan más formas de deambular.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Contando devoluciones",
              body: r`Suma las posibilidades de volver al principio en cada paso: ese es el **número esperado de retornos** hasta el momento. Compara una, dos y tres dimensiones a medida que la caminata se hace más larga.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 200, ymin: 0, ymax: 2.2, grid: false, height: 300, axes: { xlabel: "pasos", ylabel: "rendimientos esperados", xticks: 50, yticks: 0.5 },
                params: { n: { min: 2, max: 200, step: 2, value: 100, label: "pasos", color: 'violet' } },
                curves: [
                  { f: (x) => RET()[0][Math.floor(x / 2)], color: 'blue', width: 3, n: 200 },
                  { f: (x) => RET()[1][Math.floor(x / 2)], color: 'teal', width: 3, n: 200 },
                  { f: (x) => RET()[2][Math.floor(x / 2)], color: 'coral', width: 3, n: 200 },
                  { f: () => 0.5164, color: 'coral', dash: true },
                ],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.n), x2: plot.X(p.n), y1: plot.Y(0), y2: plot.Y(2.2), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '5 5' })],
                readout: (p) => { const k = p.n / 2, E = RET(); return `después de los pasos de ${p.n}: 1D (azul) **${E[0][k].toFixed(2)}** · 2D (verde azulado) **${E[1][k].toFixed(2)}** · 3D (coral) **${E[2][k].toFixed(2)}**`; },
              },
              after: r`En 1D el conteo esperado crece como $\sqrt n$ (se dispara del gráfico), y en 2D como $\ln n$: lentamente, pero **sin límite**. En 3D se nivela cerca de $0.516$ (discontinuo). La posibilidad de estar en el origen en el paso $2n$ se reduce como $n^{-d/2}$, y la suma diverge solo para $d \le 2$.`,
            },
            {
              type: 'numeric',
              title: "De los rendimientos a la probabilidad",
              prompt: r`Si cada retorno ocurre con probabilidad $R$, y cada retorno comienza el camino de nuevo, el número esperado de retornos es $\dfrac{R}{1 - R}$. En 3D eso equivale aproximadamente a $0.516$. Resuelva para $R$. (2 decimales.)`,
              answer: 0.5164 / 1.5164,
              tol: 0.006,
              wrong: [{ v: 0.516, tol: 0.006, why: r`Ese es el número esperado de devoluciones. Resuelve $\frac{R}{1-R} = 0.516$.` }, { v: 1, why: "Eso haría que el número esperado fuera infinito, como en 1D y 2D." }],
              hint: r`$R = 0.516(1 - R)$, entonces $R = \dfrac{0.516}{1.516}$.`,
              explain: r`$R = \frac{0.516}{1.516} \approx 0.34$: 34% de Pólya. En 1D y 2D el conteo esperado es infinito, lo que obliga a $R = 1$: el retorno es seguro. (Cada retorno repite todo el proceso, por lo que el número de retornos es geométrico, y de ahí proviene $\frac{R}{1-R}$).`,
            },
            {
              type: 'numeric',
              title: "De vuelta a casa en una cuadrícula",
              prompt: r`En una cuadrícula 2D, la posibilidad de volver al inicio después de los pasos $2n$ es aproximadamente $\frac{1}{\pi n}$. ¿Qué pasa después de 100 pasos ($n = 50$)? (4 decimales.)`,
              answer: 1 / (Math.PI * 50),
              tol: 0.0002,
              wrong: [{ v: 1 / Math.sqrt(Math.PI * 50), tol: 0.0005, why: r`Esa es la oportunidad 1D, $\frac{1}{\sqrt{\pi n}}$. En 2D es el cuadrado de eso.` }],
              explain: r`$\frac{1}{50\pi} \approx 0.0064$, el cuadrado de la probabilidad 1D ($\approx 0.08$): un paseo 2D es como dos paseos 1D independientes a lo largo de las diagonales. Agregar $\frac{1}{\pi n}$ sobre todo $n$ diverge, apenas, como $\ln n$, por lo que el retorno es seguro en 2D. En 3D, los términos caen como $n^{-3/2}$, la suma converge y es posible que el caminante nunca regrese.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Borrachos y pájaros",
              prompt: r`El matemático Shizuo Kakutani resumió el teorema de Pólya con un chiste sobre un hombre borracho y un pájaro borracho. ¿Qué dijo?`,
              choices: [
                { t: "Un hombre borracho encontrará el camino a casa, pero un pájaro borracho puede perderse para siempre.", ok: true },
                { t: "Un pájaro borracho encontrará el camino a casa, pero un hombre borracho puede perderse para siempre.", why: "Caminar sobre una cuadrícula de calles en 2D regresa con certeza. El vuelo 3D del pájaro es el que puede alejarse para siempre." },
                { t: "Ninguno llega nunca a casa", why: "En 1D y 2D, el retorno es seguro (con probabilidad 1)." },
              ],
              explain: r`Una persona deambula sobre una superficie 2D, donde el regreso es seguro (aunque puede llevar mucho tiempo). Un pájaro deambula en 3D, donde hay tanto espacio que regresa con una probabilidad de sólo 0,34. La dimensión lo cambia todo.`,
            },
          ],
          recap: [
            "Los paseos aleatorios en 1D y 2D regresan al inicio con probabilidad 1.",
            "En 3D, la probabilidad de retorno es sólo del 34%.",
            "\"Un hombre borracho encontrará el camino a casa, pero un pájaro borracho puede perderse para siempre\".",
          ],
        },
      ],
    },
    {
      title: "Leyes ocultas de los paseos",
      summary: "Plomo, papeletas y andadores que resuelven ecuaciones.",
      lessons: [
        {
          id: 'leads',
          title: "¿Quién está a la cabeza?",
          summary: "La ley del arcoseno y el teorema de la papeleta",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un largo juego de lanzamiento de moneda.",
              body: r`Alice y Bob lanzan una moneda justa 200 veces: cara, Alice gana un punto; cruz, Bob lo hace. El gráfico muestra la ventaja de Alice; Los tramos de coral son donde ella está por delante. Prueba varios juegos y observe con qué frecuencia el líder cambia de manos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 200, ymin: -30, ymax: 30, grid: false, height: 280, axes: { xlabel: "voltea", ylabel: "El liderazgo de Alice", xticks: 50, yticks: 10 },
                params: { seed: { min: 1, max: 40, step: 1, value: 3, label: "nuevo juego", color: 'blue', format: (v) => `#${v}` } },
                extra: ({ plot, p, s }) => { const w = leadWalk(p.seed); let a = '', b = ''; for (let i = 1; i < w.length; i++) { const seg = `M${plot.X(i - 1).toFixed(1)} ${plot.Y(w[i - 1]).toFixed(1)}L${plot.X(i).toFixed(1)} ${plot.Y(w[i]).toFixed(1)}`; if (w[i] > 0 || w[i - 1] > 0) a += seg; else b += seg; } return [s('path', { d: b, stroke: 'var(--blue)', 'stroke-width': 2.5, fill: 'none' }), s('path', { d: a, stroke: 'var(--coral)', 'stroke-width': 2.5, fill: 'none' })]; },
                readout: (p) => { const w = leadWalk(p.seed); let ch = 0, last = 0; for (let i = 1; i < w.length; i++) { if (w[i] !== 0) { const sg = Math.sign(w[i]); if (last && sg !== last) ch++; last = sg; } } return `Alice por delante **${Math.round(100 * aheadFrac(w))}%** del tiempo · líder cambió de manos **${ch}** veces`; },
              },
              after: r`Sorprendentemente a menudo, un jugador lidera durante casi todo el juego, y el liderato cambia de manos sólo un puñado de veces. La intuición dice que un juego limpio debería repartirse aproximadamente al 50:50. La verdad es todo lo contrario.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La ley del arcoseno",
              body: r`Aquí hay 4.000 juegos de 200 lanzamientos, ordenados por la fracción de tiempo que Alice estuvo por delante. La curva es la **ley del arcoseno**, descubierta por Paul Lévy en 1939.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 4.2, grid: false, height: 280, axes: { xlabel: "fracción de tiempo que Alice lidera", xticks: 0.25, yticks: 5, xfmt: (v) => `${Math.round(v * 100)}%` },
                params: { a: { min: 0, max: 0.5, step: 0.05, value: 0.1, label: "ancho de banda", color: 'coral', format: (v) => `${Math.round(v * 100)}%` } },
                curves: [{ f: (x) => (x > 0.005 && x < 0.995 ? 1 / (Math.PI * Math.sqrt(x * (1 - x))) : NaN), color: 'ink', width: 2.5, n: 300 }],
                under: ({ plot, p, s }) => ARCSINE().map((c, i) => { const hgt = (c / 4000) * 20, x = i / 20; const edge = x < p.a - 1e-9 || x + 0.05 > 1 - p.a + 1e-9; return s('rect', { x: plot.X(x) + 1, y: plot.Y(Math.min(hgt, 4.2)), width: plot.X(0.05) - plot.X(0) - 2, height: plot.Y(0) - plot.Y(Math.min(hgt, 4.2)), class: edge ? 'fl-coral' : 'fl-blue', opacity: 0.85 }); }),
                readout: (p) => { const h = ARCSINE(); let e2 = 0; h.forEach((c, i) => { const x = i / 20; if (x < p.a - 1e-9 || x + 0.05 > 1 - p.a + 1e-9) e2 += c; }); return `juegos en los que un jugador lideró más del ${Math.round(100 - 100 * p.a)}% del tiempo (coral): **${((100 * e2) / 4000).toFixed(1)}%**`; },
              },
              after: r`El histograma tiene forma de U: el resultado **menos** probable es una división equitativa, y el más probable es que un jugador esté por delante casi todo el tiempo. La probabilidad de que Alice lidere menos de una fracción $x$ del tiempo es $\frac{2}{\pi}\arcsin\sqrt{x}$, cualquiera que sea la duración del juego.`,
            },
            {
              type: 'mcq',
              title: "¿Desequilibrado o parejo?",
              prompt: r`En un juego limpio y largo, ¿qué es más probable: que Alice lidere más del 90% de las veces, o que su participación en el liderazgo esté entre el 40% y el 60%?`,
              choices: [
                { t: "Liderar más del 90% del tiempo (aproximadamente el 20%, frente a aproximadamente el 13%)", ok: true },
                { t: "Una participación entre el 40% y el 60%", why: r`La curva arcoseno es más baja en el medio. $\frac2\pi\left(\arcsin\sqrt{0.6} - \arcsin\sqrt{0.4}\right) \approx 0.13$.` },
                { t: "Son igualmente probables", why: "La densidad del arcoseno tiene forma de U, no plana." },
              ],
              explain: r`$P(\text{adelanto} > 90\%) = 1 - \frac2\pi\arcsin\sqrt{0.9} \approx 0.20$, mientras que $P(40\text{–}60\%) \approx 0.13$. Las largas rachas ganadoras en juegos justos no son evidencia de habilidad: un seleccionador de acciones o un equipo deportivo en un largo plazo puede simplemente estar aprovechando la ley del arcoseno.`,
            },
            {
              type: 'explain',
              title: "Caminos reflectantes",
              body: r`Un buen truco cuenta las caminatas que llegan a cero. Toma un camino desde la altura $a > 0$ hasta la altura $b > 0$ que toque 0 en algún lugar. Refleja la parte **antes** del primer toque en el eje: obtienes una ruta de $-a$ a $b$. Cada ruta de $-a$ a $b$ debe cruzar cero, por lo que esta coincidencia es perfecta:
$$\#\{\text{caminos } a \to b \text{ en contacto } 0\} = \#\{\text{caminos } {-a} \to b\}$$
Este **principio de reflexión** convierte las preguntas difíciles de contar en preguntas fáciles. Su consecuencia más famosa es el **teorema de la papeleta** (Bertrand, 1887): si el candidato A obtiene $a$ votos y B obtiene $b < a$, contados en orden aleatorio, la probabilidad de que A esté **estrictamente por delante durante todo el conteo** es $\dfrac{a - b}{a + b}$.`,
            },
            {
              type: 'numeric',
              title: "Noche de elecciones",
              prompt: r`A gana una elección por 60 votos contra 40. Los votos se cuentan en orden aleatorio. ¿Cuál es la probabilidad de que A estuviera adelante en cada momento del conteo?`,
              hint: r`Utiliza el teorema electoral de la diapositiva anterior: $\frac{a - b}{a + b}$ con $a = 60$, $b = 40$.`,
              answer: 0.2,
              tol: 0.001,
              wrong: [{ v: 0.6, why: r`Ese es el porcentaje de votos de A. Utilice el teorema de la papeleta: $\frac{a - b}{a + b}$.` }, { v: 0.5, why: r`Utiliza $\frac{60 - 40}{60 + 40}$.` }],
              explain: r`$\frac{60 - 40}{100} = 0.2$. Incluso con una cómoda victoria de 60 a 40, el 80% de las veces B está nivelado o adelantado en algún momento durante el conteo. Las primeras pistas dicen poco.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Nunca vuelvas a nivelar",
              prompt: r`El principio de reflexión también muestra que la probabilidad de que un juego justo de monedas **nunca esté empatado** durante los primeros lanzamientos $2n$ es igual a la probabilidad de que esté empatado **en** el lanzamiento $2n$, que es $\binom{2n}{n}/4^n$. Para un juego de 10 lanzamientos, ¿cuál es la probabilidad de que los puntajes nunca estén nivelados después del inicio? (3 decimales).`,
              answer: 252 / 1024,
              tol: 0.0015,
              wrong: [{ v: 1 / 512, tol: 0.001, why: "Ésa es la probabilidad de que exista un par de secuencias en particular que nunca estén vinculadas. Utilice la fórmula: C(10,5)/4⁵." }, { v: 0.5, why: r`Calcula $\binom{10}{5}/4^5 = 252/1024$.` }],
              hint: r`$\binom{10}{5} = 252$ y $4^5 = 1024$.`,
              explain: r`$\frac{252}{1024} \approx 0.246$: aproximadamente una cuarta parte de los juegos de 10 lanzamientos nunca llegan al nivel después del primer lanzamiento, por lo que un jugador lidera de principio a fin. Por 100 lanzamientos sigue siendo el 8%.`,
            },
          ],
          recap: [
            "En los juegos justos, un jugador suele liderar la mayor parte del tiempo (la ley del arcoseno).",
            "Principio de reflexión: los caminos que tocan cero coinciden con los caminos desde el inicio de la imagen especular.",
            r`Teorema de la papeleta: el ganador lidera con probabilidad $\frac{a-b}{a+b}$.`,
          ],
        },
        {
          id: 'harmonic',
          title: "Caminantes que resuelven ecuaciones",
          summary: "Paseos aleatorios y calor constante.",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "La ruina del jugador, otra vez",
              body: r`En la ruina del jugador, la posibilidad de ganar \$$k$ era $\frac{k}{N}$: una línea recta. Esa línea tiene una propiedad especial: cada valor es el **promedio de sus dos vecinos**, porque desde \$$k$ te mudas a \$$k - 1$ o \$$k + 1$ con igualdad de posibilidades.

La temperatura constante a lo largo de una varilla obedece a la misma regla (cada punto es tan cálido como el promedio de sus alrededores), razón por la cual también es una línea recta entre las dos temperaturas finales. Entonces, los paseos aleatorios pueden **calcular temperaturas**.`,
            },
            {
              type: 'interactive',
              title: "Un borde caliente",
              body: r`Una placa de metal cuadrada tiene su borde superior sostenido a 100° y los otros tres bordes a 0°. Arrastra el punto. Desde allí, 400 caminantes aleatorios deambulan hasta llegar a un borde (se dibujan algunos caminos, coral si llegan al borde caliente). La fracción que llega a la cima estima la temperatura. Encuentra un punto en **25°**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.05, xmax: 1.05, ymin: -0.05, ymax: 1.08, grid: false, axes: false, maxWidth: 420,
                params: { x: { min: 0.05, max: 0.95, step: 0.05, value: 0.3, slider: false }, y: { min: 0.05, max: 0.95, step: 0.05, value: 0.75, slider: false } },
                extra: ({ plot, p, s }) => {
                  const R = plateWalks(p.x, p.y), els = [];
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(1), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1), fill: 'var(--surface-2)', stroke: 'var(--blue)', 'stroke-width': 4 }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(1), y1: plot.Y(1), y2: plot.Y(1), stroke: 'var(--coral)', 'stroke-width': 7 }));
                  els.push(s('text', { x: plot.X(0.5), y: plot.Y(1) - 10, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: '100°' }));
                  for (const [path, hot] of R.paths) els.push(s('path', { d: 'M' + path.map(([i, j]) => `${plot.X(i / 20).toFixed(1)} ${plot.Y(j / 20).toFixed(1)}`).join('L'), fill: 'none', stroke: hot ? 'var(--coral)' : 'var(--blue)', 'stroke-width': 1.5, opacity: 0.6 }));
                  return els;
                },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet' }],
                readout: (p) => { const R = plateWalks(p.x, p.y); return `caminantes llegando al borde caliente: **${R.est.toFixed(1)}%** · temperatura exacta: **${plateT(p.x, p.y).toFixed(1)}°**`; },
                goal: (p) => Math.abs(plateT(p.x, p.y) - 25) < 1.5,
                hint: "Prueba la mitad del plato.",
                solution: { x: 0.5, y: 0.5 },
              },
              explain: r`La estimación de los caminantes rastrea la temperatura exacta (que se encuentra resolviendo la **ecuación de Laplace**). El centro de la placa está exactamente a **25°**. Los puntos cercanos al borde caliente son calientes porque la mayoría de los caminantes que comienzan allí lo golpean primero.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué exactamente 25°?",
              prompt: r`¿Por qué el centro de la placa debe estar exactamente a 25°?`,
              choices: [
                { t: "Calentar cada uno de los cuatro bordes por turno y sumar los resultados da como resultado una placa con cada borde a 100°; por simetría cada arista contribuye lo mismo en el centro", ok: true },
                { t: "Porque 25 es el promedio de 100, 0, 0 y 0, y cada punto toma ese promedio", why: "Sólo el centro lo hace. Los puntos cerca del borde superior están mucho más calientes que 25°." },
                { t: "Es una coincidencia de esta forma particular.", why: "Se deriva de la simetría y funciona para cualquier polígono regular con un lado caliente (dando 100°/n)." },
              ],
              explain: r`Un caminante desde el centro tiene la misma probabilidad de salir por cualquiera de los cuatro bordes, por simetría, por lo que la probabilidad de salir por la parte superior es exactamente $\frac14$. En lenguaje de calor: las soluciones se suman (**superposición**) y cuatro copias rotadas suman una placa a 100° en todas partes.`,
            },
            {
              type: 'numeric',
              title: "El promedio de los vecinos.",
              prompt: r`En una cuadrícula, un caminante se acerca a cada uno de sus cuatro vecinos con la misma probabilidad, por lo que la temperatura en un punto es igual al **promedio** de sus cuatro vecinos. Si los vecinos están a 20°, 30°, 40° y 50°, ¿cuál es la temperatura en ese punto?`,
              unit: '°',
              answer: 35,
              wrong: [{ v: 140, why: "Esa es la suma. Dividir por 4." }],
              explain: r`$\frac{20 + 30 + 40 + 50}{4} = 35°$. Esta **propiedad del valor medio** significa que una temperatura constante nunca puede tener un punto caliente o un punto frío dentro de la placa: el máximo y el mínimo siempre se encuentran en el límite.`,
            },
            {
              type: 'explain',
              title: "Caminar es resolver",
              body: r`Shizuo Kakutani demostró en 1944 que esto funciona en general: para cualquier región y cualquier temperatura límite, la temperatura estable en un punto es la temperatura límite promedio donde los caminantes aleatorios (en el límite, el movimiento browniano) llegan por primera vez al borde. Las mismas matemáticas describen:

- **voltajes** en una red de resistencias: el voltaje en un nodo es la probabilidad de que un andador llegue primero al terminal + de la batería;
- **potencial eléctrico** alrededor de conductores cargados;
- la probabilidad de ganar del **jugador**, en cualquier número de dimensiones.

Los ingenieros todavía utilizan simulaciones de "caminar sobre esferas" para resolver estas ecuaciones de formas complicadas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos bordes calientes",
              prompt: r`Ahora el borde superior **y** el borde derecho se mantienen ambos a 100° y los otros dos a 0°. ¿Cuál es la temperatura en el centro del plato?`,
              hint: r`La parte superior caliente por sí sola le da al centro 25°. Por simetría, el borde derecho caliente por sí solo también da 25°. El calor de los dos bordes se acumula.`,
              unit: '°',
              answer: 50,
              wrong: [{ v: 25, why: "Eso es para un punto caliente. Un caminante del centro tiene la misma probabilidad de salir por cada borde, y ahora dos de ellos están calientes." }, { v: 100, why: "La mitad de los caminantes del centro salen por un borde frío." }],
              explain: r`Superposición: un borde caliente da 25°, por lo que dos dan $25 + 25 = 50°$. De manera equivalente, un caminante del centro sale por un borde caliente con probabilidad $\frac24$.`,
            },
          ],
          recap: [
            "La probabilidad de que un caminante salga primero por una parte del límite obedece a la misma ecuación que el calor estacionario.",
            "Las temperaturas constantes son promedios de sus vecinos, por lo que los extremos se encuentran en el límite.",
            "La simetría y la superposición dan respuestas exactas: un cuadrado con un lado caliente mide 25° en su centro.",
          ],
        },
        {
          id: 'shuffling',
          title: "Mezclas sucesivas de una baraja",
          summary: "¿Qué tan aleatorio es un mazo barajado?",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Un paseo aleatorio por las permutaciones",
              body: r`Cada barajado mueve un mazo de un orden a otro, un recorrido aleatorio sobre los posibles ordenamientos $52!$. ¿Cuántas mezclas se realizan hasta que cada orden sea (casi) igualmente probable?

Para el **riffle shuffle** (cortar la baraja aproximadamente por la mitad e intercalar las mitades), Dave Bayer y Persi Diaconis respondieron esto en 1992, midiendo "qué tan lejos del azar" con la **distancia de variación total**: 1 significa completamente predecible, 0 significa perfectamente aleatorio.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos pedidos?",
              prompt: r`$52! \approx 8 \times 10^{n}$. ¿Qué es $n$?`,
              hint: r`Utiliza la tecla $n!$ de una calculadora: calcule $52!$ y lea la potencia de diez.`,
              answer: 67,
              explain: r`$52! \approx 8.07 \times 10^{67}$. Es casi seguro que cualquier mazo bien barajado está en un orden que nunca antes había existido en la historia de los juegos de cartas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mira cómo llega la aleatoriedad",
              prompt: r`Estos son los valores de Bayer y Diaconis de la distancia desde la aleatoriedad después de barajar $k$ una baraja de 52 cartas. Encuentra el primer número de mezclas que haga que la distancia sea **inferior a la mitad**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 11, ymin: 0, ymax: 1.1, grid: false, height: 260, axes: { xlabel: "movimientos rápidos", ylabel: "distancia del azar", xticks: 1, yticks: 0.25 },
                params: { k: { min: 1, max: 10, step: 1, value: 3, label: "baraja", color: 'violet' } },
                curves: [{ f: () => 0.5, color: 'muted', dash: true }],
                under: ({ plot, p, s }) => { const D = [1, 1, 1, 1, 0.924, 0.614, 0.334, 0.167, 0.085, 0.043]; return D.map((d, i) => s('rect', { x: plot.X(i + 0.65), y: plot.Y(d), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(d), rx: 3, class: i + 1 === p.k ? 'fl-coral' : 'fl-violet', opacity: i + 1 === p.k ? 1 : 0.6 })); },
                readout: (p) => { const D = [1, 1, 1, 1, 0.924, 0.614, 0.334, 0.167, 0.085, 0.043]; return `${p.k} shuffle${p.k > 1 ? 's' : ''}: distancia desde aleatorio **${D[p.k - 1].toFixed(3)}**`; },
                goal: (p) => p.k === 7,
                hint: "No pasa mucho durante las primeras cuatro mezclas.",
                solution: { k: 7 },
              },
              explain: r`Después de 6 mezclas, la distancia sigue siendo 0,61; después de **7** cae a 0,33 y luego se reduce aproximadamente a la mitad con cada mezcla adicional. El mazo permanece lejos de ser aleatorio por un tiempo y luego se vuelve aleatorio de repente: un "fenómeno de corte" que se observa en muchos paseos aleatorios.`,
            },
            {
              type: 'mcq',
              title: "Secuencias ascendentes",
              prompt: r`Después de barajar un mazo en orden 1 a 52, ¿por qué es fácil saber que no es aleatorio?`,
              choices: [
                { t: "Las tarjetas forman como máximo dos tiradas intercaladas en orden creciente.", ok: true },
                { t: "La carta superior nunca se mueve", why: "Puede moverse. El sorteo son las dos tiradas crecientes intercaladas." },
                { t: "Es aleatorio después de una mezcla.", why: "Al contrario: sólo una pequeña fracción de los pedidos se puede alcanzar con un solo rifle." },
              ],
              explain: r`Un rifle entrelaza dos paquetes, por lo que la baraja se divide en como máximo 2 **secuencias ascendentes**. Cada rifle adicional puede como máximo duplicar su número. Un mazo aleatorio típico tiene alrededor de 26, por lo que necesitas suficientes duplicaciones para llegar allí: $2^5 = 32$ es la primera potencia de 2 que excede 26, y el análisis preciso da siete.`,
            },
            {
              type: 'mcq',
              title: "Barajas por encima de la cabeza",
              prompt: r`La mezcla aleatoria (deslizar pequeños paquetes de una mano a la otra) mezcla mucho menos por mezcla. ¿Cuántos se necesitan aproximadamente?`,
              choices: [
                { t: "Miles", ok: true },
                { t: "Unas siete, lo mismo que los rifles.", why: "Las barajas por encima de la cabeza mueven las cartas sólo ligeramente, por lo que la mezcla es mucho más lenta." },
                { t: "unos veinte", why: "Las estimaciones para una mezcla normal y corriente rondan los 2.500." },
              ],
              explain: r`Diaconis y sus colegas estiman alrededor de 2.500 barajas para una baraja de 52 cartas. Los jugadores de cartas que sólo barajan por completo están jugando con mazos que distan de ser aleatorios, que los jugadores expertos pueden aprovechar.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contando carreras",
              prompt: r`Cada barajado rápido duplica como máximo el número de secuencias ascendentes en un mazo que comienza en orden. ¿Cuál es la secuencia más ascendente que puede haber después de 3 combinaciones aleatorias?`,
              answer: 8,
              explain: r`$1 \to 2 \to 4 \to 8$. Con un máximo de 8 secuencias ascendentes, el mazo es fácil de distinguir de uno aleatorio (que normalmente tiene alrededor de 26), lo que corresponde a una distancia de 1,0 después de tres barajas.`,
            },
          ],
          recap: [
            "¡Barajar es un paseo aleatorio por el 52! ordenamientos de una baraja.",
            "Las mezclas aleatorias no son aleatorias, luego se mezclan rápidamente: se necesitan alrededor de siete.",
            "Las secuencias ascendentes como máximo se duplican con cada rifle.",
          ],
        },
      ],
    },
  ],
};
