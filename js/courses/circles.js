import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;
const D = Math.PI / 180;
const P = (deg) => [Math.cos(deg * D), Math.sin(deg * D)];
const angleAt = ([px, py], [ax, ay], [bx, by]) => {
  const u = [ax - px, ay - py], v = [bx - px, by - py];
  const c = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v));
  return Math.acos(Math.max(-1, Math.min(1, c))) / D;
};
const f0 = (v) => Math.round(v).toString();
const dragAngle = (key) => ({ fn: (x, y) => ({ [key]: ((Math.atan2(y, x) / D) % 360 + 360) % 360 }), key });
const BOX = { kind: 'graph', equal: true, xmin: -1.45, xmax: 1.45, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 440 };

// shared drawing helpers
const seg = (plot, s, [x1, y1], [x2, y2], color, w = 3, dash) => s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: `var(--${color})`, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-dasharray': dash || null });
const circle = (plot, s) => s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 });
const label = (plot, s, [x, y], text, k = 1.17) => s('text', { x: plot.X(x * k), y: plot.Y(y * k) + 6, 'text-anchor': 'middle', style: 'font-weight:700;font-size:22px', text });
const dotO = (plot, s) => s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-ink' });

export default {
  id: 'circles',
  subject: 'math',
  title: "Teoremas de la circunferencia",
  level: "Intermedio",
  cover: 'circles',
  tagline: "Ángulos inscritos, Tales, cuadriláteros cíclicos, tangentes, sectores y potencia de un punto.",
  description: r`Los círculos esconden hermosos ángulos. Arrastra puntos alrededor de un círculo y observe cómo los ángulos permanecen misteriosamente constantes, descubra por qué cada ángulo en un semicírculo es un ángulo recto, use tangentes y cuerdas para resolver acertijos de geometría, mida arcos y sectores, y descubra el poder de un punto, que le indica qué tan lejos está el horizonte.`,
  prereq: "Geometría: demostraciones visuales",
  chapters: [
    {
      title: "Ángulos en círculos",
      summary: "Ángulos inscritos y centrales.",
      lessons: [
        {
          id: 'inscribed',
          title: "El ángulo inscrito",
          summary: "La mitad del ángulo en el centro.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Arrastra alrededor del círculo",
              body: r`Los puntos $A$ y $B$ se encuentran en un círculo con centro $O$. El punto $P$ también está en el círculo. Arrastra $P$ (y $A$ y $B$) y compare el **ángulo inscrito** $\angle APB$ con el **ángulo central** $\angle AOB$.`,
              widget: {
                ...BOX,
                params: { a: { min: 0, max: 359, step: 1, value: 210, slider: false }, b: { min: 0, max: 359, step: 1, value: 330, slider: false }, p: { min: 0, max: 359, step: 1, value: 100, slider: false } },
                extra: ({ plot, p, s }) => {
                  const A = P(p.a), B = P(p.b), Q = P(p.p);
                  return [circle(plot, s), seg(plot, s, [0, 0], A, 'blue', 2.5), seg(plot, s, [0, 0], B, 'blue', 2.5), seg(plot, s, Q, A, 'coral', 3), seg(plot, s, Q, B, 'coral', 3), dotO(plot, s), label(plot, s, A, 'A'), label(plot, s, B, 'B'), label(plot, s, Q, 'P'), s('text', { x: plot.X(0) + 10, y: plot.Y(0) + 20, style: 'font-weight:700;font-size:max(calc(15px * var(--fs, 1)), var(--fmin, 0px))', text: 'O' })];
                },
                points: [
                  { x: (p) => P(p.a)[0], y: (p) => P(p.a)[1], drag: dragAngle('a'), color: 'blue', r: 8 },
                  { x: (p) => P(p.b)[0], y: (p) => P(p.b)[1], drag: dragAngle('b'), color: 'blue', r: 8 },
                  { x: (p) => P(p.p)[0], y: (p) => P(p.p)[1], drag: dragAngle('p'), color: 'coral' },
                ],
                readout: (p) => {
                  const A = P(p.a), B = P(p.b), Q = P(p.p);
                  return r`$\coral{\angle APB = ${f0(angleAt(Q, A, B))}°}$ $\quad$ $\blue{\angle AOB = ${f0(angleAt([0, 0], A, B))}°}$`;
                },
              },
              after: r`Mientras $P$ permanezca en el mismo lado (el mismo **arco**), ¡$\angle APB$ no cambia en absoluto! Y siempre es **la mitad** del ángulo central $\angle AOB$ (cuando $P$ está en el arco mayor). Este es el **teorema de los ángulos inscritos**.`,
            },
            {
              type: 'explain',
              title: "Por que funciona",
              body: r`Dibuja el diámetro a través de $P$ y $O$. Los radios $OP$, $OA$ y $OB$ son iguales, por lo que los triángulos $OPA$ y $OPB$ son **isosceles**.

En el triángulo $OPA$, los dos ángulos de la base son iguales, digamos $x$. El ángulo exterior en $O$ es igual a la suma de los dos ángulos interiores opuestos: $2x$. De manera similar, el otro triángulo da $2y$. Entonces:
$$\angle AOB = 2x + 2y = 2(x + y) = 2\,\angle APB$$`,
            },
            {
              type: 'numeric',
              title: "Úselo",
              widget: {
                kind: 'figure', h: 280, label: "Un ángulo central de 110° y un ángulo inscrito en el arco mayor.", maxWidth: 460,
                draw: () => {
                  const O = [300, 140], R = 110, A = Dw.onCircle(O, R, 215), B = Dw.onCircle(O, R, 325), Pp = Dw.onCircle(O, R, 100);
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.seg(O, A, { color: 'blue' }), Dw.seg(O, B, { color: 'blue' }), Dw.seg(Pp, A, { color: 'coral' }), Dw.seg(Pp, B, { color: 'coral' }),
                    ...Dw.angle(O, A, B, { r: 30, text: '110°', color: 'blue', lr: 50 }), ...Dw.angle(Pp, A, B, { r: 44, text: '?', color: 'coral', lr: 66, size: 17 }),
                    ...Dw.point(O, 'O', { dx: 0, dy: -12 }), ...Dw.point(A, 'A', { dx: -14, dy: 14 }), ...Dw.point(B, 'B', { dx: 14, dy: 14 }), ...Dw.point(Pp, 'P', { dx: 0, dy: -14 })];
                },
              },
              prompt: r`Un ángulo central $\angle AOB$ es $110°$. ¿Cuál es el ángulo inscrito $\angle APB$, con $P$ en el arco mayor?`,
              unit: '°',
              answer: 55,
              wrong: [{ v: 220, why: "El ángulo inscrito es la mitad del ángulo central, no el doble." }, { v: 110, why: r`El ángulo inscrito es **la mitad** del central.` }, { v: 125, why: r`Ese es $180° - 55°$, el ángulo que obtendrías con $P$ en el arco **menor**.` }],
              explain: r`$\angle APB = \tfrac12 \times 110° = 55°$. (Si $P$ estuviera en el arco menor, el ángulo sería $180° - 55° = 125°$).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hazlo 40°",
              prompt: r`$A$ y $P$ están arreglados. Arrastra $B$ a lo largo del círculo hasta que el ángulo inscrito $\angle APB$ sea exactamente $40°$.`,
              widget: {
                ...BOX,
                params: { b: { min: 0, max: 359, step: 1, value: 330, slider: false } },
                extra: ({ plot, p, s }) => {
                  const A = P(200), B = P(p.b), Q = P(100);
                  return [circle(plot, s), seg(plot, s, [0, 0], A, 'blue', 2, '5 5'), seg(plot, s, [0, 0], B, 'blue', 2, '5 5'), seg(plot, s, Q, A, 'coral', 3), seg(plot, s, Q, B, 'coral', 3), dotO(plot, s), label(plot, s, A, 'A'), label(plot, s, B, 'B'), label(plot, s, Q, 'P')];
                },
                points: [{ x: (p) => P(p.b)[0], y: (p) => P(p.b)[1], drag: dragAngle('b'), color: 'blue' }],
                readout: (p) => r`$\angle APB = ${f0(angleAt(P(100), P(200), P(p.b)))}°$, $\;\angle AOB = ${f0(angleAt([0, 0], P(200), P(p.b)))}°$`,
                goal: (p) => Math.abs(angleAt(P(100), P(200), P(p.b)) - 40) < 0.6,
                hint: "El ángulo inscrito es la mitad del ángulo central, por lo que necesitas un ángulo central de 80°.",
                solution: { b: 280 },
              },
              explain: r`Necesitas $\angle AOB = 80°$: $B$ es $80°$ alrededor del círculo de $A$. Dondequiera que $P$ se encuentre en el arco principal, el ángulo inscrito es entonces $40°$.`,
            },
            { /*anim:circles*/
              type: 'explain',
              kicker: "Explora",
              title: "Deslizándose hacia una tangente",
              body: r`Mantenga fijo el acorde $AB$ y deslice $P$ alrededor del círculo hacia $A$. El ángulo inscrito $\angle APB$ nunca cambia. Mira en qué se convierte la línea $PA$ cuando $P$ llega a $A$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.9, xmax: 1.9, ymin: -1.25, ymax: 1.45, grid: false, axes: false, maxWidth: 480, clipExtra: true,
                animate: { param: 't', speed: 0.45, max: 4, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const aA = (-110 * Math.PI) / 180, aB = (-10 * Math.PI) / 180, u = Math.min(1, p.t / 3), e = u * u * (3 - 2 * u);
                  const aP = (120 * Math.PI) / 180 + ((250 - 120) * Math.PI / 180) * e;
                  const Q = (a) => [Math.cos(a), Math.sin(a)], A = Q(aA), B = Q(aB), P = Q(aP);
                  const X = ([x, y]) => [plot.X(x), plot.Y(y)];
                  const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  // the line through P and A, extended both ways (it becomes the tangent at A)
                  let d = [A[0] - P[0], A[1] - P[1]], L = Math.hypot(...d);
                  if (L < 1e-3) d = [-Math.sin(aA), Math.cos(aA)]; else d = [d[0] / L, d[1] / L];
                  const far = (pt, k) => X([pt[0] + d[0] * k, pt[1] + d[1] * k]);
                  const [lx1, ly1] = far(A, -3), [lx2, ly2] = far(A, 1.2);
                  els.push(s('line', { x1: lx1, y1: ly1, x2: lx2, y2: ly2, stroke: 'var(--blue)', 'stroke-width': 2.5, opacity: 0.8 }));
                  const [Ax, Ay] = X(A), [Bx, By] = X(B), [Px, Py] = X(P);
                  els.push(s('line', { x1: Px, y1: Py, x2: Bx, y2: By, stroke: 'var(--teal)', 'stroke-width': 2.5 }));
                  els.push(s('line', { x1: Ax, y1: Ay, x2: Bx, y2: By, stroke: 'var(--ink)', 'stroke-width': 3 }));
                  // angle mark at P between PA and PB
                  const toA = L < 1e-3 ? d : [A[0] - P[0], A[1] - P[1]];
                  const a1 = Math.atan2(toA[1], toA[0]), a2 = Math.atan2(B[1] - P[1], B[0] - P[0]);
                  let da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
                  const rr = 0.28, pts = [];
                  for (let i = 0; i <= 20; i++) { const a = a1 + (da * i) / 20; pts.push(X([P[0] + rr * Math.cos(a), P[1] + rr * Math.sin(a)])); }
                  els.push(s('path', { d: `M${Px} ${Py}L` + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z', class: 'fl-amber', opacity: 0.85 }));
                  for (const [pt, lab, dx, dy] of [[A, 'A', -18, 20], [B, 'B', 14, 18], [P, 'P', 0, -14]]) {
                    const [x, y] = X(pt);
                    els.push(s('circle', { cx: x, cy: y, r: 6, class: lab === 'P' ? 'fl-coral' : 'fl-ink' }));
                    els.push(s('text', { x: x + dx, y: y + dy, 'text-anchor': 'middle', class: 'lbl-math halo-text', text: lab }));
                  }
                  return els;
                },
                readout: (p) => (p.t < 3 ? r`$\angle APB = 50°$, dondequiera que esté $P$ en este arco` : r`$P$ ha llegado a $A$: la línea $PA$ ahora es la **tangente** en $A$, y el ángulo entre ella y la cuerda sigue siendo **50°**`),
              },
              after: r`Cuando $P$ se acerca a $A$, la línea $PA$ gira hasta tocar el círculo: se convierte en la **tangente** en $A$. El ángulo nunca cambió en el camino, por lo que el ángulo entre una tangente y una cuerda es igual al ángulo inscrito en el otro lado de la cuerda, la mitad del ángulo central. Aquí la cuerda subtiende a $100°$ en el centro, por lo que ambos ángulos son $50°$.`,
            },
            {
              type: 'numeric',
              title: "Tangente y cuerda",
              widget: {
                kind: 'figure', h: 290, label: "Una cuerda con un ángulo central de 80° y la tangente en un extremo.", maxWidth: 460,
                draw: () => {
                  const O = [300, 130], R = 100, A = Dw.onCircle(O, R, 230), B = Dw.onCircle(O, R, 310), t = [-0.766, 0.643];
                  const T1 = [B[0] + 100 * t[0], B[1] + 100 * t[1]], T2 = [B[0] - 110 * t[0], B[1] - 110 * t[1]];
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.seg(O, A, { color: 'blue', width: 2 }), Dw.seg(O, B, { color: 'blue', width: 2 }), Dw.seg(A, B, { width: 3 }), Dw.seg(T1, T2, { color: 'teal', width: 3 }),
                    ...Dw.angle(O, A, B, { r: 26, text: '80°', color: 'blue', lr: 44 }), ...Dw.angle(B, A, T1, { r: 40, text: '?', color: 'coral', lr: 58, size: 17 }),
                    Dw.label(T2[0] + 6, T2[1] - 8, "tangente", { size: 13, anchor: 'start', color: 'teal' }), ...Dw.point(O, 'O', { dy: -12 })];
                },
              },
              prompt: r`Una cuerda subtiende un ángulo de $80°$ en el centro. El ángulo entre la cuerda y la tangente en uno de sus extremos es igual al ángulo inscrito en la cuerda (el **teorema del segmento alterno**). ¿Qué tan grande es?`,
              unit: '°',
              answer: 40,
              explain: r`El ángulo inscrito es la mitad del ángulo central, $40°$, y el ángulo tangente-corda es igual a él. Puedes verlo como un ángulo inscrito cuyo vértice se ha deslizado a lo largo del círculo hasta el final de la cuerda.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El mejor asiento",
              prompt: r`En un teatro, todos los asientos en un cierto arco circular que pasa por los dos extremos del escenario ven el escenario exactamente en el mismo ángulo. ¿Por qué?`,
              choices: [
                { t: "Todos son ángulos inscritos que se encuentran en la misma cuerda (el escenario), por lo que son iguales.", ok: true },
                { t: "Porque están a la misma distancia del escenario.", why: "No lo son: algunos están más cerca que otros. Es el teorema del ángulo inscrito." },
                { t: "Es una coincidencia de la arquitectura.", why: "Es geometría garantizada: ángulos iguales inscritos en el mismo arco." },
              ],
              explain: r`Los dos extremos del escenario son $A$ y $B$; cada asiento en el arco es un punto $P$, y $\angle APB$ es el mismo para todos ellos. Los futbolistas utilizan la misma idea: los puntos desde los cuales la portería parece igualmente ancha se encuentran en círculos a través de los dos postes.`,
            },
          ],
          recap: [
            "El ángulo inscrito es la mitad del ángulo central en el mismo arco.",
            "Todos los ángulos inscritos en un mismo arco son iguales.",
            "La prueba utiliza triángulos isósceles formados por radios.",
          ],
        },
        {
          id: 'thales',
          title: "Ángulos en un semicírculo",
          summary: "Teorema de Tales",
          icon: 'sparkle',
          steps: [
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "A lo largo del diámetro",
              prompt: r`$AB$ es un **diámetro**. Arrastra $P$ a cualquier parte del círculo. ¿Qué es $\angle APB$? Mueve $P$ a la parte superior del círculo, para comprobar que el triángulo también es isósceles.`,
              widget: {
                ...BOX,
                params: { p: { min: 0, max: 359, step: 1, value: 130, slider: false } },
                extra: ({ plot, p, s }) => {
                  const A = [-1, 0], B = [1, 0], Q = P(p.p);
                  if (p.p % 180 === 0) return [circle(plot, s), seg(plot, s, A, B, 'blue', 3), dotO(plot, s), label(plot, s, A, 'A', 1.12), label(plot, s, B, 'B', 1.12)];
                  const u = [A[0] - Q[0], A[1] - Q[1]], v = [B[0] - Q[0], B[1] - Q[1]];
                  const nu = Math.hypot(...u), nv = Math.hypot(...v), k = 0.13;
                  const c1 = [Q[0] + (u[0] / nu) * k, Q[1] + (u[1] / nu) * k], c2 = [Q[0] + (v[0] / nv) * k, Q[1] + (v[1] / nv) * k], c3 = [c1[0] + (v[0] / nv) * k, c1[1] + (v[1] / nv) * k];
                  return [circle(plot, s), seg(plot, s, A, B, 'blue', 3), seg(plot, s, Q, A, 'coral', 3), seg(plot, s, Q, B, 'coral', 3), s('path', { d: `M${plot.X(c1[0])} ${plot.Y(c1[1])} L${plot.X(c3[0])} ${plot.Y(c3[1])} L${plot.X(c2[0])} ${plot.Y(c2[1])}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }), dotO(plot, s), label(plot, s, A, 'A', 1.12), label(plot, s, B, 'B', 1.12), label(plot, s, Q, 'P')];
                },
                points: [{ x: (p) => P(p.p)[0], y: (p) => P(p.p)[1], drag: dragAngle('p'), color: 'coral' }],
                readout: (p) => {
                  const Q = P(p.p);
                  return p.p % 180 === 0 ? r`$P$ está en $A$ o $B$: no hay triángulo` : r`$\angle APB = ${f0(angleAt(Q, [-1, 0], [1, 0]))}°$, $\;PA = ${(Math.hypot(Q[0] + 1, Q[1])).toFixed(2)}$, $\;PB = ${(Math.hypot(Q[0] - 1, Q[1])).toFixed(2)}$`;
                },
                goal: (p) => p.p === 90 || p.p === 270,
                hint: "Coloque P en la parte superior (o inferior) del círculo.",
                solution: { p: 90 },
              },
              explain: r`Cada ángulo en un semicírculo es un **ángulo recto**. Es el teorema del ángulo inscrito con un ángulo central de $180°$: la mitad de eso es $90°$. Este es el **teorema de Tales**, uno de los resultados más antiguos en geometría, atribuido a Tales de Mileto alrededor del año 600 a.C. En la parte superior, $PA = PB$ y el triángulo es un triángulo rectángulo isósceles.`,
            },
            {
              type: 'numeric',
              title: "Triángulo en semicírculo",
              widget: {
                kind: 'figure', h: 260, label: "Un triángulo con un diámetro de un lado y lados de 6 cm y 8 cm.", maxWidth: 460,
                draw: () => {
                  const O = [300, 150], R = 120, A = [O[0] - R, O[1]], B = [O[0] + R, O[1]], Pp = Dw.onCircle(O, R, 106.26);
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.poly([A, B, Pp], { fill: 'blue' }), Dw.rightAngle(Pp, A, B, 13), ...Dw.point(O, '', {}),
                    Dw.sideLabel(A, Pp, '6 cm', { off: 20, color: 'ink', size: 15 }), Dw.sideLabel(Pp, B, '8 cm', { off: 20, color: 'ink', size: 15 }), Dw.label(O[0], O[1] + 24, "diámetro", { size: 14, color: 'ink-2' })];
                },
              },
              prompt: r`Se dibuja un triángulo con un lado como diámetro de un círculo y su tercera esquina en el círculo. Sus otros dos lados miden 6 cm y 8 cm. ¿Cuál es el radio del círculo?`,
              unit: 'cm',
              answer: 5,
              wrong: [{ v: 10, why: "Ese es el diámetro (la hipotenusa). El radio es la mitad." }, { v: 7, why: "El triángulo es rectángulo: usa Pitágoras para el diámetro." }],
              explain: r`Según Tales, el ángulo opuesto al diámetro es $90°$, por lo que el diámetro es la hipotenusa: $\sqrt{36 + 64} = 10$ cm y el radio es 5 cm.`,
            },
            {
              type: 'interactive',
              title: "Ángulos rectos por todas partes",
              body: r`Ahora $P$ puede ir a cualquier parte, no sólo al círculo. Encuentra un punto $P$, bastante alejado de la línea $AB$, donde $\angle APB$ es exactamente $90°$.`,
              widget: {
                ...BOX,
                params: { x: { min: -1.4, max: 1.4, step: 0.01, value: 0.3, slider: false }, y: { min: -1.25, max: 1.25, step: 0.01, value: 0.5, slider: false } },
                extra: ({ plot, p, s }) => { const A = [-1, 0], B = [1, 0], Q = [p.x, p.y]; return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }), seg(plot, s, A, B, 'blue', 3), seg(plot, s, Q, A, 'coral', 3), seg(plot, s, Q, B, 'coral', 3), label(plot, s, A, 'A', 1.12), label(plot, s, B, 'B', 1.12)]; },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral' }],
                readout: (p) => (Math.abs(p.y) < 0.02 ? "P está en la recta AB" : r`$\angle APB = ${angleAt([p.x, p.y], [-1, 0], [1, 0]).toFixed(1)}°$ · distancia del centro: ${Math.hypot(p.x, p.y).toFixed(2)}`),
                goal: (p) => Math.abs(angleAt([p.x, p.y], [-1, 0], [1, 0]) - 90) < 1 && Math.abs(p.y) > 0.3,
                hint: "Dentro del círculo discontinuo el ángulo es mayor que 90°; afuera, más pequeño.",
                solution: { x: 0.6, y: 0.8 },
              },
              explain: r`Cada punto donde el ángulo es $90°$ se encuentra en el círculo discontinuo con diámetro $AB$: el **inverso** del teorema de Tales. Dentro del círculo el ángulo es **obtuso**, fuera es **agudo**. El círculo es el límite.`,
            },
            {
              type: 'numeric',
              title: "Un rectángulo en un círculo.",
              widget: {
                kind: 'figure', h: 270, label: "Un rectángulo de 5 cm por 12 cm con sus esquinas en un círculo.", maxWidth: 460,
                draw: () => {
                  const O = [300, 135], R = 117, a = 22.62, Q = [Dw.onCircle(O, R, a), Dw.onCircle(O, R, 180 - a), Dw.onCircle(O, R, 180 + a), Dw.onCircle(O, R, -a)];
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.poly(Q, { fill: 'teal' }), Dw.seg(Q[0], Q[2], { dash: '6 5', width: 2, color: 'ink-2' }),
                    Dw.sideLabel(Q[1], Q[0], '12 cm', { off: 16, color: 'ink', size: 15 }), Dw.sideLabel(Q[0], Q[3], '5 cm', { off: 22, color: 'ink', size: 15 })];
                },
              },
              prompt: r`Un rectángulo de 5 cm × 12 cm tiene sus cuatro esquinas en un círculo. ¿Cuál es el radio del círculo?`,
              unit: 'cm',
              answer: 6.5,
              tol: 0.01,
              wrong: [{ v: 13, why: "Esa es la diagonal, que es el diámetro. Reducirlo a la mitad." }, { v: 8.5, why: "Usa Pitágoras en la diagonal: √(25 + 144)." }],
              explain: r`Cada esquina ve las esquinas opuestas en ángulo recto, por lo que según Tales cada diagonal tiene un diámetro: $\sqrt{5^2 + 12^2} = 13$ cm, lo que da un radio $6.5$ cm.`,
            },
            {
              type: 'numeric',
              title: "El círculo circunstante",
              prompt: r`Un triángulo rectángulo tiene catetos de 7 cm y 24 cm. ¿Cuál es el radio del círculo que pasa por las tres esquinas?`,
              unit: 'cm',
              answer: 12.5,
              tol: 0.01,
              wrong: [{ v: 25, why: "Esa es la hipotenusa, que es el diámetro. El radio es la mitad." }],
              explain: r`La hipotenusa es $\sqrt{7^2 + 24^2} = 25$ cm. Según Tales es un diámetro, por lo que el radio es $12.5$ cm y el punto medio de la hipotenusa está igualmente lejos de las tres esquinas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Encontrar el centro",
              prompt: r`Tienes una mesa circular y una escuadra de carpintero (un ángulo recto). ¿Cómo puedes encontrar el centro de la mesa?`,
              choices: [
                { t: "Coloque la esquina en el borde, marque donde los dos brazos cruzan el borde (eso es un diámetro), luego repita y vea dónde se cruzan los dos diámetros.", ok: true },
                { t: "Pon la esquina en el centro y mira.", why: "¡Aún no sabes dónde está el centro!" },
                { t: "No se puede hacer sólo con una escuadra", why: "El teorema de Tales dice que los brazos de un ángulo recto con su esquina en el círculo se encuentran con el círculo en los extremos de un diámetro." },
              ],
              explain: r`Según Tales (al revés), un ángulo recto con su esquina en el círculo tiene sus brazos terminando en los dos extremos de un **diámetro**. Dibuja dos diámetros diferentes de esta manera y se cruzan en el centro.`,
            },
          ],
          recap: [
            "Un ángulo inscrito en un semicírculo siempre mide 90° (teorema de Tales).",
            "Por el contrario, un ángulo recto en un círculo subtiende un diámetro.",
            "Esto proporciona una forma práctica de encontrar el centro de un círculo.",
          ],
        },
      ],
    },
    {
      title: "Cuadriláteros, Tangentes y Cuerdas",
      summary: "Más datos sobre el círculo.",
      lessons: [
        {
          id: 'cyclic',
          title: "Cuadriláteros cíclicos",
          summary: "Los ángulos opuestos suman 180°",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cuatro puntos en un círculo",
              body: r`Un cuadrilátero con las cuatro esquinas de un círculo es **cíclico**. Arrastra las esquinas y compara ángulos **opuestos**.`,
              widget: {
                ...BOX,
                params: { a: { min: 0, max: 359, step: 1, value: 200, slider: false }, b: { min: 0, max: 359, step: 1, value: 290, slider: false }, c: { min: 0, max: 359, step: 1, value: 20, slider: false }, d: { min: 0, max: 359, step: 1, value: 120, slider: false } },
                extra: ({ plot, p, s }) => {
                  const pts = ['a', 'b', 'c', 'd'].map((k) => [p[k], k]).sort((x, y) => x[0] - y[0]).map(([deg, k]) => [P(deg), k]);
                  const d = pts.map(([[x, y]], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z';
                  return [circle(plot, s), s('path', { d, class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 3, 'stroke-linejoin': 'round' }), ...pts.map(([q, k]) => label(plot, s, q, k.toUpperCase()))];
                },
                points: ['a', 'b', 'c', 'd'].map((k) => ({ x: (p) => P(p[k])[0], y: (p) => P(p[k])[1], drag: dragAngle(k), color: 'violet', r: 8 })),
                readout: (p) => {
                  const pts = ['a', 'b', 'c', 'd'].map((k) => [p[k], k]).sort((x, y) => x[0] - y[0]);
                  if (new Set(pts.map((x) => x[0])).size < 4) return "Separe los cuatro puntos.";
                  const Q = pts.map(([deg]) => P(deg));
                  const ang = Q.map((q, i) => angleAt(q, Q[(i + 3) % 4], Q[(i + 1) % 4]));
                  const n = pts.map(([, k]) => k.toUpperCase());
                  return r`$\angle ${n[0]} + \angle ${n[2]} = ${f0(ang[0])}° + ${f0(ang[2])}° = ${f0(ang[0] + ang[2])}°$ $\quad$ $\angle ${n[1]} + \angle ${n[3]} = ${f0(ang[1] + ang[3])}°$`;
                },
              },
              after: r`Los ángulos opuestos siempre suman $180°$. ¿Por qué? Cada uno es un ángulo inscrito, y entre ellos forman el círculo **completo**: sus ángulos centrales suman $360°$, por lo que los ángulos inscritos suman la mitad de eso, $180°$.`,
            },
            {
              type: 'numeric',
              title: "Encuentra el ángulo",
              prompt: r`En un cuadrilátero cíclico $ABCD$, $\angle A = 75°$. ¿Qué es $\angle C$?`,
              unit: '°',
              answer: 105,
              wrong: [{ v: 75, why: "Los ángulos opuestos no son iguales; suman 180°." }, { v: 285, why: r`Los ángulos se suman a $180°$, no a $360°$.` }],
              explain: r`$\angle C = 180° - 75° = 105°$.`,
            },
            {
              type: 'numeric',
              title: "Un ángulo exterior",
              widget: {
                kind: 'figure', h: 290, label: "Cuadrilátero cíclico ABCD con DC extendido más allá de C", maxWidth: 460,
                draw: () => {
                  const O = [270, 140], R = 105, A = Dw.onCircle(O, R, 180), B = Dw.onCircle(O, R, 80), Cc = Dw.onCircle(O, R, 10), Dd = Dw.onCircle(O, R, 300);
                  const ext = [Cc[0] + (Cc[0] - Dd[0]) * 0.9, Cc[1] + (Cc[1] - Dd[1]) * 0.9];
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.poly([A, B, Cc, Dd], { fill: 'blue' }), Dw.seg(Cc, ext, { dash: '7 5' }),
                    ...Dw.angle(A, B, Dd, { r: 32, text: '70°', color: 'amber', lr: 52 }), ...Dw.angle(Cc, ext, B, { r: 30, text: '?', color: 'coral', lr: 50, size: 17 }),
                    ...Dw.point(A, 'A', { dx: -14, dy: 5 }), ...Dw.point(B, 'B', { dy: -12 }), ...Dw.point(Cc, 'C', { dx: 14, dy: 16 }), ...Dw.point(Dd, 'D', { dy: 22 })];
                },
              },
              prompt: r`En el cuadrilátero cíclico $ABCD$, el lado $DC$ se extiende más allá de $C$. Si $\angle A = 70°$, ¿cuál es el ángulo exterior en $C$?`,
              unit: '°',
              answer: 70,
              wrong: [{ v: 110, why: r`Ese es el ángulo interior en $C$. El ángulo exterior es $180° - 110°$.` }],
              explain: r`Interior $\angle C = 180° - 70° = 110°$, por lo que el ángulo exterior es $180° - 110° = 70°$: un ángulo exterior de un cuadrilátero cíclico **es igual al ángulo interior opuesto**.`,
            },
            {
              type: 'numeric',
              title: "Mismo arco, mismo ángulo",
              widget: {
                kind: 'figure', h: 280, label: "Puntos A, B, C, D en un círculo con C y D en el mismo lado de la cuerda AB", maxWidth: 460,
                draw: () => {
                  const O = [300, 140], R = 110, A = Dw.onCircle(O, R, 235), B = Dw.onCircle(O, R, 305), Cc = Dw.onCircle(O, R, 45), Dd = Dw.onCircle(O, R, 140);
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.seg(A, B), Dw.seg(Dd, A, { color: 'blue' }), Dw.seg(Dd, B, { color: 'blue' }), Dw.seg(Cc, A, { color: 'coral' }), Dw.seg(Cc, B, { color: 'coral' }),
                    ...Dw.angle(Dd, A, B, { r: 46, text: '35°', color: 'blue', lr: 66 }), ...Dw.angle(Cc, A, B, { r: 46, text: '?', color: 'coral', lr: 66, size: 17 }),
                    ...Dw.point(A, 'A', { dx: -12, dy: 18 }), ...Dw.point(B, 'B', { dx: 12, dy: 18 }), ...Dw.point(Cc, 'C', { dx: 14, dy: -6 }), ...Dw.point(Dd, 'D', { dx: -14, dy: -6 })];
                },
              },
              prompt: r`Los puntos $A, B, C, D$ se encuentran en un círculo, con $C$ y $D$ en el mismo lado de la cuerda $AB$. Si $\angle ADB = 35°$, ¿qué es $\angle ACB$?`,
              unit: '°',
              answer: 35,
              wrong: [{ v: 145, why: r`Eso sería para un punto en el **otro** lado de la cuerda (ángulos opuestos de un cuadrilátero cíclico).` }],
              explain: r`Ambos ángulos están en el mismo arco $AB$, por lo que ambos son la mitad del ángulo central: $\angle ACB = 35°$ también. Los ángulos en el mismo segmento son iguales, que es como los topógrafos alguna vez ubicaron las posiciones solo a partir de los ángulos.`,
            },
            {
              type: 'numeric',
              title: "Teorema de ptolomeo",
              prompt: r`Para cualquier cuadrilátero cíclico $ABCD$, el teorema de Ptolomeo dice $AC \cdot BD = AB \cdot CD + BC \cdot DA$. Para un rectángulo de 3 × 4 (que es cíclico), ¿cuál es $AC \cdot BD$?`,
              answer: 25,
              explain: r`$AB \cdot CD + BC \cdot DA = 3 \times 3 + 4 \times 4 = 25$, y de hecho ambas diagonales son 5. Para un rectángulo, el teorema de Ptolomeo es exactamente el teorema de Pitágoras.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué formas son cíclicas?",
              prompt: r`¿Cuál de estos se puede dibujar **siempre** con las cuatro esquinas de un círculo?`,
              choices: [
                { t: "Cualquier rectángulo", ok: true },
                { t: "cualquier rombo", why: r`Un rombo no cuadrado tiene ángulos opuestos como $60°$ y $60°$, que se suman a $120°$, no a $180°$.` },
                { t: "Cualquier paralelogramo", why: "Los ángulos opuestos de un paralelogramo son iguales, por lo que suman 180° sólo si ambos miden 90°." },
              ],
              explain: r`Los ángulos opuestos de un rectángulo son $90° + 90° = 180°$ ✓. Y lo contrario del teorema también se cumple: cualquier cuadrilátero cuyos ángulos opuestos sumen $180°$ es cíclico. Entonces los rectángulos siempre lo son. (El centro del círculo es donde se cruzan las diagonales).`,
            },
          ],
          recap: [
            "Un cuadrilátero cíclico tiene los cuatro vértices en un círculo.",
            "Sus ángulos opuestos suman 180° y viceversa.",
            "Los rectángulos son siempre cíclicos. Los rombos no cuadrados nunca lo son.",
          ],
        },
        {
          id: 'tangents',
          title: "Tangentes y cuerdas",
          summary: "Ángulos rectos y productos.",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Tangentes",
              body: r`Una **tangente** toca un círculo exactamente en un punto. Dos hechos clave:
- Una tangente es **perpendicular** al radio en el punto donde se toca.
- Desde un punto fuera del círculo, las dos tangentes al círculo tienen **longitudes iguales**.

Junto con Pitágoras, estos resuelven muchos problemas.`,
            },
            {
              type: 'numeric',
              title: "Longitud tangente",
              widget: {
                kind: 'figure', h: 240, label: "Una tangente desde un punto a 13 cm del centro de un círculo de 5 cm.", maxWidth: 480,
                draw: () => {
                  const k = 14, O = [150, 140], R = 5 * k, Pp = [O[0] + 13 * k, 140], T = Dw.onCircle(O, R, 67.38);
                  return [Dw.circle(O, R, { fill: 'blue' }), Dw.seg(O, Pp, { dash: '7 5', width: 2 }), Dw.seg(O, T, { width: 2.5 }), Dw.seg(T, Pp, { color: 'coral', width: 3 }), Dw.rightAngle(T, O, Pp, 12),
                    Dw.sideLabel(O, T, '5 cm', { off: 18, size: 14, color: 'ink' }), Dw.sideLabel(O, Pp, '13 cm', { off: -20, size: 14, color: 'ink' }), Dw.sideLabel(T, Pp, "¿tangente?", { off: 26, size: 14, color: 'coral' }),
                    ...Dw.point(O, '', {}), ...Dw.point(Pp, "punto", { dx: 10, dy: 5, anchor: 'start' })];
                },
              },
              prompt: r`Un punto está a 13 cm del centro de un círculo de 5 cm de radio. ¿Cuánto mide una tangente desde el punto a la circunferencia?`,
              unit: 'cm',
              answer: 12,
              wrong: [{ v: 8, why: r`La tangente, el radio y la distancia forman un triángulo rectángulo: usa Pitágoras, $\sqrt{13^2 - 5^2}$.` }, { v: 13.9, tol: 0.1, why: r`La distancia al centro (13) es la **hipotenusa**: resta, $\sqrt{169 - 25}$.` }],
              explain: r`El radio corta a la tangente en $90°$, por lo que $13^2 = 5^2 + t^2$ y $t = \sqrt{169 - 25} = \sqrt{144} = 12$ cm.`,
            },
            {
              type: 'explain',
              title: "Acordes cruzados",
              body: r`Cuando dos cuerdas $AB$ y $CD$ se cruzan en un punto $E$ dentro de un círculo:
$$AE \times EB = CE \times ED$$
Los triángulos $AEC$ y $DEB$ son **similares** (sus ángulos coinciden, según el teorema del ángulo inscrito), y los triángulos similares dan esta igualdad de productos.`,
            },
            {
              type: 'numeric',
              title: "Cinturón alrededor de dos tangentes",
              widget: {
                kind: 'figure', h: 300, label: "Tangentes PA y PB, y una tercera tangente en C que las encuentra en X e Y",
                draw: () => {
                  const O = [360, 150], R = 85, Pp = [90, 150], a = Math.acos(R / (O[0] - Pp[0])) * 180 / Math.PI, A = Dw.onCircle(O, R, 180 - a), B = Dw.onCircle(O, R, 180 + a), Cc = [O[0] - R, 150];
                  const at = (Q) => { const t = (Cc[0] - Pp[0]) / (Q[0] - Pp[0]); return [Cc[0], Pp[1] + (Q[1] - Pp[1]) * t]; };
                  const X = at(A), Y = at(B);
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.poly([Pp, X, Y], { fill: 'amber', stroke: null }), Dw.seg(Pp, A), Dw.seg(Pp, B), Dw.seg([Cc[0], X[1] - 22], [Cc[0], Y[1] + 22], { color: 'teal' }),
                    ...Dw.point(Pp, 'P', { dx: -12, dy: 5 }), ...Dw.point(A, 'A', { dy: -12 }), ...Dw.point(B, 'B', { dy: 24 }), ...Dw.point(Cc, 'C', { dx: 14, dy: 5, anchor: 'start' }),
                    ...Dw.point(X, 'X', { dx: -6, dy: -12 }), ...Dw.point(Y, 'Y', { dx: -6, dy: 26 }), Dw.label(160, 108, 'PA = 10 cm', { size: 14 })];
                },
              },
              prompt: r`Desde un punto externo $P$, dos tangentes tocan un círculo en $A$ y $B$. Una tercera tangente toca el círculo en $C$ (entre ellos) y se encuentra con $PA$ en $X$ y $PB$ en $Y$. Si $PA = 10$ cm, ¿cuál es el perímetro del triángulo $PXY$?`,
              unit: 'cm',
              answer: 20,
              wrong: [{ v: 10, why: r`Usa tangentes iguales: $XA = XC$ y $YB = YC$, por lo que el perímetro es igual a $PA + PB$.` }],
              explain: r`$XY = XC + CY = XA + YB$, por lo que el perímetro es $PX + XA + PY + YB = PA + PB = 10 + 10 = 20$ cm, ¡dondequiera que toque la tercera tangente!`,
            },
            {
              type: 'interactive',
              title: "Tangente de longitud 4",
              body: r`Arrastra el punto $P$ fuera de un círculo de radio 3. Encuentra una posición donde la tangente de $P$ tenga una longitud exactamente **4**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 8, ymin: -4, ymax: 4, grid: false, axes: false, maxWidth: 520,
                params: { d: { min: 3.2, max: 7.5, step: 0.05, value: 7, slider: false } },
                extra: ({ plot, p, s }) => { const r = 3, t = Math.sqrt(p.d * p.d - r * r), ang = Math.acos(r / p.d), T = [r * Math.cos(ang), r * Math.sin(ang)]; return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(3) - plot.X(0), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }), s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(T[0]), y2: plot.Y(T[1]), stroke: 'var(--blue)', 'stroke-width': 2 }), s('line', { x1: plot.X(p.d), y1: plot.Y(0), x2: plot.X(T[0]), y2: plot.Y(T[1]), stroke: 'var(--coral)', 'stroke-width': 3 }), s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(p.d), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 4, class: 'fl-ink' })]; },
                points: [{ x: (p) => p.d, y: () => 0, drag: { x: 'd' }, color: 'violet' }],
                readout: (p) => `distancia al centro ${p.d.toFixed(2)} · longitud tangente **${Math.sqrt(p.d * p.d - 9).toFixed(2)}**`,
                goal: (p) => Math.abs(Math.sqrt(p.d * p.d - 9) - 4) < 0.03,
                hint: "El radio corta a la tangente en ángulo recto.",
                solution: { d: 5 },
              },
              explain: r`A la distancia 5 del centro: el radio (3), la tangente (4) y la recta al centro (5) forman un triángulo rectángulo 3-4-5. La longitud tangente al cuadrado es siempre $d^2 - r^2$, la **potencia** del punto.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Acordes que se cruzan",
              widget: {
                kind: 'figure', h: 270, label: "Dos cuerdas se cruzan: una dividida en 4 cm y 6 cm, la otra en 3 cm y un trozo desconocido", maxWidth: 460,
                draw: () => {
                  const O = [300, 135], R = 115, A = Dw.onCircle(O, R, 165), B = Dw.onCircle(O, R, 345 + 12), Cc = Dw.onCircle(O, R, 245), Dd = Dw.onCircle(O, R, 75);
                  const x = (P1, P2, P3, P4) => { const d = (P1[0] - P2[0]) * (P3[1] - P4[1]) - (P1[1] - P2[1]) * (P3[0] - P4[0]); const t = ((P1[0] - P3[0]) * (P3[1] - P4[1]) - (P1[1] - P3[1]) * (P3[0] - P4[0])) / d; return [P1[0] + t * (P2[0] - P1[0]), P1[1] + t * (P2[1] - P1[1])]; };
                  const E = x(A, B, Cc, Dd);
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.seg(A, B, { color: 'blue' }), Dw.seg(Cc, Dd, { color: 'coral' }), ...Dw.point(E, '', {}),
                    Dw.sideLabel(A, E, '4 cm', { off: 16, size: 14, color: 'blue' }), Dw.sideLabel(E, B, '6 cm', { off: 16, size: 14, color: 'blue' }),
                    Dw.sideLabel(Cc, E, '3 cm', { off: -18, size: 14, color: 'coral' }), Dw.sideLabel(E, Dd, '?', { off: -16, size: 17, color: 'coral' })];
                },
              },
              prompt: r`Dos acordes se cruzan. Se parte en trozos de 4 cm y 6 cm. El otro tiene un trozo de 3 cm. ¿Cuánto mide su otra pieza?`,
              unit: 'cm',
              answer: 8,
              wrong: [{ v: 7, why: r`Los productos, no las sumas, son iguales: $4 \times 6 = 3 \times x$.` }, { v: 4.5, why: r`Configura $4 \times 6 = 3 \times x$, entonces $x = 24/3$.` }],
              explain: r`$4 \times 6 = 3 \times x$, entonces $x = 8$ cm. Esta relación (la **potencia de un punto**) es una herramienta poderosa para resolver problemas de geometría.`,
            },
          ],
          recap: [
            "Una tangente es perpendicular al radio en el punto de contacto.",
            "Las dos tangentes desde un punto exterior tienen la misma longitud.",
            r`Acordes cruzados: $AE \times EB = CE \times ED$.`,
          ],
        },
        {
          id: 'arcs',
          title: "Arcos y sectores",
          summary: "Rebanadas de un círculo",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Fracciones de un circulo",
              body: r`Un **sector** es una región de porción de pizza entre dos radios; su borde curvo es un **arco**. Si el ángulo en el centro es $\theta$ grados, el sector es la fracción $\frac{\theta}{360}$ del círculo completo:
$$\text{longitud de arco} = \frac{\theta}{360} \times 2\pi r, \qquad \text{área del sector} = \frac{\theta}{360} \times \pi r^2$$
En radianes es aún más sencillo: arco $= r\theta$ y área $= \tfrac12 r^2 \theta$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cortar una rebanada",
              prompt: r`Una pizza tiene un radio de 10 cm. Elige el ángulo de un corte cuya área sea exactamente $25\pi \approx 78.5\ \text{cm}^2$.`,
              widget: {
                ...BOX,
                params: { th: { min: 10, max: 180, step: 5, value: 60, label: "ángulo de corte", color: 'amber', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const u = plot.X(1) - plot.X(0), a = (p.th * Math.PI) / 180;
                  return [circle(plot, s), s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(1)} ${plot.Y(0)} A${u} ${u} 0 ${p.th > 180 ? 1 : 0} 0 ${plot.X(Math.cos(a))} ${plot.Y(Math.sin(a))} Z`, class: 'fl-amber', opacity: 0.8, stroke: 'var(--ink)', 'stroke-width': 2 })];
                },
                readout: (p) => r`área $= \frac{${p.th}}{360} \times \pi \times 10^2 = ${((p.th / 360) * Math.PI * 100).toFixed(1)}\ \text{cm}^2$`,
                goal: (p) => p.th === 90,
                hint: r`Toda la pizza es $100\pi$. Quieres una cuarta parte.`,
                solution: { th: 90 },
              },
              explain: r`$25\pi$ es una cuarta parte de $100\pi$, por lo que el ángulo de corte es $\frac14 \times 360° = 90°$.`,
            },
            {
              type: 'numeric',
              title: "Longitud del arco",
              prompt: r`El minutero de un reloj mide 12 cm de largo. ¿Qué distancia recorre su punta en 20 minutos? (1 decimal).`,
              unit: 'cm',
              answer: (1 / 3) * 2 * Math.PI * 12,
              tol: 0.06,
              wrong: [{ v: 2 * Math.PI * 12, tol: 0.1, why: "Esa es una hora completa. 20 minutos es un tercio de vuelta." }, { v: 240, why: "Utiliza la longitud del arco: un tercio de la circunferencia." }],
              explain: r`20 minutos son $\frac13$ de vuelta ($120°$): $\frac13 \times 2\pi \times 12 = 8\pi \approx 25.1$ cm.`,
            },
            {
              type: 'numeric',
              title: "Una porción de pizza",
              prompt: r`Una pizza tiene un radio de 10 cm. Una rebanada es un sector con ángulo $72°$ (una quinta parte de la pizza). ¿Cuál es su área? (1 decimal, en cm².)`,
              unit: 'cm²',
              answer: 0.5 * 100 * 72 * Math.PI / 180,
              tol: 0.06,
              wrong: [{ v: 314.2, tol: 0.1, why: r`Esa es toda la pizza. Toma un quinto.` }],
              explain: r`Área del sector $= \frac{72}{360} \times \pi \times 10^2 = 20\pi \approx 62.8$ cm². En radianes es $\frac12 r^2\theta$, la misma idea que da la longitud del arco $r\theta$.`,
            },
            {
              type: 'numeric',
              title: "Radianes",
              prompt: r`Un arco de 5 cm de longitud se encuentra en una circunferencia de 2 cm de radio. ¿Qué ángulo subtiende, en **radianes**?`,
              answer: 2.5,
              tol: 0.001,
              explain: r`En radianes, el ángulo $= \frac{\text{arco}}{\text{radio}} = \frac52 = 2.5$, aproximadamente $143°$. Los radianes miden los ángulos por la longitud del arco, por lo que $s = r\theta$ no necesita factor de conversión.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Inicios escalonados",
              prompt: r`En una pista de atletismo, cada carril tiene un radio de 1,22 m más ancho que el que está dentro de él. En una carrera de 400 m, los corredores dan dos curvas semicirculares (un círculo completo en total). ¿Cuánto más recorre un corredor en un carril si ambos comienzan en la misma línea? (2 decimales.)`,
              unit: 'm',
              answer: 2 * Math.PI * 1.22,
              tol: 0.01,
              wrong: [{ v: 1.22, why: "El radio adicional suma 2π × 1,22 a la longitud de un círculo completo." }, { v: Math.PI * 1.22, tol: 0.01, why: "Ésa es una curva. Una carrera de 400 m tiene dos curvas: un círculo completo." }],
              explain: r`La circunferencia crece $2\pi \times \Delta r = 2\pi \times 1.22 \approx 7.67$ m por carril, independientemente del tamaño de la pista. Por este motivo, los carriles exteriores comienzan unos 7,67 m más adelante.`,
            },
          ],
          recap: [
            r`Longitud del arco $= \frac{\theta}{360} \times 2\pi r$; área del sector $= \frac{\theta}{360} \times \pi r^2$.`,
            r`En radianes: arco $= r\theta$, área $= \frac12 r^2\theta$.`,
            r`Agregar $\Delta r$ al radio de un círculo agrega $2\pi\,\Delta r$ a su circunferencia.`,
          ],
        },
        {
          id: 'power',
          title: "Potencia de un punto",
          summary: "Un producto que nunca cambia",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Secantes desde un punto",
              body: r`Desde un punto $P$ fuera del círculo, dibuja una línea que corte el círculo en $A$ y $B$ (una **secante**). Gire la línea y observe el producto $PA \times PB$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 3.2, ymin: -1.5, ymax: 1.5, grid: false, axes: false, maxWidth: 520,
                params: { a: { min: -25, max: 25, step: 1, value: 10, label: "ángulo de línea", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const Pp = [2.5, 0], ang = Math.PI + (p.a * Math.PI) / 180, dx = Math.cos(ang), dy = Math.sin(ang);
                  // solve |Pp + t d| = 1
                  const b = 2 * (Pp[0] * dx + Pp[1] * dy), c = Pp[0] ** 2 + Pp[1] ** 2 - 1, disc = b * b - 4 * c;
                  const els = [circle(plot, s), dotO(plot, s)];
                  if (disc > 0) {
                    const t1 = (-b - Math.sqrt(disc)) / 2, t2 = (-b + Math.sqrt(disc)) / 2;
                    const A = [Pp[0] + t1 * dx, Pp[1] + t1 * dy], B = [Pp[0] + t2 * dx, Pp[1] + t2 * dy];
                    els.push(seg(plot, s, Pp, B, 'violet', 3), s('circle', { cx: plot.X(A[0]), cy: plot.Y(A[1]), r: 6, class: 'fl-coral' }), s('circle', { cx: plot.X(B[0]), cy: plot.Y(B[1]), r: 6, class: 'fl-coral' }));
                  }
                  const tl = Math.sqrt(2.5 * 2.5 - 1), ta = Math.asin(1 / 2.5);
                  els.push(seg(plot, s, Pp, [Pp[0] - tl * Math.cos(ta), tl * Math.sin(ta)], 'teal', 2, '6 5'));
                  els.push(s('circle', { cx: plot.X(Pp[0]), cy: plot.Y(Pp[1]), r: 7, class: 'fl-ink' }), s('text', { x: plot.X(Pp[0]) + 10, y: plot.Y(0) + 22, style: 'font-weight:700;font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px))', text: 'P' }));
                  return els;
                },
                readout: (p) => {
                  const ang = Math.PI + (p.a * Math.PI) / 180, dx = Math.cos(ang), dy = Math.sin(ang);
                  const b = 2 * (2.5 * dx), c = 2.5 * 2.5 - 1, disc = b * b - 4 * c;
                  if (disc <= 0) return "La línea no pasa por el círculo.";
                  const t1 = (-b - Math.sqrt(disc)) / 2, t2 = (-b + Math.sqrt(disc)) / 2;
                  return r`$PA = ${t1.toFixed(2)}$, $\;PB = ${t2.toFixed(2)}$, $\;PA \times PB = ${(t1 * t2).toFixed(2)}$, $\;PT^2 = ${(2.5 * 2.5 - 1).toFixed(2)}$`;
                },
              },
              after: r`El producto permanece en **5,25** para cada línea y es igual al cuadrado de la longitud tangente $PT$ (discontinua). Esta constante es la **potencia** del punto $P$: para un punto a la distancia $d$ del centro de un círculo de radio $r$, es $d^2 - r^2$.`,
            },
            {
              type: 'numeric',
              title: "Tangente de secante",
              widget: {
                kind: 'figure', h: 250, label: "Una secante de P a A y B, y una tangente de P",
                draw: () => {
                  const O = [370, 130], R = 95, Pp = [70, 130], A = [O[0] - R, 130], B = [O[0] + R, 130], a = Math.acos(R / (O[0] - Pp[0])) * 180 / Math.PI, T = Dw.onCircle(O, R, 180 - a);
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.seg(Pp, B, { color: 'blue' }), Dw.seg(Pp, T, { color: 'coral' }),
                    ...Dw.point(Pp, 'P', { dx: -12, dy: 5 }), ...Dw.point(A, 'A', { dx: -12, dy: 22 }), ...Dw.point(B, 'B', { dx: 12, dy: 22 }), ...Dw.point(T, 'T', { dy: -12 }),
                    Dw.label((Pp[0] + A[0]) / 2, 152, 'PA = 4', { size: 14, color: 'blue' }), Dw.seg([Pp[0], 236], [B[0], 236], { color: 'blue', width: 1.5 }), Dw.seg([Pp[0], 229], [Pp[0], 243], { color: 'blue', width: 1.5 }), Dw.seg([B[0], 229], [B[0], 243], { color: 'blue', width: 1.5 }), Dw.label(150, 230, 'PB = 9', { size: 14, color: 'blue' }), Dw.sideLabel(Pp, T, 'PT = ?', { off: 16, size: 14, color: 'coral' })];
                },
              },
              prompt: r`Desde un punto $P$, una secante corta a un círculo en $A$ y $B$ con $PA = 4$ y $PB = 9$. ¿Cuánto mide una tangente desde $P$?`,
              answer: 6,
              wrong: [{ v: 6.5, why: r`Es la media geométrica, no el promedio: $PT^2 = 4 \times 9$.` }, { v: 36, why: "Eso es PT². Saca la raíz cuadrada." }],
              explain: r`$PT^2 = PA \times PB = 36$, entonces $PT = 6$.`,
            },
            {
              type: 'numeric',
              title: "Acordes cruzados",
              widget: {
                kind: 'figure', h: 270, label: "Cruce de dos acordes: piezas 3 y 8, y 4 y x", maxWidth: 460,
                draw: () => {
                  const O = [300, 135], R = 115, A = Dw.onCircle(O, R, 160), B = Dw.onCircle(O, R, 352), Cc = Dw.onCircle(O, R, 235), Dd = Dw.onCircle(O, R, 62);
                  const x = (P1, P2, P3, P4) => { const d = (P1[0] - P2[0]) * (P3[1] - P4[1]) - (P1[1] - P2[1]) * (P3[0] - P4[0]); const t = ((P1[0] - P3[0]) * (P3[1] - P4[1]) - (P1[1] - P3[1]) * (P3[0] - P4[0])) / d; return [P1[0] + t * (P2[0] - P1[0]), P1[1] + t * (P2[1] - P1[1])]; };
                  const E = x(A, B, Cc, Dd);
                  return [Dw.circle(O, R, { width: 2.5 }), Dw.seg(A, B, { color: 'blue' }), Dw.seg(Cc, Dd, { color: 'coral' }), ...Dw.point(E, 'P', { dx: 12, dy: 20 }),
                    Dw.sideLabel(A, E, '3', { off: 16, size: 16, color: 'blue' }), Dw.sideLabel(E, B, '8', { off: 16, size: 16, color: 'blue' }),
                    Dw.sideLabel(Cc, E, '4', { off: -18, size: 16, color: 'coral' }), Dw.sideLabel(E, Dd, 'x', { off: -16, size: 17, color: 'coral' })];
                },
              },
              prompt: r`La misma idea funciona dentro del círculo. Dos cuerdas se cruzan en un punto $P$: una se divide en trozos de 3 y 8, el otro en trozos de 4 y $x$. Dado que $PA \times PB$ es el mismo para todos los acordes hasta $P$, ¿qué es $x$?`,
              answer: 6,
              wrong: [{ v: 7, why: r`Los **productos** son iguales, no las sumas: $3 \times 8 = 4x$.` }, { v: 32 / 3, tol: 0.01, why: r`Comprueba qué piezas se emparejan: $3 \times 8 = 4 \times x$.` }],
              explain: r`$3 \times 8 = 24 = 4 \times x$, entonces $x = 6$. Para un punto interior, la constante es $r^2 - d^2$ (o, con longitudes con signo, $d^2 - r^2$ es negativa): la potencia de un punto es positiva fuera del círculo, cero en él y negativa dentro.`,
            },
            {
              type: 'mcq',
              title: "Potencia en el centro",
              prompt: r`¿Cuál es la potencia ($d^2 - r^2$) del centro de un círculo con radio 5?`,
              choices: [
                { t: '−25', ok: true },
                { t: '0', why: "Eso es para puntos del círculo. El centro está a la distancia 0, no 5." },
                { t: '25', why: r`$d = 0$, entonces $d^2 - r^2 = 0 - 25$.` },
              ],
              explain: r`$0^2 - 5^2 = -25$, el valor más negativo: cada cuerda que pasa por el centro es un diámetro dividido en $5 \times 5$. La potencia de un punto unifica tangentes, secantes y cuerdas en una sola fórmula.`,
            },
            {
              type: 'mcq',
              title: "Dentro del circulo",
              prompt: r`La potencia de un punto $P$ es $d^2 - r^2$, donde $d$ es su distancia al centro. ¿Cuál es el signo de un punto **dentro** del círculo y qué significa?`,
              choices: [
                { t: r`Negativo: para cuerdas cruzadas, los productos PA·PB son iguales a r² − d²`, ok: true },
                { t: r`Positivo, como fuera.`, why: r`En el interior, $d < r$, entonces $d^2 - r^2 < 0$.` },
                { t: r`Cero`, why: r`El cero es para puntos exactamente en el círculo.` },
              ],
              explain: r`En el exterior, la potencia es la longitud tangente al cuadrado; en el círculo es 0; en su interior es negativo, y su tamaño $r^2 - d^2$ es el producto de las dos piezas de cualquier cuerda hasta $P$. Una fórmula cubre los tres casos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué tan lejos está el horizonte?",
              prompt: r`Estás parado en un acantilado a 100 m sobre el mar. Su línea de visión hacia el horizonte es una tangente a la Tierra (radio 6371 km). Por la potencia de un punto, $d^2 = h(2R + h) \approx 2Rh$. ¿A qué distancia está el horizonte, en kilómetros? (1 decimal).`,
              unit: 'km',
              answer: Math.sqrt(2 * 6371000 * 100) / 1000,
              tol: 0.1,
              wrong: [{ v: Math.sqrt(6371000 * 100) / 1000, tol: 0.2, why: r`No te olvides del 2: $d \approx \sqrt{2Rh}$.` }],
              explain: r`La secante que pasa por el centro de la Tierra tiene parte externa $h$ y longitud total $2R + h$, por lo tanto $d^2 \approx 2Rh = 2 \times 6.371 \times 10^6 \times 100$, lo que da $d \approx 35.7$ km. Situada en una playa (ojos a 1,7 m), el horizonte está a sólo unos 4,7 km de distancia.`,
            },
          ],
          recap: [
            r`Para cualquier línea que pase por $P$ y se encuentre con el círculo en $A$ y $B$, $PA \times PB$ es constante.`,
            r`Es igual a la longitud tangente al cuadrado: $PT^2 = d^2 - r^2$.`,
            r`Distancia al horizonte: $d \approx \sqrt{2Rh}$.`,
          ],
        },
        {
          id: 'nine-point',
          title: "El círculo de nueve puntos",
          summary: "Una sorpresa escondida en cada triángulo",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Nueve puntos, un círculo",
              body: r`Dibuja cualquier triángulo y marca:
- los **puntos medios** de los tres lados;
- los **pies de las altitudes** (donde la perpendicular de cada esquina se encuentra con el lado opuesto);
- los puntos medios de los segmentos que unen cada esquina con el **ortocentro** $H$ (donde se encuentran las altitudes).

Los nueve se encuentran en un solo círculo, descubierto a principios del siglo XIX. Su radio es exactamente **la mitad** del circunradio $R$, y su centro se encuentra a medio camino entre el circuncentro $O$ y el ortocentro $H$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Arrastra la esquina",
              body: r`Arrastra la esquina superior. Los puntos coralinos son los puntos medios laterales, los azules los pies de las altitudes y los verde azulado los puntos medios hacia el ortocentro.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -3.5, ymax: 5.5, grid: false, axes: false, maxWidth: 420, pad: 6,
                params: { cx: { min: -4, max: 4, step: 0.01, value: 0.8, slider: false }, cy: { min: 0.6, max: 5, step: 0.01, value: 3.4, slider: false } },
                points: [{ x: (p) => p.cx, y: (p) => p.cy, drag: { x: 'cx', y: 'cy' }, color: 'violet' }],
                extra: ({ plot, p, s }) => { const A = [-3, -1.5], B = [3.2, -1.5], C = [p.cx, p.cy], mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], foot = (P, Q, R) => { const dx = R[0] - Q[0], dy = R[1] - Q[1], t = ((P[0] - Q[0]) * dx + (P[1] - Q[1]) * dy) / (dx * dx + dy * dy); return [Q[0] + t * dx, Q[1] + t * dy]; }; const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])), sq = (P) => P[0] ** 2 + P[1] ** 2, O = [(sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / d, (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / d], H = [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]], N = mid(O, H), R = Math.hypot(A[0] - O[0], A[1] - O[1]), L = (P, Q, st) => s('line', { x1: plot.X(P[0]), y1: plot.Y(P[1]), x2: plot.X(Q[0]), y2: plot.Y(Q[1]), stroke: st, 'stroke-width': 1.3, 'stroke-dasharray': '4 4' }), dot = (P, c) => s('circle', { cx: plot.X(P[0]), cy: plot.Y(P[1]), r: 5, class: `fl-${c}` }); return [s('circle', { cx: plot.X(N[0]), cy: plot.Y(N[1]), r: (plot.X(R / 2) - plot.X(0)), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2 }), s('path', { d: `M${plot.X(A[0])} ${plot.Y(A[1])} L${plot.X(B[0])} ${plot.Y(B[1])} L${plot.X(C[0])} ${plot.Y(C[1])} Z`, fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2 }), L(A, foot(A, B, C), 'var(--blue)'), L(B, foot(B, C, A), 'var(--blue)'), L(C, foot(C, A, B), 'var(--blue)'), dot(mid(A, B), 'coral'), dot(mid(B, C), 'coral'), dot(mid(C, A), 'coral'), dot(foot(A, B, C), 'blue'), dot(foot(B, C, A), 'blue'), dot(foot(C, A, B), 'blue'), dot(mid(A, H), 'teal'), dot(mid(B, H), 'teal'), dot(mid(C, H), 'teal')]; },
                readout: (p) => { const A = [-3, -1.5], B = [3.2, -1.5], C = [p.cx, p.cy], a = Math.hypot(B[0] - C[0], B[1] - C[1]), b = Math.hypot(A[0] - C[0], A[1] - C[1]), c = 6.2, area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2, R = (a * b * c) / (4 * area); return `circunradio R = ${R.toFixed(2)} · radio de nueve puntos **${(R / 2).toFixed(2)}** = R/2`; },
              },
              after: r`Independientemente de cómo arrastres, los nueve puntos permanecen en el círculo violeta. Cuando el triángulo adquiere un ángulo obtuso, el ortocentro se mueve fuera de él y algunos pies aterrizan en los lados extendidos, pero el círculo aún pasa por los nueve.`,
            },
            {
              type: 'mcq',
              title: "Un triángulo equilátero",
              prompt: r`En un triángulo equilátero, ¿cuántos puntos **diferentes** hay entre los nueve?`,
              choices: [
                { t: "6: cada pie de altitud es también un punto medio lateral", ok: true },
                { t: "9: siempre son diferentes", why: "En un triángulo equilátero cada altura toca al lado opuesto exactamente en su punto medio." },
                { t: '3', why: "Los pies coinciden con los puntos medios, pero los tres puntos a medio camino del ortocentro vuelven a ser diferentes." },
              ],
              explain: r`Cada altitud se encuentra con su lado en el punto medio, por lo que 6 de los puntos se emparejan en 3. Junto con los 3 puntos medios hacia el centro, eso hace **6** puntos distintos, todos en el círculo inscrito en el triángulo.`,
            },
            {
              type: 'numeric',
              title: "Un triangulo rectángulo",
              prompt: r`Un triángulo rectángulo tiene catetos 6 y 8. Su circunferencia circunscrita tiene como diámetro la hipotenusa. ¿Cuál es el radio de su círculo de nueve puntos?`,
              answer: 2.5,
              tol: 0.01,
              explain: r`La hipotenusa es 10, por lo que el circunradio es 5 (¡el ángulo en un semicírculo es un ángulo recto!) y el radio de nueve puntos es $\frac52 = 2.5$. En un triángulo rectángulo, el ortocentro es la propia esquina rectángulo.`,
            },
            {
              type: 'mcq',
              title: "Tocando círculos",
              prompt: r`El teorema de Feuerbach (1822) añade una sorpresa más sobre el círculo de nueve puntos. ¿Qué dice?`,
              choices: [
                { t: r`Toca el círculo interior y los tres círculos exteriores del triángulo.`, ok: true },
                { t: r`pasa por el circuncentro`, why: r`Pasa por nueve puntos especiales, pero generalmente no por el circuncentro.` },
                { t: r`Siempre es el circulo`, why: r`Sólo para el triángulo equilátero coinciden.` },
              ],
              explain: r`La circunferencia de nueve puntos es tangente a la circunferencia inscrita del triángulo y a sus tres circunferencias escritas. Es uno de los resultados más famosos de la geometría de triángulos, y el punto de tangencia con la circunferencia se llama punto de Feuerbach.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "En la línea de Euler",
              prompt: r`El circuncentro $O$, el centroide $G$, el centro de nueve puntos $N$ y el ortocentro $H$ se encuentran en una línea, la línea de Euler, con $G$ a un tercio del camino desde $O$ a $H$ y $N$ a la mitad. Si $OH = 12$, ¿a qué distancia está $G$ de $N$?`,
              answer: 2,
              wrong: [{ v: 6, why: "Eso está activado. G está en 4 desde O, N en 6." }, { v: 4, why: "Eso es OG. N está a 6 de O." }],
              explain: r`Midiendo desde $O$: $G$ está en $\frac{12}{3} = 4$ y $N$ en $\frac{12}{2} = 6$, por lo que $GN = 2$. Los cuatro centros siempre se encuentran en estas proporciones fijas, $OG : GN : NH = 2 : 1 : 3$.`,
            },
          ],
          recap: [
            "Puntos medios laterales, pies de altitud y puntos medios con respecto al ortocentro: nueve puntos en un círculo.",
            "Su radio es la mitad del circunradio.",
            "Su centro es el punto medio de O y H en la recta de Euler.",
          ],
        },
      ],
    },
  ],
};
