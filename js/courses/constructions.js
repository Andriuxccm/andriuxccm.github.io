import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;
const D = Math.PI / 180;
const arcPath = (plot, cx, cy, rad, a0, a1) => {
  let d = '';
  for (let i = 0; i <= 40; i++) {
    const a = (a0 + ((a1 - a0) * i) / 40) * D;
    d += `${i ? 'L' : 'M'}${plot.X(cx + rad * Math.cos(a)).toFixed(1)} ${plot.Y(cy + rad * Math.sin(a)).toFixed(1)}`;
  }
  return d;
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const VILLAGES = [[-2.2, -1.2, 'A'], [2.4, -1.0, 'B'], [0.4, 2.0, 'C']];
const wellDists = (p) => VILLAGES.map(([x, y]) => Math.hypot(x - p.wx, y - p.wy));

// spiral of Theodorus: outer corners P_k at radius √k; triangle k is O, P_k, P_(k+1), with a right angle at P_k
let THEO = null;
const theodorus = () => THEO || (THEO = (() => {
  const pts = [[1, 0]];
  let th = 0;
  for (let k = 1; k <= 20; k++) {
    th += Math.atan(1 / Math.sqrt(k));
    pts.push([Math.sqrt(k + 1) * Math.cos(th), Math.sqrt(k + 1) * Math.sin(th)]);
  }
  return pts;
})());
const theoTurn = (n) => { let t = 0; for (let k = 1; k <= n; k++) t += (Math.atan(1 / Math.sqrt(k)) * 180) / Math.PI; return t; };

export default {
  id: 'constructions',
  subject: 'math',
  title: "Construcciones con regla y compás",
  level: "Intermedio",
  cover: 'constructions',
  tagline: "Construye geometría a partir de dos herramientas simples y descubra los problemas que nunca podrán resolver.",
  description: r`Con nada más que un compás y una regla sin marcar, los antiguos griegos construyeron triángulos, bisectrices, hexágonos y pentágonos. Tres acertijos los derrotaron durante más de 2.000 años. Aprenda las construcciones, siga al adolescente Gauss hasta el polígono de 17 lados y vea cómo el álgebra finalmente demostró que algunas construcciones son imposibles.`,
  prereq: "Geometría: demostraciones visuales",
  chapters: [
    {
      title: "Las reglas del juego",
      summary: "Dos herramientas y las primeras construcciones.",
      lessons: [
        {
          id: 'tools',
          title: "Las herramientas de Euclides",
          summary: "Círculos, rectas y un triángulo equilátero.",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Sólo dos movimientos",
              body: r`Alrededor del año 300 a. C., Euclides construyó la geometría a partir de unas pocas reglas iniciales. En la práctica, se reducen a dos herramientas:

- Una **regla**: dibuja la línea que pasa por dos puntos que ya tienes. **No tiene marcas**, por lo que no puedes medir con él.
- Una **brújula**: dibuja un círculo con un centro determinado, pasando por un punto determinado.

Los nuevos puntos aparecen sólo donde se cruzan líneas y círculos. Todo en este curso se construye a partir de estos movimientos. Es un juego con reglas estrictas y lo divertido está en ver qué permiten las reglas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La primera construcción de Euclides.",
              prompt: r`La primera proposición de los *Elementos* de Euclides: construir un **triángulo equilátero** en el segmento $AB$. Los arcos son círculos centrados en $A$ y $B$, cada uno con radio $AB$. Arrastra $C$ al lugar correcto.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: 1, axes: false, maxWidth: 560,
                params: { cx: { min: 0, max: 10, step: 0.05, value: 8, slider: false }, cy: { min: 0, max: 7, step: 0.05, value: 3.5, slider: false } },
                points: [{ x: (p) => p.cx, y: (p) => p.cy, drag: { x: 'cx', y: 'cy' }, color: 'teal', label: 'C', labelDx: 12, labelDy: -12 }],
                extra: ({ plot, p, s }) => {
                  const A = [3, 2], B = [7, 2], C = [p.cx, p.cy];
                  return [
                    s('path', { d: arcPath(plot, 3, 2, 4, 20, 100), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    s('path', { d: arcPath(plot, 7, 2, 4, 80, 160), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    s('path', { d: `M${plot.X(A[0])} ${plot.Y(A[1])} L${plot.X(C[0])} ${plot.Y(C[1])} L${plot.X(B[0])} ${plot.Y(B[1])}`, fill: 'none', stroke: 'var(--teal)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(A[0]), y1: plot.Y(A[1]), x2: plot.X(B[0]), y2: plot.Y(B[1]), stroke: 'var(--ink)', 'stroke-width': 3.5 }),
                    s('circle', { cx: plot.X(A[0]), cy: plot.Y(A[1]), r: 7, class: 'fl-blue' }),
                    s('circle', { cx: plot.X(B[0]), cy: plot.Y(B[1]), r: 7, class: 'fl-coral' }),
                    s('text', { x: plot.X(A[0]) - 22, y: plot.Y(A[1]) + 20, class: 'lbl', text: 'A' }),
                    s('text', { x: plot.X(B[0]) + 12, y: plot.Y(B[1]) + 20, class: 'lbl', text: 'B' }),
                  ];
                },
                readout: (p) => {
                  const C = [p.cx, p.cy];
                  return r`$AB = 4.00$, $\;CA = ${dist(C, [3, 2]).toFixed(2)}$, $\;CB = ${dist(C, [7, 2]).toFixed(2)}$`;
                },
                goal: (p) => Math.abs(dist([p.cx, p.cy], [3, 2]) - 4) < 0.08 && Math.abs(dist([p.cx, p.cy], [7, 2]) - 4) < 0.08,
                hint: "Cada punto del arco azul está exactamente a AB de A. Cada punto del arco de coral está a AB de B.",
                solution: { cx: 5, cy: 5.45 },
              },
              explain: r`$C$ se encuentra donde se cruzan los dos arcos. Estar en el círculo alrededor de $A$ significa $CA = AB$; estar en el círculo alrededor de $B$ significa $CB = AB$. Entonces los tres lados son iguales. Esa es toda la prueba, y es exactamente cómo Euclides abre los *Elementos*.`,
            },
            {
              type: 'numeric',
              title: "¿Qué altura tiene?",
              widget: {
                kind: 'figure', h: 270, label: "Triángulo equilátero ABC construido sobre AB = 4 con dos círculos", maxWidth: 460,
                draw: () => {
                  const k = 40, A = [300 - 2 * k, 200], B = [300 + 2 * k, 200], Cc = [300, 200 - 2 * Math.sqrt(3) * k];
                  return [Dw.circle(A, 4 * k, { stroke: 'ink-3', width: 1.5, dash: '5 6' }), Dw.circle(B, 4 * k, { stroke: 'ink-3', width: 1.5, dash: '5 6' }), Dw.poly([A, B, Cc], { fill: 'blue' }),
                    Dw.seg(Cc, [300, 200], { color: 'coral', width: 2.5, dash: '7 5' }), Dw.rightAngle([300, 200], Cc, B, 11), Dw.label(310, 160, "¿altura?", { size: 14, anchor: 'start', color: 'coral' }),
                    ...Dw.point(A, 'A', { dx: -10, dy: 20 }), ...Dw.point(B, 'B', { dx: 10, dy: 20 }), ...Dw.point(Cc, 'C', { dy: -12 }), Dw.sideLabel(A, B, '4', { off: -20, size: 16, color: 'ink' })];
                },
              },
              prompt: r`En la construcción de Euclides (el triángulo equilátero en $AB$, dibujado arriba), $AB = 4$. ¿A qué altura por encima de $AB$ está el punto $C$? (2 decimales.)`,
              hint: r`La altura divide el triángulo en dos triángulos rectángulos con hipotenusa 4 y base 2. Usa Pitágoras.`,
              answer: 2 * Math.sqrt(3),
              tol: 0.01,
              wrong: [{ v: 4, why: "Esa es la longitud del lado. La altura es más corta: usa Pitágoras en la mitad del triángulo." }, { v: 2, why: r`Esa es la mitad de la base. Altura $= \sqrt{4^2 - 2^2}$.` }],
              explain: r`La mitad del triángulo es un triángulo rectángulo con hipotenusa 4 y base 2, por lo que la altura es $\sqrt{16 - 4} = 2\sqrt3 \approx 3.46$. La construcción produjo $\sqrt3$ sin ningún cálculo: el compás y la regla construyen raíces cuadradas de forma natural.`,
            },
            {
              type: 'mcq',
              title: "Copiar una longitud",
              prompt: r`Se pensaba que la brújula de Euclides se "colapsaba": puede dibujar un círculo a través de un punto, pero se cierra de golpe cuando se levanta, por lo que no se puede llevar una longitud a otro lugar. ¿Eso debilita las herramientas?`,
              choices: [
                { t: "No: Euclides demostró (Libro I, Proposición 2) que aún puedes copiar cualquier longitud en cualquier punto, usando círculos adicionales.", ok: true },
                { t: "Sí: algunas construcciones se vuelven imposibles", why: "La segunda proposición de Euclides muestra cómo transferir una longitud con un compás plegable, de modo que no se pierda nada." },
                { t: "No importa, porque la regla puede medir longitudes.", why: "La regla no tiene marcas. Medir es exactamente lo que no puede hacer." },
              ],
              explain: r`La segunda proposición de Euclides utiliza un triángulo equilátero (su primera construcción) y un par de círculos para mover una longitud a cualquier lugar. Por lo tanto, la brújula plegable es tan poderosa como una moderna que mantiene su posición. De ahora en adelante, usaremos la brújula moderna libremente.`,
            },
            {
              type: 'numeric',
              title: "Donde se cruzan los círculos",
              widget: {
                kind: 'figure', h: 260, label: "Dos círculos de radio 3 con centros separados por 2", maxWidth: 420,
                draw: () => {
                  const k = 36, A = [300 - k, 130], B = [300 + k, 130], h = Math.sqrt(8) * k, X = [300, 130 - h], Y = [300, 130 + h];
                  return [Dw.circle(A, 3 * k, { stroke: 'blue', width: 2.5 }), Dw.circle(B, 3 * k, { stroke: 'coral', width: 2.5 }), Dw.seg(A, B, { width: 2 }), Dw.seg(X, Y, { color: 'teal', width: 3, dash: '7 5' }),
                    Dw.seg(A, X, { color: 'blue', width: 2 }), Dw.sideLabel(A, X, '3', { off: 14, size: 15, color: 'blue' }), Dw.label(300, 118, '2', { size: 15 }),
                    ...Dw.point(A, '', {}), ...Dw.point(B, '', {}), ...Dw.point(X, '', {}), ...Dw.point(Y, '', {}), Dw.label(312, 200, '?', { size: 18, anchor: 'start', color: 'teal' })];
                },
              },
              prompt: r`Ahora abre más la brújula: dos círculos de radio 3 tienen centros separados por 2. ¿A qué distancia están sus dos puntos de cruce? (2 decimales.)`,
              answer: 2 * Math.sqrt(8),
              tol: 0.01,
              wrong: [{ v: 2 * Math.sqrt(3), tol: 0.01, why: "Eso es para el radio 2. Con el radio 3 los círculos se superponen más, por lo que los cruces están más separados." }],
              hint: r`Traza la línea que pasa por los dos centros y la línea que pasa por los dos puntos de cruce: se encuentran en ángulo recto, a medio camino entre los centros. Desde un centro hasta ese punto medio es 1, y desde el centro hasta un punto de cruce es el radio, 3. Pitágoras da la mitad del espacio.`,
              explain: r`La línea que pasa por los puntos de cruce corta la línea de centros en su punto medio, 1 de cada centro. Pitágoras da un medio acorde de $\sqrt{3^2 - 1^2} = \sqrt8$, por lo que los cruces están separados por $2\sqrt8 = 4\sqrt2 \approx 5.66$. Misma construcción, diferente raíz cuadrada: cualquier longitud construida a partir de cuadrados y raíces cuadradas se puede dibujar de esta manera.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Tirar la regla?",
              prompt: r`En 1797, Lorenzo Mascheroni (y, después, Georg Mohr en 1672) demostraron algo sorprendente sobre la brújula. ¿Qué?`,
              choices: [
                { t: "Cada punto que puedas construir con compás y regla se puede construir solo con un compás", ok: true },
                { t: "La brújula por sí sola puede trisectar cualquier ángulo", why: "Quitar una herramienta no puede agregar potencia: cualquier cosa imposible con ambas herramientas es imposible con una." },
                { t: "El compás es innecesario: una sola regla basta", why: "Una regla por sí sola ni siquiera puede encontrar el punto medio de un segmento. La brújula es la herramienta imprescindible." },
              ],
              explain: r`El **teorema de Mohr-Mascheroni**: la regla nunca es necesaria, siempre y cuando cuentes una línea como "conocida" una vez que tienes dos de sus puntos. Por el contrario, una regla sola es mucho más débil, aunque Jakob Steiner demostró que es suficiente con dibujar un solo círculo con su centro en algún lugar de la página.`,
            },
          ],
          recap: [
            "Regla: línea que pasa por dos puntos. Brújula: un círculo con un centro dado que pasa por un punto dado.",
            "Los nuevos puntos provienen únicamente de las intersecciones.",
            "Un triángulo equilátero surge de dos circunferencias de radio AB.",
          ],
        },
        {
          id: 'bisect',
          title: "Cortar por la mitad",
          summary: "Puntos medios y bisectrices",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "La bisectriz perpendicular",
              body: r`Para encontrar el punto medio de $AB$ sin medir: dibuje un círculo alrededor de $A$ a $B$ y otro alrededor de $B$ a $A$. Se cruzan en dos puntos, $P$ y $Q$. La línea $PQ$ corta $AB$ exactamente por la mitad, en ángulo recto.`,
              widget: {
                kind: 'figure', w: 520, h: 300, maxWidth: 480, label: "Construcción de bisectriz perpendicular",
                draw: ({ s }) => {
                  const A = [190, 150], B = [330, 150], R = 140, hgt = Math.sqrt(R * R - 70 * 70);
                  const P = [260, 150 - hgt], Q = [260, 150 + hgt];
                  return [
                    s('circle', { cx: A[0], cy: A[1], r: R, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    s('circle', { cx: B[0], cy: B[1], r: R, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    s('path', { d: `M${A[0]} ${A[1]} L${P[0]} ${P[1]} L${B[0]} ${B[1]} L${Q[0]} ${Q[1]} Z`, class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2 }),
                    s('line', { x1: 260, y1: P[1] - 14, x2: 260, y2: Q[1] + 14, stroke: 'var(--violet)', 'stroke-width': 3.5 }),
                    s('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: 'var(--ink)', 'stroke-width': 3.5 }),
                    ...[[A, 'A', -24, 6], [B, 'B', 12, 6], [P, 'P', 10, -6], [Q, 'Q', 10, 18], [[260, 150], 'M', 8, 20]].flatMap(([pt, t, dx, dy]) => [
                      s('circle', { cx: pt[0], cy: pt[1], r: 6, class: 'fl-ink' }),
                      s('text', { x: pt[0] + dx, y: pt[1] + dy, class: 'lbl', text: t }),
                    ]),
                  ];
                },
              },
              after: r`Por qué funciona: $AP$, $PB$, $BQ$ y $QA$ son todos radios de círculos iguales, por lo que $APBQ$ es un **rombo**. Las diagonales de un rombo se bisecan formando ángulos rectos.`,
            },
            {
              type: 'mcq',
              title: "¿Qué significa la línea?",
              prompt: r`¿Qué puntos se encuentran en la mediatriz de $AB$?`,
              choices: [
                { t: "Exactamente los puntos que están a la misma distancia de A que de B.", ok: true },
                { t: "Sólo el punto medio M", why: "Cada punto de la recta, no sólo M, es equidistante de A y B. P y Q son ejemplos." },
                { t: "Puntos más cercanos a A que a B", why: "Estos se encuentran en el lado de A de la línea. Los puntos de la recta están igualmente lejos de ambos." },
              ],
              explain: r`La mediatriz es el conjunto de todos los puntos equidistantes de $A$ y $B$. Por eso aparece en todas partes: el centro de un círculo que pasa por tres puntos es donde se cruzan dos bisectrices perpendiculares, y los límites en el mapa del "hospital más cercano" están formados por esas líneas.`,
            },
            {
              type: 'order',
              title: "Bisectar un ángulo",
              prompt: r`Ordena los pasos para bisectar un ángulo en el vértice $V$.`,
              items: [
                "Dibuja un círculo con centro en V, que cruce ambos brazos del ángulo en los puntos A y B.",
                "Dibuja círculos iguales centrados en A y B, lo suficientemente grandes como para cruzarse.",
                "Marca un punto C donde estos dos círculos se cruzan (dentro del ángulo).",
                "Dibuja la línea de V a C: divide el ángulo exactamente por la mitad.",
              ],
              explain: r`$VA = VB$ (radios del primer círculo) y $AC = BC$ (círculos iguales), por lo que los triángulos $VAC$ y $VBC$ son congruentes (SSS). Por tanto, sus ángulos en $V$ son iguales.`,
            },
            {
              type: 'mcq',
              title: "Un círculo que pasa por tres puntos.",
              prompt: r`Tres pueblos quieren un pozo que esté igualmente lejos de todos ellos. ¿Cómo puedes encontrar el lugar con compás y regla?`,
              choices: [
                { t: "Dibuja las bisectrices perpendiculares de dos lados del triángulo que forman; el pozo va por donde cruzan", ok: true },
                { t: "Biseca los tres ángulos del triángulo.", why: "Las bisectrices de los ángulos se encuentran en el punto igualmente alejado de los tres **lados**, no de las tres esquinas." },
                { t: "Toma el punto medio del lado más largo.", why: "Eso es sólo equidistante de los tres para un triángulo rectángulo." },
              ],
              explain: r`Cada punto de la mediatriz de $AB$ está igualmente lejos de $A$ y $B$. Donde se cruzan dos bisectrices, el punto está igualmente lejos de los tres pueblos: el **circuncentro**, el centro del círculo que pasa por los tres. (La tercera bisectriz también pasa por ella).`,
            },
            { /*ix:constructions.bisect*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cavar el pozo",
              body: r`Arrastra el pozo (violeta) al lugar que esté a la misma distancia de los tres pueblos. El círculo discontinuo alrededor del pozo pasa por el pueblo $A$. Siempre que el pozo está a la misma distancia de **dos** pueblos, la bisectriz perpendicular entre ellos se ilumina.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.2, xmax: 3.2, ymin: -3, ymax: 2.6, grid: false, axes: false, maxWidth: 460, clipExtra: true,
                params: { wx: { min: -3, max: 3, step: 0.01, value: -1.2, slider: false }, wy: { min: -2.8, max: 2.4, step: 0.01, value: 1.2, slider: false } },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), d = wellDists(p), els = [];
                  els.push(s('circle', { cx: X(p.wx), cy: Y(p.wy), r: X(d[0]) - X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }));
                  // a bisector shows once the well is (nearly) on it
                  for (const [i, j] of [[0, 1], [1, 2], [2, 0]]) {
                    if (Math.abs(d[i] - d[j]) > 0.1) continue;
                    const [x1, y1] = VILLAGES[i], [x2, y2] = VILLAGES[j], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1), ux = -(y2 - y1) / L, uy = (x2 - x1) / L;
                    els.push(s('line', { x1: X(mx - 8 * ux), y1: Y(my - 8 * uy), x2: X(mx + 8 * ux), y2: Y(my + 8 * uy), stroke: 'var(--violet)', 'stroke-width': 2.5, opacity: 0.8 }));
                  }
                  VILLAGES.forEach(([x, y, n], i) => {
                    els.push(s('line', { x1: X(p.wx), y1: Y(p.wy), x2: X(x), y2: Y(y), stroke: 'var(--blue)', 'stroke-width': 2 }));
                    els.push(s('text', { x: X((x + p.wx) / 2) + 6, y: Y((y + p.wy) / 2) - 6, class: 'lbl halo-text', style: 'fill: var(--blue); font-size:max(calc(15px * var(--fs, 1)), var(--fmin, 0px))', text: fix(d[i], 2) }));
                    els.push(s('rect', { x: X(x) - 9, y: Y(y) - 9, width: 18, height: 18, rx: 3, class: 'fl-amber', stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                    els.push(s('text', { x: X(x) + (n === 'A' ? -18 : 18), y: Y(y) + (n === 'C' ? -12 : 22), 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-weight:700; font-size:max(calc(17px * var(--fs, 1)), var(--fmin, 0px))', text: n }));
                  });
                  return els;
                },
                points: [{ x: (p) => p.wx, y: (p) => p.wy, drag: { x: 'wx', y: 'wy' }, color: 'violet' }],
                readout: (p) => { const d = wellDists(p); return `a A ${fix(d[0], 2)} · a B ${fix(d[1], 2)} · a C ${fix(d[2], 2)}`; },
                goal: (p) => { const d = wellDists(p); return Math.abs(d[0] - d[1]) < 0.1 && Math.abs(d[1] - d[2]) < 0.1; },
                hint: "Primero deslice el pozo hasta que se ilumine la bisectriz A-B, luego muévase a lo largo de esa línea hasta que también se ilumine una segunda.",
                solution: { wx: 0.07, wy: -0.39 },
              },
              explain: r`En el lugar donde se cruzan dos bisectrices, la tercera también se ilumina: igual a $A$ y $B$, e igual a $B$ y $C$, significa igual a $A$ y $C$ también. Es por eso que las tres mediatrices de cualquier triángulo siempre se encuentran en un punto, el **circuncentro**, y el círculo discontinuo ahora pasa por los tres pueblos. Estos pueblos forman un triángulo agudo, por lo que el pozo está en su interior; para un triángulo con un ángulo obtuso estaría afuera.`,
            },
            {
              type: 'numeric',
              title: "Donde se encuentran las bisectrices",
              prompt: r`Las bisectrices perpendiculares de los lados de un triángulo se encuentran en el centro del círculo a través de sus esquinas. Para un triángulo rectángulo con catetos 6 y 8, ¿cuál es el radio de ese círculo?`,
              answer: 5,
              explain: r`Para un triángulo rectángulo las bisectrices se cortan en el punto medio de la hipotenusa (10), por lo que el radio es 5. Nuevamente el teorema de Tales.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cuartos",
              prompt: r`Cada construcción de bisección necesita 2 círculos y 1 línea. Usando solo esta construcción, ¿cuántos **círculos** necesitas para dividir el segmento $AB$ en 4 partes iguales?`,
              unit: "círculos",
              answer: 6,
              wrong: [{ v: 4, why: "Reduzca a la mitad AB una vez (2 círculos), luego divida a la mitad cada una de las dos mitades (2 círculos más cada una)." }, { v: 2, why: "Eso sólo encuentra el punto medio. Cada mitad todavía necesita reducirse a la mitad." }],
              explain: r`Una bisección de $AB$ (2 círculos), luego una bisección de cada mitad (2 círculos cada una): círculos $2 + 2 + 2 = 6$. Los fanáticos de los rompecabezas compiten para encontrar construcciones con la menor cantidad de movimientos posibles, y los trucos más inteligentes pueden superar esta cifra.`,
            },
          ],
          recap: [
            "Dos círculos iguales alrededor de A y B dan la bisectriz perpendicular de AB.",
            "Funciona porque APBQ es un rombo.",
            "La bisectriz es el conjunto de puntos que equidistan de A y B.",
          ],
        },
        {
          id: 'perp',
          title: "Perpendiculares y paralelas",
          summary: "Ángulos rectos y rectas paralelas.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Dejando caer una perpendicular",
              body: r`Para dibujar la recta que pasa por un punto $P$ perpendicular a una recta $L$: dibuja un círculo con centro en $P$ que corte a $L$ en dos puntos $A$ y $B$. Entonces $P$ es equidistante de $A$ y $B$, por lo que se encuentra en la bisectriz perpendicular de $AB$. Biseca $AB$ en $M$ y $PM$ es la perpendicular.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encontrar el pie",
              prompt: r`El círculo alrededor de $P$ corta la línea en $A$ y $B$. Arrastra $M$ a lo largo de la línea hasta el pie de la perpendicular desde $P$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: -0.5, ymax: 5.5, grid: false, axes: false, maxWidth: 520,
                params: { m: { min: 0.5, max: 9.5, step: 0.1, value: 2, slider: false } },
                points: [{ x: (p) => p.m, y: () => 0, drag: { x: 'm' }, color: 'coral', label: 'M', labelDx: 8, labelDy: 20 }],
                extra: ({ plot, p, s }) => {
                  const Pp = [6.2, 3.5], R = 4.5, half = Math.sqrt(R * R - 3.5 * 3.5), A = [6.2 - half, 0], B = [6.2 + half, 0];
                  return [
                    s('line', { x1: plot.X(0), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('path', { d: arcPath(plot, Pp[0], Pp[1], R, 200, 340), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    s('line', { x1: plot.X(Pp[0]), y1: plot.Y(Pp[1]), x2: plot.X(p.m), y2: plot.Y(0), stroke: 'var(--violet)', 'stroke-width': 3 }),
                    s('circle', { cx: plot.X(Pp[0]), cy: plot.Y(Pp[1]), r: 7, class: 'fl-ink' }),
                    s('circle', { cx: plot.X(A[0]), cy: plot.Y(0), r: 6, class: 'fl-blue' }), s('circle', { cx: plot.X(B[0]), cy: plot.Y(0), r: 6, class: 'fl-blue' }),
                    s('text', { x: plot.X(Pp[0]) + 10, y: plot.Y(Pp[1]) - 8, class: 'lbl', text: 'P' }),
                    s('text', { x: plot.X(A[0]) - 6, y: plot.Y(0) + 22, class: 'lbl', 'text-anchor': 'end', text: 'A' }), s('text', { x: plot.X(B[0]) + 6, y: plot.Y(0) + 22, class: 'lbl', text: 'B' }),
                  ];
                },
                readout: (p) => {
                  const ang = (Math.atan2(3.5, 6.2 - p.m) * 180) / Math.PI;
                  return r`ángulo entre $PM$ y la línea: $${ang.toFixed(0)}°$`;
                },
                goal: (p) => Math.abs(p.m - 6.2) < 0.051,
                hint: "El pie de la perpendicular es el punto medio de A y B.",
                solution: { m: 6.2 },
              },
              explain: r`El punto medio de $AB$ está directamente debajo de $P$, formando un ángulo recto. También es el punto de $L$ **más cercano** a $P$: la perpendicular es la ruta más corta desde un punto a una línea.`,
            },
            {
              type: 'order',
              title: "Una línea paralela",
              prompt: r`Para dibujar una línea que pase por el punto $P$ paralela a la línea $L$, ordene estos pasos.`,
              items: [
                "Dibuja cualquier línea que pase por P y que cruce a L en un punto Q.",
                "Copia el ángulo que forma esta línea de cruce con L, colocando la copia en P.",
                "El nuevo brazo del ángulo copiado en P es paralelo a L.",
              ],
              explain: r`**Ángulos correspondientes** iguales significan que las líneas son paralelas (del curso de Geometría). Para copiar un ángulo sólo se necesitan círculos: es la Proposición I.23 de Euclides. Alternativamente, coloque una perpendicular desde $P$ a $L$, luego dibuje la perpendicular a esa línea en $P$.`,
            },
            {
              type: 'numeric',
              title: "Distancia más corta",
              prompt: r`La perpendicular da la distancia **más corta** de un punto a una línea. ¿A qué distancia está el punto $(0, 5)$ de la recta $y = x$? (2 decimales.)`,
              answer: 5 / Math.SQRT2,
              tol: 0.01,
              wrong: [{ v: 5, why: "Esa es la distancia vertical. La perpendicular a y = x corre diagonalmente, por lo que es más corta." }],
              hint: r`El pie de la perpendicular está en $(2.5, 2.5)$.`,
              explain: r`El pie está en $(2.5, 2.5)$ y la distancia es $\sqrt{2.5^2 + 2.5^2} = \frac{5}{\sqrt2} \approx 3.54$. Cualquier otra ruta a la recta es una hipotenusa, por lo que es más larga.`,
            },
            {
              type: 'numeric',
              title: "Distancia a una línea",
              prompt: r`La distancia perpendicular desde un punto $(x_0, y_0)$ a la recta $ax + by = c$ es $\frac{|ax_0 + by_0 - c|}{\sqrt{a^2 + b^2}}$. ¿A qué distancia está $(3, 4)$ de la línea $x + y = 1$? (2 decimales.)`,
              answer: 6 / Math.sqrt(2),
              tol: 0.01,
              explain: r`$\frac{|3 + 4 - 1|}{\sqrt2} = \frac{6}{\sqrt2} \approx 4.24$. La fórmula mide a lo largo de la perpendicular que construirías con un compás y una regla.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La quinta de Euclides.",
              prompt: r`El famoso quinto postulado de Euclides equivale a decir que por un punto que no está en una recta, pasa **exactamente una** recta paralela. ¿Qué sucede en la superficie de una esfera, donde las "líneas" son círculos máximos?`,
              choices: [
                { t: "No hay ningún paralelo: dos grandes círculos cualesquiera se encuentran", ok: true },
                { t: "Hay infinitos paralelos", why: "Eso sucede en la geometría hiperbólica. En una esfera, cada par de círculos máximos se cruza (dos veces)." },
                { t: "Exactamente uno, como en el avión.", why: "Dos meridianos se encuentran en los polos: los grandes círculos siempre se cruzan." },
              ],
              explain: r`En una esfera, dos círculos máximos cualesquiera se encuentran: **no** hay paralelos. En geometría hiperbólica hay infinitos. Los matemáticos pasaron 2.000 años tratando de probar el quinto postulado a partir de los demás, antes de darse cuenta en el siglo XIX de que existen geometrías consistentes sin él.`,
            },
          ],
          recap: [
            "Perpendicular desde P: rodea P y luego divide en dos la cuerda que corta.",
            "Paralelas: copia un ángulo (ángulos correspondientes iguales).",
            "Al cambiar el postulado de las paralelas se obtiene una geometría esférica e hiperbólica.",
          ],
        },
        {
          id: 'tangent',
          title: "Tangentes a una circunferencia",
          summary: "Tales al rescate",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Tocar, no cruzar",
              body: r`La tangente en un punto $T$ de un círculo es perpendicular al radio $OT$. Entonces construir la tangente en un punto dado es fácil: trazar la perpendicular a $OT$ en $T$.

Desde un punto $P$ **fuera** del círculo, es más complicado: ¿dónde se toca la tangente? Necesitamos un punto $T$ en el círculo con $\angle OTP = 90°$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra el punto de contacto",
              prompt: r`Arrastra $T$ alrededor del círculo hasta que $PT$ sea tangente: el ángulo $\angle OTP$ debe ser $90°$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.5, xmax: 3.4, ymin: -1.5, ymax: 1.6, grid: false, axes: false, maxWidth: 520,
                params: { t: { min: 0, max: 359, step: 1, value: 120, slider: false } },
                points: [{ x: (p) => Math.cos(p.t * D), y: (p) => Math.sin(p.t * D), drag: { key: 't', fn: (x, y) => ({ t: ((Math.atan2(y, x) / D) % 360 + 360) % 360 }) }, color: 'coral', label: 'T', labelDx: 10, labelDy: -10 }],
                extra: ({ plot, p, s }) => {
                  const T = [Math.cos(p.t * D), Math.sin(p.t * D)], Pp = [3, 0], u = plot.X(1) - plot.X(0);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: u, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('circle', { cx: plot.X(1.5), cy: plot.Y(0), r: 1.5 * u, fill: 'none', stroke: 'var(--teal)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(T[0]), y2: plot.Y(T[1]), stroke: 'var(--blue)', 'stroke-width': 2.5 }),
                    s('line', { x1: plot.X(Pp[0]), y1: plot.Y(0), x2: plot.X(T[0]), y2: plot.Y(T[1]), stroke: 'var(--violet)', 'stroke-width': 3 }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-ink' }), s('circle', { cx: plot.X(Pp[0]), cy: plot.Y(0), r: 6, class: 'fl-ink' }),
                    s('text', { x: plot.X(0) - 8, y: plot.Y(0) + 20, class: 'lbl', 'text-anchor': 'end', text: 'O' }), s('text', { x: plot.X(Pp[0]) + 8, y: plot.Y(0) + 20, class: 'lbl', text: 'P' }),
                  ];
                },
                readout: (p) => {
                  const T = [Math.cos(p.t * D), Math.sin(p.t * D)], u = [-T[0], -T[1]], v = [3 - T[0], -T[1]];
                  const ang = (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI;
                  return r`$\angle OTP = ${ang.toFixed(0)}°$`;
                },
                goal: (p) => { const T = [Math.cos(p.t * D), Math.sin(p.t * D)]; return Math.abs((-T[0]) * (3 - T[0]) + T[1] * T[1]) < 0.03; },
                hint: "El círculo discontinuo tiene OP como diámetro. Según Tales, cualquier punto ve a OP en ángulo recto.",
                solution: { t: 71 },
              },
              explain: r`El punto tangente se encuentra donde el círculo se encuentra con el círculo discontinuo en el diámetro $OP$, ya que según **Thales** cada punto de ese círculo ve $OP$ en $90°$. Entonces: biseca $OP$, dibuja el círculo que pasa por $O$ y $P$ centrado en el punto medio, y corta el círculo original en los dos puntos tangentes.`,
            },
            {
              type: 'numeric',
              title: "Donde toca",
              prompt: r`Con radio 1 y $OP = 3$, el punto tangente $T$ satisface $\cos\angle TOP = \frac{OT}{OP}$. ¿Qué es $\angle TOP$ en grados? (Grado más cercano).`,
              unit: '°',
              answer: Math.round((Math.acos(1 / 3) * 180) / Math.PI),
              tol: 0.6,
              wrong: [{ v: 19, why: r`Ese es $\sin^{-1}\frac13$, el ángulo en $P$. El ángulo en $O$ es $\cos^{-1}\frac13$.` }],
              explain: r`$\cos\angle TOP = \frac13$, entonces $\angle TOP \approx 71°$, que coincide con el interactivo. La longitud tangente es $\sqrt{9 - 1} = 2\sqrt2 \approx 2.83$.`,
            },
            {
              type: 'numeric',
              title: "Longitud tangente",
              prompt: r`Un punto está a 17 cm del centro de un círculo de 8 cm de radio. ¿Cuánto mide una tangente desde el punto a la circunferencia?`,
              unit: 'cm',
              answer: 15,
              wrong: [{ v: 9, why: "Las longitudes no se restan así. El radio se encuentra con la tangente en ángulo recto: usa Pitágoras." }, { v: Math.sqrt(353), tol: 0.01, why: r`La tangente es un cateto, no la hipotenusa: $\sqrt{17^2 - 8^2}$.` }],
              explain: r`Radio ⟂ tangente, por lo que el radio, la tangente y la recta al centro forman un triángulo rectángulo con hipotenusa 17: tangente $= \sqrt{289 - 64} = 15$ cm. Un triángulo 8-15-17.`,
            },
            {
              type: 'numeric',
              title: "Ángulo entre tangentes",
              widget: {
                kind: 'figure', h: 250, label: "Dos tangentes desde un punto a 10 cm del centro de un círculo de 5 cm.", maxWidth: 480,
                draw: () => {
                  const k = 17, O = [190, 125], R = 5 * k, Pp = [O[0] + 10 * k, 125], a = Math.acos(R / (Pp[0] - O[0])) * 180 / Math.PI, T1 = Dw.onCircle(O, R, a), T2 = Dw.onCircle(O, R, -a);
                  return [Dw.circle(O, R, { fill: 'blue' }), Dw.seg(Pp, T1, { color: 'teal' }), Dw.seg(Pp, T2, { color: 'teal' }), Dw.seg(O, Pp, { dash: '7 5', width: 2 }), Dw.seg(O, T1, { width: 2 }),
                    Dw.rightAngle(T1, O, Pp, 10), ...Dw.angle(Pp, T1, T2, { r: 60, text: '?', color: 'coral', lr: 80, size: 17 }), Dw.sideLabel(O, T1, '5', { off: 14, size: 14, color: 'ink' }),
                    Dw.label((O[0] + Pp[0]) / 2 - 10, 148, '10', { size: 15 }), ...Dw.point(O, '', {})];
                },
              },
              prompt: r`Desde un punto a 10 cm del centro de una circunferencia de 5 cm de radio se trazan dos tangentes. ¿Qué ángulo forman entre sí?`,
              unit: '°',
              answer: 60,
              hint: r`Dibuja el radio hasta un punto de contacto y la línea desde el punto hasta el centro. Eso forma un triángulo rectángulo con hipotenusa 10 y radio 5 opuesto al medio ángulo en el punto. ¿Qué ángulo tiene $\sin = \frac{5}{10}$? Luego duplícalo.`,
              explain: r`Cada tangente forma un ángulo recto con su radio y $\sin(\text{ángulo mitad}) = \frac{5}{10}$, por lo que el medio ángulo es $30°$ y las tangentes se encuentran en **60°**.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dos tangentes",
              prompt: r`¿Cuántas tangentes se pueden trazar desde un punto fuera de un círculo y cómo se comparan sus longitudes?`,
              choices: [
                { t: "Dos, de igual longitud", ok: true },
                { t: "uno", why: "El círculo de Tales se encuentra con el círculo en dos puntos, uno a cada lado." },
                { t: "Dos, de diferentes longitudes", why: r`Por simetría (o Pitágoras: ambos son $\sqrt{OP^2 - r^2}$), son iguales.` },
              ],
              explain: r`La construcción proporciona dos puntos tangentes, imágenes especulares a lo largo de $OP$. Ambas tangentes tienen longitud $\sqrt{OP^2 - r^2}$: el **teorema de las dos tangentes** del curso Teoremas del círculo.`,
            },
          ],
          recap: [
            "Una tangente es perpendicular al radio en el punto de contacto.",
            "Desde un punto externo P, use el círculo de diámetro OP (Thales) para encontrar los puntos de contacto.",
            "Hay dos tangentes desde un punto exterior, de igual longitud.",
          ],
        },
      ],
    },
    {
      title: "Polígonos regulares",
      summary: "¿Qué formas se pueden construir?",
      lessons: [
        {
          id: 'hexagon',
          title: "Hexágonos y pentágonos",
          summary: "Dando vueltas en círculo",
          icon: 'star',
          steps: [
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Camina la brújula",
              prompt: r`Comenzando en el punto de la derecha, pase el compás alrededor del círculo seis veces, marcando cada paso un nuevo punto en el círculo. Encuentra la abertura del compás que hace que los seis escalones se cierren formando un hexágono regular.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 440, height: 320,
                params: { s: { min: 0.5, max: 1.5, step: 0.05, value: 0.8, label: "apertura de la brújula", color: 'violet', format: (v) => `${v.toFixed(2)} × radio` } },
                extra: ({ plot, p, s }) => {
                  const th = 2 * Math.asin(p.s / 2), u = plot.X(1) - plot.X(0);
                  const pts = Array.from({ length: 7 }, (_, i) => [Math.cos(i * th), Math.sin(i * th)]);
                  const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: u, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(' '), fill: Math.abs(p.s - 1) < 0.001 ? 'var(--violet-soft)' : 'none', stroke: 'var(--violet)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  pts.forEach(([x, y], i) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: i ? 6 : 8, class: i ? 'fl-violet' : 'fl-coral' })));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 4, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => {
                  const th = (2 * Math.asin(p.s / 2)) / D;
                  return r`cada paso gira $${th.toFixed(1)}°$; $\;$ seis pasos: $${(6 * th).toFixed(1)}°$`;
                },
                goal: (p) => Math.abs(p.s - 1) < 0.001,
                hint: "Seis pasos deben sumar exactamente 360°, por lo que cada paso debe cubrir 60°.",
                solution: { s: 1 },
              },
              explain: r`La brújula debe estar configurada en el **radio** del círculo. Luego cada paso forma un triángulo equilátero con el centro, girando exactamente $60°$ y $6 \times 60° = 360°$. Cada dos puntos da un triángulo equilátero; al bisectar los arcos se obtiene un gon de 12, luego uno de 24 gon, y así sucesivamente.`,
            },
            {
              type: 'mcq',
              title: "Más lados",
              prompt: r`A partir de un hexágono regular construido, ¿qué otros polígonos regulares puedes construir simplemente bisectando arcos (repetidamente)?`,
              choices: [
                { t: "12-gón, 24-gón, 48-gón,…", ok: true },
                { t: "7-gón, 8-gón, 9-gón,…", why: "La bisección duplica el número de lados cada vez: 6 → 12 → 24…" },
                { t: "solo el hexágono", why: "Dividir cada arco entre esquinas vecinas duplica el número de esquinas." },
              ],
              explain: r`Cada bisección duplica los lados: $6 \to 12 \to 24 \to 48 \to \dots$ Arquímedes usó polígonos con 96 lados, hechos duplicando un hexágono, para demostrar que $3\tfrac{10}{71} < \pi < 3\tfrac17$.`,
            },
            {
              type: 'explain',
              title: "El pentágono",
              body: r`El pentágono regular es más duro, pero los griegos también lo lograron (Euclides, Libro IV). La clave es que la proporción entre la diagonal de un pentágono regular y su lado es la **proporción áurea**:
$$\varphi = \frac{1 + \sqrt5}{2}$$
Y $\sqrt5$ es construible: es la diagonal de un rectángulo $1 \times 2$, de Pitágoras. Entonces, un compás y una regla pueden producir las proporciones correctas.`,
            },
            { /*anim:constructions*/
              type: 'explain',
              kicker: "Explora",
              title: "El pentágono de Ptolomeo",
              body: r`Aquí hay una construcción rápida conocida por Ptolomeo (alrededor del 150 d.C.). Vigila la brújula. Comience con un círculo, su centro $O$ y un diámetro vertical que pasa por el punto superior $T$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.35, xmax: 1.35, ymin: -1.2, ymax: 1.3, grid: false, axes: false, maxWidth: 440,
                animate: { param: 't', speed: 0.55, max: 9, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const t = p.t, cl = (u) => Math.max(0, Math.min(1, u));
                  const X = ([x, y]) => [plot.X(x), plot.Y(y)], R = plot.X(1) - plot.X(0);
                  const arc = (c, r, a0, a1, f, o) => {
                    if (f <= 0) return null;
                    const pts = [];
                    for (let i = 0; i <= 40; i++) { const a = a0 + (a1 - a0) * f * (i / 40); pts.push(X([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)])); }
                    return s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''), fill: 'none', ...o });
                  };
                  const dot = (pt, lab, col = 'ink', dx = 12, dy = -10) => { const [x, y] = X(pt); return [s('circle', { cx: x, cy: y, r: 5, class: `fl-${col}` }), lab ? s('text', { x: x + dx, y: y + dy, 'text-anchor': 'middle', class: 'lbl-math halo-text', style: 'font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px))', text: lab }) : null]; };
                  const seg = (a, b, o) => { const [x1, y1] = X(a), [x2, y2] = X(b); return s('line', { x1, y1, x2, y2, ...o }); };
                  const O = [0, 0], T = [0, 1], M = [0.5, 0], Qx = 0.5 - Math.sqrt(5) / 2, Q = [Qx, 0], side = Math.hypot(Qx, 1);
                  const els = [];
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }));
                  els.push(seg([-1.2, 0], [1.2, 0], { stroke: 'var(--ink-3)', 'stroke-width': 1.2 }), seg([0, -1.1], [0, 1.15], { stroke: 'var(--ink-3)', 'stroke-width': 1.2 }));
                  els.push(dot(O, 'O', 'ink', -12, 20), dot(T, 'T', 'ink', 14, -8));
                  // 1. M, the midpoint of the right-hand radius
                  if (t > 0.6) els.push(dot(M, 'M', 'coral', 0, 22));
                  // 2. arc centred at M through T, down to the axis at Q
                  const rMT = Math.hypot(0.5, 1), a0 = Math.atan2(1, -0.5), a1 = Math.PI;
                  els.push(arc(M, rMT, a0, a1, cl((t - 1.2) / 1.2), { stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  if (t > 2.4) els.push(dot(Q, 'Q', 'coral', 0, 22));
                  // 3. TQ is the side: step it around the circle with the compass
                  if (t > 3) els.push(seg(T, Q, { stroke: 'var(--violet)', 'stroke-width': 3 }));
                  const step = 2 * Math.asin(side / 2), V = (k) => [Math.cos(Math.PI / 2 - k * step), Math.sin(Math.PI / 2 - k * step)];
                  for (let k = 0; k < 5; k++) {
                    const f = cl((t - 3.6 - k * 0.8) / 0.7);
                    const dir = Math.atan2(V(k + 1)[1] - V(k)[1], V(k + 1)[0] - V(k)[0]);
                    if (k < 4) els.push(arc(V(k), side, dir - 0.3, dir + 0.3, f, { stroke: 'var(--violet)', 'stroke-width': 1.5, opacity: 0.6 }));
                    if (f >= 1 || k === 0) {
                      if (t > 3.6 + k * 0.8 + 0.7) els.push(seg(V(k), V(k + 1), { stroke: 'var(--blue)', 'stroke-width': 3.5 }));
                      els.push(dot(V(k), null, 'blue'));
                    }
                  }
                  return els;
                },
                readout: (p) => (p.t < 1.2 ? "Marca M, el punto medio de un radio." : p.t < 3 ? "Haga girar un arco centrado en M a través de T, hasta la línea horizontal en Q." : p.t < 7.7 ? "TQ es exactamente un lado del pentágono: pásalo alrededor del círculo." : "Cinco lados iguales: un pentágono regular."),
              },
              after: r`¿Por qué funciona? Con radio 1, $MT = \sqrt{1 + \tfrac14} = \tfrac{\sqrt5}{2}$, entonces $OQ = \tfrac{\sqrt5}{2} - \tfrac12 = \tfrac{\sqrt5 - 1}{2} \approx 0.618$, uno por encima de la proporción áurea. Entonces $TQ = \sqrt{1 + 0.618^2} \approx 1.176$, que es exactamente el lado de un pentágono regular en un círculo de radio 1 ($2 \sin 36°$). Sólo se utilizaron círculos y líneas, apareciendo $\sqrt5$ como la longitud de la brújula.`,
            },
            {
              type: 'numeric',
              title: "La diagonal dorada",
              prompt: r`Un pentágono regular tiene lados de 10 cm de longitud. ¿Cuánto mide cada diagonal? (1 decimal).`,
              unit: 'cm',
              answer: 5 * (1 + Math.sqrt(5)),
              tol: 0.06,
              wrong: [{ v: 10, why: "La diagonal es más larga que el lado, según la proporción áurea." }, { v: 6.2, tol: 0.06, why: r`Ese es $10 / \varphi$. La diagonal es **más larga** que el lado: multiplica por $\varphi \approx 1.618$.` }],
              explain: r`$10 \times \frac{1 + \sqrt5}{2} \approx 16.2$ cm. Esas cinco diagonales forman un pentagrama, que está lleno de proporciones áureas.`,
            },
            {
              type: 'numeric',
              title: "Perímetro de un hexágono",
              prompt: r`Un hexágono regular está inscrito en una circunferencia de 7 cm de radio. ¿Cuál es su perímetro?`,
              unit: 'cm',
              answer: 42,
              explain: r`Su lado es igual al radio (se divide en seis triángulos equiláteros), por lo que el perímetro es $6 \times 7 = 42$ cm, un poco menor que la circunferencia $14\pi \approx 44$: primera estimación de Arquímedes, $\pi > 3$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El primer paso de Arquímedes",
              prompt: r`Un hexágono regular inscrito en un círculo de radio 1 tiene perímetro 6 y la circunferencia del círculo ($2\pi$) es más larga que cualquier polígono inscrito. ¿Qué límite inferior para $\pi$ da el hexágono?`,
              lhs: r`$\pi >$`,
              answer: 3,
              wrong: [{ v: 6, why: r`La circunferencia es $2\pi$, por lo que $2\pi > 6$ significa $\pi > 3$.` }],
              explain: r`$2\pi > 6$, entonces $\pi > 3$. Duplicando a 12, 24, 48 y 96 lados, Arquímedes comprimió $\pi$ entre $3.1408$ y $3.1429$, usando nada más que las raíces cuadradas que producen las construcciones de compás.`,
            },
          ],
          recap: [
            "Al pasar el radio alrededor de un círculo seis veces se obtiene un hexágono regular.",
            "Los arcos de bisección duplican el número de lados.",
            r`El pentágono es construible porque su relación diagonal-lado $\frac{1+\sqrt5}{2}$ usa solo una raíz cuadrada.`,
          ],
        },
        {
          id: 'squares',
          title: "Cuadrados y octágonos",
          summary: "Duplicando desde cuatro",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Un cuadrado en un círculo",
              body: r`Dibuja un diámetro $AB$ de un círculo, luego construye su bisectriz perpendicular, encontrando el círculo en $C$ y $D$. Une $A$, $C$, $B$, $D$: un **cuadrado**. Sus diagonales son dos diámetros perpendiculares, de igual longitud y que se bisecan entre sí en ángulos rectos, algo que sólo hacen las diagonales de un cuadrado.`,
            },
            {
              type: 'numeric',
              title: "Lado de la plaza",
              prompt: r`Un cuadrado está inscrito en una circunferencia de 10 cm de radio. ¿Cuánto mide cada lado? (1 decimal).`,
              unit: 'cm',
              answer: 10 * Math.SQRT2,
              tol: 0.06,
              wrong: [{ v: 20, why: "Ese es el diámetro, la diagonal del cuadrado. El lado es diagonal ÷ √2." }, { v: 10, why: r`Cada lado une los extremos de dos radios perpendiculares: $\sqrt{10^2 + 10^2}$.` }],
              explain: r`Cada lado es la hipotenusa de un triángulo rectángulo con dos radios como catetos: $\sqrt{100 + 100} = 10\sqrt2 \approx 14.1$ cm.`,
            },
            {
              type: 'mcq',
              title: "Del cuadrado al octógono",
              prompt: r`¿Cómo se convierte el cuadrado inscrito en un octágono regular?`,
              choices: [
                { t: "Divide cada ángulo recto en el centro y marca donde las bisectrices se encuentran con el círculo.", ok: true },
                { t: "Corta las esquinas del cuadrado a ojo.", why: "No se permite medir a ojo. Bisecar los ángulos centrales lo hace exactamente." },
                { t: "no se puede hacer", why: "8 es una potencia de 2, por lo que es construible: divide los ángulos de 90° en 45°." },
              ],
              explain: r`Al dividir los cuatro ángulos $90°$ entre los diámetros se obtienen ocho ángulos $45°$: un **octógono** regular. Sigue dividiendo 16, 32, 64 lados. Todas las potencias de 2 son construibles.`,
            },
            {
              type: 'numeric',
              title: "Lado del octágono",
              prompt: r`Al bisecar los arcos del cuadrado se obtiene un octágono regular en el mismo círculo de radio 1. Cada lado abarca un arco $45°$ y tiene una longitud $2\sin 22.5°$. ¿Cuánto mide un lado? (3 decimales).`,
              answer: 2 * Math.sin((22.5 * Math.PI) / 180),
              tol: 0.002,
              wrong: [{ v: Math.SQRT2, tol: 0.002, why: "Ese es el lado del cuadrado. Los lados del octágono son más cortos." }],
              explain: r`$2\sin 22.5° = \sqrt{2 - \sqrt2} \approx 0.765$: una raíz cuadrada anidada, tan construible, como debe serlo cada duplicación. El perímetro $8 \times 0.765 = 6.12$ da $\pi > 3.06$.`,
            },
            {
              type: 'interactive',
              title: "Duplicando hacia π",
              body: r`Sigue duplicando los lados del polígono inscrito, comenzando desde un cuadrado en un círculo de radio 1. La mitad del perímetro avanza lentamente hacia $\pi$. ¿Cuántos lados necesitas para que la mitad del perímetro alcance **3.14**?`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 380,
                params: { k: { min: 0, max: 6, step: 1, value: 1, label: "duplicaciones", color: 'violet', format: (v) => `lados ${4 * 2 ** v}` } },
                curves: [{ param: { x: (t) => Math.cos(t), y: (t) => Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'muted', width: 1.5 }],
                extra: ({ plot, p, s }) => { const n = 4 * 2 ** p.k, pts = Array.from({ length: n + 1 }, (_, i) => [Math.cos((2 * Math.PI * i) / n + Math.PI / 4), Math.sin((2 * Math.PI * i) / n + Math.PI / 4)]); return [s('path', { d: 'M' + pts.map(([x, y]) => `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('L'), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 })]; },
                readout: (p) => { const n = 4 * 2 ** p.k; return `Lados ${n}: la mitad del perímetro = **${(n * Math.sin(Math.PI / n)).toFixed(5)}**`; },
                goal: (p) => 4 * 2 ** p.k * Math.sin(Math.PI / (4 * 2 ** p.k)) >= 3.14 && p.k === 4,
                hint: "Cada uno duplica aproximadamente la cuarta parte de la brecha restante hasta π.",
                solution: { k: 4 },
              },
              explain: r`En **64 lados** la mitad del perímetro llega a $3.1403$ (32 lados dan solo $3.1365$). Cada duplicación necesita sólo una raíz cuadrada, por lo que el compás y la regla pueden llevar esto tan lejos como lo permita la paciencia, que es como Arquímedes exprimió $\pi$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Combinando polígonos",
              prompt: r`Puedes construir un triángulo regular (ángulo central $120°$) y un pentágono ($72°$). La diferencia es $120° - 72° = 48°$ y la reducción a la mitad da $24°$. Desde $24° = 360° \div n$, ¿qué $n$-gon normal construye este?`,
              lhs: r`$n =$`,
              answer: 15,
              wrong: [{ v: 24, why: r`$360 \div 24 = 15$.` }],
              explain: r`$360 \div 24 = 15$: el regular de 15 gónes (Euclides, Libro IV, Proposición 16). Combinando ángulos construibles y dividiéndolos es como los griegos llegaban a 3, 4, 5, 6, 8, 10, 12, 15, 16,… lados.`,
            },
          ],
          recap: [
            "Dos diámetros perpendiculares dan un cuadrado inscrito, con lado r√2.",
            "Al bisectar ángulos centrales se duplica el número de lados.",
            "Las diferencias de ángulos construibles dan nuevos polígonos, como el de 15 gónos.",
          ],
        },
        {
          id: 'gauss',
          title: "El polígono regular de 17 lados",
          summary: "El descubrimiento de un adolescente",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "2.000 años de silencio",
              body: r`Los griegos podían construir polígonos regulares de 3, 4, 5 y 15 lados, y duplicar cualquiera de ellos. Durante 2.000 años, nadie encontró otro. Luego, en 1796, un estudiante de 18 años llamado **Carl Friedrich Gauss** demostró que el **17-gon** regular es construible. Estaba tan contento que le ayudó a convencerse de convertirse en matemático en lugar de lingüista.

Gauss descubrió que se puede construir un góno $n$ regular cuando $n$ es una potencia de 2 veces el producto de **primos de Fermat distintos**: primos de la forma $2^{2^k} + 1$. Los primos de Fermat conocidos son
$$3, \; 5, \; 17, \; 257, \; 65537.$$
En 1837, Pierre Wantzel demostró que no se pueden construir otros polígonos regulares.`,
            },
            {
              type: 'multi',
              title: "¿Cuáles se pueden construir?",
              prompt: r`¿Cuál de estos polígonos regulares se puede construir con compás y regla? Selecciona todo lo que corresponda.`,
              choices: [
                { t: "15 gon", ok: true },
                { t: "20 gon", ok: true },
                { t: "7-gon (heptágono)", why: "7 es primo pero no primo de Fermat (7 − 1 = 6 no es una potencia de 2)." },
                { t: "9 gon", why: r`$9 = 3 \times 3$: los números primos de Fermat deben ser **distintos**. El 9-gon no se puede construir.` },
                { t: "17 gon", ok: true },
              ],
              explain: r`$15 = 3 \times 5$ ✓, $20 = 4 \times 5$ ✓, $17$ es un Fermat primo ✓. El heptágono falla porque 7 no es primo de Fermat y el 9-gón falla porque 3 se repite. (Construir un 9-gon sería lo mismo que trisecar un ángulo $60°$, lo cual, como veremos, es imposible).`,
            },
            {
              type: 'numeric',
              title: "Contando polígonos",
              prompt: r`¿Cuántos polígonos regulares de 3 a 20 lados se pueden construir con compás y regla?`,
              unit: "polígonos",
              answer: 11,
              wrong: [{ v: 7, why: "No te olvides de los duplicados: 6, 8, 10, 12, 16 y 20 (y 4)." }, { v: 12, why: "9 y 18 no cuentan: 3 se repetirían." }],
              hint: r`Comprueba cada $n$: ¿es una potencia de 2 veces números primos de Fermat distintos (3, 5, 17)?`,
              explain: r`3, 4, 5, 6, 8, 10, 12, 15, 16, 17 y 20: **11** de los 18. Los fallos son 7, 9, 11, 13, 14, 18 y 19.`,
            },
            {
              type: 'mcq',
              title: "El 51-gon",
              prompt: r`¿Se puede construir un polígono regular de 51 lados con compás y regla?`,
              choices: [
                { t: r`Sí: 51 = 3 × 17, un producto de distintos primos de Fermat`, ok: true },
                { t: r`No: 51 no es primo`, why: r`No es necesario que sea prima: los productos de primas **distintas** de Fermat funcionan.` },
                { t: r`No: 51 es impar`, why: r`Los números impares están bien si son productos de primos de Fermat distintos, como 15 = 3 × 5.` },
              ],
              explain: r`$51 = 3 \times 17$, ambos primos de Fermat, usados una vez cada uno, por lo que el 51 gon es construible. El polígono construible de lados impares más grande conocido tiene lados $3 \times 5 \times 17 \times 257 \times 65537 = 2^{32} - 1 = 4{,}294{,}967{,}295$.`,
            },
            {
              type: 'interactive',
              title: "¿Qué polígonos se pueden construir?",
              body: r`Deslízate por los polígonos regulares. Los que permite la regla de Gauss son los de color verde azulado. Encuentra el número **mayor impar** de lados hasta 30 que se pueden construir.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 360,
                params: { n: { min: 3, max: 30, step: 1, value: 7, label: "lados", color: 'violet' } },
                extra: ({ plot, p, s }) => { let m = p.n; while (m % 2 === 0) m /= 2; const fp = [3, 5, 17, 257, 65537]; for (const f of fp) if (m % f === 0) m /= f; const ok = m === 1; const pts = Array.from({ length: p.n + 1 }, (_, i) => [Math.cos((2 * Math.PI * i) / p.n + Math.PI / 2), Math.sin((2 * Math.PI * i) / p.n + Math.PI / 2)]); return [s('path', { d: 'M' + pts.map(([x, y]) => `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('L') + 'Z', class: ok ? 'fl-teal-soft' : 'fl-coral-soft', stroke: ok ? 'var(--teal)' : 'var(--coral)', 'stroke-width': 2.5 })]; },
                readout: (p) => { let m = p.n; while (m % 2 === 0) m /= 2; for (const f of [3, 5, 17]) if (m % f === 0) m /= f; return `${p.n}-gon: ${m === 1 ? "**construible**" : "no construible"}`; },
                goal: (p) => p.n === 17,
                hint: "Impar y construible significa un producto de distintos números primos de Fermat: 3, 5, 15, 17,…",
                solution: { n: 17 },
              },
              explain: r`Los polígonos impares construibles hasta 30 son 3, 5, 15 y **17**. (21 = 3 × 7 y 25 = 5 × 5 fallan.) El gon 17 de Gauss fue el primero nuevo en 2.000 años.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una prima de Fermat",
              prompt: r`Los primos de Fermat tienen la forma $2^{2^k} + 1$. ¿Qué Fermat Prime proviene de $k = 3$?`,
              answer: 257,
              wrong: [{ v: 9, why: r`Ese es $2^3 + 1$. El exponente es en sí mismo una potencia de 2: $2^{2^3} = 2^8$.` }, { v: 65537, why: r`Ese es $k = 4$: $2^{16} + 1$. Para $k = 3$ necesitas $2^8 + 1$.` }],
              explain: r`$2^{2^3} + 1 = 2^8 + 1 = 257$. Pierre de Fermat supuso que todos esos números son primos, pero Euler demostró en 1732 que $k = 5$ da $4{,}294{,}967{,}297 = 641 \times 6{,}700{,}417$. Nunca se ha encontrado ningún primo de Fermat más allá de 65537. En 1894, Johann Hermes finalizó la construcción del 65537-gon normal después de diez años de trabajo.`,
            },
          ],
          recap: [
            "Gauss (1796) demostró que el góndola regular de 17 es construible.",
            "Un n-gon es construible exactamente cuando n es una potencia de 2 veces primos distintos de Fermat.",
            "Primos de Fermat conocidos: 3, 5, 17, 257, 65537.",
          ],
        },
      ],
    },
    {
      title: "Los tres imposibles",
      summary: "Problemas que nunca podrán resolverse.",
      lessons: [
        {
          id: 'numbers',
          title: "Números construibles",
          summary: "Longitudes construidas a partir de raíces cuadradas",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Aritmética con compás",
              body: r`Comienza con un segmento de longitud 1. ¿Qué otras longitudes puedes construir? Puedes sumar y restar longitudes (colocarlas de un extremo a otro) y con triángulos similares puedes multiplicar y dividir. Pero las brújulas pueden hacer un truco más: **raíces cuadradas**.

Coloque las longitudes $a$ y $b$ de extremo a extremo y dibuje un semicírculo en su conjunto como diámetro. La perpendicular en la unión llega al semicírculo a una altura de $\sqrt{ab}$.`,
              widget: {
                kind: 'figure', w: 520, h: 240, maxWidth: 480, label: "Construcción de semicírculo de una raíz cuadrada.",
                draw: ({ s }) => {
                  const a = 4, b = 9, k = 28, x0 = 78, y0 = 200, R = ((a + b) * k) / 2, cx = x0 + R;
                  const xj = x0 + a * k, hgt = Math.sqrt(a * b) * k;
                  return [
                    s('path', { d: `M${x0} ${y0} A${R} ${R} 0 0 1 ${x0 + 2 * R} ${y0}`, fill: 'none', stroke: 'var(--teal)', 'stroke-width': 2.5 }),
                    s('line', { x1: x0, y1: y0, x2: xj, y2: y0, stroke: 'var(--blue)', 'stroke-width': 5 }),
                    s('line', { x1: xj, y1: y0, x2: x0 + 2 * R, y2: y0, stroke: 'var(--coral)', 'stroke-width': 5 }),
                    s('line', { x1: xj, y1: y0, x2: xj, y2: y0 - hgt, stroke: 'var(--violet)', 'stroke-width': 4 }),
                    s('path', { d: `M${x0} ${y0} L${xj} ${y0 - hgt} L${x0 + 2 * R} ${y0}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('circle', { cx: cx, cy: y0, r: 4, class: 'fl-ink' }),
                    s('text', { x: (x0 + xj) / 2, y: y0 + 24, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--blue)', text: 'a' }),
                    s('text', { x: (xj + x0 + 2 * R) / 2, y: y0 + 24, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--coral)', text: 'b' }),
                    s('text', { x: xj + 10, y: y0 - hgt / 2, class: 'lbl', style: 'fill: var(--violet)', text: '√(ab)' }),
                  ];
                },
              },
              after: r`El ángulo en un semicírculo es un ángulo recto y los dos triángulos rectángulos más pequeños son similares, por lo que $\frac{h}{a} = \frac{b}{h}$, da $h^2 = ab$. Con $b = 1$, obtienes $\sqrt a$ para cualquier longitud de $a$.`,
            },
            {
              type: 'numeric',
              title: "Construir una raíz",
              widget: {
                kind: 'figure', h: 230, label: "Semicírculo sobre un segmento dividido en a = 4 y b = 9, con una perpendicular en la división", maxWidth: 460,
                draw: () => {
                  const k = 30, L = 300 - 6.5 * k, M = L + 4 * k, Rr = L + 13 * k, O = [(L + Rr) / 2, 200], R = 6.5 * k, top = [M, 200 - 6 * k];
                  return [Dw.curve([...Array(41)].map((_, i) => Dw.onCircle(O, R, (i / 40) * 180)), { width: 2.5 }), Dw.seg([L, 200], [Rr, 200]), Dw.seg([M, 200], top, { color: 'violet', width: 4 }), Dw.rightAngle([M, 200], top, [Rr, 200], 11),
                    Dw.label((L + M) / 2, 222, 'a = 4', { size: 15 }), Dw.label((M + Rr) / 2, 222, 'b = 9', { size: 15 }), Dw.label(M - 10, 120, '?', { size: 18, anchor: 'end', color: 'violet' })];
                },
              },
              prompt: r`En la construcción de la última diapositiva (un semicírculo en un segmento de longitud $a + b$, con una perpendicular en el punto donde se unen $a$ y $b$), $a = 4$ y $b = 9$. ¿Qué altura tiene el segmento violeta?`,
              answer: 6,
              wrong: [{ v: 6.5, why: "Ese es el radio del semicírculo. La altura en la unión es √(ab)." }, { v: 36, why: "Eso es ab. La altura es su raíz cuadrada." }],
              explain: r`$\sqrt{4 \times 9} = \sqrt{36} = 6$. La construcción calcula medias geométricas.`,
            },
            {
              type: 'numeric',
              title: "Una raíz de un triángulo",
              prompt: r`Un triángulo equilátero de lado 2 tiene una altura de $\sqrt{3}$, una longitud construible. ¿Qué es $\sqrt 3$ con 3 decimales?`,
              answer: Math.sqrt(3),
              tol: 0.0006,
              wrong: [{ v: 1.5, tol: 0.001, why: r`Pitágoras: altura $= \sqrt{2^2 - 1^2} = \sqrt3$.` }],
              explain: r`$\sqrt{2^2 - 1^2} = \sqrt3 \approx 1.732$. Pitágoras y el truco del semicírculo dan raíces cuadradas de cualquier longitud construible.`,
            },
            {
              type: 'explain',
              title: "El gran teorema",
              body: r`Las líneas están dadas por ecuaciones lineales y los círculos por ecuaciones cuadráticas. Para intersecarlos nunca se necesita nada peor que resolver una cuadrática, que necesita como máximo una raíz cuadrada. Entonces:

> Cada longitud construible se puede construir a partir de 1 usando $+$, $-$, $\times$, $\div$ y **raíces cuadradas**, y nada más.

Eso significa que una raíz cúbica de 2, que no se puede escribir solo con raíces cuadradas, **no** es construible. En términos algebraicos, un número construible satisface un polinomio irreducible cuyo grado es una potencia de 2, y $\sqrt[3]{2}$ necesita grado 3.`,
            },
            {
              type: 'numeric',
              title: "Edificio √5",
              prompt: r`Construye un triángulo rectángulo con los catetos 1 y 2. ¿Cuánto mide su hipotenusa? (3 decimales).`,
              answer: Math.sqrt(5),
              tol: 0.001,
              explain: r`$\sqrt{1 + 4} = \sqrt5 \approx 2.236$. Sumar 1 y reducir a la mitad da la proporción áurea $\frac{1 + \sqrt5}{2}$, que es como se construye el pentágono regular.`,
            },
            { /*ix:constructions.numbers*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La espiral de Teodoro",
              body: r`Cada nuevo triángulo rectángulo tiene un cateto de longitud 1, que forma ángulos rectos con la última hipotenusa. Si la última hipotenusa fue $\sqrt k$, la nueva es $\sqrt{k + 1}$, por lo que la espiral construye cada raíz cuadrada por turno. Agrega triángulos hasta que la espiral primero se **superponga**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -5, ymax: 5, grid: false, axes: false, maxWidth: 440,
                params: { n: { min: 1, max: 20, step: 1, value: 4, label: "triangulos", color: 'teal', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  // zoom out as the spiral grows, so a few triangles are not lost in an empty picture
                  const P = theodorus(), pts = [[0, 0], ...P.slice(0, p.n + 1)], xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
                  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
                  const z = Math.min(2.4, 4.4 / (Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + 0.6));
                  const X = (v) => plot.X((v - cx) * z), Y = (v) => plot.Y((v - cy) * z), els = [];
                  let turned = 0;
                  for (let k = 1; k <= p.n; k++) {
                    const [x1, y1] = P[k - 1], [x2, y2] = P[k];
                    turned += (Math.atan(1 / Math.sqrt(k)) * 180) / Math.PI;
                    const over = turned > 360;
                    els.push(s('path', { d: `M${X(0)} ${Y(0)} L${X(x1)} ${Y(y1)} L${X(x2)} ${Y(y2)} Z`, class: over ? 'fl-coral-soft' : k % 2 ? 'fl-teal-soft' : 'fl-blue-soft', stroke: over ? 'var(--coral)' : 'var(--ink-2)', 'stroke-width': over ? 2.5 : 1.5, 'stroke-linejoin': 'round' }));
                    els.push(s('line', { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  }
                  for (let k = 1; k <= p.n + 1; k++) {
                    const [x, y] = P[k - 1], rr = Math.hypot(x, y), q = (rr + 0.42 / z) / rr;
                    els.push(s('text', { x: X(x * q), y: Y(y * q) + 5, 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:max(calc(15px * var(--fs, 1)), var(--fmin, 0px))', text: k === 1 ? '1' : `√${k}` }));
                  }
                  els.push(s('circle', { cx: X(0), cy: Y(0), r: 4, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => r`lado más largo $\sqrt{${p.n + 1}} \approx ${fix(Math.sqrt(p.n + 1), 3)}$ · girado por ${fix(theoTurn(p.n), 2)}°${theoTurn(p.n) > 360 ? " · **¡superposición!**" : ''}`,
                goal: (p) => theoTurn(p.n) > 360 && theoTurn(p.n - 1) <= 360,
                hint: "Observa el giro total: la espiral se superpone una vez que ha recorrido más de 360° alrededor del centro.",
                solution: { n: 17 },
              },
              explain: r`Dieciséis triángulos llegan a $\sqrt{17}$ después de girar $351°$; el decimoséptimo, con hipotenusa $\sqrt{18}$, pasa por $360°$ y cubre el primero. Cada $\sqrt n$ se puede construir, un triángulo a la vez. Platón informa que Teodoro de Cirene demostró que $\sqrt3, \sqrt5, \ldots$ era irracional uno por uno, hasta $\sqrt{17}$, y luego se detuvo. Nadie sabe por qué. Una suposición es una figura como esta, que se detiene en $\sqrt{17}$ justo antes de superponerse.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué longitud puedes construir?",
              prompt: r`A partir de un segmento de longitud 1, ¿cuál de estas longitudes se puede construir con compás y regla?`,
              choices: [
                { t: r`$\sqrt{2 + \sqrt3}$`, ok: true },
                { t: r`$\sqrt[3]{2}$`, why: "Una raíz cúbica necesita una ecuación cúbica, que las raíces cuadradas no pueden resolver." },
                { t: r`$\pi$`, why: r`$\pi$ no es la raíz de ningún polinomio con coeficientes de números enteros, y mucho menos uno construido a partir de raíces cuadradas.` },
              ],
              explain: r`$\sqrt3$ es construible, también lo es $2 + \sqrt3$, y también lo es su raíz cuadrada: las raíces cuadradas anidadas están bien. (De hecho, $\sqrt{2 + \sqrt3} = 2\cos 15°$.) Las raíces cúbicas y $\pi$ están fuera de alcance.`,
            },
          ],
          recap: [
            "El compás y la regla pueden sumar, restar, multiplicar, dividir y sacar raíces cuadradas.",
            r`Un semicírculo en $a + b$ da la altura $\sqrt{ab}$.`,
            "No es posible otra cosa: las raíces cúbicas como ∛2 están fuera de nuestro alcance.",
          ],
        },
        {
          id: 'impossible',
          title: "Tres problemas famosos",
          summary: "Duplicar, trisecar y elevar al cuadrado",
          icon: 'cross',
          steps: [
            {
              type: 'explain',
              title: "Los tres problemas clásicos",
              body: r`Los griegos plantearon tres problemas que no podían resolver con compás y regla:

1. **Duplicar el cubo**: construye un cubo con el doble de volumen que uno dado. (La leyenda dice que el oráculo de Delos exigió un altar del doble de tamaño para poner fin a una plaga).
2. **Trisecar un ángulo**: divide cualquier ángulo dado en tres partes iguales.
3. **Cuadrar el círculo**: construye un cuadrado con la misma área que un círculo dado.

Resistieron todos los intentos durante más de 2.000 años. El álgebra finalmente mostró por qué: los tres son **imposibles**.`,
            },
            {
              type: 'numeric',
              title: "El problema de Delos",
              prompt: r`Un cubo tiene lado 1. ¿Qué longitud de lado debe tener un cubo del doble de volumen? (2 decimales.)`,
              answer: Math.cbrt(2),
              tol: 0.006,
              wrong: [{ v: 2, why: "Duplicar el lado multiplica el volumen por 8." }, { v: 1.41, tol: 0.006, why: r`$\sqrt2$ duplicaría el **área** de un cuadrado. Para volumen necesitas $\sqrt[3]{2}$.` }],
              explain: r`$\sqrt[3]{2} \approx 1.26$. Dado que $\sqrt[3]{2}$ no se puede construir a partir de raíces cuadradas, Pierre Wantzel demostró en 1837 que duplicar el cubo es imposible con compás y regla.`,
            },
            {
              type: 'mcq',
              title: "¡Pero puedo trisecar 90°!",
              prompt: r`Wantzel también demostró que es imposible trisecar un ángulo. Sin embargo, un ángulo $90°$ es fácil de trisectar: ​​basta con construir un ángulo $30°$ (la mitad del $60°$ de un triángulo equilátero). ¿Qué está sucediendo?`,
              choices: [
                { t: "\"Imposible\" significa que ningún método funciona para todos los ángulos; algunos ángulos especiales todavía se pueden trisecar", ok: true },
                { t: "Wantzel cometió un error", why: "Su prueba es correcta. Muestra que algunos ángulos, como el de 60°, no se pueden trisecar." },
                { t: "La construcción de 30° debe estar equivocada.", why: "Es correcto. Resulta que 90° es uno de los ángulos que se pueden trisecar." },
              ],
              explain: r`El teorema dice que no existe un método **general**. Para $60°$, trisectar significa construir $\cos 20°$, que satisface el $8x^3 - 6x - 1 = 0$ cúbico (de $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$). Ese cúbico no se puede resolver con raíces cuadradas, por lo que no se puede construir un ángulo $20°$. Si se utiliza una regla con dos marcas, o pliegues de origami, se hace posible la trisección: Arquímedes conocía un método de regla marcada.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no 60°?",
              prompt: r`Trisecar un ángulo $60°$ construiría un ángulo $20°$ y, por tanto, la longitud $\cos 20°$. ¿Por qué es eso imposible?`,
              choices: [
                { t: r`$\cos 20°$ es una raíz del $8x^3 - 6x - 1 = 0$ cúbico, que no se puede resolver usando raíces cuadradas únicamente`, ok: true },
                { t: r`$20°$ es demasiado pequeño para dibujar`, why: "El tamaño no es el problema; Se pueden construir muchos ángulos pequeños (como 3 °)." },
                { t: r`Porque 20 no es un número entero de grados.`, why: "Lo es. El obstáculo es algebraico: la ecuación cúbica." },
              ],
              explain: r`La fórmula del triple ángulo $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$ con $3\theta = 60°$ da $4c^3 - 3c = \frac12$, es decir, $8c^3 - 6c - 1 = 0$. Este cúbico no tiene raíces racionales, por lo que sus raíces necesitan raíces cúbicas: no construibles. (Por el contrario, $90°$ se puede trisecar, porque $\cos 30° = \frac{\sqrt3}{2}$.)`,
            },
            {
              type: 'interactive',
              title: "Duplicando el altar",
              body: r`El altar de Delos es un cubo de arista 1. Encuentra la arista de un cubo con exactamente **el doble** de su volumen.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 3.4, ymin: -0.3, ymax: 2.1, grid: false, axes: false, maxWidth: 440,
                params: { a: { min: 1, max: 1.6, step: 0.001, value: 1.4, label: "borde", color: 'coral', format: (v) => v.toFixed(3) } },
                extra: ({ plot, p, s }) => { const box = (x0, a, cls) => { const d = a * 0.4; return [s('path', { d: `M${plot.X(x0)} ${plot.Y(0)}h${plot.X(a) - plot.X(0)}v${plot.Y(a) - plot.Y(0)}h${plot.X(0) - plot.X(a)}Z`, class: cls, stroke: 'var(--ink-3)' }), s('path', { d: `M${plot.X(x0)} ${plot.Y(a)}l${plot.X(d) - plot.X(0)} ${plot.Y(d) - plot.Y(0)}h${plot.X(a) - plot.X(0)}l${plot.X(0) - plot.X(d)} ${plot.Y(0) - plot.Y(d)}Z`, class: cls, stroke: 'var(--ink-3)', opacity: 0.7 }), s('path', { d: `M${plot.X(x0 + a)} ${plot.Y(0)}l${plot.X(d) - plot.X(0)} ${plot.Y(d) - plot.Y(0)}v${plot.Y(a) - plot.Y(0)}l${plot.X(0) - plot.X(d)} ${plot.Y(0) - plot.Y(d)}Z`, class: cls, stroke: 'var(--ink-3)', opacity: 0.5 })]; }; return [...box(0, 1, 'fl-blue-soft'), ...box(1.6, p.a, Math.abs(p.a ** 3 - 2) < 0.005 ? 'fl-teal-soft' : 'fl-coral-soft')]; },
                readout: (p) => `borde ${p.a.toFixed(3)} · volumen **${(p.a ** 3).toFixed(3)}**`,
                goal: (p) => Math.abs(p.a ** 3 - 2) < 0.005,
                hint: "La arista es la raíz cúbica de 2.",
                solution: { a: 1.26 },
              },
              explain: r`La ventaja es $\sqrt[3]{2} \approx 1.260$. Puedes encontrarlo con cualquier precisión con un control deslizante, pero ninguna construcción finita con compás y regla lo produce exactamente: una raíz cúbica necesita una ecuación cúbica, y esas herramientas solo resuelven cuadráticas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La cuadratura del circulo",
              prompt: r`Un círculo tiene radio 1. ¿Qué longitud de lado debe tener un cuadrado para que coincida con su área? (2 decimales.)`,
              answer: Math.sqrt(Math.PI),
              tol: 0.006,
              wrong: [{ v: Math.PI, tol: 0.006, why: r`Esa es la zona. El lado es su raíz cuadrada, $\sqrt\pi$.` }, { v: 2, why: "Un cuadrado de lado 2 contiene el círculo. Su área es 4, mayor que π." }],
              explain: r`$\sqrt\pi \approx 1.77$. En 1882, Ferdinand von Lindemann demostró que $\pi$ es **trascendental**: no es la raíz de ningún polinomio con coeficientes de números enteros. Entonces $\sqrt\pi$ ciertamente no se puede construir a partir de raíces cuadradas, y cuadrar el círculo es imposible. Incluso hoy en día, "la cuadratura del círculo" significa intentar lo imposible.`,
            },
          ],
          recap: [
            r`Duplicar el cubo necesita $\sqrt[3]{2}$: imposible (Wantzel, 1837).`,
            "La trisección general de ángulos es imposible, aunque algunos ángulos se pueden trisecar.",
            r`Para cuadrar el círculo se necesita $\sqrt\pi$, y $\pi$ es trascendental (Lindemann, 1882).`,
          ],
        },
      ],
    },
  ],
};
