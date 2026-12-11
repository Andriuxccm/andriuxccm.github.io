import { fix } from '../lib/svg.js';

const r = String.raw;
const XY = { xlabel: 'x', ylabel: 'y' };
const seg = (plot, s, x1, y1, x2, y2, color, w = 3, dash) => s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: `var(--${color})`, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-dasharray': dash || null });
const dot = (plot, s, x, y, cls, rad = 7) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: rad, class: cls, stroke: 'var(--card)', 'stroke-width': 2.5 });

// side view of a double cone, cut by a plane through (0, 1.4) at angle th from horizontal
const SIDE = 60; // the cone's sides make 60° with the horizontal
const conicName = (th) => (th === 0 ? "un circulo" : th < SIDE ? "una elipse" : th === SIDE ? "una parábola" : "una hipérbola");

// eccentricity of the cut when the plane is tilted th degrees from horizontal (cone sides at 60°)
const eccOf = (th) => Math.sin((th * Math.PI) / 180) / Math.cos(((90 - SIDE) * Math.PI) / 180);

// trammel of Archimedes with a = 3, b = 1.6: sliders at A = ((a − b) cos θ, 0) and B = (0, −(a − b) sin θ); the rod's end P = (a cos θ, b sin θ)
const TRAM_A = 3, TRAM_B = 1.6;

