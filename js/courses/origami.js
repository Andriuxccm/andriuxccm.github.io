import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;
const D = Math.PI / 180;
const sectors = (th) => [70, th - 70, 250 - th, 110];
const LANDMARKS = [[1, 'a door'], [10, 'a house'], [300, "la torre eiffel"], [828, "el Burj Khalifa"], [8849, "Monte Everest"], [400000, "la estación espacial internacional"], [384400000, "la luna"]];
// Haga: fold corner (1,0) of the unit square onto (t,1); the image of the bottom edge meets the left edge at y = t/(2 - t)
const haga = (t) => t / (2 - t);
const reflectAcross = (X, A, P) => {
  const M = [(A[0] + P[0]) / 2, (A[1] + P[1]) / 2], d = [P[0] - A[0], P[1] - A[1]];
  const k = ((X[0] - M[0]) * d[0] + (X[1] - M[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2);
  return [X[0] - 2 * k * d[0], X[1] - 2 * k * d[1]];
};

// rigid folding of a Miura-ori sheet (Schenk & Guest 2013): panels a × b with angle γ, fold angle θ
function miura(th, m = 8, n = 6, a = 1, b = 1, g = Math.PI / 3) {
  const c = Math.cos(th), k = Math.sqrt(1 + c * c * Math.tan(g) ** 2);
  const H = a * Math.sin(th) * Math.sin(g), S = (b * c * Math.tan(g)) / k, L = a * Math.sqrt(1 - (Math.sin(th) * Math.sin(g)) ** 2), V = b / k;
  const P = (i, j) => [i * S, j * L + (i % 2) * V, (j % 2) * H];
  const panels = [];
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) panels.push([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]);
  return { panels, w: m * S, l: n * L + V, w0: m * b * Math.sin(g), l0: n * a + b * Math.cos(g) };
}

export default {
  id: 'origami',
  subject: 'math',
  title: "Las matemáticas del origami",
  level: "Intermedio",
  cover: 'origami',
  tagline: "Dobla papel hasta la Luna, encuentra las reglas del plegado plano y triseca ángulos que una brújula no puede.",
  description: r`El plegado de papel está lleno de matemáticas. Vea con qué rapidez el plegado duplica el espesor, descubra los dos teoremas simples que deciden si un patrón de pliegue se pliega plano, aprenda cómo un solo pliegue puede hacer lo que el compás y la regla no pueden, y conozca los patrones de origami utilizados en naves espaciales y medicina.`,
  prereq: "Geometría: demostraciones visuales",
  chapters: [
    {
      title: "Reglas plegables",
      summary: "Duplicación y plegado plano.",
      lessons: [
        {
          id: 'doubling',
          title: "Doblarlo por la mitad",
          summary: "Espesor exponencial",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Cada pliegue se duplica",
              body: r`Dobla una hoja de papel por la mitad y la pila tendrá **2** hojas de grosor. Doblar nuevamente: **4**. De nuevo: **8**. Cada pliegue duplica el grosor, por lo que después de los pliegues $n$ hay capas $2^n$:
$$\text{espesor} = (\text{una hoja}) \times 2^n$$

La duplicación comienza lentamente y luego explota. Un atajo útil: $2^{10} = 1024 \approx 1000$. Así que cada 10 pliegues multiplica el grosor por aproximadamente mil.

Con papel de 0,1 mm de espesor:
- 10 pliegues: unos $0.1 \times 1000 = 100$ mm, la altura de una taza.
- 20 pliegues: unos 100 m, un edificio alto.
- 30 pliegues: unos 100 km, el borde del espacio.`,
            },
            {
              type: 'numeric',
              title: "A la luna",
              prompt: r`Una hoja de papel tiene 0,1 mm de espesor. Cada pliegue duplica el grosor. ¿Qué grosor tendría después de 42 pliegues? Da la respuesta en miles de kilómetros.`,
              unit: "mil kilómetros",
              answer: (0.1e-3 * 2 ** 42) / 1e6,
              tol: 2,
              wrong: [{ v: (0.1e-3 * 42) / 1e6, relTol: 0.5, why: "Cada pliegue duplica el grosor: multiplica por 2⁴², no por 42." }],
              explain: r`$0.1 \text{ mm} \times 2^{42} \approx 4.4 \times 10^{8}$ m $\approx 440{,}000$ km, más lejos que la Luna (a unos 384.000 km de distancia). El crecimiento exponencial es implacablemente rápido.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Más alto que el Everest",
              prompt: r`El papel tiene un grosor de 0,1 mm. ¿Cuál es el **menor** número de pliegues que haría que la pila fuera más alta que el Monte Everest (8849 m)?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 42, ymin: -4, ymax: 9, grid: false, height: 220, padL: 52, axes: { xlabel: "pliegues", ylabel: "altura", xticks: 5, yfmt: (v) => (Number.isInteger(v) && v % 2 === 0 ? `10${['⁻⁴', '⁻³', '⁻²', '⁻¹', '⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'][v + 4]} m` : '') },
                params: { n: { min: 1, max: 42, step: 1, value: 20, label: "pliegues", color: 'violet' } },
                curves: [{ f: (n) => Math.log10(0.1e-3 * 2 ** n), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.n, y: (p) => Math.log10(0.1e-3 * 2 ** p.n), color: 'coral' }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(0), x2: plot.X(42), y1: plot.Y(Math.log10(8849)), y2: plot.Y(Math.log10(8849)), stroke: 'var(--teal)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }), s('text', { x: plot.X(1), y: plot.Y(Math.log10(8849)) - 6, class: 'tick', text: 'Everest' })],
                readout: (p) => {
                  const h = 0.1e-3 * 2 ** p.n, past = LANDMARKS.filter(([m]) => h > m).pop();
                  return `${p.n} se pliega: ${h < 1 ? (h * 100).toFixed(1) + ' cm' : h < 1000 ? h.toFixed(1) + ' m' : (h / 1000).toFixed(1) + ' km'}${past ? ` (más alto que ${past[1]})` : ''}`;
                },
                goal: (p) => p.n === 27,
                hint: r`Necesitas $0.0001 \times 2^n > 8849$, entonces $2^n > 88{,}490{,}000$. Recuerda $2^{10} \approx 1000$.`,
                solution: { n: 27 },
              },
              explain: r`$2^{26} \times 0.1$ mm $\approx 6.7$ km (no del todo), pero $2^{27} \times 0.1$ mm $\approx 13.4$ km: **27 pliegues**. Cada pliegue suma sólo uno al exponente, pero duplica la altura.`,
            },
            {
              type: 'mcq',
              title: "El verdadero limite",
              prompt: r`En la práctica, nadie puede doblar una hoja de papel normal por la mitad más de 7 u 8 veces. ¿Por qué?`,
              choices: [
                { t: "Cada pliegue necesita mucha más longitud de papel alrededor del pliegue curvo, y la pila rápidamente se vuelve demasiado gruesa y corta para doblarse.", ok: true },
                { t: "El papel es demasiado débil", why: "La fuerza no es el problema. El problema es la geometría: el papel se queda sin longitud." },
                { t: "Es físicamente imposible doblar algo más de 8 veces.", why: "En 2002, un estudiante dobló una larga tira de papel 12 veces." },
              ],
              explain: r`Cada pliegue envuelve la pila alrededor de una curva, lo que consume la longitud del papel, y la longitud requerida crece explosivamente con el número de pliegues. En 2002, la estudiante de secundaria Britney Gallivan calculó la fórmula y luego dobló una tira de papel de aproximadamente 1,2 km de largo por la mitad 12 veces.`,
            },
            {
              type: 'numeric',
              title: "La fórmula de Gallivan",
              prompt: r`Britney Gallivan demostró que para doblar una tira de espesor $t$ por la mitad de veces $n$ (siempre en la misma dirección) se necesita una longitud de al menos $L = \frac{\pi t}{6}\,(2^n + 4)(2^n - 1)$. Para papel de 0,1 mm de espesor, ¿qué longitud se necesita para 7 pliegues? (En metros, 2 decimales.)`,
              unit: 'm',
              answer: (Math.PI * 1e-4 / 6) * (2 ** 7 + 4) * (2 ** 7 - 1),
              tol: 0.01,
              wrong: [{ v: (Math.PI * 1e-4 / 6) * (2 ** 7 + 4) * (2 ** 7 - 1) * 1000, relTol: 0.02, why: "Utilizar metros: 0,1 mm = 0,0001 m." }],
              hint: r`$2^7 = 128$, entonces $L = \frac{\pi \times 0.0001}{6} \times 132 \times 127$.`,
              explain: r`$L \approx 0.88$m. Cada pliegue adicional **cuadriplica** aproximadamente la longitud necesaria (gracias al $2^n \times 2^n$), por lo que 12 pliegues necesitan aproximadamente 0,9 km para este papel. Gallivan utilizó un rollo de papel higiénico fino de 1,2 kilómetros.`,
            },
            {
              type: 'numeric',
              title: "Siete pliegues",
              prompt: r`Una hoja de papel tiene 0,1 mm de espesor. ¿Qué grosor tiene después de 7 pliegues, en milímetros?`,
              unit: 'mm',
              answer: 12.8,
              tol: 0.01,
              explain: r`$0.1 \times 2^7 = 12.8$ mm, ya más de un centímetro. Doblar papel más de 7 veces a mano es muy difícil porque la pila es gruesa y corta.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Plegado al sol",
              prompt: r`El Sol está a unos 150 millones de kilómetros ($1.5 \times 10^{11}$ m) de distancia. ¿Cuántos pliegues de papel de 0,1 mm formaría una pila que lo alcanzara? (El número entero más pequeño).`,
              unit: "pliegues",
              answer: 51,
              wrong: [{ v: 50, why: r`$2^{50} \times 0.1$ mm $\approx 1.1 \times 10^{11}$ m: no del todo ahí.` }, { v: 42, why: "Eso llega a la Luna. El Sol está unas 400 veces más lejos." }],
              hint: r`Necesitas $2^n > 1.5 \times 10^{15}$. Desde $2^{10} \approx 10^3$, $2^{50} \approx 10^{15}$.`,
              explain: r`$2^{50} \times 10^{-4}$ m $\approx 1.13 \times 10^{11}$ m se queda corto, pero $2^{51} \times 10^{-4} \approx 2.25 \times 10^{11}$ m lo logra: **51 pliegues**. Sólo 9 pliegues más que llegar a la Luna, a pesar de que el Sol está 400 veces más lejos, porque $2^9 = 512$.`,
            },
          ],
          recap: [
            r`El plegado duplica el espesor: Los pliegues $n$ lo multiplican por $2^n$.`,
            "42 pliegues de papel pasarían más allá de la Luna.",
            "El plegado real está limitado por la longitud del papel que se pierde en cada pliegue curvo.",
          ],
        },
        {
          id: 'flat',
          title: "Plano plegable",
          summary: "Maekawa y Kawasaki",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Montañas y valles",
              body: r`Desdobla un modelo de origami plegado plano y verás un **patrón de pliegue**. Cada pliegue es un pliegue **montaña** (el pico apunta hacia arriba) o un pliegue **valle**. Alrededor de cualquier vértice en el interior de un patrón plegable plano, deben cumplirse dos reglas:

- **Teorema de Maekawa**: los números de montañas $M$ y valles $V$ difieren exactamente en 2: $M - V = \pm 2$.
- **Teorema de Kawasaki**: rodeando el vértice, los ángulos alternos entre los pliegues suman cada uno $180°$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Haz que se pliegue",
              prompt: r`Cuatro pliegues se encuentran en un punto. Tres son fijos; gire el pliegue del coral hasta que el vértice satisfaga el teorema de Kawasaki.`,
              widget: {
                kind: 'graph', xmin: -1.4, xmax: 1.4, ymin: -1.25, ymax: 1.25, grid: false, axes: false, equal: true, maxWidth: 420,
                params: { th: { min: 95, max: 225, step: 5, value: 180, label: "ángulo del pliegue del coral", color: 'coral', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const angs = [0, 70, p.th, 250], cols = ['ink', 'ink', 'coral', 'ink'];
                  const els = [s('rect', { x: plot.X(-1.15), y: plot.Y(1.15), width: plot.X(1.15) - plot.X(-1.15), height: plot.Y(-1.15) - plot.Y(1.15), class: 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 2 })];
                  const sec = sectors(p.th);
                  angs.forEach((a, i) => {
                    const mid = (a + (i < 3 ? angs[i + 1] : 360)) / 2;
                    els.push(s('text', { x: plot.X(0.55 * Math.cos(mid * D)), y: plot.Y(0.55 * Math.sin(mid * D)) + 5, class: 'lbl', 'text-anchor': 'middle', style: `fill: var(--${i % 2 ? 'teal' : 'violet'})`, text: `${sec[i]}°` }));
                  });
                  angs.forEach((a, i) => els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(1.1 * Math.cos(a * D)), y2: plot.Y(1.1 * Math.sin(a * D)), stroke: `var(--${cols[i]})`, 'stroke-width': i === 2 ? 4 : 3, 'stroke-dasharray': i === 1 ? '8 5' : null })));
                  return els;
                },
                readout: (p) => {
                  const [a, b, c, d] = sectors(p.th);
                  return r`ángulos violetas: $${a} + ${c} = ${a + c}°$; $\;$ ángulos verde azulado: $${b} + ${d} = ${b + d}°$`;
                },
                goal: (p) => sectors(p.th)[0] + sectors(p.th)[2] === 180,
                hint: r`Necesitas $70° + (250° - \theta) = 180°$.`,
                solution: { th: 140 },
              },
              explain: r`En $140°$ los ángulos son $70°, 70°, 110°, 110°$: sumas alternas $70 + 110 = 180°$ cada una. ¿Por qué debe funcionar de esta manera? Doblar plano te hace viajar alrededor del vértice alternativamente boca arriba y boca abajo, por lo que los ángulos que barres van alternativamente en el sentido de las agujas del reloj y en el sentido contrario a las agujas del reloj; Para volver al inicio, los dos conjuntos deben cancelarse, cada uno con un total de $180°$.`,
            },
            {
              type: 'multi',
              title: "¿Cuál se plegará?",
              prompt: r`Cada lista da los cuatro ángulos, en orden alrededor de un vértice. Según el teorema de Kawasaki, ¿qué vértices se pueden plegar? Seleccionar todo.`,
              choices: [
                { t: '90°, 90°, 90°, 90°', ok: true },
                { t: '60°, 120°, 120°, 60°', ok: true },
                { t: '100°, 80°, 100°, 80°', why: "Ángulos alternos: 100 + 100 = 200°, no 180°." },
                { t: '45°, 100°, 135°, 80°', ok: true },
              ],
              explain: r`Añade cada dos ángulos: $90 + 90$, $60 + 120$ y $45 + 135$ forman $180°$, por lo que se pliegan en forma plana (con la asignación correcta de montaña-valle). Para $100, 80, 100, 80$ las sumas alternativas son $200°$ y $160°$: no puede. Tenga en cuenta que los ángulos no necesitan ninguna simetría, solo las sumas alternas.`,
            },
            {
              type: 'numeric',
              title: "El ángulo que falta",
              prompt: r`Un vértice plano plegable tiene cuatro pliegues. Dando vueltas, los dos primeros ángulos son $65°$ y $95°$. ¿Cuál es el tercer ángulo?`,
              unit: '°',
              answer: 115,
              wrong: [{ v: 85, why: r`Ese es el cuarto ángulo. El tercero se empareja con el primero: $65 + \theta_3 = 180$.` }, { v: 200, why: "Los ángulos alternos suman 180°, no los cuatro a 360° menos algo." }],
              explain: r`Los ángulos 1 y 3 se alternan, por lo que $\theta_3 = 180 - 65 = 115°$ y luego $\theta_4 = 180 - 95 = 85°$. Verificar: $65 + 95 + 115 + 85 = 360°$ ✓.`,
            },
            {
              type: 'mcq',
              title: "¿Es plegable?",
              prompt: r`Las condiciones de Kawasaki y Maekawa verifican cada vértice de pliegue por sí solo. ¿Es eso suficiente para garantizar que todo un patrón de pliegues se doble plano?`,
              choices: [
                { t: r`No: cada vértice puede pasar las pruebas mientras las capas aún colisionan; Decidir la capacidad de plegado plano es computacionalmente difícil en general`, ok: true },
                { t: r`Sí: si pasa cada vértice, el patrón se pliega.`, why: r`Las condiciones locales no excluyen que las capas de papel se crucen entre sí en otros lugares.` },
                { t: r`Sólo para cuadrados`, why: r`La dificultad no es la forma de la hoja.` },
              ],
              explain: r`En 1996, Marshall Bern y Barry Hayes demostraron que decidir si un patrón de pliegue general se pliega plano es NP-difícil. Los vértices individuales son fáciles; el problema es cómo se apilan todas las capas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contar las montañas",
              prompt: r`Un vértice plegado plano tiene 6 pliegues, con más montañas que valles. Según el teorema de Maekawa, ¿cuántas montañas hay?`,
              answer: 4,
              wrong: [{ v: 3, why: r`$M - V$ debe ser $\pm 2$, por lo que una división 3-3 es imposible.` }, { v: 2, why: "Eso significaría más valles que montañas." }],
              explain: r`$M + V = 6$ y $M - V = 2$ dan $M = 4$, $V = 2$. Una consecuencia: cada vértice interior de un patrón plegable plano tiene un número **par** de pliegues.`,
            },
          ],
          recap: [
            r`Maekawa: en cada vértice plegado plano, $M - V = \pm 2$.`,
            "Kawasaki: ángulos alternos alrededor del vértice, cada uno suma 180°.",
            "Por tanto, los vértices interiores siempre tienen un número par de pliegues.",
          ],
        },
        {
          id: 'triangle-fold',
          title: "Doblar un triángulo equilátero",
          summary: "Sesenta grados desde un cuadrado",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Del cuadrado al triángulo",
              body: r`Toma una hoja cuadrada y dóblela por la mitad para marcar una línea central vertical. Ahora haz un pliegue a través de la esquina inferior izquierda $B$ que lleva la esquina inferior derecha $C$ hasta la línea central, en $C'$. El triángulo $BCC'$ resulta ser **equilátero**: no se necesita transportador.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Aterriza en la línea central",
              prompt: r`Gire la línea de plegado a través de $B$ hasta que la esquina $C$ aterrice exactamente en la línea central discontinua.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.15, xmax: 1.15, ymin: -0.15, ymax: 1.15, grid: false, axes: false, maxWidth: 380,
                params: { th: { min: 10, max: 45, step: 1, value: 20, label: "ángulo de plegado", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const a = p.th * D, Cp = [Math.cos(2 * a), Math.sin(2 * a)];
                  const sq = [[0, 0], [1, 0], [1, 1], [0, 1]];
                  return [
                    s('path', { d: sq.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2.5 }),
                    s('line', { x1: plot.X(0.5), x2: plot.X(0.5), y1: plot.Y(0), y2: plot.Y(1), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(Math.cos(a) * 1.15), y2: plot.Y(Math.sin(a) * 1.15), stroke: 'var(--violet)', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }),
                    s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(1)} ${plot.Y(0)} L${plot.X(Cp[0])} ${plot.Y(Cp[1])} Z`, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2 }),
                    s('circle', { cx: plot.X(Cp[0]), cy: plot.Y(Cp[1]), r: 7, class: 'fl-coral' }),
                    s('text', { x: plot.X(0) - 8, y: plot.Y(0) + 18, class: 'lbl', 'text-anchor': 'end', text: 'B' }), s('text', { x: plot.X(1) + 6, y: plot.Y(0) + 18, class: 'lbl', text: 'C' }), s('text', { x: plot.X(Cp[0]) + 10, y: plot.Y(Cp[1]) - 8, class: 'lbl', text: "C'" }),
                  ];
                },
                readout: (p) => r`$C'$ está en $x = ${Math.cos(2 * p.th * D).toFixed(3)}$ (línea central en $x = 0.5$)`,
                goal: (p) => p.th === 30,
                hint: r`El pliegue refleja $C$ a través del ángulo $2\theta$ alrededor de $B$. Necesitas $\cos 2\theta = \frac12$.`,
                solution: { th: 30 },
              },
              explain: r`En un ángulo de plegado de $30°$, $C$ oscila a través de $60°$ para aterrizar en la línea central. $BC' = BC$ (el pliegue conserva la longitud) y $C'$ están igualmente lejos de $B$ y $C$ (está en la línea central), por lo que los tres lados son iguales: un triángulo **equilátero**, con ángulos $60°$.`,
            },
            {
              type: 'numeric',
              title: "Altura del triangulo",
              widget: {
                kind: 'figure', h: 270, label: "Cuadrado doblado de modo que la esquina C aterrice en la línea central en C′", maxWidth: 440,
                draw: () => {
                  const s = 220, B = [190, 250], Cc = [B[0] + s, 250], Cp = [B[0] + s / 2, 250 - (Math.sqrt(3) / 2) * s];
                  return [Dw.poly([B, Cc, [Cc[0], 250 - s], [B[0], 250 - s]], { fill: 'amber', width: 2.5 }), Dw.seg([300, 22], [300, 258], { color: 'ink-3', width: 2, dash: '6 6' }),
                    Dw.poly([B, Cc, Cp], { fill: 'blue', width: 2.5 }), Dw.curve([...Array(21)].map((_, i) => Dw.onCircle(B, s, (i / 20) * 60)), { color: 'coral', width: 2, dash: '5 5' }),
                    Dw.seg(Cp, [Cp[0], 250], { color: 'coral', width: 2.5 }), Dw.label(Cp[0] + 10, 170, "¿altura?", { size: 14, anchor: 'start', color: 'coral' }),
                    ...Dw.point(B, 'B', { dx: -12, dy: 18 }), ...Dw.point(Cc, 'C', { dx: 12, dy: 18 }), ...Dw.point(Cp, 'C′', { dx: -16, dy: -6 }), Dw.label(300, 270, "lado 1", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`El cuadrado tiene lado 1. ¿A qué altura por encima del borde inferior está $C'$? (3 decimales).`,
              hint: r`$BC' = BC = 1$ (el plegado no cambia la longitud) y $C'$ se ubica por encima del centro de $BC$. Utilice Pitágoras con la mitad de $BC$.`,
              answer: Math.sqrt(3) / 2,
              tol: 0.0006,
              wrong: [{ v: 0.5, why: "Esa es la coordenada x. Utilice Pitágoras: √(1 − 0,25)." }],
              explain: r`$\sqrt{1 - \left(\tfrac12\right)^2} = \frac{\sqrt3}{2} \approx 0.866$: la altura de un triángulo equilátero de lado 1.`,
            },
            {
              type: 'numeric',
              title: "Área del triángulo",
              prompt: r`Al doblar un cuadrado de 20 cm se obtiene un triángulo equilátero con lados de 20 cm. ¿Cuál es su área? ($\frac{\sqrt3}{4}s^2$; 1 decimal.)`,
              unit: 'cm²',
              answer: Math.sqrt(3) / 4 * 400,
              tol: 0.1,
              explain: r`$\frac{\sqrt3}{4} \times 400 \approx 173.2$ cm², aproximadamente el 43% del cuadrado. (Los triángulos equiláteros más grandes encajan si se inclinan dentro del cuadrado: el más grande tiene un lado de aproximadamente 20,7 cm).`,
            },
            {
              type: 'numeric',
              title: "El triangulo mas grande",
              prompt: r`El triángulo equilátero más grande que cabe en un cuadrado unitario está inclinado $15°$, con lado $\frac{1}{\cos 15°}$. ¿Cuánto mide su lado? (3 decimales).`,
              answer: 1 / Math.cos(Math.PI / 12),
              tol: 0.001,
              explain: r`$\frac{1}{\cos 15°} \approx 1.035$, ligeramente más largo que el lado del cuadrado. Origami también puede doblar exactamente este triángulo mediante una secuencia de pliegues más inteligente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Por que funciona",
              prompt: r`¿Qué hecho garantiza que $C'$ esté a la misma distancia de $B$ que $C$?`,
              choices: [
                { t: "Un pliegue es un reflejo y los reflejos preservan las distancias desde los puntos del pliegue.", ok: true },
                { t: "el papel es cuadrado", why: "La cuadratura da BC = 1, pero la clave es que el plegado refleja C a través de una línea que pasa por B." },
                { t: "Los ángulos de un triángulo suman 180°.", why: "Es cierto, pero la distancia igual proviene del reflejo." },
              ],
              explain: r`Cada pliegue es un **reflejo** a lo largo del pliegue. Los puntos en el pliegue (como $B$) permanecen fijos y las distancias se conservan, por lo que $BC' = BC$. La geometría del origami es en realidad la geometría de los reflejos.`,
            },
          ],
          recap: [
            "Un pliegue es un reflejo a lo largo de la línea del pliegue.",
            "Doblar una esquina hacia la línea central a través de la esquina opuesta forma un ángulo de 60°.",
            "Esto da un triángulo equilátero a partir de un cuadrado.",
          ],
        },
        {
          id: 'haga',
          title: "Teorema de Haga",
          summary: "Tercios sin medir",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "El descubrimiento de un profesor de biología",
              body: r`Dividir el lado de un cuadrado en mitades es fácil: dóblalo por la mitad. ¿Pero tercios? En 1978, el biólogo japonés Kazuo Haga notó un pliegue notable: llevar la esquina inferior derecha hasta el **punto medio** del borde superior. El borde inferior, ahora doblado, cruza el borde izquierdo exactamente **un tercio** de su altura.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "A mitad de camino",
              prompt: r`Mueve el punto en el borde superior donde aterriza la esquina. Encuentra el punto de aterrizaje que hace que el borde inferior doblado cruce el lado izquierdo exactamente **a la mitad** hacia arriba.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.15, xmax: 1.15, ymin: -0.15, ymax: 1.15, grid: false, axes: false, maxWidth: 380,
                params: { t: { min: 1 / 12, max: 11 / 12, step: 1 / 12, value: 6 / 12, label: "punto de aterrizaje", color: 'coral', format: (v) => `${Math.round(v * 12)}/12 along the top` } },
                extra: ({ plot, p, s }) => {
                  const A = [1, 0], P = [p.t, 1], B2 = reflectAcross([0, 0], A, P), y = haga(p.t);
                  const sq = [[0, 0], [1, 0], [1, 1], [0, 1]];
                  return [
                    s('path', { d: sq.map(([x, yy], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(yy)}`).join('') + 'Z', class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2.5 }),
                    s('line', { x1: plot.X(P[0]), y1: plot.Y(P[1]), x2: plot.X(0), y2: plot.Y(y), stroke: 'var(--violet)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(1), y1: plot.Y(0), x2: plot.X(P[0]), y2: plot.Y(P[1]), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                    s('circle', { cx: plot.X(P[0]), cy: plot.Y(1), r: 7, class: 'fl-coral' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(y), r: 7, class: 'fl-violet' }),
                    s('text', { x: plot.X(0) - 10, y: plot.Y(y) + 5, class: 'lbl', 'text-anchor': 'end', text: y.toFixed(3) }),
                    ...(B2[0] >= 0 ? [] : []),
                  ];
                },
                readout: (p) => r`el borde doblado cruza el lado izquierdo en la altura $${haga(p.t).toFixed(3)}$`,
                goal: (p) => Math.abs(haga(p.t) - 0.5) < 1e-6,
                hint: r`La altura del cruce es $\frac{t}{2 - t}$. Resuelve $\frac{t}{2 - t} = \frac12$.`,
                solution: { t: 8 / 12 },
              },
              explain: r`Aterrizar en $t = \frac23$ del camino a lo largo de la cima da el punto medio. En general, la altura de cruce es $\frac{t}{2 - t}$: en $t = \frac12$ es $\frac13$ (los tercios de Haga), en $t = \frac13$ es $\frac15$, en $t = \frac14$ es $\frac17$.`,
            },
            {
              type: 'numeric',
              title: "Aterrizaje cuarto",
              prompt: r`Si la esquina llega a un cuarto del camino a lo largo del borde superior ($t = \frac14$), ¿a qué altura el borde doblado cruza el lado izquierdo? (Como fracción o decimal).`,
              answer: 1 / 7,
              tol: 0.001,
              wrong: [{ v: 0.25, why: r`Utiliza $\frac{t}{2 - t} = \frac{0.25}{1.75}$.` }],
              explain: r`$\frac{1/4}{2 - 1/4} = \frac{1/4}{7/4} = \frac17$: los séptimos, notoriamente difíciles de doblar mediante prueba y error, salen exactamente.`,
            },
            {
              type: 'numeric',
              title: "Dos tercios de ancho",
              prompt: r`En el pliegue de Haga, colocar la esquina a la distancia $t$ a lo largo del borde superior crea una marca de pliegue a la altura $\frac{t}{2 - t}$ en el borde izquierdo. ¿Dónde aterriza la marca para $t = \frac23$?`,
              answer: 0.5,
              tol: 0.001,
              explain: r`$\frac{2/3}{2 - 2/3} = \frac{2/3}{4/3} = \frac12$. El teorema de Haga convierte una fracción en otra, por lo que una secuencia de pliegues puede marcar tercios, quintos, séptimos y más.`,
            },
            {
              type: 'numeric',
              title: "Quintas plegables",
              prompt: r`En la construcción de Haga, aterrizar la esquina en una fracción $t$ a lo largo del borde superior marca el lado a la altura $\frac{t}{2 - t}$. ¿Qué altura marca $t = \frac13$? (Decimal.)`,
              answer: 0.2,
              tol: 0.001,
              explain: r`$\frac{1/3}{2 - 1/3} = \frac{1/3}{5/3} = \frac15$. Doblar tercios primero y luego usar el pliegue de Haga da quintos: no se necesita regla.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Alguna fracción?",
              prompt: r`A partir de mitades (que son fáciles), el pliegue de Haga convierte un aterrizaje en $t$ en un cruce en $\frac{t}{2 - t}$. ¿Qué permite repetir tales pliegues?`,
              choices: [
                { t: "Dividir un lado en cualquier número de partes iguales, exactamente, sin medir", ok: true },
                { t: "solo tercios", why: r`Aterrizar en $\frac13$ da quintas, en $\frac14$ séptimas y combinar pliegues llega a cualquier fracción.` },
                { t: "Nada nuevo: reducir a la mitad ya lo hace todo", why: "Reducir a la mitad sólo da potencias de 2: mitades, cuartos, octavos. El pliegue de Haga también alcanza denominadores impares." },
              ],
              explain: r`Reducir a la mitad da $\frac12, \frac14, \frac18, \dots$; El pliegue de Haga los convierte en $\frac13, \frac17, \frac{1}{15}, \dots$ y las combinaciones llegan a cada fracción racional. Los diseñadores de origami utilizan estos trucos para diseñar patrones de pliegues con precisión. Haga llamó a este campo lúdico "origamics".`,
            },
          ],
          recap: [
            "Doblar una esquina hasta el punto medio del borde superior divide el lado en tercios (Haga).",
            r`Aterrizar en $t$ da un cruce a la altura $\frac{t}{2 - t}$.`,
            "Los pliegues repetidos pueden dividir un lado en cualquier número de partes iguales.",
          ],
        },
      ],
    },
    {
      title: "Plegar más allá de la brújula",
      summary: "Trisección e ingeniería.",
      lessons: [
        {
          id: 'trisect',
          title: "Triseccionar con papel",
          summary: "Un pliegue puede resolver un cúbico.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Más poderoso que una brújula",
              body: r`El compás y la regla no pueden trisecar un ángulo arbitrario porque solo resuelven ecuaciones usando raíces cuadradas. Un solo pliegue de origami puede hacer más: puede colocar **dos** puntos en **dos** líneas a la vez. Resolver dónde va ese pliegue equivale a resolver una ecuación **cúbica**.

Alrededor de 1980, Hisashi Abe publicó un método de plegado que triseca exactamente cualquier ángulo agudo, y el origami también puede duplicar el cubo (Peter Messer, 1986).`,
            },
            {
              type: 'order',
              title: "La trisección de Abe",
              body: r`El ángulo a trisecar se encuentra en la esquina inferior izquierda de una hoja cuadrada, entre el borde inferior y una línea de pliegue $L$.`,
              prompt: "Ordena los pasos del método de plegado.",
              items: [
                "Dobla dos pliegues horizontales cerca de la parte inferior, igualmente espaciados: el borde inferior, una primera línea y una segunda línea al doble de altura.",
                "Haz un doblez que coloque la esquina inferior izquierda en la primera línea y, al mismo tiempo, el extremo izquierdo de la segunda línea en L.",
                "Con el papel aún doblado, marca las nuevas posiciones de la esquina y del extremo izquierdo de la primera línea.",
                "Desdoblar: las líneas desde la esquina a través de estas marcas trisecan el ángulo.",
              ],
              explain: r`El pliegue único en el paso 2 es mágico: satisface dos condiciones a la vez, lo que equivale a resolver una ecuación cúbica. Un compás y una regla no pueden hacer eso en un solo movimiento.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué esto no rompe el teorema?",
              prompt: r`Pierre Wantzel demostró en 1837 que es imposible trisecar un ángulo arbitrario. ¿Por qué la trisección de origami no lo contradice?`,
              choices: [
                { t: "Su teorema trata únicamente sobre compás y regla; Los pliegues de origami son un conjunto de herramientas diferente y más poderoso.", ok: true },
                { t: "Las trisecciones de origami son sólo aproximadas.", why: "El método de Abe es exacto en principio. Simplemente utiliza movimientos que el compás y la regla no tienen." },
                { t: "Más tarde se descubrió que la prueba de Wantzel era errónea.", why: "Es correcto. La imposibilidad siempre depende de qué herramientas están permitidas." },
              ],
              explain: r`Los resultados de imposibilidad siempre son relativos a los movimientos permitidos. El plegado puede resolver cúbicas, por lo que puede construir $\sqrt[3]{2}$ y $\cos 20°$, ambos fuera del alcance del compás y la regla. (Arquímedes también podía trisecar ángulos usando una regla con dos marcas). Los movimientos básicos de plegado fueron catalogados por Humiaki Huzita y más tarde por Koshiro Hatori; hay siete.`,
            },
            {
              type: 'multi',
              title: "¿Qué puede construir el plegado?",
              prompt: r`Los pliegues de origami pueden resolver ecuaciones cuadráticas y cúbicas, pero nada más. ¿Cuál de estos se puede construir exactamente doblando pero **no** con compás y regla? Seleccionar todo.`,
              choices: [
                { t: r`Un cubo con el doble de volumen que un cubo dado (arista $\sqrt[3]{2}$)`, ok: true },
                { t: "Un heptágono regular (7 lados)", ok: true },
                { t: "Un cuadrado con la misma área que un círculo dado.", why: r`Eso necesita una longitud de $\sqrt\pi$, y $\pi$ no es la raíz de ningún polinomio con coeficientes de números enteros. Ninguna construcción finita llega a él.` },
                { t: "un hexágono regular", why: "Un hexágono también es fácil con compás y regla." },
              ],
              explain: r`Para duplicar el cubo se necesita $\sqrt[3]{2}$ (un cúbico) y el heptágono necesita $\cos\frac{2\pi}{7}$, una raíz de $8x^3 + 4x^2 - 4x - 1 = 0$. Asas plegables ambas. La cuadratura del círculo sigue siendo imposible mediante cualquier método basado en ecuaciones polinómicas, porque $\pi$ es **trascendental** (Lindemann, 1882).`,
            },
            {
              type: 'interactive',
              title: "Un cúbico disfrazado",
              body: r`Trisecar un ángulo $60°$ significa construir $\cos 20°$, una raíz de $8x^3 - 6x - 1 = 0$. Deslice $x$ para encontrar dónde el cúbico cruza el cero (entre 0,9 y 1).`,
              widget: {
                kind: 'graph', xmin: -1.1, xmax: 1.1, ymin: -3, ymax: 3, grid: 0.5, height: 280, axes: { xticks: 0.5, yticks: 1 },
                params: { x: { min: -1, max: 1, step: 0.0005, value: 0.8, label: '$x$', color: 'coral', format: (v) => v.toFixed(4) } },
                curves: [{ f: (x) => 8 * x ** 3 - 6 * x - 1, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.x, y: (p) => 8 * p.x ** 3 - 6 * p.x - 1, color: 'coral' }],
                readout: (p) => `$8x^3 - 6x - 1 = ${(8 * p.x ** 3 - 6 * p.x - 1).toFixed(4)}$ · $\\cos 20° = ${Math.cos(Math.PI / 9).toFixed(4)}$`,
                goal: (p) => Math.abs(8 * p.x ** 3 - 6 * p.x - 1) < 0.005 && p.x > 0.9,
                hint: "cos 20° es aproximadamente 0,94.",
                solution: { x: 0.9397 },
              },
              explain: r`La raíz es $x = \cos 20° \approx 0.9397$ (las otras dos raíces son $\cos 140°$ y $\cos 260°$). El compás y la regla no pueden alcanzarlo, pero un pliegue de origami, que coloca dos puntos en dos líneas a la vez, resuelve exactamente este tipo de cubo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Duplicar el cubo",
              prompt: r`Según la leyenda, el oráculo de Delos exigió un altar del doble de volumen que uno en forma de cubo. Si el altar viejo tiene un borde de 1 m, ¿qué borde necesita el nuevo? (3 decimales).`,
              unit: 'm',
              answer: Math.cbrt(2),
              tol: 0.001,
              wrong: [{ v: 2, why: "Duplicar el borde multiplica el volumen por 8." }, { v: Math.SQRT2, tol: 0.001, why: r`$\sqrt2$ duplica el área de un cuadrado. Para el volumen necesitas la raíz **cubica**.` }],
              explain: r`$\sqrt[3]{2} \approx 1.260$m. Los geómetras griegos no lograron construirlo con compás y regla (y Wantzel demostró en 1837 que es imposible), pero el método de origami de Peter Messer de 1986 lo dobla exactamente en unos pocos pasos.`,
            },
          ],
          recap: [
            "Un pliegue de origami puede colocar dos puntos en dos líneas a la vez.",
            "Eso resuelve ecuaciones cúbicas, por lo que el plegado puede trisecar ángulos y duplicar el cubo.",
            "Las pruebas de imposibilidad dependen de qué herramientas están permitidas.",
          ],
        },
        {
          id: 'engineering',
          title: "Ingeniería de origami",
          summary: "Plegado en el espacio y la medicina",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "El pliegue de Miura",
              body: r`El astrofísico Koryo Miura diseñó un patrón de paralelogramos (el **Miura-ori**) que dobla una hoja plana grande en una pila compacta y la despliega nuevamente con un movimiento suave tirando de dos esquinas opuestas. Es **rígido-plegable**: cada panel permanece plano mientras solo se doblan los pliegues.

Un panel solar plegado Miura voló en el satélite Space Flyer Unit de Japón en 1995. Los diseños inspirados en el origami ahora aparecen en antenas desplegables, conceptos de telescopios plegables, stents cardíacos que se expanden dentro de una arteria y la forma en que se pliegan las bolsas de aire dentro de un volante.`,
            },
            { /*anim:origami*/
              type: 'explain',
              kicker: "Explora",
              title: "Mira cómo se dobla",
              body: r`Una hoja Miura-ori de 48 paneles de paralelogramo idénticos. Cada panel permanece perfectamente plano y rígido; Sólo se doblan los pliegues. Observa cómo se dobla toda la hoja con un movimiento suave.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.6, xmax: 4.6, ymin: -3.1, ymax: 3.1, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 0.5, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const th = ((1 - Math.cos(p.t)) / 2) * (86 * Math.PI) / 180;
                  const { panels, w, l } = miura(th);
                  // view: turn the sheet, then tilt it towards us
                  const yaw = -0.6, tilt = 1.0, light = [0.3, -0.5, 0.8];
                  const view = ([x, y, z]) => {
                    const x1 = x - w / 2, y1 = y - l / 2;
                    const xr = x1 * Math.cos(yaw) - y1 * Math.sin(yaw), yr = x1 * Math.sin(yaw) + y1 * Math.cos(yaw);
                    return [xr, yr * Math.cos(tilt) + z * Math.sin(tilt), -yr * Math.sin(tilt) + z * Math.cos(tilt)];
                  };
                  const faces = panels.map((q) => {
                    const v = q.map(view);
                    const e1 = [q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]], e2 = [q[3][0] - q[0][0], q[3][1] - q[0][1], q[3][2] - q[0][2]];
                    const nrm = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], nl = Math.hypot(...nrm);
                    const lum = Math.abs((nrm[0] * light[0] + nrm[1] * light[1] + nrm[2] * light[2]) / nl);
                    return { v, depth: v.reduce((sum, pt) => sum + pt[2], 0) / 4, lum };
                  });
                  faces.sort((f1, f2) => f1.depth - f2.depth);
                  return faces.map((f) => s('path', { d: f.v.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-blue', 'fill-opacity': (0.25 + 0.7 * f.lum).toFixed(2), stroke: 'var(--card)', 'stroke-width': 1, 'stroke-linejoin': 'round' }));
                },
                readout: (p) => { const th = ((1 - Math.cos(p.t)) / 2) * (86 * Math.PI) / 180, M = miura(th); return `ángulo de plegado ${fix((th * 180) / Math.PI, 0)}° · huella ${fix((100 * M.w * M.l) / (M.w0 * M.l0), 0)}% de la hoja plana`; },
              },
              after: r`La hoja se contrae en **ambas** direcciones a la vez, y un solo movimiento lo controla todo: un número, el ángulo de plegado, fija la posición de cada panel. Es por eso que tirar de dos esquinas opuestas abre todo. Un panel solar o una antena plegada de esta manera se puede empaquetar en un cohete y desplegarse en el espacio mediante un solo motor, sin que ningún panel se doble nunca.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué doblar por espacio?",
              prompt: r`¿Por qué las ideas de origami son especialmente valiosas para las naves espaciales?`,
              choices: [
                { t: "Las estructuras grandes deben caber dentro del estrecho cono de la nariz de un cohete y luego desplegarse de manera confiable en el espacio sin ayuda humana.", ok: true },
                { t: "El papel se utiliza para construir satélites.", why: "Los materiales son metal, plástico o composites. La geometría de plegado es lo que se toma prestado." },
                { t: "Las estructuras plegadas son más pesadas y por tanto más estables.", why: "El plegado no cambia la masa. Cambia el tamaño del paquete y cómo se despliega la estructura." },
              ],
              explain: r`Los carenados de los cohetes tienen sólo unos pocos metros de ancho, pero los paneles solares, las antenas y los protectores solares pueden tener decenas de metros de ancho. Los patrones de plegado con un solo grado de libertad se desarrollan de forma predecible, con un solo movimiento y pocos motores.`,
            },
            {
              type: 'numeric',
              title: "Relación de embalaje",
              prompt: r`Una vela solar cuadrada de 20 m de cada lado se pliega formando un paquete de 0,5 m × 0,5 m. ¿En qué factor se ha reducido el área de su huella?`,
              unit: '×',
              answer: 1600,
              wrong: [{ v: 40, why: "Ese es el factor para cada lado. El área se reduce al cuadrado: 40²." }],
              explain: r`$\frac{20 \times 20}{0.5 \times 0.5} = \frac{400}{0.25} = 1600$. Cada lado se encoge 40 veces, por lo que el área se encoge $40^2 = 1600$ veces, a costa de muchas capas de espesor.`,
            },
            {
              type: 'mcq',
              title: "Plegado dentro del cuerpo",
              prompt: r`Los stents cardíacos y las herramientas quirúrgicas inspirados en el origami se doblan pequeños y luego se expanden dentro del cuerpo. ¿Cuál es la principal ventaja?`,
              choices: [
                { t: "Pueden viajar a través de vasos sanguíneos estrechos o una pequeña incisión y luego abrirse a su tamaño completo donde sean necesarios.", ok: true },
                { t: "Los dispositivos plegados son más fuertes", why: "El beneficio clave es el tamaño durante el parto, no la fuerza." },
                { t: "Se disuelven más rápido", why: "El plegado no cambia la rapidez con la que se disuelven los materiales." },
              ],
              explain: r`Es posible que sea necesario empujar un stent a través de vasos sanguíneos de unos pocos milímetros de ancho y luego mantener abierta una arteria. Los patrones de origami que se expanden con un movimiento controlado lo hacen posible, al igual que las micropinzas plegadas para la cirugía de ojo de cerradura.`,
            },
            {
              type: 'interactive',
              title: "Empacar una vela solar",
              body: r`Una vela de 20 m cuadrados debe caber en un paquete de 0,5 m cuadrados. Cada pliegue divide un lado por la mitad y duplica el grosor (0,1 mm por capa). Elige los pliegues en cada dirección para que encaje con el **menos** pliegues.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 22, ymin: -1, ymax: 21, grid: false, axes: false, maxWidth: 400,
                params: { a: { min: 0, max: 8, step: 1, value: 3, label: "se pliega", color: 'blue' }, b: { min: 0, max: 8, step: 1, value: 3, label: "se pliega", color: 'coral' } },
                extra: ({ plot, p, s }) => { const w = 20 / 2 ** p.a, h = 20 / 2 ** p.b; return [s('rect', { x: plot.X(0), y: plot.Y(20), width: plot.X(20) - plot.X(0), height: plot.Y(0) - plot.Y(20), fill: 'none', stroke: 'var(--line-2)', 'stroke-dasharray': '6 5' }), s('rect', { x: plot.X(0), y: plot.Y(h), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(h), class: w <= 0.5 && h <= 0.5 ? 'fl-teal' : 'fl-violet-soft', stroke: 'var(--violet)' }), s('rect', { x: plot.X(0), y: plot.Y(0.5), width: plot.X(0.5) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2 })]; },
                readout: (p) => { const w = 20 / 2 ** p.a, h = 20 / 2 ** p.b, layers = 2 ** (p.a + p.b); return `paquete ${w.toFixed(2)} m × ${h.toFixed(2)} m · ${layers.toLocaleString('es-ES')} capas, **${((layers * 0.1) / 10).toFixed(1)} cm** de espesor`; },
                goal: (p) => p.a === 6 && p.b === 6,
                hint: "Cada lado debe reducirse de 20 m a menos de 0,5 m: un factor de más de 40.",
                solution: { a: 6, b: 6 },
              },
              explain: r`Seis pliegues en cada sentido (cada lado $20/64 \approx 0.31$ m) es el mínimo, ya que cinco dan 0,625 m. Pero eso hace que la $2^{12} = 4096$ tenga capas de 41 cm de espesor y un simple plegado arruga mucho la vela. Patrones como el Miura se pliegan y giran en espiral alrededor de una mochila central que navega mucho más suavemente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Paneles inclinados",
              prompt: r`En un patrón rígido-plegable como el pliegue Miura, cada panel se inclina en el mismo ángulo $\phi$ mientras se pliega, por lo que la huella de la hoja se reduce a $\cos\phi$ de su área plana. ¿A qué ángulo de inclinación la huella se ha reducido al 10% de su área original? (Grado más cercano).`,
              hint: r`Necesitas $\cos\phi = 0.1$. Para obtener un ángulo a partir de su coseno, usa el coseno inverso ($\cos^{-1}$ en una calculadora).`,
              unit: '°',
              answer: (Math.acos(0.1) * 180) / Math.PI,
              tol: 0.6,
              wrong: [{ v: 10, why: "Ese es el porcentaje. Resuelva cos φ = 0,1." }, { v: 90, why: "A 90° la huella sería cero." }],
              explain: r`$\phi = \arccos 0.1 \approx 84°$. La mayor parte de la reducción ocurre en los últimos grados, por lo que las matrices plegadas se despliegan lentamente al principio y luego rápidamente, y deben bloquearse en su lugar al final.`,
            },
          ],
          recap: [
            "El pliegue Miura se colapsa y despliega una sábana con un solo movimiento.",
            "Los patrones rígidos y plegables mantienen los paneles planos mientras los pliegues se doblan.",
            "Las ideas de origami se utilizan en naves espaciales, stents y bolsas de aire.",
          ],
        },
        {
          id: 'parabola-fold',
          title: "Doblar una parábola",
          summary: "Pliegues que resuelven ecuaciones",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Punto sobre la línea",
              body: r`Marca un punto $F$ en una hoja de papel y dibuje una línea recta debajo de él. Dobla el papel de modo que $F$ quede en algún lugar de la línea y pliégalo. Despliega y repite con $F$ aterrizando en un lugar diferente.

Después de muchos pliegues, los pliegues delinean una curva suave: una **parábola** con **enfoque** $F$ y la línea como **directriz**. Cada pliegue es una tangente a él.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué una parábola?",
              prompt: r`Doblar $F$ sobre un punto $P$ de la línea hace que el pliegue sea la bisectriz perpendicular de $FP$. Cada punto del pliegue está igualmente lejos de $F$ y $P$. ¿Qué punto del pliegue toca la curva?`,
              choices: [
                { t: "El punto directamente encima de P, que está igualmente lejos de F y de la recta", ok: true },
                { t: "El punto medio de FP", why: "El punto medio está en el pliegue, pero generalmente no es equidistante de F y de toda la línea." },
                { t: "El punto más cercano a F", why: "Piensa en la definición de parábola: igual distancia del foco y de la directriz." },
              ],
              explain: r`El punto $T$ en el pliegue directamente encima de $P$ satisface $TF = TP$, y $TP$ es su distancia a la línea. Distancias iguales desde el foco y la directriz es exactamente la definición de parábola. Cualquier otro punto del pliegue está más cerca de la línea que de $F$, por lo que el pliegue toca la parábola sólo en $T$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Muchos pliegues",
              body: r`Aquí $F = (0, 1)$ y la línea es $y = -1$. Aumente el número de pliegues (con $F$ aterrizando en puntos espaciados uniformemente en la línea).`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -1.5, ymax: 7, grid: false, axes: false, maxWidth: 440, pad: 6,
                params: { n: { min: 1, max: 41, step: 1, value: 9, label: "pliegues", color: 'amber' } },
                extra: ({ plot, p, s }) => { const out = [s('line', { x1: plot.X(-6), x2: plot.X(6), y1: plot.Y(-1), y2: plot.Y(-1), stroke: 'var(--ink-2)', 'stroke-width': 2.5 }), s('circle', { cx: plot.X(0), cy: plot.Y(1), r: 6, class: 'fl-coral' })]; for (let i = 0; i < p.n; i++) { const t = p.n === 1 ? 2 : -8 + (16 * i) / (p.n - 1), y = (x) => (t * x) / 2 - (t * t) / 4; out.push(s('line', { x1: plot.X(-6), y1: plot.Y(y(-6)), x2: plot.X(6), y2: plot.Y(y(6)), stroke: 'var(--amber)', 'stroke-width': 1.2, opacity: 0.8 })); } return out; },
                readout: (p) => `${p.n} pliegue${p.n > 1 ? 's' : ''} · la envolvente es la parábola y = x²/4`,
              },
              after: r`Doblar $F$ sobre $(t, -1)$ da el pliegue $y = \frac{t}{2}x - \frac{t^2}{4}$, que toca $y = \frac{x^2}{4}$ en $x = t$. Nunca se dibuja ninguna curva y, sin embargo, aparece la parábola.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un pliegue a través de un punto.",
              prompt: r`Deslice el punto de aterrizaje $(t, -1)$ a lo largo de la línea. Encuentra un pliegue cuyo pliegue pase por el punto $Q = (4, 3)$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 9, ymin: -1.5, ymax: 7, grid: false, axes: false, maxWidth: 440, pad: 6,
                params: { t: { min: -2, max: 8, step: 0.05, value: 0, label: "punto de aterrizaje t", color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => (x * x) / 4, color: 'muted', dash: true }, { f: (x, p) => (p.t * x) / 2 - (p.t * p.t) / 4, color: 'amber', width: 2.5 }],
                points: [{ x: () => 4, y: () => 3, color: 'coral' }, { x: (p) => p.t, y: () => -1, color: 'violet' }, { x: () => 0, y: () => 1, color: 'ink' }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(-3), x2: plot.X(9), y1: plot.Y(-1), y2: plot.Y(-1), stroke: 'var(--ink-2)', 'stroke-width': 2.5 }), s('line', { x1: plot.X(0), y1: plot.Y(1), x2: plot.X(p.t), y2: plot.Y(-1), stroke: 'var(--violet)', 'stroke-dasharray': '4 4' })],
                readout: (p) => `altura de pliegue en x = 4: **${(2 * p.t - (p.t * p.t) / 4).toFixed(2)}** (objetivo 3)`,
                goal: (p) => Math.abs(p.t - 2) < 0.03 || Math.abs(p.t - 6) < 0.03,
                hint: "El pliegue pasa por (4, 3) cuando 3 = 2t − t²/4.",
                solution: { t: 2 },
              },
              explain: r`Tanto $t = 2$ como $t = 6$ funcionan: resuelven $t^2 - 8t + 12 = 0$. Doblar un punto en una línea para que el pliegue pase por otro punto **resuelve una ecuación cuadrática**. En 1936, Margharita Beloch encontró un pliegue que alinea dos puntos con dos líneas a la vez, lo que resuelve ecuaciones **cúbicas**: así es como el origami triseca ángulos y duplica cubos.`,
            },
            {
              type: 'mcq',
              title: "¿Cuántas arrugas?",
              prompt: r`Para un punto $Q$ **dentro** de la parábola (arriba de la curva, en el mismo lado del foco), ¿cuántos pliegues tienen un pliegue que pasa por $Q$?`,
              choices: [
                { t: "Ninguno: cada pliegue es una tangente y ninguna tangente pasa dentro de la curva.", ok: true },
                { t: "exactamente dos", why: "Esto es para puntos fuera (debajo) de la parábola, como Q = (4, 3)." },
                { t: "infinitamente muchos", why: "Cada pliegue es una línea tangente y las tangentes permanecen en el exterior de una parábola." },
              ],
              explain: r`Los puntos fuera de la parábola tienen dos tangentes a través de ellos (dos pliegues), los puntos sobre ella tienen una y los puntos dentro no tienen ninguna, lo que coincide con las soluciones reales dos, una o cero de la cuadrática.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Donde toca",
              prompt: r`Con $F = (0, 1)$ y la línea $y = -1$, doblas $F$ sobre el punto $(6, -1)$. El pliegue toca la parábola en un punto. ¿Cuál es la coordenada $y$ de ese punto?`,
              answer: 9,
              wrong: [{ v: 3, why: r`El punto de contacto está directamente encima de $(6, -1)$, en $x = 6$ en $y = \frac{x^2}{4}$.` }],
              explain: r`El pliegue toca $y = \frac{x^2}{4}$ directamente encima del punto de aterrizaje, en $x = 6$, por lo tanto, $y = \frac{36}{4} = 9$. Comprueba: $(6, 9)$ es 10 de la línea $y = -1$ y $\sqrt{6^2 + 8^2} = 10$ de $F$.`,
            },
          ],
          recap: [
            "Doblar un punto sobre una línea da un pliegue tangente a una parábola.",
            "Un pliegue que pasa por un punto dado resuelve una ecuación cuadrática.",
            "El pliegue de Beloch resuelve cúbicas, razón por la cual el origami puede trisecar ángulos.",
          ],
        },
      ],
    },
  ],
};
