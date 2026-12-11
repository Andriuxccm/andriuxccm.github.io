import { fix } from '../lib/svg.js';
const r = String.raw;
const L_SCREEN = 2; // m
const hue = (nm) => Math.max(0, Math.min(270, (270 * (700 - nm)) / 300));
const colourName = (nm) => (nm < 450 ? 'violet' : nm < 490 ? 'blue' : nm < 520 ? 'cyan' : nm < 565 ? 'green' : nm < 590 ? "amarillo" : nm < 625 ? "naranja" : 'red');
const sinc = (x) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x);
const N_SOAP = 1.33;
const soapR = (lam, t) => Math.sin((2 * Math.PI * N_SOAP * t) / lam) ** 2;

// single slit (width a µm), 650 nm light, screen 2 m away: half-width of central maximum in mm
const halfWidth = (a) => (650e-9 * 2) / (a * 1e-6) * 1000;
// Bragg: path difference in wavelengths for NaCl (d = 0.282 nm) and Cu Kα X-rays (0.154 nm)
const braggOrder = (th) => (2 * 0.282 * Math.sin((th * Math.PI) / 180)) / 0.154;

export default {
  id: 'waveoptics',
  subject: 'physics',
  title: "Óptica ondulatoria",
  level: "Intermedio",
  cover: 'waveoptics',
  tagline: "Flecos, arcoíris en un CD, colores de pompas de jabón y el instrumento que escuchaba cómo chocaban los agujeros negros.",
  description: r`Cuando las ondas de luz se superponen, se suman o se cancelan. Repita el experimento de la doble rendija de Thomas Young, use una rejilla de difracción para dividir la luz en un espectro, explique los colores brillantes de las pompas de jabón, vea cómo los interferómetros miden distancias mucho más pequeñas que un átomo y use rendijas simples y cristales para ver la difracción en funcionamiento.`,
  prereq: "Luz y óptica",
  chapters: [
    {
      title: "Patrones de interferencia",
      summary: "Rendijas y rejas.",
      lessons: [
        {
          id: 'young',
          title: "La doble rendija de Young",
          summary: "Prueba de que la luz es una onda.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "¿Luz más luz = oscuridad?",
              body: r`Alrededor de 1801, Thomas Young iluminó dos rendijas estrechas y poco espaciadas. En una pantalla más allá, no vio dos líneas brillantes, sino una fila de **flecos** brillantes y oscuros.

La luz de las dos rendijas viaja distancias ligeramente diferentes hacia cada punto de la pantalla. Cuando la diferencia de trayectoria es un número entero de longitudes de onda, las ondas llegan al paso y se refuerzan: una franja brillante. Cuando hay una desviación de media longitud de onda, se cancelan: una franja oscura. Las partículas no pueden anularse entre sí de esa manera, por lo que esta fue una fuerte evidencia de que la luz es una onda.`,
            },
            {
              type: 'explain',
              title: "Espaciado de franjas",
              body: r`Para rendijas separadas por una distancia $d$ y una pantalla a una distancia $L$ (mucho más grande que $d$), la diferencia de trayectoria a la altura $y$ en la pantalla es de aproximadamente $\frac{d\,y}{L}$. Las franjas brillantes ocurren cuando esto es igual a $0, \lambda, 2\lambda, \dots$, por lo que las franjas brillantes vecinas están separadas por
$$\Delta y = \frac{\lambda L}{d}$$
Longitudes de onda más largas y rendijas más cercanas dan franjas más anchas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Afina los flecos",
              prompt: r`La pantalla está a 2 m de las rendijas. Ajusta la longitud de onda y la separación de hendiduras para que las franjas brillantes estén exactamente separadas **4 mm**.`,
              widget: {
                kind: 'graph', xmin: -12, xmax: 12, ymin: -0.62, ymax: 1.15, grid: false, height: 320,
                axes: { ylabel: "brillo", xticks: 4, xfmt: (x) => (x === 12 ? '12 mm' : String(x).replace('-', '−')), yfmt: () => '', xAt: -12 },
                params: {
                  lam: { min: 400, max: 700, step: 10, value: 500, label: "longitud de onda", color: 'violet', format: (v) => `${v} nm` },
                  d: { min: 0.1, max: 0.5, step: 0.05, value: 0.2, label: "separación de hendidura", color: 'teal', format: (v) => `${v.toFixed(2)} mm` },
                },
                curves: [{ f: (y, p) => Math.cos((Math.PI * p.d * y) / (p.lam * 1e-6 * L_SCREEN * 1e3)) ** 2 * sinc((Math.PI * 0.04 * y) / (p.lam * 1e-6 * L_SCREEN * 1e3)) ** 2, color: 'ink', width: 2.5 }],
                extra: ({ plot, p, s }) => {
                  const els = [], N = 160, w = (plot.X(12) - plot.X(-12)) / N + 0.6;
                  for (let i = 0; i < N; i++) {
                    const y = -12 + (24 * (i + 0.5)) / N;
                    const I = Math.cos((Math.PI * p.d * y) / (p.lam * 1e-6 * L_SCREEN * 1e3)) ** 2 * sinc((Math.PI * 0.04 * y) / (p.lam * 1e-6 * L_SCREEN * 1e3)) ** 2;
                    els.push(s('rect', { x: plot.X(y) - w / 2, y: plot.Y(-0.3), width: w, height: plot.Y(-0.58) - plot.Y(-0.3), fill: `hsl(${hue(p.lam)}, 90%, 50%)`, opacity: I.toFixed(3) }));
                  }
                  els.push(s('rect', { x: plot.X(-12), y: plot.Y(-0.3), width: plot.X(12) - plot.X(-12), height: plot.Y(-0.58) - plot.Y(-0.3), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1 }));
                  return els;
                },
                readout: (p) => r`$\Delta y = \dfrac{\lambda L}{d} = \dfrac{${p.lam} \times 10^{-9} \times 2}{${p.d.toFixed(2)} \times 10^{-3}} = ${((p.lam * 1e-6 * L_SCREEN * 1e3) / p.d).toFixed(2)}$ milímetro`,
                goal: (p) => Math.abs((p.lam * 1e-6 * L_SCREEN * 1e3) / p.d - 4) < 0.05,
                hint: r`Necesita $\frac{\lambda L}{d} = 4$ mm, por lo que $\lambda$ (en nm) debe ser $2000 \times d$ (en mm). Prueba $d = 0.30$ mm.`,
                solution: { lam: 600, d: 0.3 },
              },
              explain: r`Cualquier par con $\lambda/d = 2 \times 10^{-3}$ funciona, como 600 nm con 0,30 mm o 500 nm con 0,25 mm. Observa que la luz roja produce franjas más anchas que la azul: medir el espaciado de las franjas fue una de las primeras formas de medir la longitud de onda de la luz. Young encontró longitudes de onda de aproximadamente medio micrómetro.`,
            },
            {
              type: 'numeric',
              title: "Láser rojo",
              prompt: r`Un puntero láser rojo (650 nm) brilla a través de dos rendijas separadas por 0,25 mm sobre una pared a 2 m de distancia. ¿Cuál es el espacio entre franjas?`,
              unit: 'mm',
              answer: (650e-9 * 2) / 0.25e-3 * 1000,
              tol: 0.02,
              wrong: [{ v: 0.0052, tol: 0.0002, why: "Consulta las unidades: la respuesta en metros es 0,0052 m. Convertir a milímetros." }, { v: (650e-9 * 0.25e-3) / 2 * 1000, relTol: 0.1, why: r`Utiliza $\Delta y = \frac{\lambda L}{d}$: multiplique por $L$ y divida por $d$.` }],
              explain: r`$\Delta y = \frac{650 \times 10^{-9} \times 2}{0.25 \times 10^{-3}} = 5.2 \times 10^{-3}$ m $= 5.2$ mm. Fácil de ver en una pared, aunque la longitud de onda en sí sea inferior a una milésima de milímetro. Ése es el poder de la interferencia: magnifica longitudes diminutas hasta convertirlas en patrones visibles.`,
            },
            {
              type: 'numeric',
              title: "Flecos verdes",
              prompt: r`La luz verde (532 nm) pasa a través de dos rendijas separadas por 0,3 mm hasta una pantalla a 1,5 m de distancia. ¿Cuál es el espacio entre franjas $\frac{\lambda L}{d}$, en milímetros? (2 decimales.)`,
              unit: 'mm',
              answer: 532e-9 * 1.5 / 0.3e-3 * 1000,
              tol: 0.01,
              explain: r`$\frac{532 \times 10^{-9} \times 1.5}{0.3 \times 10^{-3}} \approx 2.66$ mm. Al acercar las ranuras, los flecos se extienden.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una partícula a la vez",
              prompt: r`En las versiones modernas del experimento de Young, la luz (o incluso los electrones) se envía a través de las rendijas **una partícula a la vez**, registrada como puntos individuales. Después de miles de puntos, ¿qué patrón aparece?`,
              choices: [
                { t: "Las mismas franjas de interferencia: cada partícula de alguna manera atraviesa ambas rendijas como una onda", ok: true },
                { t: "Dos bandas brillantes detrás de las rendijas, como en el caso de las partículas ordinarias.", why: "Los experimentos muestran que las franjas se acumulan punto por punto, incluso con una partícula a la vez." },
                { t: "Una mancha uniforme", why: "Los puntos se agrupan en franjas brillantes y evitan las oscuras." },
              ],
              explain: r`Cada partícula aterriza como un punto, pero donde puede aterrizar sigue el patrón de onda. Richard Feynman llamó a esto el misterio central de la mecánica cuántica. Se demostró por primera vez que los electrones hacían esto uno por uno en 1974 y fue filmado en 1989 por el equipo de Akira Tonomura.`,
            },
          ],
          recap: [
            "Dos rendijas producen franjas brillantes y oscuras: evidencia de que la luz es una onda.",
            "Se producen franjas brillantes cuando la diferencia de trayectoria es un número entero de longitudes de onda.",
            r`Espaciado de franjas $\Delta y = \lambda L / d$.`,
          ],
        },
        {
          id: 'grating',
          title: "Rejillas de difracción",
          summary: "Arcoiris de un CD",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Miles de rendijas",
              body: r`Una **rejilla de difracción** tiene miles de ranuras o ranuras espaciadas uniformemente. Con tantas fuentes, las franjas brillantes se vuelven extremadamente nítidas y aparecen sólo en ángulos $\theta$ donde
$$d \sin\theta = m\lambda \qquad (m = 0, 1, 2, \dots)$$
Las diferentes longitudes de onda se curvan en diferentes cantidades, por lo que la luz blanca se despliega en un espectro. Las canciones apretadas de un CD actúan como una rejilla, por lo que brilla con arcoíris.`,
            },
            { /*anim:waveoptics*/
              type: 'explain',
              kicker: "Explora",
              title: "Añadiendo ocho flechas",
              body: r`Piensa en la luz de cada una de las 8 rendijas como una flecha (un fasor) cuya dirección es su fase. En una dirección determinada, la luz de cada rendija llega un poco más tarde que la de su vecina, por lo que cada flecha gira el mismo ángulo adicional $\varphi$. Agréguelos de punta a punta y observe el total a medida que crece $\varphi$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.6, xmax: 9.6, ymin: -1.2, ymax: 5.6, grid: false, axes: false,
                animate: { param: 't', speed: 0.25, max: 2 * Math.PI * 1.08, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const N = 8, phi = p.t, els = [];
                  // the chain of phasors, starting at the origin (scaled so 8 in a row reach the top)
                  let x = 0, y = 0, k = 0.62;
                  const pts = [[0, 0]];
                  for (let i = 0; i < N; i++) { x += k * Math.cos(Math.PI / 2 + i * phi); y += k * Math.sin(Math.PI / 2 + i * phi); pts.push([x, y]); }
                  pts.slice(1).forEach(([px, py], i) => {
                    const [qx, qy] = pts[i];
                    els.push(s('line', { x1: plot.X(qx), y1: plot.Y(qy), x2: plot.X(px), y2: plot.Y(py), stroke: 'var(--blue)', 'stroke-width': 3, 'stroke-linecap': 'round' }));
                    els.push(s('circle', { cx: plot.X(px), cy: plot.Y(py), r: 3, class: 'fl-blue' }));
                  });
                  els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(y), stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  // brightness against φ
                  const X = (f) => plot.X(1.6 + (f / (2 * Math.PI * 1.08)) * 7.8), Y = (I) => plot.Y(0.2 + I * 4.8);
                  const I = (f) => { const a = Math.sin((N * f) / 2), b = Math.sin(f / 2); return Math.abs(b) < 1e-6 ? 1 : (a / (N * b)) ** 2; };
                  const curve = [];
                  for (let i = 0; i <= 400; i++) { const f = (2 * Math.PI * 1.08 * i) / 400; curve.push([X(f), Y(I(f))]); }
                  els.push(s('line', { x1: X(0), x2: X(2 * Math.PI * 1.08), y1: Y(0), y2: Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('path', { d: curve.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(s('circle', { cx: X(phi), cy: Y(I(phi)), r: 6, class: 'fl-coral' }));
                  for (const [f, lab] of [[0, '0'], [Math.PI, '180°'], [2 * Math.PI, '360°']]) els.push(s('text', { x: X(f), y: Y(0) + 18, 'text-anchor': 'middle', class: 'tick', text: lab }));
                  els.push(s('text', { x: X(Math.PI), y: Y(1) - 4, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-3)', text: "brillo" }));
                  return els;
                },
                readout: (p) => { const N = 8, f = p.t, a = Math.sin((N * f) / 2), b = Math.sin(f / 2), I = Math.abs(b) < 1e-6 ? 1 : (a / (N * b)) ** 2; return `$\\varphi = ${fix((f * 180) / Math.PI, 0)}°$ · flecha total ${fix(8 * Math.sqrt(I), 2)} de 8 · brillo ${fix(100 * I, 1)}%`; },
              },
              after: r`Cuando $\varphi$ es 0 (o 360° completos), las ocho flechas se alinean y la luz es 64 veces más brillante que la de una rendija. Gire un poco $\varphi$ y la cadena se enrollará; en $\varphi = 45°$ se cierra formando un octágono regular y el total es **cero**: oscuridad. Con miles de hendiduras, la cadena se cierra después del giro más pequeño, por lo que las direcciones brillantes se convierten en líneas nítidas. Esto es lo que permite que una rejilla divida dos colores casi idénticos.`,
            },
            {
              type: 'numeric',
              title: "CD arcoiris",
              prompt: r`Las pistas de un CD están separadas por $1.6\ \mu\text{m}$. ¿En qué ángulo aparece la luz roja de primer orden ($m = 1$) (650 nm)? (Grado más cercano).`,
              unit: '°',
              answer: Math.asin(0.65 / 1.6) * (180 / Math.PI),
              tol: 0.6,
              wrong: [{ v: 0.41, tol: 0.01, why: r`Ese es $\sin\theta$. Ahora toma el seno inverso: $\theta = \sin^{-1}(0.406)$.` }],
              explain: r`$\sin\theta = \frac{0.65}{1.6} \approx 0.406$, entonces $\theta \approx 24°$. La luz violeta (400 nm) aparece aproximadamente en $14.5°$, por lo que el espectro de primer orden se expande alrededor de $10°$. Un DVD, con pistas separadas sólo por $0.74\ \mu\text{m}$, distribuye los colores aún más ampliamente.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos pedidos?",
              prompt: r`Para el mismo CD y luz roja, ¿cuál es el $m$ de orden **más alto** que puede aparecer? (Recuerda que $\sin\theta$ no puede exceder 1).`,
              answer: 2,
              wrong: [{ v: 2.46, tol: 0.05, why: "Los pedidos son números enteros. Redondear." }, { v: 3, why: r`$m = 3$ necesitaría $\sin\theta = 3 \times 0.406 = 1.22$: imposible.` }],
              explain: r`$m \le \frac{d}{\lambda} = \frac{1.6}{0.65} \approx 2.46$, por lo que solo aparece $m = 0, 1, 2$ (en cada lado).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dividir las líneas de sodio",
              prompt: r`La luz amarilla del sodio consta en realidad de dos líneas, a 589,0 nm y 589,6 nm. Una rejilla con líneas iluminadas $N$ puede separar longitudes de onda que difieren en $\Delta\lambda = \frac{\lambda}{mN}$. En primer orden, encuentre el $N$ **más pequeño** (en pasos de 50) que resuelva el par.`,
              widget: {
                kind: 'graph', xmin: 587.5, xmax: 591, ymin: 0, ymax: 1.1, grid: 0.5, gridY: 0.25, height: 250, axes: { xlabel: "longitud de onda (nm)", ylabel: "intensidad", yfmt: () => '', xAt: 587.5 },
                params: { N: { min: 100, max: 3000, step: 50, value: 300, label: "líneas N", color: 'violet' } },
                curves: [{ f: (x, p) => { const w = 589.3 / p.N; const g = (c) => Math.exp(-(((x - c) / (0.6 * w)) ** 2)); return (g(589.0) + g(589.6)) / (1 + Math.exp(-((0.6 / (0.6 * w)) ** 2))); }, color: 'amber', width: 3, n: 600 }],
                readout: (p) => r`$N = ${p.N}$: diferencia separable más pequeña $\frac{589.3}{${p.N}} = ${(589.3 / p.N).toFixed(2)}$ nm ${589.3 / p.N <= 0.6 ? "(resuelto ✓)" : "(borrosos juntos)"}`,
                goal: (p) => 589.3 / p.N <= 0.6 && 589.3 / (p.N - 50) > 0.6,
                hint: r`Necesitas $N \ge \frac{589.3}{0.6}$.`,
                solution: { N: 1000 },
              },
              explain: r`$N \ge \frac{589.3}{0.6} \approx 982$, entonces 1000 líneas. El poder de resolución de una rejilla aumenta con el número de líneas iluminadas: los espectrógrafos astronómicos utilizan rejillas con decenas de miles de líneas para medir pequeños cambios Doppler.`,
            },
            {
              type: 'numeric',
              title: "Ángulo de primer orden",
              prompt: r`Una rejilla tiene 600 líneas por mm, por lo que las ranuras están separadas $d = \frac{1}{600}$ mm. ¿En qué ángulo aparece el máximo de primer orden para luz de 500 nm ($\sin\theta = \frac{\lambda}{d}$)? (Grados, 1 decimal).`,
              unit: '°',
              answer: (Math.asin(0.3) * 180) / Math.PI,
              tol: 0.1,
              explain: r`$\frac{\lambda}{d} = \frac{500 \times 10^{-9}}{1.667 \times 10^{-6}} = 0.3$, entonces $\theta \approx 17.5°$. En $24.8°$ aparecería luz roja (700 nm): la rejilla separa los colores.`,
            },
            {
              type: 'mcq',
              title: "Huellas dactilares de elementos.",
              prompt: r`En 1868, los astrónomos que observaban el Sol a través de espectrómetros encontraron una línea espectral amarilla que no coincidía con ningún elemento conocido. ¿Qué resultó ser?`,
              choices: [
                { t: "Un nuevo elemento, llamado helio por la palabra griega que significa Sol, encontrado en la Tierra recién en 1895", ok: true },
                { t: "Un error provocado por una rejilla sucia", why: "Era real: un elemento nuevo. Cada elemento emite luz en su propio conjunto de longitudes de onda." },
                { t: "El sodio, visto desde un ángulo inusual", why: "Su longitud de onda era cercana a las líneas del sodio pero distinta. Pertenecía a un nuevo elemento." },
              ],
              explain: r`Cada elemento emite y absorbe luz en un conjunto único de longitudes de onda. Las rejillas las miden con precisión, por lo que los espectros revelan de qué están hechas las estrellas. El helio fue identificado en la luz solar por Jules Janssen y Norman Lockyer, décadas antes de que William Ramsay lo aislara en la Tierra.`,
            },
          ],
          recap: [
            r`Ecuación de rejilla: $d\sin\theta = m\lambda$.`,
            "Las rejillas dividen la luz en espectros nítidos; Los CD actúan como rejillas.",
            "Las líneas espectrales identifican elementos, incluso en estrellas distantes.",
          ],
        },
      ],
    },
    {
      title: "Películas delgadas e interferómetros",
      summary: "Colores y medición de precisión.",
      lessons: [
        {
          id: 'films',
          title: "Burbujas de jabón y manchas de aceite",
          summary: "Colores de películas delgadas.",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Dos reflexiones",
              body: r`La luz que incide sobre una película de jabón se refleja en sus superficies frontal y posterior. La reflexión posterior recorre una distancia adicional de $2t$ a través de la película (espesor $t$, índice de refracción $n$). Los dos reflejos se interfieren.

Hay un giro más: la luz que se refleja en un medio **más denso** (como el aire sobre el jabón) se invierte, un cambio de media longitud de onda. La luz que se refleja en un medio menos denso no lo es. Entonces, para una película de jabón en el aire, solo se invierte el reflejo frontal.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Grosor y color",
              body: r`La curva muestra con qué fuerza una película de jabón refleja cada longitud de onda. Cambia su grosor.`,
              widget: {
                kind: 'graph', xmin: 380, xmax: 720, ymin: -0.42, ymax: 1.1, grid: false, height: 280,
                axes: { xlabel: "longitud de onda (nm)", ylabel: "reflexión", xticks: 50, yfmt: () => '', xAt: 380, xlabelBelow: 'edge' },
                params: { t: { min: 0, max: 700, step: 10, value: 300, label: "espesor de la película", color: 'violet', format: (v) => `${v} nm` } },
                curves: [{ f: (lam, p) => soapR(lam, p.t), color: 'ink', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let lam = 380; lam < 720; lam += 4) {
                    els.push(s('rect', { x: plot.X(lam), y: plot.Y(-0.2), width: plot.X(lam + 4) - plot.X(lam) + 0.5, height: plot.Y(-0.38) - plot.Y(-0.2), fill: `hsl(${hue(Math.min(700, Math.max(400, lam)))}, 90%, 50%)`, opacity: (0.15 + 0.85 * soapR(lam, p.t)).toFixed(3) }));
                  }
                  return els;
                },
                readout: (p) => {
                  if (p.t < 40) return "Casi no hay reflejos en ningún color: la película parece **negra**.";
                  let best = 400, bv = -1;
                  for (let lam = 400; lam <= 700; lam += 2) if (soapR(lam, p.t) > bv) (bv = soapR(lam, p.t)), (best = lam);
                  return `reflexión más fuerte cerca de **${best} nm** (${colourName(best)})`;
                },
              },
              after: r`Diferentes espesores favorecen diferentes colores, por lo que una burbuja cuyo espesor varía de un lugar a otro se arremolina con color. A medida que la película se drena y se adelgaza hasta casi nada, todos los colores se cancelan, porque el reflejo frontal se invierte y el posterior no. Una mancha negra en una burbuja significa que está a punto de estallar.`,
            },
            {
              type: 'numeric',
              title: "Recubrimiento antirreflectante",
              prompt: r`Las lentes de las cámaras están recubiertas con una fina capa de fluoruro de magnesio ($n = 1.38$) sobre vidrio ($n = 1.5$). Ambas reflexiones se invierten (cada una va a un medio más denso), por lo que se cancelan cuando el camino adicional $2nt$ equivale a media longitud de onda. ¿Cuál es la capa más delgada que cancela los reflejos de la luz de 550 nm (verde)?`,
              unit: 'nm',
              answer: 550 / (4 * 1.38),
              tol: 1.5,
              wrong: [{ v: 550 / 4, tol: 1.5, why: r`Dentro del recubrimiento, la longitud de onda es más corta en un factor $n$: $t = \frac{\lambda}{4n}$.` }, { v: 550 / (2 * 1.38), tol: 1.5, why: r`La ruta adicional $2nt = \frac{\lambda}{2}$ da $t = \frac{\lambda}{4n}$, no $\frac{\lambda}{2n}$.` }],
              explain: r`$t = \frac{\lambda}{4n} = \frac{550}{4 \times 1.38} \approx 100$ nm, un recubrimiento de "cuarto de onda". Cancela mejor el verde, mientras que algo de rojo y violeta aún se refleja, razón por la cual las lentes recubiertas a menudo se ven violetas.`,
            },
            {
              type: 'numeric',
              title: "La película brillante más delgada.",
              prompt: r`Una película de jabón (índice de refracción 1,33) parece brillante para una luz de 600 nm cuando el camino adicional $2nt$ equivale a media longitud de onda (debido al cambio de fase en la superficie frontal). ¿Cuál es la película más delgada de este tipo, en nm? (Nm. más cercano)`,
              unit: 'nm',
              answer: 600 / (4 * 1.33),
              tol: 1,
              wrong: [{ v: 150, why: r`Dentro de la película la longitud de onda es más corta en $n = 1.33$.` }],
              explain: r`$t = \frac{\lambda}{4n} = \frac{600}{5.32} \approx 113$ nm: aproximadamente una milésima parte del ancho de un cabello. A medida que una pompa de jabón se adelgaza, sus colores cambian y, justo antes de estallar, se vuelve negra, demasiado delgada para reflejar cualquier color.`,
            },
            {
              type: 'mcq',
              title: "Negro antes de que estalle",
              prompt: r`Justo antes de que estalle una película de jabón, su parte superior se vuelve negra: casi no refleja luz. ¿Por qué?`,
              choices: [
                { t: r`Se ha vuelto mucho más delgada que una longitud de onda y una reflexión se invierte en media onda, por lo que las dos se cancelan.`, ok: true },
                { t: r`Se ha evaporado por completo`, why: r`Todavía existe (aún no ha estallado); es demasiado delgado para reflejarse.` },
                { t: r`El jabón negro se acumula en la parte superior.`, why: r`No hay pigmento negro; es una interferencia destructiva.` },
              ],
              explain: r`La luz que se refleja en la superficie frontal (aire → jabón) se invierte; por detrás (jabón → aire) no lo es. Cuando la película es mucho más delgada que la longitud de onda, la diferencia de trayectoria es insignificante, por lo que la inversión por sí sola hace que los reflejos se cancelen para cada color.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Azul sin pigmento",
              prompt: r`El azul brillante de las alas de una mariposa morfo no contiene pigmento azul. ¿De dónde viene el color?`,
              choices: [
                { t: "Nanoestructuras en capas en las escamas de las alas, espaciadas de modo que los reflejos de la luz azul interfieran constructivamente", ok: true },
                { t: "Un tinte azul que se desvanece con la luz del sol.", why: "Las alas morfo trituradas no son azules: el color es estructural." },
                { t: "Dispersándose, como el cielo", why: "La dispersión del cielo da un azul pálido; Las alas morfo brillan y cambian con el ángulo, el sello distintivo de la interferencia." },
              ],
              explain: r`Montones de capas delgadas, separadas aproximadamente por un cuarto de longitud de onda, actúan como muchas películas de jabón a la vez. Este **color estructural** cambia según el ángulo de visión y nunca se desvanece. Las plumas de pavo real, los caparazones de escarabajo y algunos elementos de seguridad de los billetes funcionan de la misma manera.`,
            },
          ],
          recap: [
            "Los reflejos de las dos superficies de una película delgada interfieren.",
            "La reflexión de un medio más denso añade un cambio de media longitud de onda.",
            r`Un revestimiento de cuarto de onda ($t = \lambda/4n$) anula los reflejos.`,
          ],
        },
        {
          id: 'interferometers',
          title: "Interferómetros",
          summary: "Medir con luz",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "El gobernante de Michelson",
              body: r`En un **interferómetro Michelson** (década de 1880), un divisor de haz envía luz a lo largo de dos brazos perpendiculares. Los espejos en los extremos devuelven los haces y se recombinan. Si un espejo se mueve $\frac{\lambda}{2}$, el viaje de ida y vuelta de ese haz crece en una longitud de onda completa y el patrón se desplaza una franja.

Al contar franjas, puedes medir distancias en fracciones de longitud de onda. Michelson y Morley utilizaron uno en 1887 para buscar el movimiento de la Tierra a través de un supuesto "éter", y no encontraron nada: una pista clave para la relatividad de Einstein.`,
            },
            {
              type: 'numeric',
              title: "Contando flecos",
              prompt: r`Un interferómetro de Michelson utiliza un láser de 633 nm. Un espejo se mueve 0,1 mm. ¿Cuántas franjas pasan? (Número entero más cercano).`,
              unit: "flecos",
              answer: Math.round((2 * 0.1e-3) / 633e-9),
              tol: 1,
              wrong: [{ v: Math.round(0.1e-3 / 633e-9), tol: 1, why: "La luz viaja hacia el espejo y regresa, por lo que el camino cambia el doble del movimiento del espejo." }],
              explain: r`Cambio de trayectoria $= 2 \times 0.1$ mm $= 2 \times 10^{-4}$ m. Al dividir por $633 \times 10^{-9}$ m se obtienen aproximadamente **316 franjas**. Cuéntelos y habrá medido 0,1 mm con una precisión de una fracción de micrómetro.`,
            },
            {
              type: 'mcq',
              title: "Un resultado nulo",
              prompt: r`Michelson y Morley esperaban que las franjas se desplazaran a medida que su aparato giraba, si la luz viajaba a través de un "éter" mientras la Tierra se movía a través de él a 30 km/s. Casi no vieron ningún cambio. ¿Qué apoyó esto finalmente?`,
              choices: [
                { t: "El postulado de Einstein de que la velocidad de la luz es la misma para todos los observadores, sin necesidad de éter", ok: true },
                { t: "que la tierra no se mueve", why: "El movimiento orbital de la Tierra está bien establecido; el problema estaba en la idea del éter." },
                { t: "Que el experimento se rompió", why: "Se repitió muchas veces con cada vez mayor precisión; el resultado nulo se mantiene." },
              ],
              explain: r`El "experimento fallido más famoso" ayudó a revertir la idea del descanso absoluto. La relatividad especial de Einstein de 1905 se basó en una velocidad constante de la luz.`,
            },
            {
              type: 'numeric',
              title: "Escuchar la onda del espacio-tiempo",
              prompt: r`LIGO es un interferómetro de Michelson con brazos de 4 km. Una onda gravitacional que pasa estira un brazo y aprieta el otro en una fracción (la **tensión**) de aproximadamente $10^{-21}$. ¿En cuánto cambia la longitud de un brazo de 4 km? Da la respuesta en unidades de $10^{-18}$ m.`,
              unit: r`$\times 10^{-18}$ m`,
              answer: 4,
              tol: 0.05,
              wrong: [{ v: 4000, why: r`$4000 \text{ m} \times 10^{-21} = 4 \times 10^{-18}$m. Entonces, en unidades de $10^{-18}$ m, eso es 4.` }, { v: 0.004, why: "Comprueba las potencias de diez: 4 × 10³ × 10⁻²¹ = 4 × 10⁻¹⁸." }],
              explain: r`$4000 \times 10^{-21} = 4 \times 10^{-18}$ m: aproximadamente $\frac{1}{400}$ del ancho de un protón. LIGO detecta esto con una luz láser que rebota hacia adelante y hacia atrás cientos de veces en cada brazo, además de un extraordinario aislamiento de las vibraciones. El 14 de septiembre de 2015 registró las primeras ondas gravitacionales, procedentes de dos agujeros negros que se fusionaron a 1.300 millones de años luz de distancia, lo que le valió el Premio Nobel en 2017.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Moviendo el espejo",
              body: r`En un interferómetro de Michelson, mover un espejo en $d$ alarga el camino de la luz en $2d$. Cada longitud de onda adicional de la trayectoria hace que el patrón de franjas se desplace en una franja completa. Mueve el espejo (láser rojo, 633 nm) y cuente las franjas deslizándose más allá del marcador.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 3, grid: false, axes: false, maxWidth: 520, height: 200,
                params: { d: { min: 0, max: 2, step: 0.005, value: 0, label: "espejo movido", color: 'coral', format: (v) => `${v.toFixed(3)} µm` } },
                extra: ({ plot, p, s }) => { const out = [], ph = (2 * 2 * Math.PI * p.d) / 0.633; for (let i = 0; i < 200; i++) { const x = i * 0.05, I = Math.cos((2 * Math.PI * x) / 2.5 - ph / 1) ** 2; out.push(s('rect', { x: plot.X(x), y: plot.Y(2.6), width: plot.X(0.051) - plot.X(0), height: plot.Y(0.6) - plot.Y(2.6), fill: 'var(--coral)', opacity: (0.08 + 0.92 * I).toFixed(2) })); } out.push(s('line', { x1: plot.X(5), x2: plot.X(5), y1: plot.Y(2.85), y2: plot.Y(0.35), stroke: 'var(--ink)', 'stroke-width': 2 })); return out; },
                readout: (p) => `ruta adicional ${(2 * p.d).toFixed(3)} µm = **longitudes de onda ${((2 * p.d) / 0.633).toFixed(2)}** · franjas pasadas: **${Math.floor((2 * p.d) / 0.633 + 1e-9)}**`,
              },
              after: r`Al mover el espejo sólo 0,316 µm (media longitud de onda), el patrón se desplaza una franja completa. Contar franjas convierte un láser en una regla que mide en fracciones de micrómetro; LIGO lee cambios marginales correspondientes a cambios en la longitud del brazo mucho más pequeños que un protón.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una décima de milímetro",
              prompt: r`En un interferómetro de Michelson con luz de 500 nm, un espejo se mueve 0,1 mm. Cada franja corresponde a un movimiento especular de media longitud de onda. ¿Cuántas franjas pasan?`,
              unit: "flecos",
              answer: 2 * 0.1e-3 / 500e-9,
              tol: 1,
              wrong: [{ v: 200, why: r`La luz viaja hacia el espejo y regresa, por lo que el camino cambia el doble de movimiento.` }],
              explain: r`Flecos $\frac{2 \times 10^{-4}}{5 \times 10^{-7}} = 400$. En 1892, Michelson utilizó esto para medir la longitud del metro estándar en longitudes de onda de luz de cadmio, vinculando la longitud a los átomos por primera vez.`,
            },
          ],
          recap: [
            "Un interferómetro divide un haz, lo envía por dos caminos y lo recombina.",
            r`Mover un espejo con $\lambda/2$ cambia el patrón en una franja.`,
            "LIGO mide cambios de longitud de aproximadamente 1/400 del ancho de un protón.",
          ],
        },
      ],
    },
    {
      title: "Difundir y esparcir",
      summary: "Difracción de una sola rendija y de cristales.",
      lessons: [
        {
          id: 'singleslit',
          title: "Difracción de rendija única",
          summary: "Las aberturas más estrechas difunden más la luz",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Las olas se propagan",
              body: r`La luz brilla a través de una única rendija estrecha de ancho $a$ y no forma una línea nítida: se extiende en una banda central brillante con bandas más débiles a cada lado. Las ondas de diferentes partes de la rendija interfieren y las primeras franjas oscuras aparecen en
$$\sin\theta = \frac{\lambda}{a}$$
el **más estrecho** la hendidura, la **más ancho** la extensión: apretar una ola hace que se abra en abanico.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dimensionar el punto central",
              prompt: r`Una luz láser roja (650 nm) pasa a través de una rendija hacia una pantalla a 2 m de distancia. Ajusta el ancho de la hendidura hasta que la banda brillante central se extienda **5 mm** a cada lado del centro.`,
              widget: {
                kind: 'graph', xmin: -20, xmax: 20, ymin: 0, ymax: 1.1, grid: 5, gridY: 0.25, height: 260, axes: { xlabel: "posición en pantalla (mm)", ylabel: "brillo", yfmt: () => '', xAt: -20 },
                params: { a: { min: 50, max: 600, step: 10, value: 400, label: "ancho de hendidura", color: 'violet', format: (v) => `${v} µm` } },
                curves: [{ f: (y, p) => sinc((Math.PI * y) / halfWidth(p.a)) ** 2, color: 'coral', width: 3, n: 600 }],
                extra: ({ plot, s }) => [-5, 5].map((x) => s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(0), y2: plot.Y(1.05), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' })),
                readout: (p) => r`hendidura $${p.a}\ \mu$m: primera franja oscura en $\pm${halfWidth(p.a).toFixed(1)}$ mm`,
                goal: (p) => Math.abs(halfWidth(p.a) - 5) < 0.1,
                hint: r`La primera franja oscura está en $y = \frac{\lambda L}{a}$; lo necesitas a 5 mm.`,
                solution: { a: 260 },
              },
              explain: r`$a = \frac{\lambda L}{y} = \frac{650 \times 10^{-9} \times 2}{0.005} = 260\ \mu$m. Haz la hendidura más estrecha y la banda central crece: prueba con 100 µm y tendrá 13 mm de cada lado.`,
            },
            {
              type: 'mcq',
              title: "Sonido de esquinas redondeadas",
              prompt: r`Puedes escuchar a alguien hablando en la habitación de al lado a través de una puerta abierta, aunque no puedas verlo. ¿Por qué el sonido rodea la puerta mucho más que la luz?`,
              choices: [
                { t: "Las longitudes de onda del sonido (aproximadamente 1 m) son similares al ancho de la puerta, por lo que el sonido se difracta fuertemente; La longitud de onda de la luz es un millón de veces más pequeña.", ok: true },
                { t: "El sonido es más fuerte que la luz.", why: "El volumen no controla la flexión; longitud de onda en comparación con la apertura." },
                { t: "La luz no puede difractarse", why: "La luz también se difracta, pero sólo de manera perceptible a través de aberturas cercanas a su pequeña longitud de onda." },
              ],
              explain: r`La difracción importa cuando la apertura es comparable a la longitud de onda. Una puerta de 1 m apenas desvía una luz de 0,5 µm, pero propaga ondas sonoras de 1 m en todas direcciones.`,
            },
            {
              type: 'mcq',
              title: "Hendidura más estrecha",
              prompt: r`La luz pasa a través de una rendija y se propaga en una banda brillante central. ¿Qué le sucede a la banda si la hendidura se hace **más estrecha**?`,
              choices: [
                { t: r`se hace mas ancho`, ok: true },
                { t: r`se vuelve mas angosto`, why: r`La difracción funciona al revés de la intuición: apretar la onda hace que se propague más ($\sin\theta = \lambda/a$).` },
                { t: r`sigue igual`, why: r`El ángulo de dispersión depende de $\lambda/a$, por lo que cambia con el ancho de la hendidura.` },
              ],
              explain: r`La primera franja oscura está en $\sin\theta = \frac{\lambda}{a}$: reduzca a la mitad el ancho de la hendidura $a$ y la extensión se duplica. Es la misma razón por la que los platos y telescopios grandes ven detalles más nítidos: las aperturas amplias difractan menos.`,
            },
            {
              type: 'numeric',
              title: "El lugar central",
              prompt: r`Una luz con una longitud de onda de 600 nm pasa a través de una rendija de 0,1 mm de ancho. Las primeras franjas oscuras están en $\sin\theta = \pm\frac{\lambda}{a}$. En una pantalla a 2 m de distancia, ¿qué ancho tiene la banda central brillante, en milímetros?`,
              unit: 'mm',
              answer: 2 * 2 * 600e-9 / 0.1e-3 * 1000,
              tol: 0.1,
              explain: r`$\frac{\lambda}{a} = 0.006$ rad, por lo que cada franja oscura está a $2 \times 0.006 = 12$ mm del centro y la banda central tiene **24 mm** de ancho, 240 veces más ancha que la hendidura.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El límite del alumno",
              prompt: r`La luz que entra al ojo a través de una pupila de 3 mm se difracta. Para una luz de 550 nm, ¿cuál es $\frac{\lambda}{a}$, el ángulo (en radianes) con respecto al primer anillo oscuro? Dáselo en unidades de rad $10^{-4}$. (2 decimales.)`,
              unit: r`Radiación $\times 10^{-4}$`,
              answer: (550e-9 / 3e-3) / 1e-4,
              tol: 0.01,
              wrong: [{ v: 550 / 3, tol: 1, why: "Primero convierta ambas longitudes a metros." }],
              explain: r`$\frac{550 \times 10^{-9}}{3 \times 10^{-3}} \approx 1.83 \times 10^{-4}$ rad (para una abertura circular, multiplique por 1,22). Este desenfoque de difracción limita la precisión del detalle que el ojo podría resolver, incluso si su lente fuera perfecta: aproximadamente el ancho de una moneda a 100 m de distancia.`,
            },
          ],
          recap: [
            r`Rendija única: primera franja oscura en $\sin\theta = \lambda/a$.`,
            "Las aberturas más estrechas extienden las olas más ampliamente.",
            "La difracción importa cuando las aperturas son comparables a la longitud de onda.",
          ],
        },
        {
          id: 'xray',
          title: "Cristalografía de rayos X",
          summary: "Ver átomos con interferencia",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Cristales como rejillas",
              body: r`Los átomos en un cristal forman capas regulares separadas por unas pocas décimas de nanómetro, que es aproximadamente la longitud de onda de los rayos X. Los rayos X que se reflejan en capas sucesivas interfieren. En 1913, William Henry Bragg y su hijo Lawrence demostraron que las reflexiones fuertes sólo ocurren cuando
$$2d\sin\theta = n\lambda$$
donde $d$ es el espaciado de capas y $\theta$ el ángulo entre los rayos y las capas. La medición de estos ángulos revela el espaciamiento y, con muchas reflexiones, toda la disposición de los átomos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra el reflejo",
              prompt: r`Los rayos X de cobre (0,154 nm) inciden en un cristal de sal cuyas capas están separadas por 0,282 nm. Gire el cristal para encontrar el ángulo de reflexión de primer orden ($n = 1$).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 45, ymin: 0, ymax: 1.1, grid: 5, gridY: 0.25, height: 250, axes: { xlabel: "ángulo θ (°)", ylabel: "intensidad reflejada", yfmt: () => '' },
                params: { th: { min: 2, max: 45, step: 0.05, value: 30, slider: false } },
                curves: [{ f: (t) => Math.exp(-(((braggOrder(t) - Math.round(braggOrder(t))) / 0.03) ** 2)) * (Math.round(braggOrder(t)) >= 1 ? 1 : 0), color: 'violet', width: 2.5, n: 1200 }],
                points: [{ x: (p) => p.th, y: () => 0.05, drag: { x: 'th' }, color: 'coral', r: 8 }],
                readout: (p) => r`$\theta = ${p.th.toFixed(2)}°$: diferencia de ruta $2d\sin\theta = ${braggOrder(p.th).toFixed(3)}\lambda$`,
                goal: (p) => Math.abs(braggOrder(p.th) - 1) < 0.01,
                hint: r`Resuelve $\sin\theta = \frac{0.154}{2 \times 0.282}$.`,
                solution: { th: 15.85 },
              },
              explain: r`$\sin\theta = \frac{0.154}{0.564} = 0.273$, entonces $\theta \approx 15.8°$. El segundo pico, cerca de 33°, es la reflexión de segundo orden ($n = 2$). Los Bragg midieron exactamente esos ángulos para determinar la estructura de la sal, la primera estructura cristalina jamás determinada, y compartieron el Premio Nobel de 1915.`,
            },
            {
              type: 'numeric',
              title: "Medir un espacio",
              prompt: r`Los rayos X con una longitud de onda de 0,154 nm dan una reflexión de primer orden desde un cristal en $\theta = 20°$. ¿Cuál es el espacio entre capas, en nm? (3 decimales).`,
              unit: 'nm',
              answer: 0.154 / (2 * Math.sin((20 * Math.PI) / 180)),
              tol: 0.001,
              wrong: [{ v: 0.154 / Math.sin((20 * Math.PI) / 180), tol: 0.002, why: "Incluya el factor 2: el camino adicional es de ida y vuelta." }],
              explain: r`$d = \frac{\lambda}{2\sin\theta} = \frac{0.154}{2 \times 0.342} \approx 0.225$ nm. La cristalografía mide distancias atómicas hasta aproximadamente una milésima de nanómetro.`,
            },
            {
              type: 'mcq',
              title: "Foto 51",
              prompt: r`En 1952, Rosalind Franklin y su alumno Raymond Gosling registraron un patrón de difracción de rayos X del ADN, la "Foto 51", que muestra una forma de X distintiva. ¿Qué reveló?`,
              choices: [
                { t: "Ese ADN es una hélice, con espacios regulares, lo que ayudó a Watson y Crick a construir su modelo de doble hélice.", ok: true },
                { t: "La secuencia de genes.", why: "La difracción muestra la forma y el espaciado, no el orden de las bases." },
                { t: "Ese ADN es una hoja plana.", why: "El patrón en forma de X es la firma de una hélice." },
              ],
              explain: r`El patrón en X indica una hélice y el espaciado de los puntos dio sus dimensiones. Visto (sin el conocimiento de Franklin) por James Watson, fue una evidencia crucial de la doble hélice en 1953. Desde entonces, la cristalografía ha revelado las estructuras de miles de proteínas, virus y fármacos.`,
            },
            {
              type: 'numeric',
              title: "Rayos X más duros",
              prompt: r`Los tubos de rayos X de molibdeno dan una longitud de onda más corta, $\lambda = 0.071$ nm. Para el mismo cristal de sal (capas separadas por 0,282 nm), ¿en qué ángulo de observación se encuentra la reflexión de Bragg de primer orden? (Grados, 1 decimal).`,
              unit: '°',
              answer: (Math.asin(0.071 / (2 * 0.282)) * 180) / Math.PI,
              tol: 0.1,
              wrong: [{ v: (Math.asin(0.071 / 0.282) * 180) / Math.PI, tol: 0.1, why: r`La ley de Bragg tiene un factor de 2: $\sin\theta = \frac{\lambda}{2d}$.` }],
              explain: r`$\sin\theta = \frac{0.071}{0.564} \approx 0.126$, entonces $\theta \approx 7.2°$: las longitudes de onda más cortas se reflejan en ángulos menos profundos. Los cristalógrafos eligen la fuente de rayos X para difundir los reflejos cómodamente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Por qué rayos X?",
              prompt: r`La reflexión de Bragg necesita $\lambda \le 2d$. Para capas atómicas separadas por 0,3 nm, ¿cuál es la longitud de onda **más larga** que puede dar algún reflejo, en nm?`,
              unit: 'nm',
              answer: 0.6,
              wrong: [{ v: 0.3, why: r`La reflexión es posible hasta $\lambda = 2d$, ya que $\sin\theta$ puede llegar a 1.` }],
              explain: r`$\lambda_{\max} = 2d = 0.6$ nm, en el rango de rayos X. La luz visible, entre 400 y 700 nm, es mil veces más larga, razón por la cual no se pueden ver los átomos con un microscopio común.`,
            },
          ],
          recap: [
            r`Ley de Bragg: $2d\sin\theta = n\lambda$.`,
            "Los rayos X tienen longitudes de onda similares a los espaciamientos atómicos, por lo que los cristales los difractan.",
            "La cristalografía reveló sal, ADN y miles de estructuras moleculares.",
          ],
        },
        {
          id: 'newton-rings',
          title: "Anillos de Newton",
          summary: "Medir con una lente y una lámina de vidrio.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Una cuña de aire",
              body: r`Apoye una lente suavemente curvada sobre una hoja plana de vidrio. Entre ellos hay una fina película de aire, de espesor cero en el punto de contacto y que crece hacia afuera. La luz reflejada desde la parte superior e inferior de esta película de aire interfiere, dando un patrón de **anillos** brillantes y oscuros, estudiado por primera vez en detalle por Isaac Newton.

Para una superficie de lente con radio de curvatura $R$, el entrehierro a la distancia $r$ del centro es aproximadamente $t = \frac{r^2}{2R}$. El anillo oscuro $m$-ésimo aparece donde la ruta de ida y vuelta $2t$ es igual a $m\lambda$, por lo que
$$r_m = \sqrt{m\lambda R}.$$`,
            },
            {
              type: 'mcq',
              title: "Oscuro en el medio",
              prompt: r`En el punto de contacto el entrehierro es cero, por lo que las dos reflexiones recorren la misma distancia. Sin embargo, el centro del patrón es **oscuro**. ¿Por qué?`,
              choices: [
                { t: "La reflexión del vidrio más denso que se encuentra debajo invierte una onda en media longitud de onda, por lo que se cancelan.", ok: true },
                { t: "Ninguna luz llega al centro.", why: "Le llega mucha luz; los reflejos allí se cancelan." },
                { t: "La lente absorbe la luz donde toca.", why: "La absorción no es la causa. Es el cambio de fase de media onda debido a la reflexión del medio más denso." },
              ],
              explain: r`Una onda que se refleja en un medio más denso (aire → vidrio) se invierte, un desplazamiento de media longitud de onda; reflejarse en uno menos denso (vidrio → aire) no lo es. Entonces, en una brecha cero, las dos reflexiones están exactamente desfasadas y se cancelan, razón por la cual los anillos oscuros se ubican en $2t = m\lambda$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Medir la curvatura",
              prompt: r`En luz de sodio amarilla ($\lambda = 589$ nm), el décimo anillo oscuro tiene un radio de 2,43 mm. Ajusta el radio de curvatura de la lente $R$ hasta que el patrón coincida.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -4, ymax: 4, grid: false, axes: false, maxWidth: 360, pad: 6,
                params: { R: { min: 0.2, max: 3, step: 0.01, value: 2, label: "radio de curvatura R", color: 'amber', format: (v) => `${v.toFixed(2)} m` } },
                extra: ({ plot, p, s }) => { const out = [], lam = 589e-9; const w = plot.X(0.03) - plot.X(0); for (let r = 0.015; r < 4; r += 0.03) { const I = Math.sin((Math.PI * (r / 1000) ** 2) / (lam * p.R)) ** 2; out.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(r) - plot.X(0), fill: 'none', stroke: `rgb(${Math.round(35 + 210 * I)}, ${Math.round(25 + 160 * I)}, ${Math.round(10 + 30 * I)})`, 'stroke-width': w + 0.3 })); } out.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(2.43) - plot.X(0), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '5 4' })); return out; },
                readout: (p) => `Décimo anillo oscuro en **${(Math.sqrt(10 * 589e-9 * p.R) * 1000).toFixed(2)} mm** (círculo discontinuo: 2,43 mm, medido)`,
                goal: (p) => Math.abs(Math.sqrt(10 * 589e-9 * p.R) * 1000 - 2.43) < 0.01,
                hint: r`$R = \frac{r_{10}^2}{10\lambda}$.`,
                solution: { R: 1 },
              },
              explain: r`$R = \frac{(2.43 \times 10^{-3})^2}{10 \times 589 \times 10^{-9}} \approx 1.0$m. Los ópticos todavía utilizan este tipo de prueba de interferencia para comprobar las superficies de las lentes: cualquier golpe o caída de una fracción de longitud de onda distorsiona los anillos.`,
            },
            {
              type: 'numeric',
              title: "Los anillos se agolpan",
              prompt: r`Desde $r_m = \sqrt{m\lambda R}$, ¿cuántas veces mayor es el radio del 16º anillo oscuro que el del 4º?`,
              answer: 2,
              explain: r`$\sqrt{16/4} = 2$. Los anillos se acercan a medida que avanza hacia afuera, porque el espacio de aire crece cada vez más rápido con $r$.`,
            },
            {
              type: 'mcq',
              title: "Luz azul",
              prompt: r`¿Qué pasa con los anillos si la luz amarilla se reemplaza por luz azul (longitud de onda más corta)?`,
              choices: [
                { t: "Se encogen y se vuelven más apretados.", ok: true },
                { t: "Se hacen más grandes", why: r`$r_m = \sqrt{m\lambda R}$: un $\lambda$ más corto produce anillos más pequeños.` },
                { t: "Nada cambia", why: "Los radios de los anillos dependen directamente de la longitud de onda." },
              ],
              explain: r`$\lambda$ más pequeño, anillos más pequeños. En la luz blanca, cada color forma anillos de diferente tamaño y se superponen formando franjas de colores del arco iris que se desvanecen después de las primeras.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Encuentra la longitud de onda",
              prompt: r`Con una lente de $R = 2.0$ m, el quinto anillo oscuro tiene un radio de 2,43 mm. ¿Cuál es la longitud de onda de la luz, en nanómetros?`,
              unit: 'nm',
              answer: (2.43e-3 ** 2 / (5 * 2.0)) * 1e9,
              tol: 2,
              explain: r`$\lambda = \frac{r_5^2}{5R} = \frac{(2.43 \times 10^{-3})^2}{10} \approx 590$ nm: nuevamente el amarillo de sodio. Los anillos de Newton permiten medir una longitud de onda con nada más que una regla y una lente de curvatura conocida.`,
            },
          ],
          recap: [
            "Una lente curva sobre vidrio plano atrapa una fina cuña de aire.",
            r`Anillos oscuros en $r_m = \sqrt{m\lambda R}$; el centro está oscuro debido al cambio de media onda.`,
            "Los anillos miden la curvatura de la lente o la longitud de onda de la luz.",
          ],
        },
      ],
    },
  ],
};
