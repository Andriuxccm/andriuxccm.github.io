import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;
const G = 9.8, XEND = Math.PI, YEND = -2;

// cycloid (rolling-circle radius 1) through (0,0) and (π, −2): y as a function of x
const cyc = (x) => {
  let lo = 0, hi = Math.PI;
  for (let k = 0; k < 50; k++) {
    const m = (lo + hi) / 2;
    if (m - Math.sin(m) < x) lo = m;
    else hi = m;
  }
  const t = (lo + hi) / 2;
  return -(1 - Math.cos(t));
};
const line = (x) => (YEND * x) / XEND;
const blend = (s) => (x) => (1 - s) * line(x) + s * cyc(x);
const timeCache = new Map();
function descent(s) {
  if (timeCache.has(s)) return timeCache.get(s);
  const f = blend(s), n = 3000;
  let T = 0, px = 0, py = 0;
  for (let i = 1; i <= n; i++) {
    const u = i / n, x = XEND * u ** 3, y = f(x);
    const um = (i - 0.5) / n, ym = -f(XEND * um ** 3);
    if (ym > 0) T += Math.hypot(x - px, y - py) / Math.sqrt(2 * G * ym);
    px = x;
    py = y;
  }
  timeCache.set(s, T);
  return T;
}

// Reuleaux triangle of width 1, rotated by th: boundary points, shifted so its lowest point is at y = 0
function reuleaux(th) {
  const V = [0, 1, 2].map((k) => { const a = th + Math.PI / 2 + (2 * Math.PI * k) / 3; return [Math.cos(a) / Math.sqrt(3), Math.sin(a) / Math.sqrt(3)]; });
  const pts = [];
  for (let k = 0; k < 3; k++) {
    const c = V[k], a0 = Math.atan2(V[(k + 1) % 3][1] - c[1], V[(k + 1) % 3][0] - c[0]);
    for (let i = 0; i <= 40; i++) { const a = a0 + (Math.PI / 3) * (i / 40); pts.push([c[0] + Math.cos(a), c[1] + Math.sin(a)]); }
  }
  const lo = Math.min(...pts.map((q) => q[1])), hi = Math.max(...pts.map((q) => q[1]));
  return { pts: pts.map(([x, y]) => [x, y - lo]), width: hi - lo, centre: -lo };
}
const ngonArea = (n, P) => (P * P) / (4 * n * Math.tan(Math.PI / n));

// square of side 2 (axle at height 0); road made of arches y = −cosh(x − centre), each 2·asinh(1) wide
const SQW_A = Math.asinh(1);
const sqwRoad = (x) => { const X = ((((x + SQW_A) % (2 * SQW_A)) + 2 * SQW_A) % (2 * SQW_A)) - SQW_A; return -Math.cosh(X); };
// over arch n the wheel turns by −atan(sinh X), and by a further quarter turn per arch already passed
const sqwAngle = (x) => { const n = Math.floor((x + SQW_A) / (2 * SQW_A)), X = x - 2 * SQW_A * n; return -Math.atan(Math.sinh(X)) - (n * Math.PI) / 2; };