export default {
  id: 'conics',
  subject: 'math',
  title: "Secciones cónicas",
  level: "Intermedio",
  cover: 'conics',
  tagline: "Elipses, parábolas e hipérbolas: las curvas de órbitas, platos y lentes.",
  description: r`Corta un cono y obtendrás cuatro curvas famosas. Descubra las propiedades de enfoque que explican las órbitas planetarias, las antenas parabólicas, las galerías susurrantes y la navegación estilo GPS, y aprenda a reconocer cada curva a partir de su ecuación.`,
  prereq: "Ecuaciones cuadráticas y polinomios",
  chapters: [
    {
      title: "Cuatro curvas",
      summary: "Rebanadas de un cono.",
      lessons: [
        {
          id: 'slicing',
          title: "Cortar un cono",
          summary: "De donde vienen las curvas",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Inclina el cuchillo",
              body: r`Imagínese un cono doble (dos conos de punta a punta), visto desde un lado. Córtelo con un plano, que se muestra aquí como la línea de coral, y observe la forma del corte. Inclina el avión.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.2, xmax: 3.2, ymin: -3, ymax: 3.2, grid: false, axes: false, maxWidth: 440,
                params: { th: { min: 0, max: 85, step: 5, value: 30, label: "inclinar", color: 'coral', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const k = Math.tan((SIDE * Math.PI) / 180);
                  const els = [
                    s('path', { d: `M${plot.X(-3 / k)} ${plot.Y(3)} L${plot.X(0)} ${plot.Y(0)} L${plot.X(3 / k)} ${plot.Y(3)} Z`, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2.5 }),
                    s('path', { d: `M${plot.X(-3 / k)} ${plot.Y(-3)} L${plot.X(0)} ${plot.Y(0)} L${plot.X(3 / k)} ${plot.Y(-3)} Z`, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2.5 }),
                    seg(plot, s, 0, -3, 0, 3.1, 'ink-3', 1.5, '5 5'),
                  ];
                  const t = (p.th * Math.PI) / 180, L = 5;
                  els.push(seg(plot, s, -L * Math.cos(t), 1.4 - L * Math.sin(t), L * Math.cos(t), 1.4 + L * Math.sin(t), 'coral', 4));
                  return els;
                },
                readout: (p) => `El corte es **${conicName(p.th)}**${p.th > SIDE ? " (el avión corta ambos conos, dando dos trozos)" : ''}.`,
              },
              after: r`- Corte **plano**: un **círculo**.
- Inclinado, pero menos pronunciado que el lado del cono: una **elipse** (un óvalo cerrado).
- Exactamente **paralela** al lado: una **parábola** (abierta en un extremo).
- Más pronunciado que el lateral: una **hipérbola**, con dos ramas separadas.

El matemático griego Apolonio estudió estas "secciones cónicas" hace más de 2.000 años.`,
            },
            {
              type: 'mcq',
              title: "Una antorcha en una pared",
              prompt: r`El haz de una antorcha es un cono de luz. Lo iluminas hacia una pared, ligeramente inclinada, y la mancha brillante es un óvalo cerrado. Luego inclinas la antorcha cada vez más hasta que el borde del parche deja de cerrarse. ¿Qué formas ves?`,
              choices: [
                { t: "Elipse, luego parábola y luego hipérbola", ok: true },
                { t: "Círculo, luego elipse, luego círculo nuevamente.", why: "Inclinarlo más hace que el parche sea cada vez más largo, hasta que ya no se cierra." },
                { t: "Parábola, luego elipse", why: "Comienza cerrado (una elipse) y se abre a medida que te inclinas más." },
              ],
              explain: r`La pared es el plano de corte. Frente a la pared en escuadra se obtiene un círculo, una pequeña inclinación da una elipse, y una vez que el borde del cono es paralelo a la pared, el parche se abre en una parábola y luego en una hipérbola. ¡Puedes probar esto con una linterna para teléfono!`,
            },
            {
              type: 'interactive',
              title: "Marcar una excentricidad",
              body: r`Cada corte tiene una **excentricidad** $e$: 0 para un círculo, entre 0 y 1 para una elipse, exactamente 1 para una parábola, más de 1 para una hipérbola. Para este cono, $e = \dfrac{\sin(\text{inclinación})}{\cos 30°}$. La imagen muestra la forma real del corte. Encuentra la inclinación que da una elipse con $e = 0.5$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.2, ymax: 2.2, grid: false, axes: false, maxWidth: 480,
                params: { th: { min: 0, max: 85, step: 0.5, value: 40, label: "inclinar", color: 'coral', format: (v) => `${fix(v, 1)}°` } },
                extra: ({ plot, p, s }) => { const ec = eccOf(p.th), pts = []; for (let i = 0; i <= 400; i++) { const t = -Math.PI + (2 * Math.PI * i) / 400, den = 1 + ec * Math.cos(t); if (den <= 0.02) { pts.push(null); continue; } const rr = 1 / den; if (rr > 6) { pts.push(null); continue; } pts.push([rr * Math.cos(t) - (ec < 1 ? ec / (1 - ec * ec) : 0) * 0, rr * Math.sin(t)]); } let d = '', pen = false; for (const q of pts) { if (!q) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${plot.X(q[0] * 0.6 + 1.2).toFixed(1)} ${plot.Y(q[1] * 0.6).toFixed(1)}`; pen = true; } return [s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }), s('circle', { cx: plot.X(1.2), cy: plot.Y(0), r: 5, class: 'fl-coral' })]; },
                readout: (p) => { const ec = eccOf(p.th); return `inclinación ${fix(p.th, 1)}°: excentricidad **${ec.toFixed(3)}** · ${ec < 1e-9 ? 'circle' : ec < 0.999 ? "elipse" : ec < 1.001 ? "parábola" : "hipérbola (se muestra una rama)"}`; },
                goal: (p) => Math.abs(eccOf(p.th) - 0.5) < 0.01,
                hint: r`Resuelve $\sin(\text{inclinación}) = 0.5 \times \cos 30° \approx 0.433$.`,
                solution: { th: 25.5 },
              },
              explain: r`$\sin(\text{inclinación}) = 0.433$ da una inclinación de aproximadamente $25.7°$. El punto coral es un **enfoque**. A medida que aumenta la inclinación, la elipse se aleja del foco, se abre en una parábola exactamente en $60°$ (paralela al lado del cono) y luego se convierte en una hipérbola. La excentricidad es el número único que ordena todas las cónicas.`,
            },
            {
              type: 'mcq',
              title: "A través de la punta",
              prompt: r`¿Qué se obtiene si el plano de corte pasa por la punta del cono doble?`,
              choices: [
                { t: "Un solo punto, una sola línea o un par de líneas que se cruzan, dependiendo de la inclinación", ok: true },
                { t: "Un círculo muy pequeño", why: "En la punta, el cono no tiene anchura alguna: en un corte plano sólo hay una punta." },
                { t: "Nada: el avión no alcanza el cono", why: "El avión toca el cono al menos en la punta." },
              ],
              explain: r`Estas son las **cónicas degeneradas**: una punta (corte plano a través de la punta), una línea (cortada a lo largo del costado del cono) o dos líneas que se cruzan (corte más pronunciado). Son casos límite de elipse, parábola e hipérbola, y aún satisfacen ecuaciones de segundo grado, como $x^2 - y^2 = 0$ para dos líneas que se cruzan.`,
            },
            {
              type: 'numeric',
              title: "De los ejes a la excentricidad",
              prompt: r`Una elipse tiene un semieje mayor $a = 13$ y un semieje menor $b = 5$. Sus focos son $c = \sqrt{a^2 - b^2}$ desde el centro y su excentricidad es $e = \frac{c}{a}$. ¿Qué es $e$? (3 decimales).`,
              answer: 12 / 13,
              tol: 0.001,
              wrong: [{ v: 12, why: r`Esa es $c$, la distancia desde el centro hasta un foco. Dividir por $a = 13$.` }],
              explain: r`$c = \sqrt{169 - 25} = 12$, entonces $e = \frac{12}{13} \approx 0.923$: una elipse larga y delgada. Un círculo tiene $e = 0$; como $b \to 0$ la elipse se aplana y $e \to 1$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Excentricidad planetaria",
              prompt: r`La órbita de Marte tiene una excentricidad de 0,0934. La relación entre su distancia más lejana y más cercana al Sol es $\frac{1 + e}{1 - e}$. ¿Cuál es esa proporción? (2 decimales.)`,
              answer: 1.0934 / 0.9066,
              tol: 0.006,
              wrong: [{ v: 1.0934, tol: 0.006, why: r`Divide también por $1 - e$: $\frac{1.0934}{0.9066}$.` }],
              explain: r`$\frac{1.0934}{0.9066} \approx 1.21$: Marte está aproximadamente un 21% más lejos del Sol en su punto más lejano que en su punto más cercano, por lo que su luz solar varía aproximadamente un 45% ($1.21^2$) a lo largo de un año, suficiente para provocar tormentas de polvo en todo el planeta. El cometa Halley, con $e \approx 0.97$, oscila desde el interior de la órbita de Venus hasta más allá de la de Neptuno.`,
            },
          ],
          recap: [
            "Al cortar un cono se obtiene un círculo, una elipse, una parábola o una hipérbola.",
            "La inclinación del avión en comparación con el lado del cono decide cuál.",
            "Las elipses están cerradas. Las parábolas y las hipérbolas están abiertas.",
          ],
        },
        {
          id: 'ellipse',
          title: "La elipse",
          summary: "Dos focos y una cuerda.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "La elipse del jardinero",
              body: r`Introduce dos alfileres en una tabla, enrolle una cuerda alrededor de ellos y ajústelo con un lápiz. Mueve el lápiz y dibuja una **elipse**. Los pines son los **focos** (singular: foco). Arrastra el punto alrededor de la curva.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5.5, xmax: 5.5, ymin: -3.6, ymax: 3.6, grid: 1, axes: XY, maxWidth: 600,
                params: {
                  a: { min: 2.5, max: 5, step: 0.5, value: 4, label: '$a$', color: 'blue', format: (v) => fix(v, 1) },
                  e: { min: 0, max: 0.9, step: 0.05, value: 0.6, label: "excentricidad", color: 'violet', format: (v) => v.toFixed(2) },
                  t: { min: -Math.PI, max: Math.PI, step: 0.01, value: 1.1, slider: false },
                },
                curves: [{ param: { x: (t, p) => p.a * Math.cos(t), y: (t, p) => p.a * Math.sqrt(1 - p.e * p.e) * Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'ink' }],
                extra: ({ plot, p, s }) => {
                  const c = p.a * p.e, b = p.a * Math.sqrt(1 - p.e * p.e);
                  const x = p.a * Math.cos(p.t), y = b * Math.sin(p.t);
                  return [seg(plot, s, -c, 0, x, y, 'blue', 3), seg(plot, s, c, 0, x, y, 'coral', 3), dot(plot, s, -c, 0, 'fl-blue'), dot(plot, s, c, 0, 'fl-coral')];
                },
                points: [{ x: (p) => p.a * Math.cos(p.t), y: (p) => p.a * Math.sqrt(1 - p.e * p.e) * Math.sin(p.t), drag: { fn: (x, y, p) => ({ t: Math.atan2(y / Math.sqrt(1 - p.e * p.e), x) }), key: 't' }, color: 'ink' }],
                readout: (p) => {
                  const c = p.a * p.e, b = p.a * Math.sqrt(1 - p.e * p.e);
                  const x = p.a * Math.cos(p.t), y = b * Math.sin(p.t);
                  const d1 = Math.hypot(x + c, y), d2 = Math.hypot(x - c, y);
                  return r`$\blue{d_1 = ${fix(d1, 2)}}$, $\coral{d_2 = ${fix(d2, 2)}}$, $\;d_1 + d_2 = ${fix(d1 + d2, 0)} = 2a$`;
                },
              },
              after: r`Dondequiera que vaya el punto, $d_1 + d_2$ permanece igual: es igual a $2a$, la longitud del eje largo. La **excentricidad** $e$ mide qué tan estirada está la elipse: $e = 0$ es un círculo (los dos focos se fusionan) y $e$ cerca de 1 es largo y delgado.`,
            },
            {
              type: 'explain',
              title: "La ecuacion",
              body: r`Una elipse centrada en el origen, con semiejes $a$ (junto a $x$) y $b$ (junto a $y$):
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$$
Los focos se sitúan en $(\pm c, 0)$, donde $c^2 = a^2 - b^2$, y la excentricidad es $e = c/a$.`,
            },
            { /*anim2:conics*/
              type: 'explain',
              kicker: "Explora",
              title: "Dibujar una elipse con un palo.",
              body: r`Una varilla se desliza con una punta en una ranura horizontal y otra en una ranura vertical (un **trasmallo**, que se dice que se remonta a Arquímedes). Su final está a 1,6 del primer control deslizante y a 3 del segundo. Observa lo que dibuja el extremo {blue: de la varilla y el punto {violet: a medio camino entre los controles deslizantes.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.5, xmax: 3.5, ymin: -2.1, ymax: 2.1, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 0.7, max: 4 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const th = p.t, d = TRAM_A - TRAM_B, A = [d * Math.cos(th), 0], B = [0, -d * Math.sin(th)], P = [TRAM_A * Math.cos(th), TRAM_B * Math.sin(th)], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], els = [];
                  const sw = plot.Y(0) - plot.Y(0.18);
                  els.push(s('rect', { x: plot.X(-3.4), y: plot.Y(0.09), width: plot.X(3.4) - plot.X(-3.4), height: sw, class: 'fl-surface', stroke: 'var(--line-2)' }));
                  els.push(s('rect', { x: plot.X(-0.09), y: plot.Y(2.0), width: sw, height: plot.Y(-2.0) - plot.Y(2.0), class: 'fl-surface', stroke: 'var(--line-2)' }));
                  const trace = (f, col, dash) => { const pts = []; const n = Math.min(160, Math.ceil((160 * Math.min(th, 2 * Math.PI)) / (2 * Math.PI))); for (let i = 0; i <= n; i++) { const a = (Math.min(th, 2 * Math.PI) * i) / Math.max(1, n); const [x, y] = f(a); pts.push(`${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`); } return s('path', { d: pts.join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5, 'stroke-dasharray': dash }); };
                  els.push(trace((a) => [TRAM_A * Math.cos(a), TRAM_B * Math.sin(a)], 'blue'));
                  els.push(trace((a) => [(d * Math.cos(a)) / 2, (-d * Math.sin(a)) / 2], 'violet', '5 4'));
                  els.push(s('line', { x1: plot.X(B[0]), y1: plot.Y(B[1]), x2: plot.X(P[0]), y2: plot.Y(P[1]), stroke: 'var(--ink-2)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  for (const [x, y] of [A, B]) els.push(s('rect', { x: plot.X(x) - 7, y: plot.Y(y) - 7, width: 14, height: 14, rx: 2, class: 'fl-amber', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }));
                  els.push(s('circle', { cx: plot.X(M[0]), cy: plot.Y(M[1]), r: 4.5, class: 'fl-violet' }));
                  els.push(s('circle', { cx: plot.X(P[0]), cy: plot.Y(P[1]), r: 6, class: 'fl-blue' }));
                  return els;
                },
                readout: (p) => { const x = TRAM_A * Math.cos(p.t), y = TRAM_B * Math.sin(p.t); return `extremo de la varilla en $(${fix(x, 2)}, ${fix(y, 2)})$ · $\\frac{x^2}{3^2} + \\frac{y^2}{1.6^2} = ${fix((x * x) / 9 + (y * y) / 2.56, 3)}$`; },
              },
              after: r`Dondequiera que esté la varilla, su extremo se asienta en $(3\cos\theta,\ 1.6\sin\theta)$, por lo tanto $\frac{x^2}{3^2} + \frac{y^2}{1.6^2} = \cos^2\theta + \sin^2\theta = 1$: una elipse cuyos semiejes son las distancias del extremo a los dos controles deslizantes. Cada punto de la varilla dibuja una elipse, y el que está exactamente a medio camino entre los controles deslizantes dibuja un **círculo**. Los carpinteros todavía lo utilizan para cortar tableros de mesa elípticos.`,
            },
            {
              type: 'numeric',
              title: "Encuentra los focos",
              prompt: r`La elipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ tiene focos en $(\pm c, 0)$. ¿Qué es $c$?`,
              lhs: r`$c =$`,
              answer: 4,
              wrong: [{ v: 16, why: r`Ese es $c^2 = 25 - 9$. Saca la raíz cuadrada.` }, { v: 5.83, tol: 0.01, why: r`Para una elipse es $c^2 = a^2 - b^2$ (menos, no más).` }, { v: 2, why: r`$a = 5$ y $b = 3$, entonces $c^2 = 25 - 9 = 16$.` }],
              explain: r`$a = 5$, $b = 3$, entonces $c = \sqrt{25 - 9} = 4$. Los focos están en $(\pm 4, 0)$ y la excentricidad es $4/5 = 0.8$.`,
            },
            {
              type: 'mcq',
              title: "Órbitas",
              prompt: r`Kepler descubrió que los planetas se mueven en elipses. ¿Dónde está el sol?`,
              choices: [
                { t: "en un enfoque", ok: true },
                { t: "En el centro de la elipse", why: "El centro es un espacio vacío. El Sol se encuentra descentrado, en un foco." },
                { t: "En ambos focos", why: "¡Solo hay un sol! El otro foco está vacío." },
              ],
              explain: r`El Sol se sitúa en **un foco**: esa es la primera ley de Kepler. La órbita de la Tierra tiene una excentricidad de aproximadamente 0,017, por lo que es casi un círculo. La órbita del cometa Halley, con $e \approx 0.97$, es una elipse larga y delgada.`,
            },
            {
              type: 'mcq',
              title: "Galerías susurrantes",
              prompt: r`En una habitación elíptica, un susurro en un foco se puede escuchar claramente en el otro foco, al otro lado de la habitación. ¿Por qué?`,
              choices: [
                { t: "El sonido que sale de un foco se refleja en la pared directamente hacia el otro foco.", ok: true },
                { t: "Las paredes amplifican el sonido.", why: "No hay amplificación. Cada camino reflejado se redirige al otro foco y todos los caminos tienen la misma longitud." },
                { t: "El sonido viaja más rápido a lo largo del eje longitudinal.", why: "El sonido viaja a la misma velocidad en todas direcciones." },
              ],
              explain: r`**Propiedad de reflexión** de una elipse: cualquier línea de un foco rebota en la curva hacia el otro foco. Y como $d_1 + d_2 = 2a$ para cada camino, todos los reflejos llegan **en el mismo momento** y se refuerzan entre sí. El Statuary Hall del Capitolio de Estados Unidos es un ejemplo famoso. Los médicos utilizan la misma idea para romper los cálculos renales con ondas de choque enfocadas.`,
            },
            { /*anim:conics*/
              type: 'explain',
              kicker: "Explora",
              title: "Un susurro en el foco",
              body: r`Un aplauso en el foco $F_1$ de una sala elíptica envía sonido en todas direcciones. Sigue 36 bits del sonido mientras rebotan en la pared.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.25, xmax: 2.25, ymin: -1.4, ymax: 1.4, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 0.9, max: 5.2, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const a = 2, b = 1.2, c = 1.6, S = Math.min(2 * a, p.t), els = [];
                  els.push(s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: plot.X(a) - plot.X(0), ry: plot.Y(0) - plot.Y(b), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }));
                  const front = [];
                  for (let k = 0; k < 36; k++) {
                    const f = (2 * Math.PI * k) / 36, r = (b * b) / (a - c * Math.cos(f)), P = [-c + r * Math.cos(f), r * Math.sin(f)];
                    const d2 = [c - P[0], -P[1]], l2 = Math.hypot(...d2);
                    let q, trail;
                    if (S < r) { q = [-c + S * Math.cos(f), S * Math.sin(f)]; trail = [[-c, 0], q]; }
                    else { const u = Math.min(l2, S - r); q = [P[0] + (d2[0] * u) / l2, P[1] + (d2[1] * u) / l2]; trail = [[-c, 0], P, q]; }
                    els.push(s('path', { d: trail.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 1, opacity: 0.35 }));
                    front.push(q);
                  }
                  front.forEach(([x, y]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 3.5, class: 'fl-coral' })));
                  for (const [x, lab] of [[-c, 'F₁'], [c, 'F₂']]) {
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(0), r: 6, class: 'fl-ink' }));
                    els.push(s('text', { x: plot.X(x), y: plot.Y(0) + 24, 'text-anchor': 'middle', class: 'lbl halo-text', text: lab }));
                  }
                  return els;
                },
                readout: (p) => `distancia recorrida: ${fix(Math.min(4, p.t), 2)} ${p.t >= 4 ? "= 2a: cada bit llega a F₂ **en el mismo momento**" : "(cada bit, sea cual sea el camino que haya ido)"}`,
              },
              after: r`Cada camino desde $F_1$ hasta la pared y hasta $F_2$ tiene la **misma longitud**, $2a$: esa es la definición de cuerdas y pines de la elipse. Entonces, el sonido que sale de $F_1$ en todas direcciones se refleja en la pared curva y llega a $F_2$ de una vez, sumándose en un eco claro del susurro. Los médicos utilizan el mismo truco en la **litotricia**: las ondas de choque generadas en un foco de un reflector elipsoidal convergen en un cálculo renal colocado en el otro.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El perímetro de Ramanujan",
              prompt: r`El perímetro de una elipse no tiene una fórmula exacta simple. Srinivasa Ramanujan encontró la magnífica aproximación $\pi\left[3(a + b) - \sqrt{(3a + b)(a + 3b)}\right]$. Úselo para $a = 5$, $b = 3$. (1 decimal).`,
              answer: Math.PI * (3 * 8 - Math.sqrt((15 + 3) * (5 + 9))),
              tol: 0.06,
              wrong: [{ v: Math.PI * 8, tol: 0.06, why: r`Eso es $\pi(a + b)$, una estimación más aproximada. Utilice la fórmula de Ramanujan.` }],
              explain: r`$\pi[24 - \sqrt{18 \times 14}] = \pi[24 - 15.875] \approx 25.5$. La fórmula de Ramanujan de 1914 tiene una precisión de unas pocas partes por millón para formas moderadas. Los círculos son fáciles; las elipses son sorprendentemente duras.`,
            },
          ],
          recap: [
            r`Una elipse: los puntos donde $d_1 + d_2 = 2a$ (constante).`,
            r`$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, con focos en $\pm c$, donde $c^2 = a^2 - b^2$ y $e = c/a$.`,
            "Los rayos de un foco se reflejan al otro. Los planetas orbitan con el Sol en un foco.",
          ],
        },
      ],
    },
    {
      title: "Curvas abiertas",
      summary: "Parábolas e hipérbolas.",
      lessons: [
        {
          id: 'parabola',
          title: "La parábola",
          summary: "Enfoque, directriz y platos.",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Enfoque y directriz",
              body: r`Una **parábola** es el conjunto de puntos que están **igualmente lejos** de un punto (el **foco**) y de una recta (la **directriz**). Arrastra el punto a lo largo de la curva. Enciende los rayos entrantes para ver qué hace la forma con la luz.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -2.5, ymax: 5.5, grid: 1, axes: XY, maxWidth: 560,
                params: {
                  f: { min: 0.5, max: 2, step: 0.25, value: 1, label: "altura de enfoque $p$", color: 'coral', format: (v) => fix(v, 2) },
                  x0: { min: -4.5, max: 4.5, step: 0.1, value: 2.5, slider: false },
                  rays: { min: 0, max: 1, step: 1, value: 0, label: "rayos", color: 'amber', format: (v) => (v ? "en" : "apagado") },
                },
                curves: [{ f: (x, p) => (x * x) / (4 * p.f), color: 'ink' }],
                extra: ({ plot, p, s }) => {
                  const els = [seg(plot, s, -5, -p.f, 5, -p.f, 'teal', 3, '8 6'), dot(plot, s, 0, p.f, 'fl-coral', 8)];
                  if (p.rays) {
                    for (const x of [-4, -3, -2, -1, 1, 2, 3, 4]) {
                      const y = (x * x) / (4 * p.f);
                      if (y > 5.5) continue;
                      els.push(seg(plot, s, x, 5.5, x, y, 'amber', 2), seg(plot, s, x, y, 0, p.f, 'amber', 2));
                    }
                  } else {
                    const y = (p.x0 * p.x0) / (4 * p.f);
                    els.push(seg(plot, s, p.x0, y, 0, p.f, 'coral', 3), seg(plot, s, p.x0, y, p.x0, -p.f, 'teal', 3));
                  }
                  return els;
                },
                points: [{ x: (p) => p.x0, y: (p) => (p.x0 * p.x0) / (4 * p.f), drag: { x: 'x0' }, color: 'ink', visible: (p) => !p.rays }],
                readout: (p) => {
                  if (p.rays) return r`La luz que llega paralela al eje se refleja a través del **foco**.`;
                  const y = (p.x0 * p.x0) / (4 * p.f);
                  return r`$y = \dfrac{x^2}{${fix(4 * p.f, 0)}}$: $\;\coral{\text{al foco} = ${fix(Math.hypot(p.x0, y - p.f), 2)}}$, $\;\teal{\text{a la directriz} = ${fix(y + p.f, 2)}}$`;
                },
              },
              after: r`Las dos distancias siempre coinciden. Con el foco en $(0, p)$ y la directriz $y = -p$, la parábola es
$$y = \frac{x^2}{4p}$$
Y cada rayo que llega paralelo al eje se refleja a través del foco.`,
            },
            {
              type: 'numeric',
              title: "Dónde poner el receptor",
              prompt: r`Una antena parabólica tiene la forma $y = \dfrac{x^2}{8}$ (en metros). ¿A qué altura por encima del fondo del plato debe ubicarse el receptor, en el foco?`,
              unit: 'm',
              answer: 2,
              wrong: [{ v: 8, why: r`Comparar con $y = \frac{x^2}{4p}$: $4p = 8$.` }, { v: 0.125, why: r`Ese es el coeficiente $\frac18$. Resuelve $4p = 8$.` }, { v: 4, why: r`$4p = 8$, entonces $p = 2$.` }],
              explain: r`Al hacer coincidir $y = \dfrac{x^2}{4p}$ se obtiene $4p = 8$, por lo que $p = 2$ m. Las señales que llegan de un satélite distante son efectivamente paralelas, por lo que todas se reflejan en el receptor en el foco.`,
            },
            {
              type: 'mcq',
              title: "Faros",
              prompt: r`El faro de un automóvil coloca su bombilla en el foco de un espejo parabólico. ¿Qué tipo de rayo sale?`,
              choices: [
                { t: "Un haz de rayos paralelos", ok: true },
                { t: "Rayos que se extienden en todas direcciones.", why: "El espejo redirige la luz de la bombilla para que salga paralela al eje." },
                { t: "Rayos que convergen hacia un segundo foco.", why: "Eso es lo que haría una elipse. Una parábola tiene un foco y los rayos que salen de él salen paralelos." },
              ],
              explain: r`Los caminos de la luz son reversibles: dado que los rayos entrantes paralelos se reflejan hacia el foco, la luz que sale del foco se refleja **en paralelo**. La misma idea se utiliza en antorchas, cocinas solares y radiotelescopios.`,
            },
            {
              type: 'numeric',
              title: "El lado recto",
              prompt: r`Para la parábola $y = \frac{x^2}{4}$, el foco está en $(0, 1)$. ¿Qué ancho tiene la parábola a la altura de su foco?`,
              answer: 4,
              wrong: [{ v: 2, why: r`En $y = 1$: $x^2 = 4$, entonces $x = \pm 2$. El ancho es de $-2$ a $2$.` }],
              explain: r`En $y = 1$, $x = \pm 2$: ancho 4, cuatro veces la distancia focal. Esta cuerda (el "latus rectum") es una forma rápida de dibujar una parábola desde su foco.`,
            },
            {
              type: 'numeric',
              title: "Encuentra la directriz",
              prompt: r`La parábola $y = \frac{x^2}{12}$ se puede escribir $x^2 = 4py$ con $p = 3$. Su enfoque es $(0, 3)$. ¿Cuál es la ecuación de su directriz, $y = \;?$?`,
              answer: -3,
              explain: r`La directriz está a la misma distancia $p$ al otro lado del vértice: $y = -3$. Cada punto de la parábola está igualmente lejos de $(0, 3)$ y de esta recta.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Profundidad del plato",
              prompt: r`Una antena parabólica es una parábola $y = \frac{x^2}{4f}$ con distancia focal $f = 20$ cm. Tiene 60 cm de ancho. ¿Qué tan profundo es? (En cm, 2 decimales.)`,
              unit: 'cm',
              answer: 30 * 30 / 80,
              tol: 0.01,
              wrong: [{ v: 45, tol: 0.1, why: r`Utiliza el radio, 30 cm, no todo el ancho.` }],
              explain: r`En el borde $x = 30$ cm, por lo que la profundidad $= \frac{30^2}{4 \times 20} = 11.25$ cm. Las antenas parabólicas menos profundas tienen distancias focales más largas, por lo que el receptor de una antena parabólica plana se apoya en un brazo largo.`,
            },
          ],
          recap: [
            "Una parábola: puntos igualmente alejados de un foco y de una directriz.",
            r`Focus $(0, p)$ y directriz $y = -p$ dan $y = \dfrac{x^2}{4p}$.`,
            "Los rayos paralelos se reflejan a través del foco y los rayos del foco salen paralelos.",
          ],
        },
        {
          id: 'eccentricity',
          title: "Excentricidad",
          summary: "Un número para todas las cónicas",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Enfoque y directriz, otra vez",
              body: r`Toda cónica (excepto el círculo) se puede definir mediante un foco $F$, una recta llamada directriz, y un número $e$, la **excentricidad**: la curva es el conjunto de puntos cuya distancia a $F$ es $e$ multiplicada por su distancia a la directriz.

- $e = 0$: un círculo (el límite de una elipse).
- $0 < e < 1$: una elipse.
- $e = 1$: una parábola.
- $e > 1$: una hipérbola.

Una familia, un dial.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Diseñar una órbita",
              prompt: r`En forma polar, una órbita alrededor de un foco es $r = \frac{1}{1 + e\cos\theta}$. Elige $e$ para que el punto más lejano de la órbita esté **tres veces** más lejos del foco (el Sol) que su punto más cercano.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.5, xmax: 1.6, ymin: -2.4, ymax: 2.4, grid: false, axes: false, maxWidth: 520,
                params: { e: { min: 0, max: 1.4, step: 0.05, value: 0.2, label: "excentricidad e", color: 'violet', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => {
                  let d = '', pen = false;
                  for (let i = 0; i <= 720; i++) {
                    const th = (i / 720) * 2 * Math.PI, den = 1 + p.e * Math.cos(th);
                    if (den <= 0.05) { pen = false; continue; }
                    const rr = 1 / den, x = rr * Math.cos(th), y = rr * Math.sin(th);
                    if (Math.abs(x) > 6 || Math.abs(y) > 4) { pen = false; continue; }
                    d += `${pen ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`;
                    pen = true;
                  }
                  return [s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 9, class: 'fl-amber' })];
                },
                readout: (p) => (p.e < 1 ? r`${p.e === 0 ? 'circle' : "elipse"}: $r = ${(1 / (1 + p.e)).toFixed(2)}$ más cercano, $r = ${(1 / (1 - p.e)).toFixed(2)}$ más lejano, relación $${((1 + p.e) / (1 - p.e)).toFixed(2)}$` : p.e === 1 ? "parábola: la curva nunca se cierra (¡escapa!)" : "Hipérbola: un sobrevuelo único"),
                goal: (p) => Math.abs((1 + p.e) / (1 - p.e) - 3) < 1e-6,
                hint: r`$= \frac{1 + e}{1 - e}$ más lejano ÷ más cercano. Igualarlo a 3.`,
                solution: { e: 0.5 },
              },
              explain: r`$\frac{1 + e}{1 - e} = 3$ da $e = 0.5$. Empuje $e$ a 1 y la órbita se abre en una parábola: el objeto escapa. Más allá de 1, una hipérbola: un solo sobrevuelo, como el visitante interestelar 'Oumuamua en 2017 ($e \approx 1.2$).`,
            },
            {
              type: 'numeric',
              title: "La órbita de la tierra",
              prompt: r`La excentricidad orbital de la Tierra es de aproximadamente 0,0167. ¿Cuál es la razón entre su distancia más lejana y más cercana al Sol? (3 decimales).`,
              answer: 1.0167 / 0.9833,
              tol: 0.0006,
              wrong: [{ v: 1.0167, tol: 0.0003, why: r`Divide el más lejano por el más cercano: $\frac{1 + e}{1 - e}$.` }],
              explain: r`$\frac{1.0167}{0.9833} \approx 1.034$: sólo un 3,4 % más lejos en el afelio (principios de julio) que en el perihelio (principios de enero). Las estaciones provienen de la inclinación del eje de la Tierra, no de la forma de su órbita.`,
            },
            {
              type: 'numeric',
              title: "El cometa halley",
              prompt: r`El cometa Halley tiene una excentricidad orbital de 0,967. Su distancia más lejana al Sol dividida por la más cercana es $\frac{1 + e}{1 - e}$. ¿Cuál es esa proporción? (Número entero más cercano).`,
              unit: '×',
              answer: 1.967 / 0.033,
              tol: 0.6,
              explain: r`$\frac{1.967}{0.033} \approx 60$: oscila desde 0,59 AU (dentro de la órbita de Venus) hasta aproximadamente 35 AU (más allá de Neptuno). Según la segunda ley de Kepler, recorre el perihelio en semanas y se arrastra durante décadas hasta el otro extremo.`,
            },
            {
              type: 'numeric',
              title: "El acercamiento más cercano de Plutón",
              prompt: r`La órbita de Plutón tiene un semieje mayor de 39,5 AU y una excentricidad de 0,25. ¿Qué tan cerca se acerca al Sol (perihelio $a(1 - e)$), en AU? (1 decimal).`,
              unit: 'AU',
              answer: 39.5 * 0.75,
              tol: 0.1,
              explain: r`$39.5 \times 0.75 \approx 29.6$ AU, más cerca que los 30,1 AU de Neptuno. Durante 20 años (1979-1999) Plutón estuvo más cerca del Sol que Neptuno, aunque sus órbitas nunca se cruzaron en el espacio.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Esferas de diente de león",
              prompt: r`En 1822, Germinal Dandelin demostró por qué una porción de un cono tiene dos focos. Colocó esferas dentro del cono tocando tanto el cono como el plano de corte. ¿Dónde tocan las esferas el avión?`,
              choices: [
                { t: "Exactamente en los dos focos de la elipse.", ok: true },
                { t: "En los extremos del eje mayor", why: "Los puntos de contacto están dentro de la elipse, en los focos." },
                { t: "En el centro de la elipse", why: "Hay dos puntos de contacto, uno por esfera: los dos focos." },
              ],
              explain: r`Las longitudes tangentes desde un punto a una esfera son todas iguales, lo que convierte la "distancia a un foco" en "distancia a lo largo del cono hasta un círculo en contacto". Sumar los dos da una constante: la propiedad de la suma de distancias, demostrada con geometría pura. Vincula claramente las definiciones de corte de cono y enfoque.`,
            },
          ],
          recap: [
            "La excentricidad e unifica las cónicas: 0 círculo, < 1 elipse, = 1 parábola, > 1 hipérbola.",
            r`Órbita polar: $r = \frac{p}{1 + e\cos\theta}$; $= \frac{1 + e}{1 - e}$ más lejano/más cercano.`,
            "Las esferas de diente de león tocan el plano de corte en los focos.",
          ],
        },
        {
          id: 'hyperbola',
          title: "La hipérbola",
          summary: "Diferencias y asíntotas",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una diferencia constante",
              body: r`Una **hipérbola** es el conjunto de puntos cuyas distancias a dos focos tienen una **diferencia** constante: $|d_1 - d_2| = 2a$. Arrastra el punto a lo largo de una rama.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -4, ymax: 4, grid: 1, axes: XY, maxWidth: 600,
                params: {
                  a: { min: 1, max: 3, step: 0.5, value: 2, label: '$a$', color: 'blue', format: (v) => fix(v, 1) },
                  b: { min: 0.5, max: 3, step: 0.5, value: 1.5, label: '$b$', color: 'teal', format: (v) => fix(v, 1) },
                  t: { min: -2, max: 2, step: 0.01, value: 0.8, slider: false },
                },
                curves: [
                  { param: { x: (t, p) => p.a * Math.cosh(t), y: (t, p) => p.b * Math.sinh(t), t0: -2.5, t1: 2.5 }, color: 'ink' },
                  { param: { x: (t, p) => -p.a * Math.cosh(t), y: (t, p) => p.b * Math.sinh(t), t0: -2.5, t1: 2.5 }, color: 'ink' },
                  { f: (x, p) => (p.b / p.a) * x, color: 'violet', dash: true },
                  { f: (x, p) => (-p.b / p.a) * x, color: 'violet', dash: true },
                ],
                extra: ({ plot, p, s }) => {
                  const c = Math.hypot(p.a, p.b);
                  const x = p.a * Math.cosh(p.t), y = p.b * Math.sinh(p.t);
                  return [seg(plot, s, -c, 0, x, y, 'blue', 3), seg(plot, s, c, 0, x, y, 'coral', 3), dot(plot, s, -c, 0, 'fl-blue'), dot(plot, s, c, 0, 'fl-coral')];
                },
                points: [{ x: (p) => p.a * Math.cosh(p.t), y: (p) => p.b * Math.sinh(p.t), drag: { fn: (x, y, p) => ({ t: Math.asinh(y / p.b) }), key: 't' }, color: 'ink' }],
                readout: (p) => {
                  const c = Math.hypot(p.a, p.b);
                  const x = p.a * Math.cosh(p.t), y = p.b * Math.sinh(p.t);
                  const d1 = Math.hypot(x + c, y), d2 = Math.hypot(x - c, y);
                  return r`$\blue{d_1 = ${fix(d1, 2)}}$, $\coral{d_2 = ${fix(d2, 2)}}$, $\;d_1 - d_2 = ${fix(d1 - d2, 0)} = 2a$`;
                },
              },
              after: r`La ecuación es
$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 + b^2$$
Lejos del centro, las ramas abrazan las **asíntotas** discontinuas $y = \pm\dfrac{b}{a}x$, acercándose cada vez más sin tocarlas nunca.`,
            },
            {
              type: 'numeric',
              title: "Focos de una hipérbola",
              prompt: r`¿Dónde están los focos de $\dfrac{x^2}{9} - \dfrac{y^2}{16} = 1$? Ingrese $c$ para los focos en $(\pm c, 0)$.`,
              lhs: r`$c =$`,
              answer: 5,
              wrong: [{ v: 2.65, tol: 0.01, why: r`Para una hipérbola, $c^2 = a^2 + b^2$ (más, a diferencia de la elipse).` }, { v: 25, why: "Eso es c². Saca la raíz cuadrada." }],
              explain: r`$c = \sqrt{9 + 16} = 5$. Las asíntotas son $y = \pm\tfrac43 x$.`,
            },
            {
              type: 'mcq',
              title: "Sobrevuelos",
              prompt: r`Un cometa del espacio interestelar (como ‘Oumuamua en 2017) pasa una vez por el Sol y lo abandona para siempre. ¿Qué forma tiene su camino?`,
              choices: [
                { t: "Una hipérbola, con el Sol en el foco.", ok: true },
                { t: "una elipse", why: "Se cierra una elipse: el cometa seguiría regresando." },
                { t: "un circulo", why: "Una órbita circular necesita exactamente la velocidad correcta y nunca se sale." },
              ],
              explain: r`Las órbitas alrededor del Sol son cónicas con el Sol en un foco. Demasiado lento para escapar: una elipse. Exactamente velocidad de escape: una parábola. Más rápido que la velocidad de escape: una **hipérbola**. Los visitantes interestelares como 'Oumuamua se mueven demasiado rápido para ser capturados.`,
            },
            {
              type: 'mcq',
              title: "Encontrar un barco",
              prompt: r`Dos estaciones de radio envían un pulso al mismo tiempo. Un barco recibe el pulso de la estación A 0,001 s antes que el pulso de la estación B. ¿En qué curva debe estar el barco?`,
              choices: [
                { t: "Una rama de una hipérbola con focos en las dos estaciones.", ok: true },
                { t: "Un círculo alrededor de la estación A", why: "El barco solo conoce la **diferencia** en los tiempos de llegada, no solo el tiempo de A." },
                { t: "Una elipse con focos en las dos estaciones.", why: "Una elipse tiene una **suma** constante de distancias. Aquí se soluciona la **diferencia**." },
              ],
              explain: r`La diferencia horaria fija la **diferencia** de distancias: $d_B - d_A = 0.001 \times 3 \times 10^8 = 300$ km. ¡Eso es una hipérbola! Una tercera estación da una segunda hipérbola y el barco es donde se cruzan. Este fue el principio del sistema de navegación LORAN, e ideas similares de diferencia horaria ayudan a localizar terremotos y teléfonos.`,
            },
            {
              type: 'numeric',
              title: "La excentricidad de una hipérbola",
              prompt: r`Para $\frac{x^2}{9} - \frac{y^2}{16} = 1$, los focos están en $c = \sqrt{a^2 + b^2} = 5$. ¿Cuál es su excentricidad $e = \frac{c}{a}$? (3 decimales).`,
              answer: 5 / 3,
              tol: 0.001,
              explain: r`$e = \frac53 \approx 1.667$. Cada hipérbola tiene $e > 1$: cuanto mayor $e$, más abiertas son las ramas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Asíntotas",
              prompt: r`La hipérbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$ se aproxima a las rectas $y = \pm mx$ alejadas del centro. ¿Qué es $m$? (Como decimal, 2 lugares).`,
              answer: 4 / 3,
              tol: 0.006,
              wrong: [{ v: 0.75, tol: 0.006, why: r`Ese es $\frac{a}{b}$. Las asíntotas son $y = \pm\frac{b}{a}x$ con $a = 3$, $b = 4$.` }, { v: 16 / 9, tol: 0.01, why: "Saca raíces cuadradas: b = 4 y a = 3." }],
              explain: r`Para $x$ grande, el $1$ se vuelve insignificante: $\frac{x^2}{9} \approx \frac{y^2}{16}$, por lo tanto $y \approx \pm\frac43 x$. La hipérbola abraza estas dos líneas, que se cruzan en su centro.`,
            },
          ],
          recap: [
            r`Una hipérbola: puntos donde $|d_1 - d_2| = 2a$ (constante).`,
            r`$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, con $c^2 = a^2 + b^2$ y asíntotas $y = \pm\frac{b}{a}x$.`,
            "Las órbitas libres son hipérbolas. Las diferencias horarias ubican objetos en hipérbolas.",
          ],
        },
        {
          id: 'recognise',
          title: "Reconocer cónicas",
          summary: "De la ecuación a la curva",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Leer los cuadrados",
              body: r`Cuando no hay ningún término $xy$, mira los términos al cuadrado:

| Ecuación | Curva |
|---|---|
| $x^2$ y $y^2$, mismo coeficiente | circulo |
| $x^2$ y $y^2$, mismo signo | elipse |
| $x^2$ y $y^2$, signos opuestos | hipérbola |
| solo uno de $x^2$, $y^2$ | parábola |

Si el centro no está en el origen, **completa el cuadrado** para encontrarlo.`,
            },
            {
              type: 'mcq',
              title: "Nómbralo",
              prompt: r`¿Qué curva es $4x^2 - y^2 = 16$?`,
              cols: 2,
              choices: [
                { t: "hipérbola", ok: true },
                { t: "elipse", why: r`Los términos cuadrados tienen signos **opuestos** ($+4x^2$, $-y^2$).` },
                { t: "parábola", why: "Tanto x como y están al cuadrado." },
                { t: "circulo", why: "Un círculo necesita coeficientes iguales con el mismo signo." },
              ],
              explain: r`Los signos opuestos significan una hipérbola. Dividiendo por 16: $\dfrac{x^2}{4} - \dfrac{y^2}{16} = 1$, entonces $a = 2$, $b = 4$ y las asíntotas son $y = \pm 2x$.`,
            },
            {
              type: 'interactive',
              title: "Ajusta los coeficientes",
              body: r`La curva $Ax^2 + Cy^2 = 1$ cambia de tipo a medida que cambia $A$ y $C$. Configúrelos para formar un **círculo de radio 2**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3, ymax: 3, grid: 1, maxWidth: 480, axes: XY,
                params: { A: { min: -1, max: 1, step: 0.05, value: 1, label: '$A$', color: 'blue', format: (v) => v.toFixed(2) }, C: { min: -1, max: 1, step: 0.05, value: 0.5, label: '$C$', color: 'coral', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => { const pts = []; const N = 600; let d = ''; for (const sgn of [1, -1]) { let pen = false; for (let i = 0; i <= N; i++) { const x = -4 + (8 * i) / N, rhs = 1 - p.A * x * x; if (Math.abs(p.C) < 1e-9 || rhs / p.C < 0) { pen = false; continue; } const y = sgn * Math.sqrt(rhs / p.C); if (Math.abs(y) > 3.2) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; pen = true; } } return [s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 })]; },
                readout: (p) => { const A = p.A, C = p.C; const t = A > 0 && C > 0 ? (Math.abs(A - C) < 1e-9 ? `un círculo de radio ${(1 / Math.sqrt(A)).toFixed(2)}` : "una elipse") : A * C < 0 ? "una hipérbola" : A === 0 || C === 0 ? (A > 0 || C > 0 ? "un par de líneas paralelas" : "nada") : "sin puntos reales"; return `$${A.toFixed(2)}x^2 ${C < 0 ? '-' : '+'} ${Math.abs(C).toFixed(2)}y^2 = 1$: **${t}**`; },
                goal: (p) => Math.abs(p.A - 0.25) < 1e-9 && Math.abs(p.C - 0.25) < 1e-9,
                hint: r`Un círculo de radio $r$ es $x^2 + y^2 = r^2$, así que divídelo por $r^2 = 4$.`,
                solution: { A: 0.25, C: 0.25 },
              },
              explain: r`$\frac{x^2}{4} + \frac{y^2}{4} = 1$ es $x^2 + y^2 = 4$: radio 2. Haga que $A$ y $C$ sean desiguales (ambos positivos) y se aplastará formando una elipse; dales signos opuestos y se dividirá en una hipérbola; Haga que ambos sean negativos y no haya ningún punto.`,
            },
            {
              type: 'numeric',
              title: "¿Dónde están los focos?",
              prompt: r`La hipérbola $\dfrac{x^2}{16} - \dfrac{y^2}{9} = 1$ tiene $a = 4$ y $b = 3$. Sus focos están en $(\pm c, 0)$, y para una hipérbola $c^2 = a^2 + b^2$. ¿Qué es $c$?`,
              lhs: r`$c =$`,
              answer: 5,
              wrong: [{ v: Math.sqrt(7), tol: 0.01, why: r`Para una hipérbola es $a^2 + b^2$; $a^2 - b^2$ es para elipses.` }, { v: 25, why: "Eso es c². Saca la raíz cuadrada." }],
              explain: r`$c = \sqrt{16 + 9} = 5$: los focos están en $(\pm5, 0)$, **fuera** de los vértices en $(\pm4, 0)$, por lo que la excentricidad $\frac{c}{a} = \frac54$ es mayor que 1, como lo es para toda hipérbola. En una elipse, los focos se sitúan en el interior, con $c^2 = a^2 - b^2$ y $e < 1$.`,
            },
            {
              type: 'numeric',
              title: "Área de una elipse",
              prompt: r`$x^2 + 4y^2 = 16$ se puede reescribir como $\frac{x^2}{16} + \frac{y^2}{4} = 1$. Su área es $\pi ab$. ¿Cuál es el área? (2 decimales.)`,
              answer: 8 * Math.PI,
              tol: 0.01,
              explain: r`$a = 4$, $b = 2$, entonces el área es $8\pi \approx 25.13$. Arquímedes lo sabía: una elipse es un círculo estirado en una dirección, y al estirarlo se multiplican las áreas por el factor de estiramiento.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Encontrar el centro",
              prompt: r`$x^2 + y^2 - 6x + 4y = 12$ es un círculo. Completa el cuadrado: ¿cuál es su radio?`,
              lhs: r`$r =$`,
              answer: 5,
              wrong: [{ v: 12, why: r`Completar el cuadrado suma $9 + 4$ a ambos lados: $(x-3)^2 + (y+2)^2 = 25$.` }, { v: 25, why: "Eso es r². Saca la raíz cuadrada." }, { v: 3.46, tol: 0.01, why: r`No olvides agregar las constantes del cuadrado completo al lado derecho: $12 + 9 + 4$.` }],
              explain: r`$(x^2 - 6x + 9) + (y^2 + 4y + 4) = 12 + 9 + 4$, entonces $(x - 3)^2 + (y + 2)^2 = 25$: un círculo con centro $(3, -2)$ y radio **5**.`,
            },
          ],
          recap: [
            "Cuadrados del mismo signo: elipse (o círculo). Signos opuestos: hipérbola. Un cuadrado: parábola.",
            "Completa el cuadrado para encontrar el centro.",
            r`Círculo: $(x - h)^2 + (y - k)^2 = r^2$.`,
          ],
        },
        {
          id: 'tilted',
          title: "Cónicas inclinadas",
          summary: "Rotando el término xy",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "La ecuación general",
              body: r`Toda cónica se puede escribir como
$$Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0.$$
El término cruzado $Bxy$ es el signo de una cónica **inclinada**: sus ejes no se alinean con los ejes $x$ y $y$. Al girar los ejes de coordenadas en el ángulo recto $\theta$, el término cruzado desaparece, revelando una elipse, parábola o hipérbola estándar. El ángulo recto satisface
$$\tan 2\theta = \frac{B}{A - C}.$$`,
            },
            {
              type: 'mcq',
              title: "¿Qué es xy = 1?",
              prompt: r`La curva $xy = 1$ (es decir, $y = \frac1x$) tiene $A = C = 0$ y $B = 1$. ¿Qué tipo de cónica es?`,
              choices: [
                { t: "Una hipérbola, inclinada a 45°.", ok: true },
                { t: "una parábola", why: r`Tiene dos ramas separadas y dos asíntotas (los ejes): las características distintivas de una hipérbola.` },
                { t: "No es una cónica en absoluto.", why: r`Girarla 45° la convierte en $\frac{u^2}{2} - \frac{v^2}{2} = 1$, una hipérbola estándar.` },
              ],
              explain: r`Con $A = C$, $\tan 2\theta$ es infinito, entonces $\theta = 45°$. En las coordenadas rotadas $u, v$ la ecuación se convierte en $u^2 - v^2 = 2$: una hipérbola rectangular cuyas asíntotas son los ejes originales.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Alinear los ejes",
              prompt: r`La elipse $5x^2 + 4xy + 2y^2 = 6$ está inclinada. Gire los nuevos ejes (violeta) hasta que desaparezca el término cruzado en las nuevas coordenadas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -3, ymax: 3, grid: false, maxWidth: 360, axes: { xticks: 1, yticks: 1 },
                params: { th: { min: 0, max: 90, step: 0.05, value: 10, label: "rotación θ", color: 'violet', format: (v) => `${v.toFixed(2)}°` } },
                curves: [{ param: { x: (t) => Math.cos(t) * Math.cos(0.4636) - Math.sqrt(6) * Math.sin(t) * Math.sin(0.4636), y: (t) => Math.cos(t) * Math.sin(0.4636) + Math.sqrt(6) * Math.sin(t) * Math.cos(0.4636), t0: 0, t1: 2 * Math.PI }, color: 'coral', width: 3 }],
                extra: ({ plot, p, s }) => { const a = (p.th * Math.PI) / 180, L = 3.2; return [[Math.cos(a), Math.sin(a)], [-Math.sin(a), Math.cos(a)]].map(([c, d]) => s('line', { x1: plot.X(-L * c), y1: plot.Y(-L * d), x2: plot.X(L * c), y2: plot.Y(L * d), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '6 4' })); },
                readout: (p) => { const a = (2 * p.th * Math.PI) / 180, Bp = 4 * Math.cos(a) - 3 * Math.sin(a), Ap = 3.5 + 1.5 * Math.cos(a) + 2 * Math.sin(a), Cp = 3.5 - 1.5 * Math.cos(a) - 2 * Math.sin(a); return `nueva ecuación: ${Ap.toFixed(2)}u² ${Bp >= 0 ? '+' : '−'} ${Math.abs(Bp).toFixed(2)}uv + ${Cp.toFixed(2)}v² = 6`; },
                goal: (p) => Math.abs(4 * Math.cos((2 * p.th * Math.PI) / 180) - 3 * Math.sin((2 * p.th * Math.PI) / 180)) < 0.02,
                hint: r`Necesitas $\tan 2\theta = \frac{4}{5 - 2} = \frac43$.`,
                solution: { th: 26.57 },
              },
              explain: r`En $\theta \approx 26.6°$ (donde $\tan 2\theta = \frac43$) la ecuación se convierte en $6u^2 + v^2 = 6$ o $u^2 + \frac{v^2}{6} = 1$: una elipse con los semiejes 1 y $\sqrt6$. Los nuevos coeficientes 6 y 1 son los **valores propios** de la matriz $\begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}$.`,
            },
            {
              type: 'numeric',
              title: "El discriminante",
              prompt: r`Sin girar, el signo de $B^2 - 4AC$ te indica el tipo: negativo para una elipse, cero para una parábola, positivo para una hipérbola. Calcúlelo para $5x^2 + 4xy + 2y^2 = 6$.`,
              answer: -24,
              explain: r`$4^2 - 4 \times 5 \times 2 = 16 - 40 = -24 < 0$: una elipse, como encontramos. Al girar los ejes nunca cambia $B^2 - 4AC$, por lo que se puede clasificar como cónica.`,
            },
            {
              type: 'mcq',
              title: "Clasificarlo",
              prompt: r`¿Qué tipo de cónica es $x^2 + 4xy + y^2 = 1$?`,
              choices: [
                { t: "Una hipérbola", ok: true },
                { t: "una elipse", why: r`Parece simétrico, pero $B^2 - 4AC = 16 - 4 = 12 > 0$.` },
                { t: "una parábola", why: r`Eso necesita $B^2 - 4AC = 0$; Aquí son 12.` },
              ],
              explain: r`$B^2 - 4AC = 16 - 4 = 12 > 0$, entonces es una hipérbola. Girando 45° se obtiene $3u^2 - v^2 = 1$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El alcance más largo",
              prompt: r`¿A qué distancia del centro llega la elipse $5x^2 + 4xy + 2y^2 = 6$ en su punto más lejano? (2 decimales.)`,
              answer: Math.sqrt(6),
              tol: 0.01,
              wrong: [{ v: 1, why: "Ese es el semieje más corto. En u² + v²/6 = 1 el más largo es a lo largo de v." }],
              explain: r`En coordenadas rotadas es $u^2 + \frac{v^2}{6} = 1$, por lo que el semieje más largo es $\sqrt6 \approx 2.45$, a lo largo de la dirección en $26.6° + 90° = 116.6°$.`,
            },
          ],
          recap: [
            "Un término xy significa que la cónica está inclinada.",
            "Gire θ con tan 2θ = B/(A − C) para eliminarlo.",
            "B² − 4AC < 0 elipse, = 0 parábola, > 0 hipérbola, sin cambios por rotación.",
          ],
        },
      ],
    },
  ],
};
