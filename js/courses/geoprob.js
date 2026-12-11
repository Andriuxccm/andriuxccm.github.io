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

const DARTS = (() => { const u = rng(1); return Array.from({ length: 5000 }, () => [u(), u()]); })();
const NEEDLES = (() => {
  const u = rng(6);
  // y and angle are random; x is spread evenly (it doesn't affect crossings)
  return Array.from({ length: 1000 }, (_, i) => ({ y: u() * 4, th: u() * Math.PI, x: 0.6 + ((i * 0.6180339887) % 1) * 4.8 }));
})();
const crosses = ({ y, th }) => Math.floor(y - 0.5 * Math.sin(th)) !== Math.floor(y + 0.5 * Math.sin(th));

// meeting problem: chance two arrivals in an hour are within w minutes
const meetP = (w) => 1 - (1 - w / 60) ** 2;
// buses with alternating gaps g and 20 − g: average wait for a random arrival
const avgWait = (g) => (g * g + (20 - g) ** 2) / 40;

// Barbier's argument: drops of a hoop, a straight needle and a bent noodle, all of length π (lines 1 apart)
const barbierRand = (k, j) => { let a = (k * 7919 + j * 104729 + 12345) | 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const NOODLE = (() => { const pts = [[0, 0]]; let ang = 0; for (let i = 0; i < 24; i++) { ang += [0.9, -0.5, 0.7, -1.1, 0.4, 0.8, -0.9, 0.3][i % 8] * 0.55; const [x, y] = pts[pts.length - 1]; pts.push([x + (Math.PI / 24) * Math.cos(ang), y + (Math.PI / 24) * Math.sin(ang)]); } const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, cy = pts.reduce((a, q) => a + q[1], 0) / pts.length; return pts.map(([x, y]) => [x - cx, y - cy]); })();
const barbierShape = (kind, k) => {
  const th = 2 * Math.PI * barbierRand(k, kind * 3 + 1), y0 = barbierRand(k, kind * 3 + 2) + 1.5;
  let pts;
  if (kind === 0) pts = Array.from({ length: 49 }, (_, i) => [0.5 * Math.cos((2 * Math.PI * i) / 48), 0.5 * Math.sin((2 * Math.PI * i) / 48)]);
  else if (kind === 1) pts = [[-Math.PI / 2, 0], [Math.PI / 2, 0]];
  else pts = NOODLE;
  return pts.map(([x, y]) => [x * Math.cos(th) - y * Math.sin(th), y0 + x * Math.sin(th) + y * Math.cos(th)]);
};
const barbierCross = (pts) => { let n = 0; for (let i = 1; i < pts.length; i++) n += Math.abs(Math.floor(pts[i][1]) - Math.floor(pts[i - 1][1])); return n; };

export default {
  id: 'geoprob',
  subject: 'math',
  title: "Probabilidad geométrica",
  level: "Intermedio",
  cover: 'geoprob',
  tagline: "Estima π con dardos y agujas, rompe palos, queda con amigos al azar y descubre por qué el autobús siempre llega tarde.",
  description: r`Cuando el azar se encuentra con la geometría, las probabilidades se convierten en áreas y longitudes. Estima π lanzando dardos al azar, repita el experimento de la aguja de Buffon del siglo XVIII, encuentre la posibilidad de que un palo roto al azar forme un triángulo, descubra por qué "elegir una cuerda al azar" tiene tres respuestas diferentes y convierta los tiempos de espera y reunión en áreas.`,
  prereq: "Probabilidad",
  chapters: [
    {
      title: "Encontrar π por casualidad",
      summary: "Dardos y agujas.",
      lessons: [
        {
          id: 'montecarlo',
          title: "Dardos y π",
          summary: "El método Montecarlo",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Probabilidad como área",
              body: r`Lanza dardos al azar en un cuadrado $1 \times 1$. La probabilidad de que un dardo caiga en alguna región es igual al **área** de esa región (ya que todo el cuadrado tiene área 1).

Dibuja un cuarto de círculo de radio 1 dentro del cuadrado. Su área es $\frac{\pi}{4}$. Entonces, la fracción de dardos que caen dentro debería estar cerca de $\frac{\pi}{4}$, y
$$\pi \approx 4 \times \frac{\text{dardos dentro}}{\text{dardos lanzados}}$$`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Lanzar dardos",
              body: r`Aumente el número de dardos y observe la estimación.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: false, axes: false, equal: true, maxWidth: 360,
                params: { n: { min: 10, max: 5000, step: 10, value: 100, label: "dardos", color: 'coral', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  let din = '', dout = '';
                  for (let i = 0; i < p.n; i++) {
                    const [x, y] = DARTS[i], seg = `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`;
                    if (x * x + y * y < 1) din += seg;
                    else dout += seg;
                  }
                  const R = plot.X(1) - plot.X(0), w = p.n > 1500 ? 4.5 : p.n > 400 ? 7 : 11;
                  return [
                    s('rect', { x: plot.X(0), y: plot.Y(1), width: R, height: R, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }),
                    s('path', { d: `M${plot.X(1)} ${plot.Y(0)} A${R} ${R} 0 0 0 ${plot.X(0)} ${plot.Y(1)}`, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }),
                    s('path', { d: din, stroke: 'var(--blue)', 'stroke-width': w, 'stroke-linecap': 'round' }),
                    s('path', { d: dout, stroke: 'var(--coral)', 'stroke-width': w, 'stroke-linecap': 'round' }),
                  ];
                },
                readout: (p) => {
                  let k = 0;
                  for (let i = 0; i < p.n; i++) if (DARTS[i][0] ** 2 + DARTS[i][1] ** 2 < 1) k++;
                  return r`interior: $${k}$ de $${p.n}$ $\;\Rightarrow\;$ $\pi \approx 4 \times \frac{${k}}{${p.n}} = \mathbf{${((4 * k) / p.n).toFixed(3)}}$`;
                },
              },
              after: r`La estimación se desvía al principio y luego se estabiliza cerca de 3,14. Este es el **método Monte Carlo**, llamado así en la década de 1940 en honor al casino de Mónaco (el nombre en clave proviene de su colega Nicholas Metropolis). Stanislaw Ulam y John von Neumann utilizaron muestreo aleatorio para simular neutrones en la investigación de armas nucleares; hoy en día se utiliza para todo, desde las previsiones meteorológicas hasta la iluminación de películas.`,
            },
            {
              type: 'numeric',
              title: "Tu estimación",
              prompt: r`Lanzas 1000 dardos y 787 caen dentro del cuarto de círculo. ¿Cuál es su estimación de $\pi$?`,
              answer: (4 * 787) / 1000,
              tol: 0.001,
              wrong: [{ v: 0.787, tol: 0.001, why: r`Ese es $\frac{\pi}{4}$. Multiplica por 4.` }],
              explain: r`$4 \times 0.787 = 3.148$. Cercano, pero no exacto: las estimaciones aleatorias siempre conllevan algún error.`,
            },
            {
              type: 'numeric',
              title: "El precio de la precisión",
              prompt: r`El error típico de una estimación de Monte Carlo se reduce como $\frac{1}{\sqrt n}$, donde $n$ es el número de muestras. Para que el error sea 10 veces menor, ¿cuántas veces más dardos necesitas?`,
              unit: '×',
              answer: 100,
              wrong: [{ v: 10, why: r`El error es $\frac{1}{\sqrt n}$. Para dividirlo entre 10, $\sqrt n$ debe crecer 10 veces, por lo que $n$ debe crecer $10^2$ veces.` }],
              explain: r`$\sqrt{n}$ debe crecer 10 veces, por lo que $n$ debe crecer 100 veces. Cada dígito extra correcto de $\pi$ cuesta 100 veces más dardos, por lo que Monte Carlo es una forma terrible de calcular $\pi$, pero una manera maravillosa de estimar cosas que no tienen fórmula alguna.`,
            },
            {
              type: 'numeric',
              title: "Cualquier forma",
              prompt: r`Se dibuja un lago en un mapa dentro de un cuadrado de 2 km × 2 km. Una computadora dispersa 1000 puntos aleatorios sobre el cuadrado y 300 aterrizan en el lago. Estima el área del lago.`,
              unit: 'km²',
              answer: 1.2,
              tol: 0.001,
              wrong: [{ v: 0.3, tol: 0.001, why: "Esa es la fracción del cuadrado. Multiplica por el área del cuadrado, 4 km²." }],
              explain: r`$\frac{300}{1000} \times 4 = 1.2$ km². No se necesita ninguna fórmula para la forma del lago, que es el verdadero poder de Monte Carlo: funciona para formas, volúmenes y problemas de alta dimensión donde no existen fórmulas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un lanzamiento sesgado",
              prompt: r`Una persona real que lanza dardos al cuadrado tiende a apuntar al centro, por lo que caen más dardos cerca del centro. ¿Qué pasa con la estimación de $\pi$?`,
              choices: [
                { t: "Sale demasiado alto porque caen demasiados dardos dentro del cuarto de círculo.", ok: true },
                { t: "Sigue siendo correcto en promedio", why: "La probabilidad es igual al área sólo si todos los puntos son igualmente probables." },
                { t: "sale muy bajo", why: "El centro del cuadrado está dentro del cuarto de círculo, por lo que agruparse allí infla la fracción interior." },
              ],
              explain: r`La suposición clave es que los puntos se distribuyen **uniformemente**. El centro del cuadrado, $(0.5, 0.5)$, está dentro del cuarto de círculo, por lo que apuntar allí envía demasiados dardos hacia adentro y $\pi$ sale demasiado grande. Las computadoras utilizan generadores de números aleatorios cuidadosamente diseñados para uniformar las muestras.`,
            },
          ],
          recap: [
            "Para un punto uniformemente aleatorio, probabilidad = área.",
            r`Dardos en un cuarto de círculo: fracción $\pi \approx 4 \times$ en el interior.`,
            r`El error de Monte Carlo se reduce como $1/\sqrt n$.`,
          ],
        },
        {
          id: 'buffon',
          title: "La aguja de Buffon",
          summary: "π por la caída de agujas",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Un rompecabezas del siglo XVIII",
              body: r`El conde de Buffon preguntó: deje caer una aguja sobre un suelo de líneas paralelas, espaciadas a la misma distancia que la longitud de la aguja. ¿Cuál es la probabilidad de que cruce una línea? Su sorprendente respuesta (publicada en 1777):
$$P(\text{cruzar}) = \frac{2}{\pi} \approx 0.637$$
Entonces $\pi$ se puede estimar dejando caer agujas: $\pi \approx \dfrac{2 \times \text{agujas lanzadas}}{\text{agujas que cruzan una línea}}$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Soltar agujas",
              body: r`Las agujas cruzadas son de coral. Suelta más y mira la estimación.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: -0.2, ymax: 4.2, grid: false, axes: false, equal: true, maxWidth: 520,
                params: { n: { min: 10, max: 1000, step: 10, value: 50, label: "agujas", color: 'violet', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let k = 0; k <= 4; k++) els.push(s('line', { x1: plot.X(0), x2: plot.X(6), y1: plot.Y(k), y2: plot.Y(k), stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  let dc = '', dn = '';
                  for (let i = 0; i < p.n; i++) {
                    const nd = NEEDLES[i], dx = 0.5 * Math.cos(nd.th), dy = 0.5 * Math.sin(nd.th);
                    const seg = `M${plot.X(nd.x - dx).toFixed(1)} ${plot.Y(nd.y - dy).toFixed(1)}L${plot.X(nd.x + dx).toFixed(1)} ${plot.Y(nd.y + dy).toFixed(1)}`;
                    if (crosses(nd)) dc += seg;
                    else dn += seg;
                  }
                  const w = p.n > 400 ? 1.2 : 2;
                  els.push(s('path', { d: dn, stroke: 'var(--blue)', 'stroke-width': w, opacity: 0.8 }), s('path', { d: dc, stroke: 'var(--coral)', 'stroke-width': w }));
                  return els;
                },
                readout: (p) => {
                  let c = 0;
                  for (let i = 0; i < p.n; i++) if (crosses(NEEDLES[i])) c++;
                  return r`cruce: $${c}$ de $${p.n}$ $\;\Rightarrow\;$ $\pi \approx \frac{2 \times ${p.n}}{${c}} = \mathbf{${((2 * p.n) / c).toFixed(3)}}$`;
                },
              },
              after: r`¿Por qué $\pi$? Una aguja cruza una línea dependiendo de su ángulo $\theta$: abarca una altura vertical de $\sin\theta$ (multiplicada por su longitud). Al promediar $\sin\theta$ en todos los ángulos desde 0 a $\pi$ se obtiene $\frac{2}{\pi}$. El círculo se cuela por el ángulo.`,
            },
            {
              type: 'numeric',
              title: "Una aguja más corta",
              prompt: r`Para una aguja de longitud $\ell$ en líneas espaciadas $t$ (con $\ell \le t$), la probabilidad de cruce es $\frac{2\ell}{\pi t}$. Si la aguja mide la mitad del espacio, ¿cuál es la probabilidad? (3 decimales).`,
              answer: 1 / Math.PI,
              tol: 0.0006,
              wrong: [{ v: 2 / Math.PI, tol: 0.001, why: r`Eso es para $\ell = t$. Con $\ell = t/2$, es $\frac{2 \times \frac12}{\pi}$.` }, { v: 0.5, why: r`Utiliza la fórmula: $\frac{2\ell}{\pi t} = \frac{1}{\pi}$.` }],
              explain: r`$\frac{2 \times \frac{1}{2}}{\pi} = \frac{1}{\pi} \approx 0.318$. Las agujas más cortas se cruzan con menos frecuencia, en proporción exacta a su longitud.`,
            },
            {
              type: 'numeric',
              title: "Un experimento",
              prompt: r`Dejas caer 1.000 agujas (longitud igual al espacio) y 640 cruzan una línea. ¿Cuál es su estimación de $\pi$? (3 decimales).`,
              answer: 2000 / 640,
              tol: 0.001,
              wrong: [{ v: 0.64, tol: 0.001, why: r`Esa es la fracción de cruce, una estimación de $\frac{2}{\pi}$. Invertir y duplicar.` }],
              explain: r`$\pi \approx \frac{2 \times 1000}{640} = 3.125$.`,
            },
            {
              type: 'mcq',
              title: "Demasiado bueno para ser verdad",
              prompt: r`En 1901, Mario Lazzarini informó haber dejado caer 3.408 agujas y obtener $\pi \approx \frac{355}{113} = 3.1415929$, con una precisión de 6 decimales. ¿Por qué los estadísticos sospechan?`,
              choices: [
                { t: "Con 3.408 agujas, el error típico es de alrededor de 0,05; Tal precisión es tremendamente improbable a menos que elija cuándo detenerse.", ok: true },
                { t: "Las agujas no pueden estimar π en absoluto", why: "Pueden hacerlo, pero lentamente: el error se reduce sólo como 1/√n." },
                { t: "Sus agujas deben haber sido perfectamente hechas.", why: "Las agujas perfectas no eliminan los errores aleatorios." },
              ],
              explain: r`$\frac{355}{113}$ es una famosa aproximación de $\pi$. La relación de longitud de la aguja de Lazzarini (5/6) y el número de gotas hacen que esa fracción exacta sea alcanzable con 1.808 cruces, lo que sugiere que se detuvo una vez que la golpeó. Una lección sobre cómo una respuesta conocida puede sesgar un experimento.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Fideos de Buffon",
              prompt: r`Sorprendentemente, el **número promedio** de cruces para cualquier aguja doblada (un "fideo") de longitud $\ell$ es $\frac{2\ell}{\pi t}$, cualquiera que sea su forma. Un aro circular de diámetro $t$ siempre cruza las líneas exactamente dos veces. Comprueba: ¿qué da la fórmula para el aro?`,
              answer: 2,
              wrong: [{ v: 2 / Math.PI, tol: 0.001, why: r`La longitud del aro es su circunferencia, $\pi t$.` }, { v: 1, why: r`$\ell = \pi t$, entonces $\frac{2\pi t}{\pi t} = 2$.` }],
              explain: r`$\ell = \pi t$, entonces $\frac{2\pi t}{\pi t} = 2$ ✓. Esto proporciona una hábil prueba del resultado de Buffon: los cruces promedio son proporcionales a la longitud (cortar los fideos en trozos pequeños) y el aro fija la constante en $\frac{2}{\pi t}$.`,
            },
            { /*anim:geoprob*/
              type: 'explain',
              kicker: "Explora",
              title: "¿Por qué aparece π?",
              body: r`En 1860, Joseph-Émile Barbier explicó el $\pi$ de Buffon con un aro. Las líneas están separadas por 1. Suelte tres cosas, cada una de longitud $\pi$: un aro {teal: de diámetro 1}, una aguja recta {coral:} y un fideo doblado {violet:}. Cuenta cuántas veces cada uno cruza una línea.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2, xmax: 10, ymin: -0.25, ymax: 4.25, grid: false, axes: false,
                animate: { param: 't', speed: 1.4, max: 400, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.floor(p.t), els = [];
                  for (let y = 0; y <= 4; y++) els.push(s('line', { x1: plot.X(-2), x2: plot.X(10), y1: plot.Y(y), y2: plot.Y(y), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  [['teal', 0, 0], ['coral', 1, 4], ['violet', 2, 8]].forEach(([col, kind, x0]) => {
                    const pts = barbierShape(kind, k).map(([x, y]) => [x + x0, y]);
                    els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
                  });
                  return els;
                },
                readout: (p) => {
                  const k = Math.floor(p.t), n = k + 1, avg = (kind) => { let t = 0; for (let j = 0; j <= k; j++) t += barbierCross(barbierShape(kind, j)); return t / n; };
                  return `${n} ${n === 1 ? "soltar" : "gotas"}: cruces promedio {teal:hoop ${fix(avg(0), 2)}} · {coral:needle ${fix(avg(1), 2)}} · {violet:noodle ${fix(avg(2), 2)}}`;
                },
              },
              after: r`El aro **siempre** se cruza exactamente dos veces (tocar una línea solo una vez es infinitamente improbable). La idea de Barbier: el número promedio de cruces es el mismo para **cada** forma de la misma longitud, porque cada pequeño trozo de una curva contribuye con su propia parte, dondequiera que se encuentre. Entonces una aguja o fideo de longitud $\pi$ también cruza 2 veces en promedio, y una aguja de longitud 1 cruza $\frac{2}{\pi}$ veces en promedio: de ahí viene el $\pi$ de Buffon.`,
            },
          ],
          recap: [
            r`La aguja de Buffon (longitud = espaciado) cruza una línea con probabilidad $2/\pi$.`,
            r`La caída de agujas da una estimación de $\pi$.`,
            r`El $\pi$ proviene de promediar todos los ángulos de la aguja.`,
            "Cualquier curva de longitud ℓ tiene un promedio de 2ℓ/(πt) cruces: fideos de Buffon.",
          ],
        },
      ],
    },
    {
      title: "Sorpresas",
      summary: "Baquetas y acordes.",
      lessons: [
        {
          id: 'stick',
          title: "El palo roto",
          summary: "¿Las piezas formarán un triángulo?",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Dos descansos aleatorios",
              body: r`Rompe un palo de longitud 1 en dos puntos aleatorios. Obtienes tres piezas. ¿Cuál es la probabilidad de que puedan formar un triángulo?

Tres longitudes forman un triángulo exactamente cuando **cada una es menor que la suma de las otras dos**. Dado que los tres suman 1, eso significa que cada pieza debe ser más corta que $\frac12$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El espacio de las pausas",
              body: r`Cada punto del cuadrado es un par de posiciones de ruptura $(a, b)$. Arrastra el punto. La región sombreada contiene todos los pares que dan un triángulo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: 0.25, equal: true, maxWidth: 380, axes: { xlabel: 'a', ylabel: 'b' },
                params: { a: { min: 0, max: 1, step: 0.01, value: 0.2, slider: false }, b: { min: 0, max: 1, step: 0.01, value: 0.7, slider: false } },
                points: [{ x: (p) => p.a, y: (p) => p.b, drag: { x: 'a', y: 'b' }, color: 'coral' }],
                extra: ({ plot, s }) => {
                  const tri = (pts) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join(' ') + ' Z', class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 });
                  return [tri([[0, 0.5], [0.5, 0.5], [0.5, 1]]), tri([[0.5, 0], [0.5, 0.5], [1, 0.5]])];
                },
                readout: (p) => {
                  const u = Math.min(p.a, p.b), v = Math.max(p.a, p.b), L = [u, v - u, 1 - v];
                  const ok = L.every((x) => x < 0.5);
                  return `piezas: ${L.map((x) => x.toFixed(2)).join(', ')} → ${ok ? "**triángulo ✓**" : `**sin triángulo** (una pieza mide ½ o más)`}`;
                },
              },
              after: r`La región sombreada son dos triángulos, cada uno con un área $\frac18$. Juntos cubren $\frac14$ de la plaza.`,
            },
            {
              type: 'numeric',
              title: "La respuesta",
              prompt: r`¿Cuál es la probabilidad de que las tres piezas formen un triángulo?`,
              answer: 0.25,
              tol: 0.001,
              wrong: [{ v: 0.5, why: "Mira la imagen: la región sombreada cubre sólo una cuarta parte del cuadrado." }, { v: 1 / 3, tol: 0.001, why: "El área sombreada es 2 × 1/8 = 1/4." }],
              explain: r`$\frac{1}{4}$. La mayoría de las veces, una pieza es al menos la mitad del palo, demasiado larga para cerrar un triángulo. Convertir una pregunta de probabilidad en un área es el truco central de la probabilidad geométrica.`,
            },
            {
              type: 'numeric',
              title: "Una pieza larga",
              prompt: r`¿Cuál es la probabilidad de que una de las tres piezas sea **al menos la mitad** del palo?`,
              answer: 0.75,
              wrong: [{ v: 0.25, why: "Esa es la probabilidad del triángulo. Este es su complemento." }],
              explain: r`$1 - \frac14 = \frac34$. Dos piezas no pueden ser la mitad o más (llenarían todo el palo), por lo que "alguna pieza es demasiado larga" es exactamente el complemento de formar un triángulo.`,
            },
            {
              type: 'numeric',
              title: "La pieza mas corta",
              prompt: r`Un palo de longitud 1 se rompe en dos puntos aleatorios. La longitud esperada de la **más corta** de las tres piezas es $\frac19$. ¿Qué es eso como decimal? (3 decimales).`,
              answer: 1 / 9,
              tol: 0.001,
              explain: r`$\frac19 \approx 0.111$. Las longitudes esperadas de las piezas más cortas, intermedias y largas son $\frac{2}{18}, \frac{5}{18}, \frac{11}{18}$: las roturas aleatorias están lejos de ser iguales.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un solo descanso",
              prompt: r`Ahora rompe un palo en **un** punto uniformemente aleatorio. ¿Cuál es la probabilidad de que el trozo más largo sea al menos el doble de largo que el más corto?`,
              answer: 2 / 3,
              tol: 0.002,
              wrong: [{ v: 0.5, why: r`La pieza más corta debe ser como máximo $\frac13$: eso ocurre cuando la rotura es en el primer o último tercio.` }, { v: 1 / 3, tol: 0.002, why: "Esa es la posibilidad de que la ruptura aterrice en el tercio medio, donde las piezas tienen un tamaño más cercano." }],
              explain: r`La pieza más larga es al menos el doble de la más corta exactamente cuando la más corta es como máximo $\frac13$. Eso sucede si la ruptura aterriza en $[0, \frac13]$ o $[\frac23, 1]$: longitud total $\frac23$. Una pausa significa probabilidad = duración; dos rupturas significaban probabilidad = área.`,
            },
          ],
          recap: [
            "Tres longitudes que suman 1 forman un triángulo cuando cada una es menor que ½.",
            "Representar las dos rupturas como un punto en un cuadrado convierte la probabilidad en área.",
            "La probabilidad es 1/4.",
          ],
        },
        {
          id: 'bertrand',
          title: "La paradoja de Bertrand",
          summary: "¿Qué significa \"aleatorio\"?",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Un acorde aleatorio",
              body: r`Dibuja un triángulo equilátero dentro de un círculo. Elige un acorde del círculo "al azar". ¿Cuál es la probabilidad de que sea más largo que el lado del triángulo? En 1889, Joseph Bertrand propuso tres métodos razonables:

1. **Puntos finales aleatorios**: elija dos puntos aleatorios en el círculo. Probabilidad: $\frac13$.
2. **Radio aleatorio**: elija un radio aleatorio, luego un punto aleatorio a lo largo de él y dibuje la cuerda perpendicular al radio allí. Probabilidad: $\frac12$.
3. **Punto medio aleatorio**: elige un punto aleatorio dentro del círculo como punto medio de la cuerda. Probabilidad: $\frac14$.`,
            },
            {
              type: 'numeric',
              title: "Comprueba el método 1",
              prompt: r`Fija un punto final de la cuerda en un vértice del triángulo. La cuerda es más larga que el lado del triángulo exactamente cuando el otro extremo cae en el arco entre los otros dos vértices del triángulo. Si el segundo punto final es uniformemente aleatorio en el círculo, ¿cuál es la probabilidad?`,
              answer: 1 / 3,
              tol: 0.002,
              wrong: [{ v: 0.5, why: "Los vértices del triángulo dividen el círculo en tres arcos iguales. Sólo uno de ellos funciona." }],
              explain: r`Los tres vértices dividen el círculo en tres arcos iguales, y sólo el arco lejano da una cuerda larga: probabilidad $\frac13$.`,
            },
            {
              type: 'numeric',
              title: "Comprueba el método 3",
              prompt: r`Una cuerda es más larga que el lado del triángulo exactamente cuando su punto medio se encuentra dentro de la mitad del radio del centro. Si el punto medio es uniforme sobre el disco, ¿cuál es la probabilidad de que aterrice dentro del radio $\frac{R}{2}$?`,
              answer: 0.25,
              tol: 0.001,
              wrong: [{ v: 0.5, why: r`La probabilidad es **área**: el disco pequeño tiene un área $\pi (R/2)^2$, una cuarta parte de $\pi R^2$.` }],
              explain: r`$\frac{\pi (R/2)^2}{\pi R^2} = \frac14$. El método 2 da $\frac12$ porque allí la distancia del punto medio desde el centro es uniforme: una relación de **longitud**, no una relación de área.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál es la correcta?",
              prompt: r`Entonces, ¿qué respuesta, $\frac13$, $\frac12$ o $\frac14$, es correcta?`,
              choices: [
                { t: "Cada uno es correcto según su método: “un acorde aleatorio” es ambiguo hasta que dices cómo se elige", ok: true },
                { t: "1/3, porque los puntos finales son los más naturales", why: "Cada método es natural a su manera. La paradoja muestra que la pregunta está incompleta." },
                { t: "Ninguno: la probabilidad no existe", why: "Cada método da una probabilidad perfectamente buena. Simplemente responden preguntas diferentes." },
              ],
              explain: r`"Aleatorio" no es una cosa. Cada probabilidad depende de una forma específica de elección: una **distribución de probabilidad**. La paradoja de Bertrand es una advertencia clásica para definirla cuidadosamente. (Curiosamente, si arrojas pajitas largas a un círculo dibujado en el suelo, la respuesta física es $\frac12$, lo que coincide con el método 2).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tres formas de elegir un acorde",
              body: r`Aquí hay 200 acordes "aleatorios" creados con cada uno de los tres métodos de Bertrand. Cuenta la fracción **más larga** que el lado del triángulo equilátero inscrito ($\sqrt3$ para radio 1).`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.1, xmax: 1.1, ymin: -1.1, ymax: 1.1, grid: false, axes: false, maxWidth: 380,
                params: { m: { min: 0, max: 2, step: 1, value: 0, label: "método", color: 'violet', format: (v) => ["dos puntos finales aleatorios", "punto aleatorio en un radio", "punto medio aleatorio en el disco"][v] } },
                extra: ({ plot, p, s }) => { let a = 214 + p.m * 1000; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; let long = '', short = ''; for (let i = 0; i < 200; i++) { let x1, y1, x2, y2; if (p.m === 0) { const t1 = 2 * Math.PI * u(), t2 = 2 * Math.PI * u(); [x1, y1, x2, y2] = [Math.cos(t1), Math.sin(t1), Math.cos(t2), Math.sin(t2)]; } else { let d, phi; if (p.m === 1) { d = u(); phi = 2 * Math.PI * u(); } else { let mx, my; do { mx = 2 * u() - 1; my = 2 * u() - 1; } while (mx * mx + my * my > 1); d = Math.hypot(mx, my); phi = Math.atan2(my, mx); } const h = Math.sqrt(1 - d * d), cx = d * Math.cos(phi), cy = d * Math.sin(phi); [x1, y1, x2, y2] = [cx - h * Math.sin(phi), cy + h * Math.cos(phi), cx + h * Math.sin(phi), cy - h * Math.cos(phi)]; } const seg = `M${plot.X(x1).toFixed(1)} ${plot.Y(y1).toFixed(1)}L${plot.X(x2).toFixed(1)} ${plot.Y(y2).toFixed(1)}`; if (Math.hypot(x2 - x1, y2 - y1) > Math.sqrt(3)) long += seg; else short += seg; } return [s('path', { d: short, stroke: 'var(--blue)', 'stroke-width': 0.8, opacity: 0.5 }), s('path', { d: long, stroke: 'var(--coral)', 'stroke-width': 1, opacity: 0.8 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 })]; },
                readout: (p) => { let a = 214 + p.m * 1000; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; let n = 0; for (let i = 0; i < 200; i++) { let L; if (p.m === 0) { const t1 = 2 * Math.PI * u(), t2 = 2 * Math.PI * u(); L = 2 * Math.abs(Math.sin((t1 - t2) / 2)); } else if (p.m === 1) { const d = u(); u(); L = 2 * Math.sqrt(1 - d * d); } else { let mx, my; do { mx = 2 * u() - 1; my = 2 * u() - 1; } while (mx * mx + my * my > 1); L = 2 * Math.sqrt(1 - mx * mx - my * my); } if (L > Math.sqrt(3)) n++; } return `más largo que √3 (coral): **${n} de 200** = ${(n / 2).toFixed(0)}% · teoría: ${['1/3', '1/2', '1/4'][p.m]}`; },
              },
              after: r`Los tres métodos dan información sobre $\frac13$, $\frac12$ y $\frac14$: "un acorde aleatorio" no está bien definido hasta que dices **cómo** se elige. Cada método distribuye la probabilidad de manera diferente sobre el disco y puedes ver los diferentes patrones de acordes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Más largo que el radio",
              prompt: r`Cambia la pregunta: ¿cuál es la probabilidad de que una cuerda aleatoria sea más larga que el **radio** $R$ del círculo? Utilice el método del punto medio aleatorio. (Una cuerda es más larga que $R$ exactamente cuando su punto medio está dentro de $\frac{\sqrt3}{2}R$ del centro).`,
              answer: 0.75,
              wrong: [{ v: Math.sqrt(3) / 2, tol: 0.001, why: r`Esa es la respuesta del radio aleatorio, donde la distancia del punto medio es uniforme. Aquí el punto medio es uniforme sobre el disco, así que compare **áreas**.` }, { v: 2 / 3, tol: 0.001, why: "Esa es la respuesta para puntos finales aleatorios. Con un punto medio aleatorio, compara las áreas de dos círculos." }],
              explain: r`El punto medio debe caer en un círculo de radio $\frac{\sqrt3}{2}R$: una fracción de área de $\left(\frac{\sqrt3}{2}\right)^2 = \frac34$. Los otros métodos nuevamente no están de acuerdo: los puntos finales aleatorios dan $\frac23$ y un radio aleatorio da $\frac{\sqrt3}{2} \approx 0.87$. El punto de Bertrand es válido para cualquier pregunta sobre "acordes aleatorios".`,
            },
          ],
          recap: [
            "El problema de cuerdas aleatorias de Bertrand tiene respuestas 1/3, 1/2 y 1/4 según el método.",
            "\"Aleatorio\" necesita una distribución de probabilidad específica.",
            "Las probabilidades geométricas son razones de longitudes, áreas o ángulos.",
          ],
        },
      ],
    },
    {
      title: "Esperando y Encuentro",
      summary: "Probabilidad en el tiempo.",
      lessons: [
        {
          id: 'meeting',
          title: "El problema de la reunión",
          summary: "Horarios de llegada como plaza.",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Dos amigos, una hora",
              body: r`Dos amigos acuerdan encontrarse en una cafetería entre las 12:00 y las 13:00 horas. Cada uno llega a una hora uniformemente aleatoria dentro de esa hora, espera $w$ minutos y se va si el otro no ha llegado.

Trace un tiempo de llegada $x$ al otro lado y el otro $y$ hacia arriba: cada par posible es un punto en un cuadrado $60 \times 60$, todos igualmente probables. Se encuentran cuando $|x - y| \le w$: una **banda** diagonal a través del cuadrado.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Probabilidades pares",
              prompt: r`¿Cuánto tiempo debe esperar cada amigo para tener un **50%** de posibilidades de conocerse? Ajusta el tiempo de espera.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 60, grid: 10, equal: true, maxWidth: 380, axes: { xlabel: "llega amigo 1 (min)", ylabel: "amigo 2" },
                params: { w: { min: 0, max: 40, step: 0.5, value: 10, label: "espera", color: 'teal', format: (v) => `${fix(v, 1)} min` } },
                extra: ({ plot, p, s }) => {
                  const pts = [[0, 0], [p.w, 0], [60, 60 - p.w], [60, 60], [60 - p.w, 60], [0, p.w]];
                  return [
                    s('rect', { x: plot.X(0), y: plot.Y(60), width: plot.X(60) - plot.X(0), height: plot.Y(0) - plot.Y(60), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }),
                    s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join(' ') + ' Z', class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 }),
                  ];
                },
                readout: (p) => r`$P(\text{encuentro}) = 1 - \left(1 - \dfrac{${fix(p.w, 1)}}{60}\right)^2 = ${meetP(p.w).toFixed(3)}$`,
                goal: (p) => Math.abs(meetP(p.w) - 0.5) < 0.005,
                hint: "Los dos triángulos de las esquinas no sombreados deben cubrir juntos la mitad del cuadrado.",
                solution: { w: 17.5 },
              },
              explain: r`Los dos triángulos de las esquinas juntos forman un cuadrado de lado $60 - w$, por lo tanto $P(\text{encuentro}) = 1 - \left(1 - \frac{w}{60}\right)^2$. Configurar esto en $\frac12$ le da a $w = 60\left(1 - \frac{1}{\sqrt2}\right) \approx 17.6$ minutos: mucho menos de media hora.`,
            },
            {
              type: 'numeric',
              title: "Un cuarto de hora",
              prompt: r`Si cada amigo espera 15 minutos, ¿cuál es la probabilidad de que se encuentren? (4 decimales.)`,
              answer: meetP(15),
              tol: 0.0002,
              wrong: [{ v: 0.25, why: r`Área, no longitud: $1 - \left(\frac{45}{60}\right)^2$.` }, { v: 0.5625, tol: 0.0002, why: r`Esa es la oportunidad que **pierden**. Resta de 1.` }],
              explain: r`$1 - \left(\frac34\right)^2 = 1 - \frac{9}{16} = \frac{7}{16} = 0.4375$.`,
            },
            {
              type: 'mcq',
              title: "Paciencia desigual",
              prompt: r`El amigo 1 espera 10 minutos pero el amigo 2 espera 20. ¿Cómo cambia la región de la reunión?`,
              choices: [
                { t: "La banda queda desequilibrada: 10 minutos a un lado de la diagonal, 20 al otro", ok: true },
                { t: "Es lo mismo que ambos esperen 15 minutos.", why: "Los dos triángulos de las esquinas tienen diferentes tamaños, por lo que el área es diferente." },
                { t: "Sólo importa la espera más larga", why: "Cada espera importa para el caso en el que ese amigo llegue primero." },
              ],
              explain: r`Si el amigo 1 llega primero, el amigo 2 debe llegar en 10 minutos; Si el amigo 2 es el primero, el amigo 1 tiene 20 minutos. Los triángulos de las esquinas de los lados 50 y 40 se omiten, por lo que $P = 1 - \frac{50^2 + 40^2}{2 \times 60^2} \approx 0.431$, un poco menos que ambos, esperando 15 minutos.`,
            },
            {
              type: 'numeric',
              title: "Paciencia de diez minutos",
              prompt: r`Dos amigos llegan en momentos aleatorios dentro de una hora y cada uno espera 10 minutos al otro. ¿Cuál es la probabilidad de que se encuentren? (3 decimales).`,
              answer: 1 - Math.pow(5 / 6, 2),
              tol: 0.001,
              explain: r`En el cuadrado unitario de los tiempos de llegada, se pierden entre sí en dos triángulos de esquina con área total $\left(\frac56\right)^2$. Entonces se encuentran con probabilidad $1 - \frac{25}{36} = \frac{11}{36} \approx 0.306$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Visitas superpuestas",
              prompt: r`Dos personas visitan cada una una biblioteca durante 30 minutos, llegan en horarios aleatorios entre las 12:00 y las 13:00 (y se quedan después de las 13:00 si es necesario). ¿Cuál es la probabilidad de que sus visitas se superpongan?`,
              answer: meetP(30),
              tol: 0.001,
              wrong: [{ v: 0.5, why: r`Dos visitas se superponen cuando las llegadas son dentro de los 30 minutos: $1 - \left(\frac{30}{60}\right)^2$.` }],
              explain: r`La superposición significa que las llegadas difieren en menos de 30 minutos, exactamente el problema de la reunión con $w = 30$: $1 - \left(\frac12\right)^2 = \frac34$.`,
            },
          ],
          recap: [
            "Dos tiempos aleatorios forman un punto aleatorio en un cuadrado.",
            r`Esperando $w$ minutos en una hora: $P(\text{encuentro}) = 1 - \left(1 - \frac{w}{60}\right)^2$.`,
            "La probabilidad se convierte en el área de una región del cuadrado.",
          ],
        },
        {
          id: 'waiting',
          title: "La paradoja del tiempo de espera",
          summary: "Por qué el autobús siempre llega tarde",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Autobuses cada 10 minutos",
              body: r`Los autobuses llegan a una parada cada 10 minutos en promedio y tú llegas a una hora aleatoria. Si funcionan como un reloj, la espera media es de 5 minutos.

Pero si los intervalos son desiguales, es **más probable que llegues durante un intervalo largo**, simplemente porque los intervalos largos ocupan más tiempo. La espera promedio para una llegada aleatoria es
$$\frac{\text{media de } (\text{separación}^2)}{2 \times \text{separación media}}$$
que siempre es al menos la mitad de la brecha promedio.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Autobuses agrupados",
              prompt: r`Los autobuses vienen en pares: un intervalo de $g$ minutos, luego $20 - g$ minutos, repitiendo (todavía un autobús cada 10 minutos en promedio). Encuentra el desfase que hace que el promedio espere 6,25 minutos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: -1, ymax: 2, grid: false, axes: false, height: 150,
                params: { g: { min: 1, max: 10, step: 0.5, value: 10, label: "espacio corto $g$", color: 'violet', format: (v) => `${fix(v, 1)} min` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('line', { x1: plot.X(0), x2: plot.X(60), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  let t = 0, k = 0;
                  while (t <= 60) {
                    const next = t + (k % 2 ? 20 - p.g : p.g);
                    if (k % 2 && next <= 60) els.push(s('rect', { x: plot.X(t), y: plot.Y(0.6), width: plot.X(next) - plot.X(t), height: plot.Y(0) - plot.Y(0.6), class: 'fl-coral-soft' }));
                    els.push(s('rect', { x: plot.X(t) - 7, y: plot.Y(0) - 22, width: 14, height: 16, rx: 3, class: 'fl-blue' }));
                    t = next; k++;
                  }
                  els.push(s('text', { x: plot.X(30), y: plot.Y(-0.7), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "tiempo (minutos) → espacios largos sombreados" }));
                  return els;
                },
                readout: (p) => r`espera promedio $= \dfrac{${fix(p.g, 1)}^2 + ${fix(20 - p.g, 1)}^2}{2 \times 20} = ${avgWait(p.g).toFixed(2)}$ min`,
                goal: (p) => Math.abs(avgWait(p.g) - 6.25) < 0.01,
                hint: r`Resuelve $g^2 + (20 - g)^2 = 250$.`,
                solution: { g: 5 },
              },
              explain: r`$g = 5$: intervalos de 5 y 15 minutos. Caes en un intervalo de 15 minutos el 75% de las veces, esperando allí una media de 7,5 minutos y sólo 2,5 minutos en los intervalos cortos: $0.75 \times 7.5 + 0.25 \times 2.5 = 6.25$. Los autobuses reales se agrupan así porque un autobús que llega tarde recoge pasajeros adicionales y se queda aún más atrás.`,
            },
            {
              type: 'numeric',
              title: "Autobuses completamente aleatorios",
              prompt: r`Si los autobuses llegan completamente al azar (un proceso de Poisson) a una velocidad promedio de uno cada 10 minutos, los espacios tienen un promedio de 10 y el promedio de espacios² es 200. ¿Cuál es la espera promedio?`,
              unit: "mín.",
              answer: 10,
              wrong: [{ v: 5, why: r`Eso es para autobuses espaciados uniformemente. Utilice $\frac{200}{2 \times 10}$.` }],
              explain: r`Minutos $\frac{200}{2 \times 10} = 10$: la brecha promedio completa. Esta es la famosa **paradoja del tiempo de espera**: las llegadas aleatorias son "sin memoria", por lo que no importa cuánto tiempo hace que salió el último autobús.`,
            },
            {
              type: 'mcq',
              title: "Gimnasios ocupados y vuelos llenos",
              prompt: r`La asistencia promedio a un gimnasio es baja, pero siempre que vas parece estar lleno. ¿Qué explicación se ajusta a la misma paradoja?`,
              choices: [
                { t: "Es más probable que esté allí en las horas punta, porque es cuando la mayoría de la gente (incluido usted) va.", ok: true },
                { t: "El gimnasio miente sobre sus números", why: "No es necesario mentir: el muestreo por visitante en lugar de por hora infla lo que ves." },
                { t: "pura mala suerte", why: "Es sistemático: las horas punta son, por definición, cuando están presentes la mayoría de los visitantes." },
              ],
              explain: r`Esta es la **paradoja de la inspección**: cuando muestras algo experimentándolo, los casos más grandes o más largos están sobrerrepresentados. La mayoría de los pasajeros viajan en vuelos completos, la mayoría de los estudiantes están en clases numerosas y el espacio entre los autobuses en los que aterrizas tiende a ser largo.`,
            },
            {
              type: 'numeric',
              title: "Mal agrupado",
              prompt: r`En una ruta muy transitada, los autobuses se han agrupado mucho: llegan alternativamente con 2 y 18 minutos de diferencia (todavía con una media de 10 minutos). Al llegar en un momento aleatorio, su espera esperada es $\frac{E[G^2]}{2E[G]}$, donde $G$ es la brecha. ¿Qué es, en minutos?`,
              unit: "mín.",
              answer: 8.2,
              tol: 0.01,
              wrong: [{ v: 5, why: r`Eso es para autobuses espaciados uniformemente. Aquí $E[G^2] = \frac{2^2 + 18^2}{2} = 164$.` }],
              explain: r`$E[G^2] = \frac{4 + 324}{2} = 164$ y $E[G] = 10$, por lo que la espera es de $\frac{164}{20} = 8.2$ minutos, mucho más que los 5 minutos para autobuses espaciados uniformemente. Tienes 9 veces más probabilidades de llegar durante el intervalo de 18 minutos que durante el de 2 minutos, razón por la cual las compañías de autobuses trabajan arduamente para evitar que los autobuses se aglomeren.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tamaños de clase",
              prompt: r`Una escuela tiene dos clases: una de 10 estudiantes y otra de 90. El tamaño promedio de una clase es 50. Si le preguntas a cada **estudiante** qué tamaño tiene su clase y promedias las respuestas, ¿qué obtienes?`,
              answer: 82,
              wrong: [{ v: 50, why: "Eso es un promedio de clases. Cada alumno informa su propia clase y 90 de ellos están en la grande." }],
              explain: r`$\frac{10 \times 10 + 90 \times 90}{100} = \frac{100 + 8100}{100} = 82$. Las universidades pueden anunciar sinceramente un "tamaño promedio de clase" pequeño, mientras que la mayoría de los estudiantes asisten a conferencias numerosas.`,
            },
          ],
          recap: [
            r`Espera promedio $= \frac{\text{media}(\text{separación}^2)}{2 \times \text{separación media}}$, al menos la mitad de la brecha promedio.`,
            "Los huecos desiguales o aleatorios hacen que las esperas sean más largas: tiendes a aterrizar en huecos largos.",
            "La paradoja de la inspección: el muestreo basado en la experiencia sobrerrepresenta los casos grandes.",
          ],
        },
        {
          id: 'acute',
          title: "Triángulos aleatorios",
          summary: "¿Con qué frecuencia es agudo un triángulo?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Tres puntos en un círculo",
              body: r`Elige tres puntos al azar en un círculo y únelos formando un triángulo. ¿Es más probable que sea **agudo** (todos los ángulos menores de 90°) u **obtuso**?

Un dato clave de la geometría del círculo: el triángulo es agudo exactamente cuando **contiene el centro** del círculo. Si el centro está fuera, un ángulo es obtuso; si el centro está en un lado, ese lado es un diámetro y el ángulo opuesto mide exactamente 90°.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hacer un ángulo recto",
              prompt: r`Mueve los tres puntos alrededor del círculo. Colóquelos de modo que el triángulo tenga un **ángulo recto** (dentro de medio grado).`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 340, pad: 6,
                params: { a: { min: 0, max: 360, step: 0.5, value: 20, label: "punto A", color: 'coral', format: (v) => `${fix(v, 1)}°` }, b: { min: 0, max: 360, step: 0.5, value: 140, label: "punto B", color: 'blue', format: (v) => `${fix(v, 1)}°` }, c: { min: 0, max: 360, step: 0.5, value: 250, label: "punto C", color: 'teal', format: (v) => `${fix(v, 1)}°` } },
                extra: ({ plot, p, s }) => { const P = [p.a, p.b, p.c].map((d) => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)]), ang = (i) => { const [A, B, C] = [P[i], P[(i + 1) % 3], P[(i + 2) % 3]], u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]]; return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1)) * 180) / Math.PI; }, mx = Math.max(ang(0), ang(1), ang(2)); return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }), s('path', { d: P.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: mx > 90.5 ? 'fl-coral-soft' : mx < 89.5 ? 'fl-teal-soft' : 'fl-amber-soft', stroke: 'var(--ink-2)', 'stroke-width': 2 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 4, class: 'fl-ink' }), ...P.map(([x, y], i) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 7, class: ['fl-coral', 'fl-blue', 'fl-teal'][i] }))]; },
                readout: (p) => { const P = [p.a, p.b, p.c].map((d) => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)]), ang = (i) => { const [A, B, C] = [P[i], P[(i + 1) % 3], P[(i + 2) % 3]], u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]]; return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1)) * 180) / Math.PI; }, A = [ang(0), ang(1), ang(2)], mx = Math.max(...A); return `ángulos ${A.map((x) => x.toFixed(1) + '°').join(', ')} · **${mx > 90.5 ? "obtuso" : mx < 89.5 ? "agudo" : 'right-angled'}**`; },
                goal: (p) => { const P = [p.a, p.b, p.c].map((d) => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)]); let mx = 0; for (let i = 0; i < 3; i++) { const [A, B, C] = [P[i], P[(i + 1) % 3], P[(i + 2) % 3]], u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]]; const n = Math.hypot(...u) * Math.hypot(...v); if (n > 1e-6) mx = Math.max(mx, (Math.acos((u[0] * v[0] + u[1] * v[1]) / n) * 180) / Math.PI); } return Math.abs(mx - 90) < 0.5; },
                hint: "Coloque dos de los puntos exactamente opuestos entre sí, separados 180°.",
                solution: { a: 20, b: 200, c: 250 },
              },
              explain: r`Siempre que dos puntos son diametralmente opuestos, el ángulo en el tercer punto es de 90° (teorema de Tales). Observa cuánto más fácil es hacer un triángulo obtuso (coral) que uno agudo (verde azulado).`,
            },
            {
              type: 'mcq',
              title: "La prueba del semicírculo",
              prompt: r`El triángulo no logra contener el centro exactamente cuando los tres puntos se encuentran en algún **semicírculo**. ¿Por qué eso hace que los triángulos obtusos sean más comunes?`,
              choices: [
                { t: "Por lo general, tres puntos aleatorios caben dentro de aproximadamente la mitad del círculo.", ok: true },
                { t: "Los ángulos obtusos son más grandes, por lo que hay más espacio para ellos.", why: "El tamaño del ángulo no es la razón. Es la frecuencia con la que tres puntos se amontonan en la mitad del círculo." },
                { t: "No es así: agudo y obtuso son igualmente probables", why: "Intenta contar: la probabilidad de que los tres se encuentren en un semicírculo es 3/4." },
              ],
              explain: r`Arreglar el primer punto. Cada punto tiene un semicírculo que comienza en él y va en el sentido de las agujas del reloj; los tres se encuentran en un semicírculo exactamente cuando todos caben en el semicírculo que comienza en uno de ellos. Cada uno de estos tres eventos tiene probabilidad $\left(\frac12\right)^2 = \frac14$ y no pueden ocurrir juntos, por lo que el total es $\frac34$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cuéntalos",
              body: r`Deje que la computadora escoja triángulos aleatorios inscritos en un círculo y cuente cuántos son agudos.`,
              widget: {
                kind: 'sampler', outcomes: ["agudo", "obtuso"], probs: [0.25, 0.75],
                trial: () => { const t = [Math.random(), Math.random(), Math.random()].sort((x, y) => x - y), gaps = [t[1] - t[0], t[2] - t[1], 1 - t[2] + t[0]]; return Math.max(...gaps) < 0.5 ? 0 : 1; },
                batches: [1, 10, 100, 1000], oneLabel: "elegir", color: 'teal', ymax: 1,
              },
              after: r`La proporción aguda se sitúa cerca de $\frac14$: tres de cada cuatro triángulos inscritos al azar son obtusos.`,
            },
            {
              type: 'numeric',
              title: "La respuesta",
              prompt: r`Dado que los tres puntos se encuentran en un semicírculo con probabilidad $\frac34$, ¿cuál es la probabilidad de que un triángulo inscrito aleatorio sea agudo?`,
              answer: 0.25,
              tol: 0.001,
              explain: r`$1 - \frac34 = \frac14$. Los triángulos rectángulos tienen probabilidad cero (los puntos tendrían que ser exactamente opuestos), por lo que el resto son obtusos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cuatro puntos",
              prompt: r`El mismo argumento funciona para cualquier número de puntos: $n$ puntos aleatorios en un círculo se encuentran todos en algún semicírculo con probabilidad $\frac{n}{2^{n-1}}$. ¿Cuál es esa probabilidad para **cuatro** puntos?`,
              answer: 0.5,
              tol: 0.001,
              wrong: [{ v: 0.25, why: r`$\frac{4}{2^3} = \frac48$.` }],
              explain: r`$\frac{4}{2^3} = \frac12$. Cada uno de los 4 puntos puede ser el "primero" de un semicírculo en el sentido de las agujas del reloj que contiene a los demás, con probabilidad $\left(\frac12\right)^3$ cada uno. Entonces un cuadrilátero aleatorio contiene el centro sólo la mitad del tiempo.`,
            },
          ],
          recap: [
            "Un triángulo inscrito es agudo exactamente cuando contiene el centro.",
            "Tres puntos aleatorios se encuentran en un semicírculo con probabilidad de 3/4.",
            "Entonces sólo 1 de cada 4 triángulos inscritos al azar es agudo.",
          ],
        },
      ],
    },
  ],
};