export default {
  id: 'curves',
  subject: 'math',
  title: "Curvas célebres",
  level: "Avanzado",
  cover: 'curves',
  tagline: "El tobogán más rápido, la rueda rodante, la cadena colgante, películas de jabón y formas de ancho constante.",
  description: r`¿Qué tobogán lleva la pelota al fondo más rápido? ¿Qué forma tiene una cadena colgante? ¿Por qué las pompas de jabón se encuentran a 120°? Conozca la cicloide, la catenaria, superficies mínimas y formas de ancho constante, y descubra por qué el círculo encierra la mayor área: curvas que la naturaleza y los matemáticos encontraron al preguntar qué es "mejor".`,
  prereq: "Cálculo: integrales",
  chapters: [
    {
      title: "El camino más rápido",
      summary: "Braquistocrona y cicloide.",
      lessons: [
        {
          id: 'brachistochrone',
          title: "La braquistocrona",
          summary: "Lo más corto no es lo más rápido",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Un desafío de 1696",
              body: r`Johann Bernoulli desafió a los matemáticos europeos: una cuenta se desliza sin fricción desde el punto $A$ hasta un punto inferior $B$ (no directamente debajo de él). **¿Qué forma de cable llega allí en el menor tiempo?** Esta curva es la **braquistocrona** (en griego, "tiempo más corto").

La línea recta es el camino **más corto**. ¿Pero es el **más rápido**?`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Corre la cuenta",
              prompt: r`El control deslizante transforma el cable desde una línea recta (0) a través de otras curvas. Encuentra la forma que proporciona el tiempo de descenso **más corto**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 3.5, ymin: -2.9, ymax: 0.4, grid: 1, axes: false, maxWidth: 560,
                params: { s: { min: 0, max: 2, step: 0.1, value: 0, label: "forma", color: 'violet', format: (v) => v.toFixed(1) } },
                curves: [
                  { f: (x) => (x >= 0 && x <= XEND ? line(x) : NaN), color: 'ink', dash: true },
                  { f: (x, p) => (x >= 0 && x <= XEND ? blend(p.s)(x) : NaN), color: 'violet', width: 4 },
                ],
                extra: ({ plot, s }) => [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 8, class: 'fl-coral' }), s('circle', { cx: plot.X(XEND), cy: plot.Y(YEND), r: 8, class: 'fl-teal' }), s('text', { x: plot.X(0) - 12, y: plot.Y(0) + 6, 'text-anchor': 'end', style: 'font-weight:700', text: 'A' }), s('text', { x: plot.X(XEND) + 14, y: plot.Y(YEND) + 6, style: 'font-weight:700', text: 'B' })],
                readout: (p) => r`tiempo de descenso: **${descent(p.s).toFixed(4)} s** $\;$ (en línea recta: ${descent(0).toFixed(4)} s)`,
                goal: (p) => Math.abs(p.s - 1) < 1e-9,
                hint: "Vaya empinado temprano para ganar velocidad, pero no tanto como para que el camino se alargue mucho.",
                solution: { s: 1 },
              },
              explain: r`La forma más rápida está en **1,0**: una **cicloide**, que tarda aproximadamente 1,0035 s frente a 1,19 s para la línea recta. Una caída pronunciada al principio aumenta la velocidad al principio, lo que compensa con creces el camino más largo. Dóblalo aún más y la longitud extra empieza a costar demasiado. Newton, Leibniz y los hermanos Bernoulli resolvieron el problema lanzando el **cálculo de variaciones**: encontrar la mejor **función**, no sólo el mejor número.`,
            },
            {
              type: 'mcq',
              title: "¿Cuesta abajo y luego cuesta arriba?",
              prompt: r`Supongamos que $B$ está muy al lado de $A$ pero solo un poco más abajo. ¿Podría el cable más rápido sumergirse **por debajo** de $B$ y luego volver a subir hasta él?`,
              choices: [
                { t: "Sí: sumergirse profundamente genera tanta velocidad que vale la pena volver a subir al final.", ok: true },
                { t: "No: bajar de B nunca puede ayudar", why: "La velocidad depende de qué tan lejos hayas caído. Una inmersión profunda hace que el largo viaje horizontal sea mucho más rápido." },
                { t: "No: la cuenta se detendría antes de llegar a B", why: "Sin fricción, la cuenta tiene suficiente energía para volver a subir a cualquier punto inferior a A." },
              ],
              explain: r`Cuando $B$ está muy lejos horizontalmente, el arco cicloide a través de $A$ y $B$ desciende por debajo de $B$ y vuelve a subir hasta él. La velocidad proviene de la altura perdida, y una caída profunda hace que el largo tramo medio sea lo suficientemente rápido como para compensar la subida. La intuición sobre lo "más corto" es una mala guía para lo "más rápido".`,
            },
            {
              type: 'numeric',
              title: "Por una cicloide",
              prompt: r`Una cuenta se desliza sin fricción desde la parte superior de una cicloide generada por un círculo de radio $R$. Llega al fondo en el tiempo $\pi\sqrt{R/g}$, donde quiera que empiece. Para $R = 1$ m, ¿cuánto tiempo lleva? (2 decimales.)`,
              unit: 's',
              answer: Math.PI * Math.sqrt(1 / 9.81),
              tol: 0.01,
              explain: r`$\pi\sqrt{\frac{1}{9.81}} \approx 1.00$ s, lo mismo desde cualquier punto de partida: la cicloide también es una **tautocrona**. Huygens utilizó esto para diseñar relojes de péndulo cuyo periodo no dependía de la oscilación.`,
            },
            {
              type: 'numeric',
              title: "Velocidad en el fondo",
              prompt: r`Una cuenta se desliza sin fricción por cualquier curva que desciende 10 m. Cualquiera que sea la forma, la conservación de energía fija su velocidad en la parte inferior: $v = \sqrt{2gh}$. ¿Cuánto es, en m/s? (1 decimal).`,
              unit: 'm/s',
              answer: Math.sqrt(2 * 9.8 * 10),
              tol: 0.1,
              explain: r`$\sqrt{196} = 14$ m/s, para cada trayecto. La braquistócrona no gana por llegar más rápido; gana al acelerar **temprano** y caer abruptamente al principio.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La luz también lo hace",
              prompt: r`La propia solución de Johann Bernoulli comparó la perla con un rayo de luz que atraviesa capas de vidrio cuya velocidad aumenta hacia abajo. ¿Por qué funciona esa analogía?`,
              choices: [
                { t: "La luz sigue el camino del menor tiempo (principio de Fermat), doblándose a medida que cambia su velocidad, del mismo modo que la velocidad de la perla aumenta a medida que cae.", ok: true },
                { t: "La luz y las cuentas caen bajo la gravedad al mismo ritmo.", why: "La analogía no se trata de que la gravedad actúe sobre la luz. Se trata de elegir el camino más rápido cuando la velocidad varía con la profundidad." },
                { t: "Porque la luz viaja en línea recta.", why: "En capas de velocidad cambiante, la luz se curva. Esa flexión es la clave." },
              ],
              explain: r`Según el **principio de Fermat**, la luz toma el camino más rápido y se refracta según la ley de Snell en cada capa. Con una velocidad que crece como $\sqrt{2gy}$ (exactamente la velocidad de la perla después de caer desde la altura $y$), el camino de luz más rápido resulta ser una cicloide. ¡Un bonito puente entre óptica y mecánica!`,
            },
          ],
          recap: [
            "La braquistócrona es la curva de descenso más rápido sin fricción.",
            "Es una cicloide, no una línea recta.",
            "Su descubrimiento impulsó el cálculo de variaciones.",
          ],
        },
        {
          id: 'cycloid',
          title: "La rueda rodante",
          summary: "La cicloide y la tautocrona",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un punto en un círculo rodante.",
              body: r`Una **cicloide** es el camino que sigue un punto en el borde de una rueda que rueda en línea recta. Haz rodar la rueda.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 13, ymin: -0.3, ymax: 2.6, grid: false, axes: false, maxWidth: 620,
                params: { t: { min: 0, max: 12.56, step: 0.04, value: 2, label: "rodar", color: 'blue', format: (v) => `${Math.round((v * 180) / Math.PI)}°` } },
                curves: [{ param: { x: (u) => u - Math.sin(u), y: (u) => 1 - Math.cos(u), t0: 0, t1: (p) => p.t }, color: 'coral', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const cx = p.t, px = p.t - Math.sin(p.t), py = 1 - Math.cos(p.t);
                  return [
                    s('line', { x1: plot.X(-0.5), x2: plot.X(13), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('circle', { cx: plot.X(cx), cy: plot.Y(1), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(cx), y1: plot.Y(1), x2: plot.X(px), y2: plot.Y(py), stroke: 'var(--blue)', 'stroke-width': 2 }),
                    s('circle', { cx: plot.X(px), cy: plot.Y(py), r: 7, class: 'fl-coral' }),
                  ];
                },
                readout: () => r`$x = r(\theta - \sin\theta)$, $\;y = r(1 - \cos\theta)$`,
              },
              after: r`Cada arco se traza durante un giro completo de la rueda. Dale la vuelta y obtendrás la braquistócrona.`,
            },
            {
              type: 'numeric',
              title: "Longitud de un arco",
              prompt: r`En 1658, Christopher Wren demostró que el arco de una cicloide tiene exactamente 4 veces el **diámetro** de la rueda. Para una rueda de 1 m de radio, ¿cuánto mide un arco?`,
              unit: 'm',
              answer: 8,
              wrong: [{ v: 4, why: "Cuatro veces el diámetro y el diámetro es de 2 m." }, { v: 6.28, tol: 0.01, why: r`Esa es la circunferencia de la rueda, $2\pi r$. El arco es más largo: $4 \times 2r$.` }],
              explain: r`$4 \times 2 = 8$ m, un poco más que la circunferencia ($2\pi \approx 6.28$ m) que rueda por el suelo. Una sorprendente respuesta de número entero, sin $\pi$ a la vista.`,
            },
            {
              type: 'numeric',
              title: "Área debajo del arco",
              prompt: r`Galileo intentó encontrar el área bajo un arco de una cicloide cortando la forma de metal y pesándola. Gilles de Roberval demostró en 1634 que es un múltiplo exacto del área del círculo rodante. ¿Cuántas veces es el área del círculo?`,
              answer: 3,
              wrong: [{ v: Math.PI, tol: 0.01, why: "Es un número entero exacto de círculos: el π ya está en el área del círculo." }, { v: 2, why: "Un poco más: el arco tiene 2r de alto y 2πr de ancho, encerrando 3πr²." }, { v: 4, why: "El arco tiene 4 diámetros de largo, pero su área es de 3 círculos." }],
              explain: r`El área es $3\pi r^2$, exactamente tres veces la rueda. (Según se informa, el peso de Galileo dio un poco menos de 3, y sospechaba que la respuesta podría no ser una proporción simple).`,
            },
            {
              type: 'numeric',
              title: "La paradoja de la rotación de monedas",
              prompt: r`Haga rodar una moneda alrededor del borde de una moneda idéntica, sin deslizarse, hasta que regrese a su lugar inicial. ¿Cuántas vueltas completas da la moneda que rueda?`,
              answer: 2,
              wrong: [{ v: 1, why: "La distancia rodada equivale a una circunferencia, pero rodear la otra moneda añade una vuelta extra. ¡Pruébalo con dos monedas reales!" }],
              explain: r`Dos vueltas, aunque rueda solo a lo largo de una circunferencia del borde. Dar una vuelta alrededor de la otra moneda añade una vuelta completa propia, como lo hace la Luna al girar alrededor de la Tierra. El camino trazado por un punto en la moneda que rueda es un **cardioide** en forma de corazón, primo de la cicloide.`,
            },
            {
              type: 'numeric',
              title: "La parte superior de la rueda",
              prompt: r`Una rueda rueda sin patinar a una velocidad $v$. El punto que toca el suelo está momentáneamente en reposo. ¿Cuántas veces $v$ es la velocidad del punto en la parte superior de la rueda?`,
              hint: r`La peonza avanza con la rueda (velocidad $v$) y también es arrastrada por el giro, que en la llanta es tan rápido como rueda la rueda (nuevamente $v$).`,
              answer: 2,
              explain: r`La parte superior se mueve en $2v$: el movimiento hacia adelante de la rueda más su giro se suman allí y se cancelan en la parte inferior. Es por eso que la parte superior de una rueda de bicicleta en movimiento parece borrosa mientras que los radios inferiores se ven nítidos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La tautocrona",
              prompt: r`Suelte cuentas a diferentes alturas en el mismo cable cicloide invertido. ¿Cuál llega primero al fondo?`,
              choices: [
                { t: "Todos llegan exactamente al mismo tiempo.", ok: true },
                { t: "El lanzado más alto", why: "Se mueve más rápido, pero también le queda más camino por recorrer, y en una cicloide los dos efectos se cancelan exactamente." },
                { t: "El que se lanzó más bajo", why: "Tiene menos distancia, pero también se mueve más lentamente. En una cicloide, estos se equilibran perfectamente." },
              ],
              explain: r`La cicloide es también la **tautocrona** (curva "al mismo tiempo"): desde cualquier punto de ella, el tiempo de descenso hasta el fondo es idéntico, $\pi\sqrt{r/g}$. Christiaan Huygens lo descubrió en 1659 y lo utilizó para diseñar relojes de péndulo cuyo periodo no depende del tamaño de la oscilación.`,
            },
            { /*anim:curves*/
              type: 'explain',
              kicker: "Explora",
              title: "Cuatro cuentas, un acabado",
              body: r`Cuatro cuentas se deslizan sin fricción sobre una cicloide invertida, la curva trazada por una rueda de 1 m de radio. Se lanzan juntos desde diferentes alturas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -0.35, ymax: 2.3, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 0.8, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  // bowl: x = φ + sin φ, y = 1 - cos φ, with arc length s = 4 sin(φ/2) from the bottom; on it, s(t) = s0 cos(ωt)
                  const pt = (ph) => [ph + Math.sin(ph), 1 - Math.cos(ph)], els = [], curve = [];
                  for (let i = 0; i <= 120; i++) { const [x, y] = pt(-Math.PI + (2 * Math.PI * i) / 120); curve.push(`${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`); }
                  els.push(s('path', { d: curve.join(''), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 3, 'stroke-linecap': 'round' }));
                  [[-2.9, 'blue'], [-2.1, 'coral'], [-1.3, 'teal'], [-0.55, 'violet']].forEach(([ph0, col], idx) => {
                    const s0 = 4 * Math.sin(ph0 / 2), ph = 2 * Math.asin((s0 * Math.cos(p.t)) / 4), [x0, y0] = pt(ph0), [x, y] = pt(ph);
                    els.push(s('circle', { cx: plot.X(x0), cy: plot.Y(y0), r: 7, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }));
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 11 - 2 * idx, class: `fl-${col}` })); // shrinking sizes, so all four show when they meet
                  });
                  return els;
                },
                readout: (p) => { const T = p.t / Math.sqrt(9.8 / 4); return Math.abs(Math.cos(p.t)) < 0.04 ? `${fix(T, 2)} s · **los cuatro en la parte inferior juntos**` : `${fix(T, 2)} desde su lanzamiento`; },
              },
              after: r`Todos llegan al fondo en el mismo momento, aproximadamente 1,00 s después de la liberación, sea cual sea la altura desde la que comenzaron: la cicloide es la curva **tautocrona** ("mismo tiempo"). Una cuenta que comienza más arriba tiene más camino por recorrer, pero la curva es más pronunciada allí, por lo que se acelera más y los dos efectos se cancelan exactamente. A lo largo de la curva, la distancia de la cuenta desde el fondo obedece a la misma ecuación que un resorte, por lo que el tiempo es el mismo para cada movimiento. En 1673, Christiaan Huygens utilizó esto para diseñar un reloj de péndulo cuyo período no dependía del tamaño de su oscilación.`,
            },
          ],
          recap: [
            "Una cicloide se traza mediante un punto en una rueda que gira.",
            "Un arco tiene 8 veces el radio de largo.",
            "También es la tautocrona: tiempos de descenso iguales desde cualquier inicio.",
          ],
        },
      ],
    },
    {
      title: "Los optimizadores de la naturaleza",
      summary: "Cadenas y películas de jabón.",
      lessons: [
        {
          id: 'catenary',
          title: "La cadena colgante",
          summary: "Catenaria, no parábola",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Cadena o parábola?",
              body: r`Una cadena que cuelga libremente entre dos soportes se hunde formando una curva. Galileo supuso que era una **parábola**. En 1691, Leibniz, Huygens y Johann Bernoulli demostraron que en realidad es una **catenaria**:
$$y = a\cosh\frac{x}{a} = \frac{a}{2}\left(e^{x/a} + e^{-x/a}\right)$$
Compáralo con la parábola que pasa por los mismos tres puntos. Cambia la fuerza con la que se tira de la cadena.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.3, xmax: 3.3, ymin: -0.3, ymax: 3.6, grid: 1, axes: false, maxWidth: 520,
                params: { a: { min: 0.8, max: 3, step: 0.1, value: 1.2, label: "tensión una", color: 'blue', format: (v) => v.toFixed(1) } },
                curves: [
                  { f: (x, p) => (Math.abs(x) <= 3 ? p.a * Math.cosh(x / p.a) - p.a + 0.2 : NaN), color: 'ink', width: 4 },
                  { f: (x, p) => { const top = p.a * Math.cosh(3 / p.a) - p.a; return Math.abs(x) <= 3 ? (top * x * x) / 9 + 0.2 : NaN; }, color: 'coral', dash: true },
                ],
                readout: () => "negro: catenaria (cadena real) · coral discontinuo: parábola que pasa por los mismos extremos y el punto más bajo",
              },
              after: r`Están cerca para una cadena tensa ($a$ grande), pero una cadena floja difiere claramente: la catenaria es más plana en la parte inferior y más empinada cerca de los soportes. El propio peso de una cadena se distribuye uniformemente a lo largo de su **longitud**. En cambio, aparece una parábola cuando la carga se distribuye uniformemente **horizontalmente**, como los cables de un puente colgante que transporta una carretera nivelada.`,
            },
            {
              type: 'interactive',
              title: "Establecer el hundimiento",
              body: r`Una cadena cuelga entre dos postes separados 4 m y a la misma altura. Su forma es $y = a\cosh\frac{x}{a}$ para $-2 \le x \le 2$, y su hundimiento es la caída desde los postes hasta el punto más bajo, $a\left(\cosh\frac2a - 1\right)$. Ajusta $a$ para que la cadena se hunda exactamente **1 m**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.6, xmax: 2.6, ymin: -2.3, ymax: 0.5, grid: false, axes: false, maxWidth: 480,
                params: { a: { min: 0.8, max: 5, step: 0.01, value: 3, label: 'a', color: 'blue', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x, p) => (Math.abs(x) <= 2 ? p.a * (Math.cosh(x / p.a) - Math.cosh(2 / p.a)) : NaN), color: 'ink', width: 4 }, { f: () => -1, color: 'coral', dash: true }],
                extra: ({ plot, s }) => [-2, 2].map((x) => s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(0.3), y2: plot.Y(-2.3), stroke: 'var(--ink-3)', 'stroke-width': 6 })),
                readout: (p) => `Sag: **${(p.a * (Math.cosh(2 / p.a) - 1)).toFixed(3)} m** · longitud de cadena ${(2 * p.a * Math.sinh(2 / p.a)).toFixed(3)} m`,
                goal: (p) => Math.abs(p.a * (Math.cosh(2 / p.a) - 1) - 1) < 0.02,
                hint: "Una a más pequeña significa una cadena más floja con un hundimiento mayor.",
                solution: { a: 2.15 },
              },
              explain: r`$a \approx 2.15$ ofrece un hundimiento de 1 m, con una cadena de aproximadamente 4,6 m de largo, sólo un 15 % más larga que el espacio. Los ingenieros necesitan exactamente este tipo de cálculo para las líneas eléctricas, que deben combarse lo suficiente como para no romperse en climas fríos (cuando el cable se encoge), pero no tanto como para tocar los árboles en verano.`,
            },
            {
              type: 'numeric',
              title: "Ángulo en el poste",
              prompt: r`La pendiente de la catenaria $y = a\cosh\frac{x}{a}$ es $\sinh\frac{x}{a}$. Una cadena con $a = 2$ cuelga entre postes en $x = \pm 2$. ¿A qué ángulo sobre la horizontal sale cada poste? ($\sinh 1 \approx 1.175$; grado más cercano).`,
              hint: r`En $x = 2$ la pendiente es $\sinh\frac22 = \sinh 1 \approx 1.175$. El ángulo cuya tangente es la pendiente: $\arctan 1.175$.`,
              unit: '°',
              answer: (Math.atan(Math.sinh(1)) * 180) / Math.PI,
              tol: 0.6,
              wrong: [{ v: 45, why: r`La pendiente es $\sinh 1 \approx 1.18$, un poco más pronunciada que 1.` }],
              explain: r`$\arctan(1.175) \approx 50°$. La tensión en la cadena apunta a lo largo de la curva, por lo que en el poste tira en $50°$: cuanto más pronunciado es el ángulo, más peso de la cadena soporta cada poste verticalmente y menos tracción horizontal.`,
            },
            {
              type: 'mcq',
              title: "Ruedas cuadradas",
              prompt: r`Una bicicleta con ruedas **cuadradas** puede circular perfectamente suavemente, con su eje permaneciendo nivelado, en una carretera formada por una curva especial que se repite. ¿Qué curva?`,
              choices: [
                { t: "Arcos catenarios invertidos, uno por lado de la plaza", ok: true },
                { t: "Semicírculos", why: "Cerca, pero los semicírculos no mantienen el nivel del eje. La respuesta exacta implica cosh." },
                { t: "un camino llano", why: "En una carretera plana, una rueda cuadrada hace que el eje se balancee hacia arriba y hacia abajo." },
              ],
              explain: r`Una catenaria invertida es exactamente la forma que permite que un cuadrado rodante mantenga su centro a una altura constante, con cada esquina encajando en el hueco entre los arcos. Hay un triciclo de ruedas cuadradas que funciona en el Museo de Matemáticas de Nueva York.`,
            },
            { /*anim2:curves*/
              type: 'explain',
              kicker: "Explora",
              title: "Montar sobre ruedas cuadradas",
              body: r`Una rueda cuadrada de lado 2 rueda sin deslizarse por un camino de arcos catenarios invertidos, $y = -\cosh x$, un arco por lado del cuadrado. Mira el {coral:axle}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 9.6, ymin: -2.0, ymax: 1.6, grid: false, axes: false, maxWidth: 640,
                animate: { param: 't', speed: 0.9, max: 8 * SQW_A, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const x = p.t, th = sqwAngle(x), els = [], road = [];
                  for (let i = 0; i <= 400; i++) { const xx = -1.6 + (11.2 * i) / 400; road.push(`${i ? 'L' : 'M'}${plot.X(xx).toFixed(1)} ${plot.Y(sqwRoad(xx)).toFixed(1)}`); }
                  els.push(s('path', { d: road.join('') + `L${plot.X(9.6)} ${plot.Y(-2)}L${plot.X(-1.6)} ${plot.Y(-2)}Z`, class: 'fl-surface', stroke: 'var(--ink-2)', 'stroke-width': 2.5 }));
                  const c = Math.cos(th), sn = Math.sin(th), corner = (u, v) => [x + c * u - sn * v, sn * u + c * v];
                  const sq = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([u, v]) => corner(u, v));
                  els.push(s('path', { d: sq.map(([a, b], i) => `${i ? 'L' : 'M'}${plot.X(a).toFixed(1)} ${plot.Y(b).toFixed(1)}`).join('') + 'Z', class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  // a spoke, so the turning shows
                  const [sx, sy] = corner(0, 1);
                  els.push(s('line', { x1: plot.X(x), y1: plot.Y(0), x2: plot.X(sx), y2: plot.Y(sy), stroke: 'var(--blue)', 'stroke-width': 2 }));
                  els.push(s('line', { x1: plot.X(-1.6), x2: plot.X(9.6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--coral)', 'stroke-width': 1.3, 'stroke-dasharray': '5 5' }));
                  els.push(s('circle', { cx: plot.X(x), cy: plot.Y(0), r: 6, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => `altura del eje: ${fix(0, 3)} · la rueda ha girado ${fix((-sqwAngle(p.t) * 180) / Math.PI, 0)}°`,
              },
              after: r`El eje se desliza perfectamente nivelado. Cada arco es exactamente tan largo como un lado del cuadrado ($2\sinh(\operatorname{asinh} 1) = 2$), y la forma del arco es perfecta para que, cuando el cuadrado se balancee sobre él, el centro no suba ni baje. En el hueco entre los arcos se encaja perfectamente una esquina. Algunos museos de ciencias tienen un triciclo de ruedas cuadradas que se desplaza suavemente sobre una carretera formada únicamente por estos arcos.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto hundimiento?",
              prompt: r`Una cadena cuelga como $y = 10\cosh\frac{x}{10}$ entre postes en $x = \pm 10$ m. Su punto más bajo está a una altura de 10 m. ¿Cuánto se hunde por debajo de la parte superior de los postes, en metros? (2 decimales.)`,
              hint: r`En los postes la altura es $10\cosh\frac{10}{10} = 10\cosh 1$, con $\cosh 1 \approx 1.5431$. Resta el punto más bajo, 10 m.`,
              unit: 'm',
              answer: 10 * Math.cosh(1) - 10,
              tol: 0.01,
              explain: r`En los postes $y = 10\cosh 1 \approx 15.43$ m, el hundimiento es de aproximadamente 5,43 m. Tirar más de la cadena aumenta el parámetro $a$ y aplana la curva, pero nunca podrá ser perfectamente recta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Arcos",
              prompt: r`Robert Hooke escribió en 1675: "Como cuelga la línea flexible, así permanecerá el arco rígido, pero invertido". ¿Por qué una catenaria invertida constituye un arco ideal?`,
              choices: [
                { t: "Una cadena colgante está en pura tensión; volteado, cada parte del arco está en pura compresión, sin doblarse", ok: true },
                { t: "Utiliza la menor cantidad de material de cualquier forma.", why: "La propiedad clave es que las fuerzas fluyen a lo largo de la curva, por lo que no hay tensión de flexión, que la mampostería maneja mal." },
                { t: "Se ve el mas atractivo", why: "A los arquitectos les encanta, pero la razón es estructural: pura compresión." },
              ],
              explain: r`En una cadena colgante, cada eslabón tira sólo a lo largo de la curva. Voltee la forma y cada piedra **empuja** solo a lo largo de la curva: pura compresión, que la piedra y el ladrillo manejan magníficamente. Antoni Gaudí diseñó sus edificios en Barcelona utilizando modelos invertidos de cadenas y pesas colgantes.`,
            },
          ],
          recap: [
            r`Una cadena colgante forma una catenaria, $y = a\cosh(x/a)$, no una parábola.`,
            "Los cables de los puentes colgantes que llevan una plataforma nivelada forman parábolas.",
            "Los arcos catenarios invertidos se encuentran en pura compresión.",
          ],
        },
        {
          id: 'soap',
          title: "Películas de jabón",
          summary: "Superficies mínimas y 120°.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "La naturaleza minimiza",
              body: r`La tensión superficial tira de una película de jabón para que su área sea lo más **pequeña posible**. Por eso una burbuja libre es una esfera: la superficie más pequeña que encierra un volumen determinado.

En la década de 1870, Joseph Plateau descubrió que cuando las películas de jabón se encuentran, siempre se encuentran **tres a la vez, en ángulos de 120°**.`,
            },
            {
              type: 'numeric',
              title: "Conectando cuatro ciudades",
              widget: {
                kind: 'figure', h: 250, label: "Cuatro pueblos en las esquinas de una plaza: unidos por ambas diagonales (izquierda) y por la red más corta con dos cruces de 120° (derecha)", maxWidth: 560,
                draw: () => {
                  const sq = (x0) => [[x0, 30], [x0 + 170, 30], [x0 + 170, 200], [x0, 200]];
                  const A = sq(50), B = sq(340), k = 170 / (2 * Math.sqrt(3)), J1 = [340 + k, 115], J2 = [510 - k, 115];
                  return [Dw.poly(A, { stroke: 'ink-3', width: 1.5, dash: '4 5' }), Dw.seg(A[0], A[2], { color: 'coral', width: 4 }), Dw.seg(A[1], A[3], { color: 'coral', width: 4 }),
                    Dw.poly(B, { stroke: 'ink-3', width: 1.5, dash: '4 5' }), Dw.seg(B[0], J1, { color: 'teal', width: 4 }), Dw.seg(B[3], J1, { color: 'teal', width: 4 }), Dw.seg(J1, J2, { color: 'teal', width: 4 }), Dw.seg(B[1], J2, { color: 'teal', width: 4 }), Dw.seg(B[2], J2, { color: 'teal', width: 4 }),
                    ...[...A, ...B].map((p) => Dw.dot(p[0], p[1], 'ink', 7)), ...Dw.angle(J1, B[0], J2, { r: 22, text: '120°', color: 'violet', size: 13, lr: 42 }),
                    Dw.label(135, 228, "ambas diagonales: 2,83", { size: 14, color: 'coral', weight: 700 }), Dw.label(425, 228, "¿red de películas de jabón: ?", { size: 14, color: 'teal', weight: 700 })];
                },
              },
              prompt: r`Cuatro pueblos se encuentran en las esquinas de un cuadrado de lado 1. Para unirlos con una X (ambas diagonales) se necesita una longitud total de la carretera $2\sqrt2 \approx 2.83$. La red más corta (encontrada por películas de jabón estiradas entre pines) utiliza dos uniones con ángulos de 120° y tiene una longitud $1 + \sqrt3$. ¿Cuánto mide eso, con 2 decimales?`,
              answer: 1 + Math.sqrt(3),
              tol: 0.006,
              wrong: [{ v: 2.83, tol: 0.01, why: r`Esa es la red X. Calcula $1 + \sqrt3$.` }, { v: 3, why: r`Son tres lados del cuadrado, más largos aún. $1 + \sqrt3 \approx 2.73$.` }],
              explain: r`$1 + \sqrt3 \approx 2.73$, aproximadamente un 3,4 % más corto que la X. Este **árbol de Steiner** parece torcido, pero supera a la X simétrica. Sumerge un marco con cuatro clavijas en agua con jabón y la película lo encontrará por ti. Los ingenieros utilizan las mismas ideas para diseñar redes de tuberías, cables y cableado de chips.`,
            },
            {
              type: 'numeric',
              title: "Tres pueblos",
              prompt: r`Tres pueblos forman un triángulo equilátero de 1 km de lado. La red de carreteras más corta los une en un cruce central, con carreteras que se encuentran a 120°. Cada camino va desde el centro hasta una esquina, una distancia de $\frac{1}{\sqrt3}$ km. ¿Cuál es la longitud total? (3 decimales).`,
              unit: 'km',
              answer: Math.sqrt(3),
              tol: 0.001,
              wrong: [{ v: 2, why: r`Son dos lados del triángulo. La red de cruces es $3 \times \frac{1}{\sqrt3} = \sqrt3$.` }, { v: 1 / Math.sqrt(3), tol: 0.001, why: "Ese es un camino. Hay tres." }],
              explain: r`$3 \times \frac{1}{\sqrt3} = \sqrt3 \approx 1.732$ km, aproximadamente un 13% más corto que usando dos lados (2 km). Agregar cruces (**puntos Steiner**) puede acortar las redes; Encontrar los mejores para muchas ciudades es un problema NP-difícil, pero las películas de jabón resuelven físicamente los casos pequeños.`,
            },
            {
              type: 'mcq',
              title: "Dos burbujas pegadas",
              prompt: r`Dos pompas de jabón de diferentes tamaños se pegan. ¿En qué dirección se abulta el muro entre ellos?`,
              choices: [
                { t: r`En la burbuja más grande, porque la burbuja más pequeña tiene mayor presión en su interior.`, ok: true },
                { t: r`En la burbuja más pequeña`, why: r`Las burbujas más pequeñas tienen una presión **más alta** (es como 1/r), por lo que empujan hacia la más grande.` },
                { t: r`se queda plano`, why: r`Sólo las burbujas de igual tamaño tienen una pared plana entre ellas.` },
              ],
              explain: r`La presión dentro de una burbuja excede la presión exterior en $\frac{4\gamma}{r}$, por lo que la burbuja pequeña empuja con más fuerza y ​​la pared se inclina hacia la grande. Las tres películas aún se reúnen en $120°$, como lo exigen las leyes de Plateau.`,
            },
            {
              type: 'interactive',
              title: "Une tres pueblos",
              body: r`Es necesario unir tres ciudades mediante carreteras que confluyen en un cruce. Arrastra el cruce para que la longitud **total** de la carretera sea lo más corta posible. (Una película de jabón estirada entre tres alfileres encuentra la respuesta al instante).`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 6.5, ymin: -0.7, ymax: 4.5, grid: false, axes: false, maxWidth: 440,
                params: { x: { min: 0, max: 6, step: 0.01, value: 3, slider: false }, y: { min: 0, max: 4, step: 0.01, value: 2.5, slider: false } },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet' }, { x: () => 0, y: () => 0, color: 'coral' }, { x: () => 6, y: () => 0, color: 'coral' }, { x: () => 1.5, y: () => 4, color: 'coral' }],
                extra: ({ plot, p, s }) => [[0, 0], [6, 0], [1.5, 4]].map(([a, b]) => s('line', { x1: plot.X(p.x), y1: plot.Y(p.y), x2: plot.X(a), y2: plot.Y(b), stroke: 'var(--violet)', 'stroke-width': 3 })),
                readout: (p) => { const T = [[0, 0], [6, 0], [1.5, 4]], L = T.reduce((t, [a, b]) => t + Math.hypot(p.x - a, p.y - b), 0), ang = T.map(([a, b]) => Math.atan2(b - p.y, a - p.x)).sort((u, v) => u - v), gaps = [ang[1] - ang[0], ang[2] - ang[1], 2 * Math.PI - ang[2] + ang[0]].map((g) => Math.round((g * 180) / Math.PI)); return `carretera total **${L.toFixed(3)}** · ángulos en el cruce: ${gaps.join('°, ')}°`; },
                goal: (p) => [[0, 0], [6, 0], [1.5, 4]].reduce((t, [a, b]) => t + Math.hypot(p.x - a, p.y - b), 0) < 9.318 * 1.002,
                hint: "Vigila los ángulos entre las carreteras: en el mejor cruce todas son iguales.",
                solution: { x: 1.9, y: 1.55 },
              },
              explain: r`La red más corta tiene una longitud total de aproximadamente 9,32, y las tres carreteras se encuentran a **120°** entre sí, exactamente el ángulo en el que siempre se encuentran las películas de jabón. Cualquier otro ángulo podría acortarse empujando la unión, por lo que como mínimo se deben equilibrar los tres "tirones" por igual.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué 120°?",
              prompt: r`Tres películas de jabón tiran con igual tensión en una unión. ¿Por qué deben encontrarse a 120°?`,
              choices: [
                { t: "Tres tirones iguales solo se equilibran si se distribuyen uniformemente, a 120° de distancia", ok: true },
                { t: "Porque las moléculas de jabón son triangulares.", why: "La forma molecular no es la razón. Es equilibrio de fuerzas." },
                { t: "Cualquier ángulo funcionaría", why: "Los ángulos desiguales dejarían una fuerza neta y la unión se deslizaría hasta que los ángulos se igualaran." },
              ],
              explain: r`Tres fuerzas iguales suman cero sólo cuando están dispuestas simétricamente, a 120° de distancia, como el logo de una estrella de tres puntas. Cualquier otra disposición deja una atracción neta que mueve la unión hasta que se alcanza el equilibrio. Esta es también la razón por la que las células alveolares y las espumas muestran uniones de 120°.`,
            },
          ],
          recap: [
            "Las películas de jabón minimizan el área: las burbujas libres son esferas.",
            "Las películas se juntan de tres en tres a 120° (leyes de Plateau).",
            "Las películas de jabón resuelven problemas de redes más cortas como el árbol de Steiner.",
          ],
        },
      ],
    },
    {
      title: "Formas con un superpoder",
      summary: "Ancho constante y la mayor superficie para una valla determinada.",
      lessons: [
        {
          id: 'width',
          title: "Ancho constante",
          summary: "Rodillos que no son redondos",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Tapas de registro redondas",
              prompt: "¿Por qué la mayoría de las tapas de alcantarilla son redondas en lugar de cuadradas?",
              choices: [
                { t: "Un círculo tiene el mismo ancho en todas las direcciones, por lo que la cubierta no puede deslizarse por su propio agujero.", ok: true },
                { t: "Las cubiertas redondas son más baratas de fabricar.", why: "Posiblemente, pero la razón clave de seguridad es geométrica." },
                { t: "Las cubiertas cuadradas no se pueden hacer lo suficientemente fuertes", why: "La fuerza no es el problema: una cubierta cuadrada girada en diagonal puede caer a través de su agujero." },
              ],
              explain: r`La diagonal de una cubierta cuadrada es aproximadamente un 41 % más larga que su lado, por lo que, inclinada sobre el borde, puede caer a través del agujero cuadrado. Un círculo tiene el mismo ancho en todas las direcciones, por lo que no puede ser así. Pero, sorprendentemente, el círculo **no** es la única forma con esta propiedad.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El triángulo de Reuleaux",
              body: r`Dibuja un triángulo equilátero, luego reemplaza cada lado con un arco centrado en la esquina opuesta. El resultado, que lleva el nombre del ingeniero Franz Reuleaux, tiene un **ancho constante**: comprimido entre dos líneas paralelas, siempre toca ambas, sin importar cómo se gire. Gírelo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 1, ymin: -0.2, ymax: 1.2, grid: false, axes: false, maxWidth: 420,
                params: { th: { min: 0, max: 120, step: 1, value: 15, label: "girar", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const { pts, centre } = reuleaux((p.th * Math.PI) / 180);
                  return [
                    s('line', { x1: plot.X(-1), x2: plot.X(1), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(-1), x2: plot.X(1), y1: plot.Y(1), y2: plot.Y(1), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 3 }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(centre), r: 5, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => { const { width, centre } = reuleaux((p.th * Math.PI) / 180); return `Ancho entre líneas: **${width.toFixed(4)}** · alto del centro: ${centre.toFixed(3)}`; },
              },
              after: r`El ancho nunca cambia, por lo que una losa pesada podría rodar suavemente sobre rodillos en forma de Reuleaux. Pero observe el centro de coral: se balancea hacia arriba y hacia abajo, por lo que una **rueda** Reuleaux sobre un eje fijo daría un paseo lleno de baches. Rodillos sí, ruedas no.`,
            },
            {
              type: 'numeric',
              title: "Teorema de Barbier",
              body: r`Joseph-Émile Barbier demostró en 1860 que **toda** forma de ancho constante $w$ tiene el mismo perímetro que el círculo de diámetro $w$: $\pi w$.`,
              prompt: "Un triángulo de Reuleaux tiene un ancho de 10 cm. ¿Cuál es su perímetro, en cm? (1 decimal).",
              unit: 'cm',
              answer: 10 * Math.PI,
              tol: 0.05,
              wrong: [{ v: 30, why: "Los lados son arcos, no líneas rectas. Utilice Barbier: perímetro = π × ancho." }, { v: 5 * Math.PI, tol: 0.05, why: "π veces el **ancho** (10 cm), no la mitad." }],
              explain: r`$10\pi \approx 31.4$ cm. Comprueba directamente: cada uno de los 3 arcos tiene radio 10 y abarca $60°$, por lo que es $\frac16$ de un círculo de circunferencia $20\pi$: tres arcos forman $3 \times \frac{20\pi}{6} = 10\pi$ ✓.`,
            },
            {
              type: 'numeric',
              title: "Menos área",
              prompt: r`Un triángulo de Reuleaux de ancho 1 tiene área $\frac{\pi - \sqrt3}{2}$. ¿Qué es eso, con 3 decimales? (Un círculo de diámetro 1 tiene área $\frac{\pi}{4} \approx 0.785$.)`,
              answer: (Math.PI - Math.sqrt(3)) / 2,
              tol: 0.001,
              wrong: [{ v: Math.PI / 4, tol: 0.001, why: "Ese es el círculo. El triángulo de Reuleaux es más pequeño." }],
              explain: r`$\frac{\pi - \sqrt3}{2} \approx 0.705$, aproximadamente un 10% menos que el círculo. El **teorema de Blaschke-Lebesgue** dice que el triángulo de Reuleaux tiene el área **más pequeña** de todas las formas de un ancho constante determinado; el círculo tiene el más grande. Mismo perímetro, diferentes zonas.`,
            },
            {
              type: 'mcq',
              title: "Perforar agujeros cuadrados",
              prompt: r`Un triángulo de Reuleaux de ancho 1 puede girar completamente dentro de un cuadrado $1 \times 1$, tocando los cuatro lados todo el tiempo. En la década de 1910, el ingeniero Harry Watts patentó una broca basada en esto. ¿Qué puede hacer?`,
              choices: [
                { t: "Taladre agujeros (casi) cuadrados, con esquinas ligeramente redondeadas.", ok: true },
                { t: "Taladra agujeros perfectamente redondos más rápido", why: "Los taladros comunes ya hacen agujeros redondos. Este hace unos casi cuadrados." },
                { t: "Taladrar agujeros triangulares", why: "Gira dentro de un cuadrado, arrasándolo casi por completo." },
              ],
              explain: r`A medida que el triángulo de Reuleaux gira en el cuadrado, lo barre todo excepto alrededor del 1,2%, y solo le faltan pequeñas esquinas redondeadas. El taladro de Watts utiliza un mandril especial que permite que el centro de la broca se desplace por el camino que necesita. Las formas de anchura constante también aparecen en los motores: el rotor del motor rotativo Wankel es similar al de Reuleaux.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Monedas de siete caras",
              prompt: r`Las monedas británicas de 20 y 50 peniques tienen 7 lados curvos: son heptágonos de Reuleaux. ¿Por qué esa forma en lugar de un círculo o un heptágono de lados rectos?`,
              choices: [
                { t: "El ancho constante permite que las máquinas expendedoras los midan, mientras que las esquinas facilitan su diferenciación al tacto.", ok: true },
                { t: "No se pueden acuñar heptágonos de lados rectos", why: "Podrían acuñarse, pero no tendrían un ancho constante, en el que se basan las máquinas medidoras de monedas." },
                { t: "Los hace rodar en linea recta.", why: "Cualquier forma de ancho constante rueda entre líneas paralelas; la razón es la medición más la reconocibilidad." },
              ],
              explain: r`Las máquinas tragamonedas y las máquinas tragamonedas miden el ancho de una moneda; una moneda de ancho constante mide lo mismo en cualquier ángulo, igual que una redonda. Sin embargo, las esquinas lo hacen reconocible instantáneamente al tacto. Cualquier polígono regular con un número **impar** de lados puede ser "reuleaux-ed" de esta manera; los de lados pares no pueden, porque las esquinas opuestas se ubicarían directamente una frente a la otra.`,
            },
          ],
          recap: [
            "Las formas de ancho constante incluyen el círculo y los polígonos de Reuleaux.",
            "Barbier: toda forma de ancho constante w tiene perímetro πw.",
            "El triángulo de Reuleaux tiene el área más pequeña de cualquier forma de este tipo; Puede perforar agujeros casi cuadrados.",
          ],
        },
        {
          id: 'isoperimetric',
          title: "Mayor área, menor valla",
          summary: "Por qué el círculo es especial",
          icon: 'target',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Un bolígrafo cuadrado",
              prompt: "Con 40 m de vallado se hace un corral cuadrado. ¿Qué área encierra?",
              unit: 'm²',
              answer: 100,
              wrong: [{ v: 1600, why: "Cada lado mide 40 ÷ 4 = 10 m." }, { v: 400, why: r`Cada lado mide 10 m, por lo que el área es $10^2$.` }],
              explain: r`Cada lado mide 10 m, por lo que el área es 100 m². Viste que el cuadrado supera a todos los demás rectángulos. Pero el cuadrado no tiene la mejor forma en general.`,
            },
            {
              type: 'interactive',
              title: "Más lados",
              body: r`La valla sigue teniendo 40 m de largo pero forma un polígono regular. Añade lados y observa el área. Encuentra la menor cantidad de lados que estén dentro del **1%** del área de un círculo con el mismo perímetro.`,
              widget: {
                kind: 'graph', equal: true, xmin: -7.5, xmax: 7.5, ymin: -7.5, ymax: 7.5, grid: false, axes: false, maxWidth: 380,
                params: { n: { min: 3, max: 40, step: 1, value: 4, label: "lados", color: 'green' } },
                extra: ({ plot, p, s }) => {
                  const R = 40 / (2 * p.n * Math.sin(Math.PI / p.n)), Rc = 40 / (2 * Math.PI);
                  const pts = Array.from({ length: p.n }, (_, k) => { const a = Math.PI / 2 + (2 * Math.PI * k) / p.n; return [R * Math.cos(a), R * Math.sin(a)]; });
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(Rc) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }),
                    s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-green', opacity: 0.25, stroke: 'var(--success)', 'stroke-width': 2.5 }),
                  ];
                },
                readout: (p) => { const A = ngonArea(p.n, 40), C = 1600 / (4 * Math.PI); return `Área **${A.toFixed(2)} m²** · círculo ${C.toFixed(2)} m² · ${(100 * A / C).toFixed(2)}% del círculo`; },
                goal: (p) => ngonArea(p.n, 40) / (1600 / (4 * Math.PI)) >= 0.99,
                hint: "Se necesitan más lados de los que piensas. Prueba con los adolescentes.",
                solution: { n: 19 },
              },
              explain: r`19 lados alcanzan el 99,1% del $\frac{40^2}{4\pi} \approx 127.3$ m2 del círculo. Cada lado extra ayuda un poco menos, y ningún polígono llega al círculo. El triángulo encierra sólo 77 m2, el cuadrado de 100 m2.`,
            },
            {
              type: 'explain',
              title: "La desigualdad isoperimétrica",
              body: r`Para **cualquier** curva cerrada de longitud $L$ que incluya el área $A$:

::: key
$$4\pi A \le L^2,$$
con igualdad sólo para un círculo.
:::

Entonces, el círculo encierra la mayor área para un perímetro determinado y necesita el menor perímetro para un área determinada. Los antiguos griegos lo creían; Sólo en el siglo XIX se obtuvo una prueba totalmente rigurosa. Es por eso que las burbujas son redondas, por qué las células y las gotas de agua tienden a ser redondas y por qué un gato se acurruca formando una bola para mantenerse caliente: la menor superficie para su volumen pierde menos calor.`,
            },
            {
              type: 'numeric',
              title: "Un bolígrafo redondo",
              prompt: r`En cambio, la valla de 40 m forma un círculo. ¿Qué área encierra? (1 decimal).`,
              unit: 'm²',
              answer: 1600 / (4 * Math.PI),
              tol: 0.06,
              wrong: [{ v: 1600 / Math.PI, tol: 0.1, why: r`El radio es $\frac{40}{2\pi} \approx 6.37$ my el área es $\pi r^2$.` }, { v: 100, why: "Esa es la plaza. El círculo encierra más." }],
              hint: r`$r = \frac{40}{2\pi}$, luego $A = \pi r^2 = \frac{40^2}{4\pi}$.`,
              explain: r`$r = \frac{40}{2\pi} \approx 6.37$ m, es decir $A = \pi r^2 = \frac{1600}{4\pi} \approx 127.3$ m², más del 27% más que el cuadrado, con exactamente la misma valla.`,
            },
            {
              type: 'mcq',
              title: "El problema de Dido",
              body: r`En la *Eneida* de Virgilio, la reina Dido huyó al norte de África y le ofrecieron tanta tierra como pudo encerrar con una piel de buey. Cortó la piel en una tira larga y delgada y la colocó contra la línea costera recta, usando el mar como parte del límite.`,
              prompt: "¿Qué forma debe tener la franja para abarcar la mayor cantidad de terreno?",
              choices: [
                { t: "Un semicírculo, cuyo diámetro es la costa recta.", ok: true },
                { t: "Una plaza frente a la costa", why: "Refleja la forma en la costa: la mejor forma cerrada es un círculo, por lo que la mejor media forma es un semicírculo." },
                { t: "Un largo rectángulo a lo largo de la costa.", why: "Límite de residuos de formas delgadas. Reflexionar en la costa convierte la pregunta en el problema del círculo." },
              ],
              explain: r`Refleja la tierra en la línea de costa: la franja más su imagen especular es una curva cerrada del doble de longitud, que encierra el doble de área. Eso es mejor cuando es un círculo, por lo que el terreno debe ser un **semicírculo**. La leyenda dice que Dido fundó Cartago de esta manera.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El reino de Dido",
              prompt: r`Si la franja de Dido tenía 1 km de largo y la dispuso como un semicírculo contra la costa, ¿cuánto terreno encerró, en km²? (3 decimales).`,
              unit: 'km²',
              answer: 1 / (2 * Math.PI),
              tol: 0.001,
              wrong: [{ v: 1 / (4 * Math.PI), tol: 0.001, why: "Ese es un círculo completo hecho con la tira. Usar la costa como diámetro rinde el doble." }, { v: 0.125, tol: 0.001, why: r`Un semicírculo con un arco de 1 km tiene radio $\frac{1}{\pi}$ km y área $\frac12 \pi r^2$.` }],
              hint: r`El arco semicircular es $\pi r = 1$ km, por lo tanto $r = \frac1\pi$.`,
              explain: r`$r = \frac{1}{\pi}$ km, por lo que el área es $\frac12 \pi r^2 = \frac{1}{2\pi} \approx 0.159$ km², el doble de lo que cabría en un círculo cerrado de la misma franja. Usar una barrera recta que ya tienes es un truco clásico: el mismo razonamiento coloca un campo junto a un río en el curso de Cálculo Multivariable.`,
            },
          ],
          recap: [
            r`Desigualdad isoperimétrica: $4\pi A \le L^2$, con igualdad sólo para el círculo.`,
            "Los polígonos regulares se acercan al área del círculo a medida que aumenta el número de lados.",
            "Contra una costa recta, la mejor forma es un semicírculo (el problema de Dido).",
          ],
        },
        {
          id: 'log-spiral',
          title: "La espiral logarítmica",
          summary: "Crecer sin cambiar de forma",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "La maravillosa espiral",
              body: r`En la **espiral logarítmica** $r = a\,e^{b\theta}$, la distancia desde el centro crece en el mismo **factor** con cada vuelta. Jacob Bernoulli quedó tan cautivado que pidió que lo grabaran en su lápida, con el lema *Eadem mutata resurgo*: "aunque cambiado, resucito igual".

Su propiedad distintiva: cada línea desde el centro cruza la espiral en el **mismo ángulo** $\alpha$, con $\cot\alpha = b$. Por eso también se le llama **espiral equiangular**.`,
            },
            {
              type: 'numeric',
              title: "Crecimiento por turno",
              prompt: r`Para $r = e^{0.1\theta}$, ¿en qué factor crece $r$ en un turno completo ($\theta$ aumenta en $2\pi$)? (2 decimales.)`,
              hint: r`Un turno completo suma $2\pi$ a $\theta$, por lo que $r$ se multiplica por $e^{0.1 \times 2\pi} = e^{0.2\pi}$.`,
              answer: Math.exp(0.2 * Math.PI),
              tol: 0.01,
              explain: r`$e^{0.1 \times 2\pi} = e^{0.628} \approx 1.87$. En cada vuelta, la espiral se aleja 1,87 veces más, independientemente del giro desde el que empieces.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una espiral dorada",
              prompt: r`Cambia el ángulo de cruce $\alpha$ entre la espiral y sus radios. Encuentra el ángulo para el cual la espiral crece según la **proporción áurea** $\varphi \approx 1.618$ cada **cuarto de vuelta**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -10, xmax: 10, ymin: -10, ymax: 10, grid: false, axes: false, maxWidth: 360, pad: 6,
                params: { al: { min: 60, max: 88, step: 0.05, value: 80, label: "ángulo de cruce α", color: 'violet', format: (v) => `${v.toFixed(2)}°` } },
                extra: ({ plot, p, s }) => { const b = 1 / Math.tan((p.al * Math.PI) / 180), pts = [], t0 = Math.log(0.05) / b, t1 = Math.log(9.5) / b; for (let i = 0; i <= 900; i++) { const t = t0 + ((t1 - t0) * i) / 900, r = Math.exp(b * t); pts.push([r * Math.cos(t), r * Math.sin(t)]); } const out = [s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 })]; for (let k = 0; k < 8; k++) { const t = (k * Math.PI) / 4; out.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(10 * Math.cos(t)), y2: plot.Y(10 * Math.sin(t)), stroke: 'var(--line-2)', 'stroke-width': 1 })); } return out; },
                readout: (p) => { const b = 1 / Math.tan((p.al * Math.PI) / 180); return `b = cuna α = ${b.toFixed(4)} · crecimiento por cuarto de vuelta **${Math.exp((b * Math.PI) / 2).toFixed(3)}** · por vuelta completa ${Math.exp(2 * Math.PI * b).toFixed(2)}`; },
                goal: (p) => Math.abs(Math.exp(((1 / Math.tan((p.al * Math.PI) / 180)) * Math.PI) / 2) - 1.618) < 0.005,
                hint: r`Necesitas $e^{b\pi/2} = 1.618$, entonces $b = \frac{2\ln 1.618}{\pi} \approx 0.306$ y $\alpha = \arctan\frac1b$.`,
                solution: { al: 72.97 },
              },
              explain: r`$b = \frac{\ln\varphi}{\pi/2} \approx 0.306$, entonces $\alpha \approx 73.0°$. Esta "espiral dorada" está cerca de la espiral dibujada a través de una secuencia de rectángulos dorados. A pesar de las afirmaciones populares, las conchas de nautilos reales suelen crecer más lentamente, aproximadamente en un factor de 3 por turno.`,
            },
            {
              type: 'mcq',
              title: "¿Ampliar o rotar?",
              prompt: r`Si amplías una espiral logarítmica en su factor de crecimiento por vuelta, ¿qué obtienes?`,
              choices: [
                { t: "Exactamente la misma espiral: escalarla es lo mismo que girarla", ok: true },
                { t: "Una espiral más amplia y más suelta", why: "La ampliación no cambia ningún ángulo y la espiral se define por su ángulo constante." },
                { t: "Una curva completamente diferente", why: "La espiral es autosemejante: las copias ampliadas coinciden con las rotadas." },
              ],
              explain: r`El escalado por $e^{2\pi b}$ asigna $r = ae^{b\theta}$ a sí mismo; escalar por cualquier factor equivale a cierta rotación. Esta autosemejanza es la razón por la que la espiral aparece allí donde algo crece añadiendo material en proporción a su tamaño: conchas, cuernos, brazos de huracanes y brazos de galaxias.`,
            },
            {
              type: 'numeric',
              title: "Un nautilo",
              prompt: r`La concha de un nautilo crece aproximadamente 3 veces por turno. ¿Cuál es su ángulo de cruce $\alpha$? (Grados, 1 decimal).`,
              hint: r`El crecimiento por turno es $e^{2\pi b} = 3$, por lo que $b = \frac{\ln 3}{2\pi}$. Desde $\cot\alpha = b$, el ángulo es $\alpha = \arctan\frac1b$.`,
              unit: '°',
              answer: (Math.atan((2 * Math.PI) / Math.log(3)) * 180) / Math.PI,
              tol: 0.1,
              explain: r`$b = \frac{\ln 3}{2\pi} \approx 0.175$ y $\alpha = \arctan\frac{1}{0.175} \approx 80.1°$: una espiral bastante cerrada, mucho más cercana a un círculo (90°) que la espiral dorada.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Polillas y llamas",
              prompt: r`Una polilla navega manteniendo una fuente de luz en un **ángulo fijo** con respecto a su dirección de vuelo (bueno para la Luna distante). ¿Qué camino sigue alrededor de una lámpara cercana?`,
              choices: [
                { t: "Una espiral logarítmica que termina en la lámpara (si el ángulo es inferior a 90°)", ok: true },
                { t: "Un círculo alrededor de la lámpara.", why: "Sólo si el ángulo fijo fuera exactamente de 90°." },
                { t: "una linea recta", why: "Mantener un ángulo constante con respecto a un punto cercano hace que el camino se curve." },
              ],
              explain: r`Mantener un ángulo constante con las líneas desde un punto es exactamente la propiedad que define la espiral logarítmica, por lo que la polilla gira en espiral hacia adentro. (Esta es una explicación popular para las polillas que rodean las lámparas; investigaciones recientes sugieren que, en cambio, es posible que mantengan la luz más brillante "sobre" ellas). Los halcones que se lanzan sobre sus presas siguen una curva similar, lo que les permite mantener el objetivo a la vista por el costado de un ojo sin girar la cabeza.`,
            },
          ],
          recap: [
            r`Espiral logarítmica $r = ae^{b\theta}$: el mismo factor de crecimiento en cada vuelta.`,
            r`Los radios lo cruzan formando un ángulo constante $\alpha$ con $\cot\alpha = b$.`,
            "Escalarlo equivale a rotarlo: autosimilitud perfecta.",
          ],
        },
      ],
    },
  ],
};
