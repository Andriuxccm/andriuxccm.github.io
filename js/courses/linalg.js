import { fix } from '../lib/svg.js';

const r = String.raw;
// live values keep a fixed 1 decimal (the dragged points snap to halves), so they never change length
const f1 = (v) => fix(v, 1);
const vec = (plot, arrow, x0, y0, x1, y1, color, w = 4) => arrow(plot.X(x0), plot.Y(y0), plot.X(x1), plot.Y(y1), { color: `var(--${color})`, width: w, head: 14 });
const pathOf = (plot, pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z';
const mul = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];

// An "F" shape: its orientation shows reflections clearly.
const F_SHAPE = [[0, 0], [0, 2], [1.3, 2], [1.3, 1.6], [0.45, 1.6], [0.45, 1.2], [1.05, 1.2], [1.05, 0.8], [0.45, 0.8], [0.45, 0]];
const ROT = [[0, -1], [1, 0]]; // 90° counterclockwise
const REF = [[1, 0], [0, -1]]; // reflect in the x-axis

// Markov chain: two towns
const markov = (n) => {
  let A = 1000, B = 0;
  const out = [[A, B]];
  for (let k = 0; k < n; k++) {
    [A, B] = [0.9 * A + 0.2 * B, 0.1 * A + 0.8 * B];
    out.push([A, B]);
  }
  return out;
};

// ---- SVD demo: a 20 × 20 greyscale smiley, decomposed with the Jacobi method
// smiley image 20x20
const NS = 20;
const SMILE = Array.from({ length: NS }, (_, r) => Array.from({ length: NS }, (_, c) => {
  const x = (c - 9.5) / 9.5, y = (r - 9.5) / 9.5, d = Math.hypot(x, y);
  if (d > 0.95) return 0;
  if (Math.hypot(x + 0.35, y + 0.3) < 0.15 || Math.hypot(x - 0.35, y + 0.3) < 0.15) return 0.1;
  if (y > 0.2 && y < 0.5 && Math.abs(Math.hypot(x, y - 0.0) - 0.45) < 0.1) return 0.1;
  return 0.9;
}));
function jacobi(S) {
  const n = S.length, A = S.map((r) => r.slice()), V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p][q] ** 2;
    if (off < 1e-20) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-15) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
    }
  }
  return { vals: A.map((r, i) => r[i]), V };
}
const AtA = Array.from({ length: NS }, (_, i) => Array.from({ length: NS }, (_, j) => SMILE.reduce((s, row) => s + row[i] * row[j], 0)));
const { vals, V } = jacobi(AtA);
const order = vals.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
const SV = order.map(([v, i]) => { const sig = Math.sqrt(Math.max(0, v)), vv = V.map((r) => r[i]), u = SMILE.map((row) => row.reduce((s, a, j) => s + a * vv[j], 0) / (sig || 1)); return { sig, u, v: vv }; });
const approx = (k) => SMILE.map((_, r) => SMILE[0].map((_, c) => SV.slice(0, k).reduce((s, t) => s + t.sig * t.u[r] * t.v[c], 0)));
const relErr = (k) => { const A = approx(k); let e = 0, t = 0; SMILE.forEach((row, r) => row.forEach((v, c) => { e += (v - A[r][c]) ** 2; t += v * v; })); return Math.sqrt(e / t); };
// ---- least squares demo
const LSQ = [[0, 1.3], [1, 1.2], [2, 2.4], [3, 2.3], [4, 3.4], [5, 3.2], [6, 4.4], [7, 4.3]];
const sse = (m, b) => LSQ.reduce((s, [x, y]) => s + (y - (m * x + b)) ** 2, 0);
const LSQ_FIT = (() => { const n = LSQ.length, mx = LSQ.reduce((s, q) => s + q[0], 0) / n, my = LSQ.reduce((s, q) => s + q[1], 0) / n; const m = LSQ.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / LSQ.reduce((s, [x]) => s + (x - mx) ** 2, 0); return { m, b: my - m * mx }; })();

// A = [[2,1],[1,2]] has eigenvectors (1,1)/√2 (λ = 3) and (1,−1)/√2 (λ = 1), so A^s v = 3^s (v·e1) e1 + (v·e2) e2
const eigenPow = (t) => Math.min(5, Math.max(0, (t - 0.8) / 1.2));

// A = R(60°) · diag(3, 1.5) · R(−30°): rotate, stretch along the axes, rotate again
const svdStage = (t) => {
  const e = (lo) => { const q = Math.min(1, Math.max(0, (t - lo) / 1.6)); return q * q * (3 - 2 * q); };
  return { a: e(1), b: e(3.6), c: e(6.2) };
};
const svdMap = ({ a, b, c }, [x, y]) => {
  const r1 = (-Math.PI / 6) * a, x1 = Math.cos(r1) * x - Math.sin(r1) * y, y1 = Math.sin(r1) * x + Math.cos(r1) * y;
  const x2 = x1 * (1 + 2 * b), y2 = y1 * (1 + 0.5 * b);
  const r3 = (Math.PI / 3) * c;
  return [Math.cos(r3) * x2 - Math.sin(r3) * y2, Math.sin(r3) * x2 + Math.cos(r3) * y2];
};

export default {
  id: 'linalg',
  subject: 'math',
  title: "Álgebra lineal",
  level: "Avanzado",
  cover: 'linalg',
  tagline: "Span, composición, inversas, vectores propios, mínimos cuadrados y SVD.",
  description: r`Vaya más allá de las matrices simples. Combine vectores para llegar a cualquier punto, encadene transformaciones, deshagalas para resolver sistemas de ecuaciones y encuentre las direcciones especiales que una matriz sólo se extiende, lo que explica los modelos de población, los números de Fibonacci y el PageRank de Google. Luego ajuste los datos con mínimos cuadrados y comprima las imágenes con la descomposición en valores singulares.`,
  prereq: "Vectores y matrices",
  chapters: [
    {
      title: "Bloques de construcción",
      summary: "Luz y composición.",
      lessons: [
        {
          id: 'span',
          title: "Subespacios generados y bases",
          summary: "¿Qué pueden alcanzar dos vectores?",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Combinaciones lineales",
              body: r`Dados dos vectores $\blue{\mathbf u}$ y $\coral{\mathbf v}$, una **combinación lineal** es cualquier cosa de la forma
$$a\,\blue{\mathbf u} + b\,\coral{\mathbf v}$$
para los números $a$ y $b$: estire cada vector y luego agréguelos de punta a cola. El conjunto de todo lo que puedes alcanzar de esta manera es el **span** de los dos vectores.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Alcanzar el objetivo",
              prompt: r`Con $\blue{\mathbf u} = (2, 1)$ y $\coral{\mathbf v} = (1, 2)$, elija $a$ y $b$ para que $a\,\blue{\mathbf u} + b\,\coral{\mathbf v}$ aterrice en el objetivo verde $(4, 5)$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 7, ymin: -3, ymax: 7, grid: 1, clipExtra: true, axes: { xlabel: 'x', ylabel: 'y' }, maxWidth: 560,
                params: {
                  a: { min: -3, max: 3, step: 0.5, value: 0.5, label: '$a$', color: 'blue' },
                  b: { min: -3, max: 3, step: 0.5, value: 0.5, label: '$b$', color: 'coral' },
                },
                extra: ({ plot, p, s, arrow }) => {
                  const ax = 2 * p.a, ay = p.a;
                  return [
                    s('circle', { cx: plot.X(4), cy: plot.Y(5), r: 12, class: 'fl-green', opacity: 0.35 }),
                    s('circle', { cx: plot.X(4), cy: plot.Y(5), r: 5, class: 'fl-green' }),
                    vec(plot, arrow, 0, 0, ax, ay, 'blue'),
                    vec(plot, arrow, ax, ay, ax + p.b, ay + 2 * p.b, 'coral'),
                    s('circle', { cx: plot.X(ax + p.b), cy: plot.Y(ay + 2 * p.b), r: 6, class: 'fl-ink' }),
                  ];
                },
                readout: (p) => r`$${f1(p.a)}\,\blue{(2, 1)} + ${f1(p.b)}\,\coral{(1, 2)} = (${f1(2 * p.a + p.b)}, ${f1(p.a + 2 * p.b)})$`,
                goal: (p) => p.a === 1 && p.b === 2,
                hint: r`Necesitas $2a + b = 4$ y $a + 2b = 5$.`,
                solution: { a: 1, b: 2 },
              },
              explain: r`$1 \cdot (2, 1) + 2 \cdot (1, 2) = (4, 5)$. Encontrar $a$ y $b$ significa resolver $2a + b = 4$ y $a + 2b = 5$: un sistema de ecuaciones disfrazado.`,
            },
            {
              type: 'mcq',
              title: "Apuntando en la misma dirección",
              prompt: r`¿Cuál es la duración de $\mathbf u = (1, 2)$ y $\mathbf v = (-2, -4)$?`,
              choices: [
                { t: r`Sólo una línea a través del origen`, ok: true },
                { t: "todo el avion", why: r`$\mathbf v = -2\mathbf u$. Ambos vectores se encuentran en la misma recta, por lo que sus combinaciones no pueden salir de ella.` },
                { t: "Sólo los dos puntos (1, 2) y (−2, −4)", why: "Se permiten múltiplos y sumas, por lo que obtienes una cantidad infinita de puntos." },
              ],
              explain: r`Desde $\mathbf v = -2\mathbf u$, cada combinación $a\mathbf u + b\mathbf v = (a - 2b)\mathbf u$ es solo un múltiplo de $\mathbf u$. El tramo es la línea que pasa por el origen en la dirección $(1, 2)$. Los vectores son **linealmente dependientes**.`,
            },
            {
              type: 'explain',
              title: 'Bases',
              body: r`Dos vectores en el plano que **no** se encuentran en la misma línea son **linealmente independientes** y abarcan todo el plano. Este par es una **base**: cada punto se puede escribir como $a\mathbf u + b\mathbf v$ exactamente de **una** manera.

Los números $(a, b)$ son las **coordenadas del punto en esa base**. Las coordenadas $x, y$ habituales son solo coordenadas en la base $\hat\imath = (1, 0)$, $\hat\jmath = (0, 1)$.`,
            },
            {
              type: 'numeric',
              title: "Una recta en el plano",
              prompt: r`¿Cuál es la dimensión del tramo de $(1, 2)$ y $(3, 6)$?`,
              answer: 1,
              explain: r`$(3, 6) = 3(1, 2)$, por lo que los dos vectores apuntan a la misma recta. Su tramo es esa línea: dimensión 1.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Nuevas coordenadas",
              prompt: r`Escribe $(7, 4)$ como $a(1, 1) + b(1, -1)$. ¿Qué es $a$?`,
              hint: r`Compara las piezas: $a + b = 7$ y $a - b = 4$. Suma las dos ecuaciones.`,
              lhs: r`$a =$`,
              answer: 5.5,
              wrong: [{ v: 1.5, why: r`Ese es $b$. Sumar las ecuaciones $a + b = 7$ y $a - b = 4$ da $2a = 11$.` }, { v: 7, why: r`Tanto $a + b = 7$ como $a - b = 4$ deben mantenerse.` }],
              explain: r`Las ecuaciones son $a + b = 7$ y $a - b = 4$. Agregarlos da $2a = 11$, por lo que $a = 5.5$ y $b = 1.5$. Verificar: $5.5(1, 1) + 1.5(1, -1) = (7, 4)$ ✓.`,
            },
          ],
          recap: [
            r`Una combinación lineal es $a\mathbf u + b\mathbf v$. El lapso es todo lo que puedes alcanzar.`,
            "Dos vectores en la misma recta son dependientes: su tramo es solo una recta.",
            "Dos vectores independientes en el plano forman una base: cada punto tiene coordenadas únicas.",
          ],
        },
        {
          id: 'composition',
          title: "Composición",
          summary: "Multiplicación de matrices y por qué es importante el orden",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Una transformación tras otra",
              body: r`Aplique la matriz $B$ a un vector, luego aplique $A$ al resultado: $A(B\mathbf x)$. El efecto combinado es una única matriz, el **producto** $AB$:
$$A(B\mathbf x) = (AB)\mathbf x$$
Observa el orden: $AB$ significa **$B$ primero, luego $A$**, leído de derecha a izquierda, al igual que la composición de funciones $f(g(x))$.

Cada entrada de $AB$ es una fila de $A$ "punteada" con una columna de $B$:
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} e & f \\ g & h \end{pmatrix} = \begin{pmatrix} ae + bg & af + bh \\ ce + dg & cf + dh \end{pmatrix}$$`,
            },
            {
              type: 'numeric',
              title: "Multiplicar",
              prompt: r`Dejemos $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ y $B = \begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix}$. ¿Cuál es la entrada superior izquierda de $AB$?`,
              hint: r`Arriba a la izquierda de $AB$ = (fila superior de $A$) · (columna izquierda de $B$) $= 1 \times 3 + 2 \times 1$.`,
              answer: 5,
              wrong: [{ v: 3, why: r`La fila 1 de $A$ es $(1, 2)$ y la columna 1 de $B$ es $(3, 1)$: $1 \cdot 3 + 2 \cdot 1$.` }, { v: 7, why: r`Utiliza la fila 1 de $A$ con la columna 1 de $B$: $1 \cdot 3 + 2 \cdot 1 = 5$.` }],
              explain: r`Fila 1 de $A$ punteada por la columna 1 de $B$: $1 \cdot 3 + 2 \cdot 1 = 5$. En su totalidad, $AB = \begin{pmatrix} 5 & 4 \\ 1 & 2 \end{pmatrix}$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Importa el orden?",
              body: r`Tomemos como ejemplo $R$, una rotación de 90° en sentido antihorario, y $F$, una reflexión en el eje $x$. Aplícalos a la letra F en ambos órdenes.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.6, ymax: 2.6, grid: 1, axes: { xlabel: 'x', ylabel: 'y' }, maxWidth: 480,
                params: {
                  order: { min: 0, max: 1, step: 1, value: 0, label: "orden", color: 'violet', format: (v) => (v ? "F, luego R" : "R, luego F") },
                  k: { min: 0, max: 2, step: 1, value: 0, label: "pasos aplicados", color: 'blue', format: (v) => `${v}` },
                },
                extra: ({ plot, p, s }) => {
                  const seq = p.order ? [REF, ROT] : [ROT, REF];
                  let pts = F_SHAPE;
                  for (let i = 0; i < p.k; i++) pts = pts.map((q) => mul(seq[i], q));
                  return [
                    s('path', { d: pathOf(plot, F_SHAPE), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    s('path', { d: pathOf(plot, pts), class: p.order ? 'fl-coral' : 'fl-blue', opacity: 0.8, stroke: 'var(--ink)', 'stroke-width': 2 }),
                  ];
                },
                readout: (p) => (p.k < 2 ? r`Pasa por las transformaciones.` : p.order ? r`$RF$: la F se invierte a lo largo de la línea $y = x$` : r`$FR$: la F se invierte a lo largo de la línea $y = -x$`),
              },
              after: r`Las dos órdenes dan resultados diferentes: $FR \ne RF$. En general, **la multiplicación de matrices no es conmutativa**. El orden importa, así como ponerse calcetines y luego zapatos es diferente a zapatos y luego calcetines.`,
            },
            {
              type: 'mcq',
              title: "Seguimiento de un vector",
              prompt: r`Comience con $(1, 0)$. Gire 90° en sentido contrario a las agujas del reloj, **luego** refleje en el eje $x$. ¿Dónde termina?`,
              cols: 2,
              choices: [
                { t: r`$(0, -1)$`, ok: true },
                { t: r`$(0, 1)$`, why: r`Ese es el resultado de reflejar primero: $(1, 0)$ no cambia por la reflexión, luego gira a $(0, 1)$.` },
                { t: r`$(-1, 0)$`, why: r`La rotación envía $(1, 0)$ a $(0, 1)$. Luego el reflejo invierte el signo de $y$.` },
                { t: r`$(1, 0)$`, why: "La rotación lo mueve primero fuera del eje x." },
              ],
              explain: r`Girar: $(1, 0) \to (0, 1)$. Reflejar en el eje $x$: $(0, 1) \to (0, -1)$. En el otro orden obtendrías $(0, 1)$, lo que confirma que $FR \ne RF$.`,
            },
            {
              type: 'mcq',
              title: "Reflexiona dos veces",
              prompt: r`¿Qué obtienes si aplicas el mismo reflejo dos veces?`,
              choices: [
                { t: r`La identidad: todo vuelve al punto de partida`, ok: true },
                { t: r`Una rotación de 180°`, why: r`Ese es el resultado de dos reflexiones en líneas perpendiculares, no de la misma línea dos veces.` },
                { t: r`la misma reflexion`, why: r`Reflejar un reflejo lo deshace.` },
              ],
              explain: r`Una reflexión es su propia inversa: $R^2 = I$. Dos reflejos en líneas **diferentes** dan una rotación del doble del ángulo entre las líneas, una manera elegante de generar rotaciones a partir de reflejos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Los determinantes se multiplican",
              prompt: r`$\det A = 3$ y $\det B = -2$. ¿Qué es $\det(AB)$?`,
              hint: r`$\det(AB) = \det A \times \det B$: los factores de escala de área se multiplican cuando haces una transformación tras otra.`,
              answer: -6,
              wrong: [{ v: 1, why: r`Los determinantes no suman. Cada uno es un factor de escala de área, y aplicando ambas escalas de área por cada una de ellas por turno.` }, { v: 6, why: r`La señal importa: $B$ cambia la orientación, por lo que $AB$ también lo hace.` }],
              explain: r`$B$ escala áreas en $-2$ (y voltea), luego $A$ escala en 3. Juntos: $\det(AB) = \det A \cdot \det B = 3 \times (-2) = -6$. Esto se mantiene incluso aunque sea $AB \ne BA$, ¡así que $\det(AB) = \det(BA)$ siempre!`,
            },
          ],
          recap: [
            r`$AB$ significa "hacer $B$, luego $A$". Las entradas son filas de $A$ salpicadas de columnas de $B$.`,
            r`En general $AB \ne BA$: el orden importa.`,
            r`$\det(AB) = \det A \cdot \det B$.`,
          ],
        },
      ],
    },
    {
      title: "Deshacer y Resolver",
      summary: "Inversos y sistemas.",
      lessons: [
        {
          id: 'inverses',
          title: "Matrices inversas y sistemas",
          summary: "Resolver ecuaciones con matrices.",
          icon: 'reset',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "Dos lineas",
              prompt: r`Arrastra el punto hasta donde ambas ecuaciones son verdaderas:
$$\blue{2x + y = 5} \qquad \coral{x - y = 1}$$`,
              widget: {
                kind: 'graph', equal: true, xmin: -2, xmax: 5, ymin: -3, ymax: 5, grid: 1, axes: { xlabel: 'x', ylabel: 'y' }, maxWidth: 520,
                params: { x: { min: -2, max: 5, step: 0.5, value: 0, slider: false }, y: { min: -3, max: 5, step: 0.5, value: 3, slider: false } },
                curves: [{ f: (x) => 5 - 2 * x, color: 'blue' }, { f: (x) => x - 1, color: 'coral' }],
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet' }],
                readout: (p) => r`$(${f1(p.x)}, ${f1(p.y)})$: $\;\blue{2x + y = ${f1(2 * p.x + p.y)}}$, $\;\coral{x - y = ${f1(p.x - p.y)}}$`,
                goal: (p) => p.x === 2 && p.y === 1,
                hint: "Cada ecuación es una recta. La solución debe estar en ambos.",
                solution: { x: 2, y: 1 },
              },
              explain: r`Las líneas se cruzan en $(2, 1)$: $2(2) + 1 = 5$ ✓ y $2 - 1 = 1$ ✓.`,
            },
            {
              type: 'explain',
              title: "El mismo sistema que una matriz.",
              body: r`El sistema se puede escribir como una ecuación matricial $A\mathbf x = \mathbf b$:
$$\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ 1 \end{pmatrix}$$
"¿Qué vector envía $A$ a $\mathbf b$?" Para responder a eso, **deshacer** $A$. El **inverso** $A^{-1}$ invierte la transformación: $A^{-1}A = I$, donde $I$ es la identidad (no cambia nada). entonces
$$\mathbf x = A^{-1}\mathbf b$$
Para una matriz $2 \times 2$:
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
Intercambia la diagonal, niega la fuera de la diagonal y divide por el determinante.`,
            },
            {
              type: 'numeric',
              title: "Calcular una inversa",
              prompt: r`Para $A = \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$, ¿cuál es la entrada superior izquierda de $A^{-1}$? (Una fracción o un decimal).`,
              hint: r`Para $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ lo inverso es $\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Aquí $ad - bc = -2 - 1 = -3$ y $d = -1$.`,
              answer: 1 / 3,
              tol: 0.005,
              wrong: [{ v: -1 / 3, tol: 0.005, why: r`$\det A = 2(-1) - 1(1) = -3$ y la entrada superior izquierda es $\frac{d}{\det} = \frac{-1}{-3}$.` }, { v: -1, why: r`No olvides dividir por el determinante, $-3$.` }, { v: 0.5, why: "Lo inverso no se encuentra entrada por entrada. Usa la fórmula 2×2." }],
              explain: r`$\det A = -2 - 1 = -3$, entonces $A^{-1} = \frac{1}{-3}\begin{pmatrix} -1 & -1 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} \frac13 & \frac13 \\ \frac13 & -\frac23 \end{pmatrix}$. Comprueba: $A^{-1}\begin{pmatrix} 5 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ ✓, la misma respuesta que la gráfica.`,
            },
            {
              type: 'mcq',
              title: "Cuando no hay inversa",
              prompt: r`¿Qué sale mal con $x + 2y = 3$ y $2x + 4y = 7$?`,
              choices: [
                { t: "Las rectas son paralelas, por lo que no hay solución.", ok: true },
                { t: "Las líneas son iguales, por lo que hay infinitas soluciones.", why: r`Duplicar la primera ecuación da $2x + 4y = 6$, no 7. Misma pendiente, línea diferente.` },
                { t: "Nada: hay exactamente una solución", why: r`$\det\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix} = 4 - 4 = 0$, por lo que no existe una solución única.` },
              ],
              explain: r`$\det = 1 \cdot 4 - 2 \cdot 2 = 0$. La matriz aplasta el plano en una línea, por lo que no se puede deshacer: **no hay inversa**. Geométricamente, las dos líneas son paralelas ($2x + 4y = 6$ vs $7$) y nunca se encuentran. Si los lados derechos coincidieran, serían la misma línea y cada punto sería una solución.`,
            },
            {
              type: 'numeric',
              title: "Resolver un sistema",
              prompt: r`Usa la fórmula inversa para resolver $3x + 2y = 12$ y $x - y = -1$. ¿Qué es $y$?`,
              hint: r`De la segunda ecuación $x = y - 1$. Pon eso en el primero: $3(y - 1) + 2y = 12$.`,
              answer: 3,
              wrong: [{ v: 2, why: r`Ese es $x$. Ahora usa cualquiera de las ecuaciones para encontrar $y$.` }],
              explain: r`$A = \begin{pmatrix} 3 & 2 \\ 1 & -1 \end{pmatrix}$ tiene $\det A = -3 - 2 = -5$, entonces $A^{-1} = \frac{1}{-5}\begin{pmatrix} -1 & -2 \\ -1 & 3 \end{pmatrix}$. Luego $\mathbf x = A^{-1}\begin{pmatrix} 12 \\ -1 \end{pmatrix} = \frac{1}{-5}\begin{pmatrix} -10 \\ -15 \end{pmatrix} = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$, entonces $y = 3$. Verificar: $6 + 6 = 12$ ✓ y $2 - 3 = -1$ ✓.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Encuentra el mal valor",
              prompt: r`¿Para qué $k$ $\begin{pmatrix} k & 2 \\ 3 & 6 \end{pmatrix}$ tiene **no** inverso?`,
              hint: r`No hay inversa cuando el determinante es cero: $6k - 2 \times 3 = 0$.`,
              lhs: r`$k =$`,
              answer: 1,
              wrong: [{ v: 4, why: r`$\det = 6k - 6$ (eso es $k \cdot 6 - 2 \cdot 3$).` }, { v: 0, why: r`En $k = 0$, $\det = -6 \ne 0$.` }],
              explain: r`$\det = 6k - 2 \cdot 3 = 6k - 6 = 0$ cuando $k = 1$. Entonces las columnas $(1, 3)$ y $(2, 6)$ apuntan en la misma dirección: dependientes, por lo que el plano queda aplastado en una línea.`,
            },
          ],
          recap: [
            r`Un sistema de ecuaciones es $A\mathbf x = \mathbf b$, resuelto por $\mathbf x = A^{-1}\mathbf b$.`,
            r`$2 \times 2$ inversa: intercambia $a$ y $d$, niega $b$ y $c$, divide por $ad - bc$.`,
            r`$\det A = 0$ significa que no hay inversa y que no hay solución o hay infinitas soluciones.`,
          ],
        },
      ],
    },
    {
      title: "Vectores propios",
      summary: "Las direcciones que sobreviven.",
      lessons: [
        {
          id: 'eigen',
          title: "Vectores propios",
          summary: "Direcciones que una matriz sólo se extiende",
          icon: 'target',
          steps: [
            {
              type: 'interactive',
              kicker: "Explora",
              title: "Buscando direcciones especiales",
              prompt: r`La matriz $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ convierte la mayoría de los vectores. Arrastra $\blue{\mathbf v}$ alrededor del círculo hasta que $\coral{A\mathbf v}$ apunte a lo largo de la **misma línea** que $\blue{\mathbf v}$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -4.6, ymax: 4.6, grid: 1, axes: { xlabel: 'x', ylabel: 'y' }, maxWidth: 520,
                params: { th: { min: 0, max: 355, step: 5, value: 10, slider: false } },
                extra: ({ plot, p, s, arrow }) => {
                  const t = (p.th * Math.PI) / 180, R = 1.5;
                  const vx = R * Math.cos(t), vy = R * Math.sin(t);
                  const [ax, ay] = mul([[2, 1], [1, 2]], [vx, vy]);
                  const par = p.th % 90 === 45;
                  const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(R) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' })];
                  if (par) els.push(s('line', { x1: plot.X(-6 * Math.cos(t)), y1: plot.Y(-6 * Math.sin(t)), x2: plot.X(6 * Math.cos(t)), y2: plot.Y(6 * Math.sin(t)), stroke: 'var(--success)', 'stroke-width': 3, opacity: 0.5 }));
                  els.push(vec(plot, arrow, 0, 0, ax, ay, 'coral', 5), vec(plot, arrow, 0, 0, vx, vy, 'blue', 4));
                  return els;
                },
                points: [{ x: (p) => 1.5 * Math.cos((p.th * Math.PI) / 180), y: (p) => 1.5 * Math.sin((p.th * Math.PI) / 180), drag: { fn: (x, y) => ({ th: ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360 }), key: 'th' }, color: 'blue' }],
                readout: (p) => {
                  const t = (p.th * Math.PI) / 180;
                  const [ax, ay] = mul([[2, 1], [1, 2]], [Math.cos(t), Math.sin(t)]);
                  const ang = Math.round((Math.atan2(ay, ax) - t) * 180 / Math.PI);
                  return p.th % 90 === 45 ? r`$A\mathbf v = ${p.th % 180 === 45 ? 3 : 1}\,\mathbf v$: ¡la misma línea!` : r`$A\mathbf v$ está girado ${Math.abs(((ang + 540) % 360) - 180)}° en dirección opuesta a $\mathbf v$`;
                },
                goal: (p) => p.th % 90 === 45,
                hint: "Prueba las diagonales.",
                solution: { th: 45 },
              },
              explain: r`A lo largo de la diagonal $(1, 1)$, $A$ sólo se extiende en 3: $A\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 3 \end{pmatrix}$. A lo largo de $(1, -1)$ deja los vectores sin cambios: $A\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$. Se giran todas las demás direcciones.`,
            },
            {
              type: 'explain',
              title: "Vectores propios y valores propios",
              body: r`Un vector distinto de cero $\mathbf v$ es un **vector propio** de $A$ si $A$ solo lo estira:
$$A\mathbf v = \lambda\mathbf v$$
El factor de estiramiento $\lambda$ es el **valor propio**. ("Eigen" en alemán significa "propio": estas son las direcciones propias de la matriz).

Para encontrar valores propios, reescriba esto como $(A - \lambda I)\mathbf v = \mathbf 0$. Un $\mathbf v$ distinto de cero sólo puede reducirse a cero si $A - \lambda I$ aplasta el avión, por lo que su determinante debe ser 0:
$$\det(A - \lambda I) = 0$$
Esta es la **ecuación característica**.`,
            },
            {
              type: 'numeric',
              title: "Calcular valores propios",
              prompt: r`Encuentra los valores propios de $\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$. Introduzca el más grande.`,
              hint: r`Resuelve $\det\begin{pmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{pmatrix} = 0$: $(4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - 7\lambda + 10 = 0$.`,
              lhs: r`$\lambda =$`,
              answer: 5,
              wrong: [{ v: 2, why: "Ese es el valor propio más pequeño." }, { v: 4, why: r`Los valores propios no son las entradas diagonales (a menos que la matriz sea triangular). Resuelve $(4 - \lambda)(3 - \lambda) - 2 = 0$.` }],
              explain: r`$(4 - \lambda)(3 - \lambda) - 1 \cdot 2 = \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0$, entonces $\lambda = 5$ o $2$.

**Atajo:** los valores propios se suman hasta la **traza** ($4 + 3 = 7$) y se multiplican hasta el **determinante** ($12 - 2 = 10$).`,
            },
            {
              type: 'mcq',
              title: "¿No hay instrucciones especiales?",
              prompt: r`¿Cuáles son los vectores propios reales de una rotación de 90°, $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$?`,
              choices: [
                { t: "no hay ninguno", ok: true },
                { t: r`$(1, 0)$ y $(0, 1)$`, why: r`$(1, 0)$ se envía a $(0, 1)$: está girado, no estirado.` },
                { t: "Cada vector", why: "Cada vector gira 90°, por lo que ninguno permanece en su propia línea." },
              ],
              explain: r`Una rotación gira **cada** vector, por lo que no se mantiene ninguna dirección. La ecuación característica es $\lambda^2 + 1 = 0$, por lo que $\lambda = \pm i$: los valores propios son complejos. (Los valores propios complejos son la forma en que el álgebra dice "rotación".)`,
            },
            {
              type: 'numeric',
              title: "Traza y determinante",
              prompt: r`Una matriz $2 \times 2$ tiene la traza 6 y el determinante 8. Sus valores propios se suman a la traza y se multiplican hasta el determinante. ¿Cuál es el valor propio mayor?`,
              answer: 4,
              wrong: [{ v: 2, why: "Ese es el más pequeño. ¿Cuáles dos números suman 6 y multiplican hasta 8?" }],
              explain: r`Dos números que suman 6 y se multiplican hasta 8: **4** y 2. (De manera equivalente, resuelven $\lambda^2 - 6\lambda + 8 = 0$). Puede encontrar los valores propios de una matriz solo a partir de su traza y determinante, sin conocer un solo vector propio.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Aplicación repetida",
              prompt: r`$\mathbf v$ es un vector propio de $A$ con valor propio 2. ¿Qué es $A^{10}\mathbf v$, como múltiplo de $\mathbf v$?`,
              lhs: r`$A^{10}\mathbf v = $`,
              unit: r`$\mathbf v$`,
              answer: 1024,
              wrong: [{ v: 20, why: r`Cada aplicación **se multiplica** por 2, por lo que es $2^{10}$, no $2 \times 10$.` }, { v: 100, why: r`Es $2^{10}$, no $10^2$.` }],
              explain: r`Cada aplicación de $A$ simplemente duplica a $\mathbf v$, por lo que diez aplicaciones dan $2^{10}\mathbf v = 1024\,\mathbf v$. Este es el superpoder de los vectores propios: la multiplicación repetida de matrices se convierte en potencias simples de números.`,
            },
            { /*anim:linalg*/
              type: 'explain',
              kicker: "Explora",
              title: "Todo oscila hacia el vector propio.",
              body: r`Dieciséis flechas apuntan en todas direcciones. Aplicamos $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ a cada una de ellas, una y otra vez (sin problemas, para que veas cómo sucede), reescalando cada flecha a la misma longitud para que permanezca en la pantalla. Las líneas discontinuas son las dos direcciones del vector propio de $A$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.1, xmax: 2.1, ymin: -2.1, ymax: 2.1, grid: false, axes: false, maxWidth: 360,
                animate: { param: 't', speed: 1, max: 9, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = eigenPow(p.t), g = 3 ** n, r2 = Math.SQRT1_2, els = [];
                  els.push(s('line', { x1: plot.X(-2), y1: plot.Y(-2), x2: plot.X(2), y2: plot.Y(2), stroke: 'var(--violet)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }));
                  els.push(s('line', { x1: plot.X(-2), y1: plot.Y(2), x2: plot.X(2), y2: plot.Y(-2), stroke: 'var(--teal)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }));
                  for (let k = 0; k < 16; k++) {
                    const a = (k * Math.PI) / 8, vx = Math.cos(a), vy = Math.sin(a), c1 = (vx + vy) * r2, c2 = (vx - vy) * r2;
                    let wx = g * c1 * r2 + c2 * r2, wy = g * c1 * r2 - c2 * r2;
                    const L = Math.hypot(wx, wy); wx = (1.7 * wx) / L; wy = (1.7 * wy) / L;
                    const X1 = plot.X(wx), Y1 = plot.Y(wy), an = Math.atan2(Y1 - plot.Y(0), X1 - plot.X(0)), onE2 = Math.abs(c1) < 1e-9;
                    els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(0)}L${X1} ${Y1}M${X1 - 9 * Math.cos(an - 0.45)} ${Y1 - 9 * Math.sin(an - 0.45)}L${X1} ${Y1}L${X1 - 9 * Math.cos(an + 0.45)} ${Y1 - 9 * Math.sin(an + 0.45)}`, fill: 'none', stroke: onE2 ? 'var(--teal)' : 'var(--blue)', 'stroke-width': onE2 ? 3 : 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: onE2 ? 1 : 0.75 }));
                  }
                  return els;
                },
                readout: (p) => { const n = eigenPow(p.t); return `$A$ aplicó ${fix(n, 1)} veces · la parte $(1, 1)$ ha crecido ×${fix(3 ** n, 0)}, la parte $(1, -1)$ ×1`; },
              },
              after: r`Divide cualquier flecha en sus dos partes de vector propio. Cada vez que $A$ actúa, la parte $(1, 1)$ se triplica mientras que la parte $(1, -1)$ permanece igual, por lo que después de algunas rondas la primera parte inunda la segunda y cada flecha se alinea con $(1, 1)$. Sólo las dos flechas exactamente a lo largo de $(1, -1)$ (verde azulado) no tienen ninguna parte $(1, 1)$, por lo que nunca giran. Este es el **método de potencia**: para encontrar el vector propio dominante de una matriz, simplemente multiplica cualquier vector inicial por él muchas veces. Así es como se calculó el PageRank para toda la web.`,
            },
          ],
          recap: [
            r`Un vector propio mantiene su línea: $A\mathbf v = \lambda\mathbf v$.`,
            r`Los valores propios resuelven $\det(A - \lambda I) = 0$. Suman la traza y multiplican el determinante.`,
            r`$A^n\mathbf v = \lambda^n\mathbf v$: las potencias de una matriz se convierten en potencias de números.`,
          ],
        },
        {
          id: 'applications',
          title: "Vectores propios en acción",
          summary: "Poblaciones, Fibonacci y PageRank",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dos pueblos",
              body: r`Cada año, el 10% de la gente de la ciudad $\blue{A}$ se muda a la ciudad $\coral{B}$ y el 20% de la gente de $\coral{B}$ se muda a $\blue{A}$. Todos empiezan en $A$: 1.000 personas. Las poblaciones se actualizan mediante una matriz:
$$\begin{pmatrix} A \\ B \end{pmatrix}_{\text{siguiente}} = \begin{pmatrix} 0.9 & 0.2 \\ 0.1 & 0.8 \end{pmatrix}\begin{pmatrix} A \\ B \end{pmatrix}$$
Mueve el control deslizante para avanzar los años.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 0, ymax: 1050, grid: 5, gridY: 250, height: 320, padL: 58, axes: { xlabel: "año", ylabel: "gente" },
                params: { n: { min: 0, max: 30, step: 1, value: 0, label: "años", color: 'violet', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const data = markov(p.n);
                  const els = [];
                  data.forEach(([A, B], k) => {
                    els.push(s('circle', { cx: plot.X(k), cy: plot.Y(A), r: 5, class: 'fl-blue' }));
                    els.push(s('circle', { cx: plot.X(k), cy: plot.Y(B), r: 5, class: 'fl-coral' }));
                  });
                  return els;
                },
                readout: (p) => {
                  const [A, B] = markov(p.n)[p.n];
                  return r`año ${p.n}: $\blue{A = ${Math.round(A)}}$, $\coral{B = ${Math.round(B)}}$`;
                },
              },
              after: r`Las poblaciones se establecen aproximadamente en $\blue{667}$ y $\coral{333}$ y permanecen allí.`,
            },
            {
              type: 'numeric',
              title: "El estado estacionario",
              prompt: r`En el estado estacionario, el número que se mueve $A \to B$ es igual al número que se mueve $B \to A$: $0.1A = 0.2B$. Si 900 personas viven en los dos pueblos, ¿cuántas terminan en $A$?`,
              hint: r`$0.1A = 0.2B$ significa $A = 2B$. Con $A + B = 900$, eso es $3B = 900$.`,
              lhs: r`$A =$`,
              answer: 600,
              wrong: [{ v: 300, why: r`$0.1A = 0.2B$ significa $A = 2B$, por lo que $A$ es la ciudad más grande.` }, { v: 450, why: r`Los pueblos no se dividen en partes iguales: $A = 2B$.` }],
              explain: r`$A = 2B$ y $A + B = 900$, entonces $B = 300$ y $A = 600$. El estado estacionario es un **vector propio con valor propio 1**: la matriz lo asigna a sí misma. Su otro valor propio es $0.7$, y la brecha con respecto al estado estacionario se reduce en un factor de $0.7$ cada año. Por eso las curvas se asientan con tanta suavidad.`,
            },
            {
              type: 'explain',
              title: "Fibonacci en una matriz",
              body: r`Los números de Fibonacci $1, 1, 2, 3, 5, 8, 13, \dots$ siguen a $F_{n+1} = F_n + F_{n-1}$. Como matriz:
$$\begin{pmatrix} F_{n+1} \\ F_n \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} F_n \\ F_{n-1} \end{pmatrix}$$
Entonces la secuencia es simplemente esta matriz aplicada una y otra vez. A largo plazo, el vector propio con el valor propio **más grande** toma el control: la secuencia crece en ese factor en cada paso.`,
            },
            {
              type: 'numeric',
              title: "La tasa de crecimiento",
              prompt: r`Encuentra el valor propio mayor de $\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. (3 decimales).`,
              hint: r`$\det\begin{pmatrix} 1 - \lambda & 1 \\ 1 & -\lambda \end{pmatrix} = \lambda^2 - \lambda - 1 = 0$. Usa la fórmula cuadrática y saca la raíz más grande.`,
              lhs: r`$\lambda =$`,
              answer: (1 + Math.sqrt(5)) / 2,
              tol: 0.002,
              wrong: [{ v: (1 - Math.sqrt(5)) / 2, tol: 0.002, why: "Ese es el otro valor propio: su tamaño es menor que 1, por lo que se desvanece." }, { v: 2, why: r`Resuelva $\lambda^2 - \lambda - 1 = 0$ (la traza es 1 y el determinante es $-1$).` }],
              explain: r`$\det\begin{pmatrix} 1 - \lambda & 1 \\ 1 & -\lambda \end{pmatrix} = \lambda^2 - \lambda - 1 = 0$, entonces $\lambda = \dfrac{1 + \sqrt5}{2} \approx 1.618$: la **proporción áurea** $\varphi$. Por eso $F_{n+1}/F_n \to \varphi$: $13/8 = 1.625$, $21/13 \approx 1.615$, $34/21 \approx 1.619$…`,
            },
            {
              type: 'numeric',
              title: "Poblaciones en crecimiento",
              prompt: r`Una matriz de Leslie para una población animal tiene un valor propio máximo de 1,1, por lo que a largo plazo la población crece un 10% al año. ¿Cuánto tiempo tarda en duplicarse, en años? (1 decimal).`,
              hint: r`Duplicar significa $1.1^t = 2$. Toma registros de ambos lados: $t = \dfrac{\ln 2}{\ln 1.1}$.`,
              unit: "años",
              answer: Math.log(2) / Math.log(1.1),
              tol: 0.1,
              explain: r`$\frac{\ln 2}{\ln 1.1} \approx 7.3$ años. Cualquiera que sea la combinación de edades inicial, la población se asienta en las proporciones del vector propio y crece al ritmo del valor propio.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Rango de página",
              prompt: r`El PageRank original de Google imaginaba a un internauta haciendo clic en enlaces al azar, como las personas que se desplazan entre ciudades. ¿Qué utilizó para clasificar las páginas?`,
              choices: [
                { t: "El estado estacionario: la proporción a largo plazo del tiempo dedicado a cada página", ok: true },
                { t: "¿Cuántas palabras contiene cada página?", why: "PageRank ignora el texto. Utiliza únicamente la estructura de enlaces." },
                { t: "La página que el navegante visita primero.", why: "La página de inicio no importa a largo plazo. El estado estacionario es el mismo dondequiera que se empiece." },
              ],
              explain: r`PageRank es el estado estacionario de un proceso de navegación aleatoria sobre la estructura de enlaces de la web: un **vector propio con valor propio 1** de una matriz enorme. Las páginas en las que el internauta tiende a pasar más tiempo (porque muchas páginas importantes enlazan con ellas) tienen una clasificación más alta.`,
            },
          ],
          recap: [
            "Una cadena de Markov se establece en un estado estacionario: un vector propio con valor propio 1.",
            "La multiplicación repetida está dominada por el valor propio más grande.",
            r`Fibonacci crece según la proporción áurea $\varphi \approx 1.618$, el valor propio más grande de su matriz.`,
          ],
        },
      ],
    },
    {
      title: "Aproximación",
      summary: "Mínimos cuadrados y descomposición en valores singulares.",
      lessons: [
        {
          id: 'leastsquares',
          title: "Mínimos cuadrados",
          summary: "La mejor línea a través de datos desordenados",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Demasiadas ecuaciones",
              prompt: r`Mides 8 puntos que deberían estar en una línea $y = mx + b$, pero las mediciones son ruidosas, por lo que ninguna línea pasa por todos ellos. ¿Qué es lo más sensato?`,
              choices: [
                { t: "Encuentra la línea que se acerque más en general, minimizando el total de los errores al cuadrado.", ok: true },
                { t: "Elige dos puntos cualesquiera y dibuje la línea a través de ellos.", why: "Diferentes pares dan líneas diferentes; el uso de todos los datos promedia el ruido." },
                { t: "Ríndete: el sistema no tiene solución", why: "No tiene una solución exacta, pero una mejor aproximación es mucho más útil." },
              ],
              explain: r`Ocho ecuaciones, dos incógnitas: el sistema está **sobredeterminado**. En lugar de una solución exacta, encuentre la línea que minimice la suma de los errores verticales al cuadrado (**residuales**). Gauss y Legendre desarrollaron este **método de mínimos cuadrados** alrededor de 1800 para predecir las órbitas de planetas y cometas a partir de observaciones imperfectas.`,
            },
            {
              type: 'interactive',
              title: "Ajustar la línea",
              body: r`Ajustar la pendiente e interceptar. Los segmentos de coral son los residuales; la lectura da la suma de sus cuadrados. Consíguelo dentro del 2% del valor más pequeño posible.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 7.5, ymin: 0, ymax: 5.5, grid: 1, height: 300, axes: { xlabel: 'x', ylabel: 'y' },
                params: {
                  m: { min: 0, max: 1, step: 0.01, value: 0.3, label: "pendiente m", color: 'blue', format: (v) => v.toFixed(2) },
                  b: { min: 0, max: 3, step: 0.01, value: 2, label: "interceptar b", color: 'violet', format: (v) => v.toFixed(2) },
                },
                curves: [{ f: (x, p) => p.m * x + p.b, color: 'blue', width: 2.5 }],
                extra: ({ plot, p, s }) => LSQ.flatMap(([x, y]) => [s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(y), y2: plot.Y(p.m * x + p.b), stroke: 'var(--coral)', 'stroke-width': 2.5 }), s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: 'fl-ink' })]),
                readout: (p) => `Suma de residuos al cuadrado: **${sse(p.m, p.b).toFixed(3)}** (mejor ${sse(LSQ_FIT.m, LSQ_FIT.b).toFixed(3)} posible)`,
                goal: (p) => sse(p.m, p.b) <= 1.02 * sse(LSQ_FIT.m, LSQ_FIT.b),
                hint: "Primero obtenga la pendiente aproximadamente a simple vista, luego ajuste la intercepción y luego la pendiente nuevamente.",
                solution: { m: Math.round(LSQ_FIT.m * 100) / 100, b: Math.round(LSQ_FIT.b * 100) / 100 },
              },
              explain: r`La mejor línea es sobre $y = ${LSQ_FIT.m.toFixed(2)}x + ${LSQ_FIT.b.toFixed(2)}$. Cuadrar los residuos hace que los grandes errores cuenten mucho y hace que la mejor línea sea fácil de calcular exactamente: no es necesario realizar pruebas ni errores, como se muestra en el siguiente paso.`,
            },
            {
              type: 'explain',
              title: "Los mínimos cuadrados son una proyección.",
              body: r`Escribe las 8 ecuaciones como $A\mathbf{x} \approx \mathbf{b}$, con incógnitas $\mathbf{x} = (m, b)$. Los posibles valores de $A\mathbf{x}$ forman un plano (el tramo de las columnas de $A$) dentro de un espacio de 8 dimensiones. El vector de datos $\mathbf b$ sobresale de ese plano.

El punto más cercano del avión a $\mathbf b$ es la **proyección perpendicular** de $\mathbf b$ sobre él, como la sombra de un palo en el suelo. Perpendicular significa que el error está en ángulo recto con cada columna de $A$, lo que da las **ecuaciones normales**:
$$A^{\mathsf T}A\,\mathbf{x} = A^{\mathsf T}\mathbf{b}.$$
Dos ecuaciones, dos incógnitas, resueltas exactamente.`,
            },
            {
              type: 'numeric',
              title: "Una sombra",
              prompt: r`Proyecte el vector $(3, 4)$ sobre la recta que pasa por el origen en la dirección $(1, 1)$. ¿Cuál es la coordenada $x$ de la proyección?`,
              answer: 3.5,
              wrong: [{ v: 7, why: r`La proyección es $\frac{\mathbf a \cdot \mathbf d}{\mathbf d \cdot \mathbf d}\,\mathbf d = \frac{7}{2}(1, 1)$.` }, { v: 4.95, tol: 0.01, why: "Esa es la longitud de la proyección. Su coordenada x es 3,5." }],
              hint: r`$\text{proj} = \frac{(3,4)\cdot(1,1)}{(1,1)\cdot(1,1)}(1, 1)$.`,
              explain: r`$\frac{7}{2}(1, 1) = (3.5, 3.5)$. El resto, $(3, 4) - (3.5, 3.5) = (-0.5, 0.5)$, es perpendicular a $(1, 1)$, exactamente la propiedad en la que se basan los mínimos cuadrados.`,
            },
            {
              type: 'numeric',
              title: "El ajuste más simple",
              prompt: r`Ajusta una **constante** $y = c$ a los valores de datos 2, 4 y 9 mediante mínimos cuadrados (minimice $(2 - c)^2 + (4 - c)^2 + (9 - c)^2$). ¿Qué es $c$?`,
              hint: r`La mejor constante es el promedio de los valores de los datos.`,
              answer: 5,
              wrong: [{ v: 4, why: "Esa es la mediana, que minimiza la suma de errores absolutos. Los errores cuadrados se minimizan con la media." }],
              explain: r`Establecer la derivada en cero da $3c = 2 + 4 + 9$, por lo que $c = 5$: la **media**. El promedio que has usado desde la escuela primaria es un ajuste de mínimos cuadrados. (En cambio, la mediana minimiza la suma de los errores absolutos y se ve menos influenciada por los valores atípicos).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pendiente por fórmula",
              prompt: r`Para los tres puntos $(0, 1)$, $(1, 3)$, $(2, 4)$, la pendiente de mínimos cuadrados es $m = \dfrac{\sum (x - \bar x)(y - \bar y)}{\sum (x - \bar x)^2}$. ¿Qué es?`,
              hint: r`$\bar x = 1$ y $\bar y = \frac83$. Los valores de $x - \bar x$ son $-1, 0, 1$, por lo que sólo el primer y el último punto cuentan en la parte superior; la parte inferior es $1 + 0 + 1 = 2$.`,
              answer: 1.5,
              tol: 0.001,
              wrong: [{ v: 1, why: r`$\bar x = 1$, $\bar y = \frac83$: la parte superior es $(-1)(-\frac53) + 0 + (1)(\frac43) = 3$, la inferior es 2.` }, { v: 3, why: r`Dividir por $\sum(x - \bar x)^2 = 2$.` }],
              explain: r`Arriba: $(-1)(-\frac53) + (0)(\frac13) + (1)(\frac43) = 3$; abajo: $1 + 0 + 1 = 2$; entonces $m = 1.5$, y la recta pasa por el punto medio $(1, \frac83)$, dando $b = \frac76$. La "línea de tendencia" de cada hoja de cálculo hace exactamente este cálculo.`,
            },
          ],
          recap: [
            "Mínimos cuadrados encuentra la mejor solución aproximada de un sistema sobredeterminado.",
            "Geométricamente es una proyección perpendicular, lo que da las ecuaciones normales AᵀAx = Aᵀb.",
            "La media es la constante de mínimos cuadrados; la recta de regresión pasa por el punto medio.",
          ],
        },
        {
          id: 'svd',
          title: "Comprimir con la SVD",
          summary: "Una imagen como suma de capas simples.",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Una imagen de primer nivel",
              body: r`Una imagen en escala de grises de píxeles $n \times n$ es una matriz de valores de brillo $n^2$. Una imagen **de rango uno** es el producto de una columna $\mathbf u$ y una fila $\mathbf v^{\mathsf T}$: el píxel $(i, j)$ es $u_i v_j$, como un patrón de cuadros.`,
              prompt: r`¿Cuántos números se necesitan para almacenar una imagen $100 \times 100$ de rango uno?`,
              answer: 200,
              wrong: [{ v: 10000, why: r`Esa es la imagen completa. Una imagen de rango uno solo necesita $\mathbf u$ (100 números) y $\mathbf v$ (100 números).` }, { v: 100, why: "Necesitas tanto la columna u como la fila v." }],
              explain: r`200 números en lugar de 10.000. La mayoría de las imágenes no son de rango uno, pero se pueden construir a partir de algunas capas de rango uno: esa es la idea detrás de la descomposición de valores singulares.`,
            },
            {
              type: 'explain',
              title: "La descomposición del valor singular",
              body: r`Cada matriz $A$ se puede escribir como una suma de capas de rango uno, en orden de importancia:
$$A = \sigma_1 \mathbf u_1 \mathbf v_1^{\mathsf T} + \sigma_2 \mathbf u_2 \mathbf v_2^{\mathsf T} + \cdots, \qquad \sigma_1 \ge \sigma_2 \ge \cdots \ge 0.$$
Los **valores singulares** $\sigma_i$ miden cuánto contribuye cada capa, y los $\mathbf u$ y $\mathbf v$ son vectores unitarios perpendiculares. Mantener solo las primeras capas $k$ proporciona la **mejor aproximación posible** de rango $k$ (el teorema de Eckart-Young, 1936).`,
            },
            {
              type: 'interactive',
              title: "Reconstruir la imagen",
              body: r`La imagen de 20 × 20 de la derecha se reconstruye a partir de sus primeras capas $k$ SVD (el original está a la izquierda). Descubra cuántas capas dan un error inferior al **10%**.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 42, ymin: 0, ymax: 21, grid: false, axes: false, maxWidth: 560,
                params: { k: { min: 1, max: 12, step: 1, value: 1, label: "capas k", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const A = approx(p.k), els = [], w = plot.X(1) - plot.X(0) + 0.5;
                  const px = (ox, M) => M.forEach((row, rr) => row.forEach((v, c) => { const g = Math.round(255 * Math.max(0, Math.min(1, v))); els.push(s('rect', { x: plot.X(ox + c), y: plot.Y(20.5 - rr), width: w, height: w, fill: `rgb(${g},${g},${g})` })); }));
                  px(0.5, SMILE); px(21.5, A);
                  return els;
                },
                readout: (p) => `Capa ${p.k}${p.k > 1 ? 's' : ''}: almacenar números ${p.k * 41} en lugar de 400 · error relativo **${(100 * relErr(p.k)).toFixed(1)}%**`,
                goal: (p) => relErr(p.k) < 0.1,
                hint: "Añade capas una a la vez y observe cómo cae el error.",
                solution: { k: 6 },
              },
              explain: r`Seis capas (246 números en lugar de 400) ya dan un error inferior al 10%, y la primera capa por sí sola captura el gran disco brillante. Las fotos reales tienen matrices mucho más grandes, donde mantener un pequeño porcentaje de las capas preserva la mayor parte de la imagen: los valores singulares generalmente caen rápidamente, porque las imágenes naturales están llenas de estructura.`,
            },
            {
              type: 'mcq',
              title: "¿Qué hace una matriz?",
              prompt: r`Geométricamente, la SVD dice que cada matriz $2 \times 2$ actúa sobre el plano en tres pasos. ¿Cuál?`,
              choices: [
                { t: "Rotar (o reflejar), estirar a lo largo de los ejes según los valores singulares, luego rotar (o reflejar) nuevamente", ok: true },
                { t: "Estirar, luego cortar, luego trasladar", why: "Las matrices nunca se trasladan (fijan el origen) y el SVD no necesita corte: basta con rotaciones y estiramientos del eje." },
                { t: "Estirar solo a lo largo de los vectores propios.", why: "Eso funciona sólo para matrices especiales (simétricas). El SVD funciona para todas las matrices." },
              ],
              explain: r`$A = U\Sigma V^{\mathsf T}$: rotar por $V^{\mathsf T}$, estirar por $\Sigma$ (los valores singulares), rotar por $U$. Entonces cada matriz convierte el círculo unitario en una elipse cuyos semiejes son los valores singulares. A diferencia de los vectores propios, el SVD siempre existe, incluso para matrices no cuadradas.`,
            },
            { /*anim2:linalg*/
              type: 'explain',
              kicker: "Explora",
              title: "Girar, estirar, girar",
              body: r`La matriz $A \approx \begin{pmatrix} 1.95 & -0.38 \\ 1.88 & 1.95 \end{pmatrix}$ actúa sobre el círculo unitario {blue: y una cuadrícula. En lugar de aplicarlo de una vez, aplicamos su SVD pieza por pieza. Las flechas {coral:coral} y {violet:violet} comienzan a lo largo de las dos direcciones de entrada especiales de $A$, $\mathbf v_1$ y $\mathbf v_2$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -3.4, ymax: 3.4, grid: false, axes: false, maxWidth: 400,
                animate: { param: 't', speed: 1, max: 10.5, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const st = svdStage(p.t), els = [], M = (q) => svdMap(st, q);
                  const P = (pts) => pts.map((q, i) => { const [x, y] = M(q); return `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; }).join('');
                  for (let k = -2; k <= 2; k++) {
                    els.push(s('path', { d: P([[k / 2, -1], [k / 2, 1]]), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.2 }));
                    els.push(s('path', { d: P([[-1, k / 2], [1, k / 2]]), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.2 }));
                  }
                  const circ = [];
                  for (let i = 0; i <= 90; i++) { const a = (2 * Math.PI * i) / 90; circ.push([Math.cos(a), Math.sin(a)]); }
                  els.push(s('path', { d: P(circ) + 'Z', class: 'fl-blue', opacity: 0.18, stroke: 'var(--blue)', 'stroke-width': 2.5 }));
                  const arrow = (q, col) => { const [x, y] = M(q), X1 = plot.X(x), Y1 = plot.Y(y), an = Math.atan2(Y1 - plot.Y(0), X1 - plot.X(0)); return s('path', { d: `M${plot.X(0)} ${plot.Y(0)}L${X1} ${Y1}M${X1 - 10 * Math.cos(an - 0.45)} ${Y1 - 10 * Math.sin(an - 0.45)}L${X1} ${Y1}L${X1 - 10 * Math.cos(an + 0.45)} ${Y1 - 10 * Math.sin(an + 0.45)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); };
                  els.push(arrow([Math.cos(Math.PI / 6), Math.sin(Math.PI / 6)], 'coral'), arrow([-Math.sin(Math.PI / 6), Math.cos(Math.PI / 6)], 'violet'));
                  return els;
                },
                readout: (p) => { const { a, b, c } = svdStage(p.t); return c > 0 ? `3. girar 60° ($U$): la elipse termina con los semiejes ${fix(1 + 2 * b, 2)} y ${fix(1 + 0.5 * b, 2)}` : b > 0 ? `2. estirar a lo largo de los ejes en 3 y 1,5 ($\\Sigma$): ×${fix(1 + 2 * b, 2)} y ×${fix(1 + 0.5 * b, 2)}` : a > 0 ? `1. girar −30° ($V^{\\mathsf T}$): $\\mathbf v_1$ y $\\mathbf v_2$ oscilan sobre los ejes` : "el círculo unitario y su cuadrícula"; },
              },
              after: r`La primera rotación, $V^{\mathsf T}$, alinea las direcciones especiales con los ejes; $\Sigma$ se extiende a lo largo de los ejes por los valores singulares 3 y 1,5; y $U$ convierte el resultado en su lugar. Entonces, cada matriz convierte círculos en elipses, cuyos semiejes son los valores singulares, y su estiramiento más fuerte ocurre a lo largo de $\mathbf v_1$. Las rotaciones no cambian nada en cuanto a longitudes o áreas: toda la distorsión vive en $\Sigma$.`,
            },
            {
              type: 'numeric',
              title: "Área de elipse",
              prompt: r`Una matriz convierte el círculo unitario en una elipse con los semiejes 3 y 1,5 (sus valores singulares). ¿Cuál es el valor absoluto de su determinante?`,
              hint: r`El tamaño del determinante es el factor de escala de área: el producto de los valores singulares, $3 \times 1.5$.`,
              answer: 4.5,
              wrong: [{ v: 4.5 * Math.PI, tol: 0.01, why: r`El determinante es el área **factor de escala**: el área de la elipse $\pi \times 3 \times 1.5$ dividida por el área del círculo $\pi$.` }, { v: 4.5 / 2, tol: 0.01, why: "Multiplica los valores singulares: 3 × 1,5." }],
              explain: r`$|\det A| = \sigma_1 \sigma_2 = 4.5$: el factor de escala de área. El círculo unitario (área $\pi$) se convierte en una elipse del área $4.5\pi$. Las rotaciones no cambian de área, por lo que solo cuentan los estiramientos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El premio Netflix",
              prompt: r`Netflix alguna vez ofreció un millón de dólares por mejores recomendaciones de películas. Sus datos eran una matriz gigante de usuarios × películas, en su mayoría vacía (cada persona califica sólo unas pocas películas). ¿Por qué las aproximaciones de bajo rango funcionaron tan bien?`,
              choices: [
                { t: "Los gustos están impulsados por algunos factores ocultos (género, estado de ánimo, época...), por lo que la matriz completa está cerca del rango bajo y los vacíos se pueden llenar", ok: true },
                { t: "Porque a todos los usuarios les gustan las mismas películas.", why: "Las personas difieren, pero en un número bastante pequeño de dimensiones, que es exactamente lo que capta el rango bajo." },
                { t: "Porque la matriz era pequeña.", why: "Tenía alrededor de 500.000 usuarios y 18.000 películas. El bajo rango lo hacía manejable." },
              ],
              explain: r`Si los gustos dependen de tal vez 50 factores ocultos, la matriz de calificaciones es aproximadamente el rango 50: cada usuario es una mezcla de factores y cada película califica según ellos. Ajustar un modelo de rango tan bajo a las calificaciones conocidas predice las que faltan. El equipo ganador en 2009 se basó en gran medida en estos métodos de factorización matricial, que ahora generan recomendaciones en todas partes.`,
            },
          ],
          recap: [
            "El SVD escribe cualquier matriz como una suma de capas de rango uno clasificadas por valores singulares.",
            "Mantener las k capas superiores proporciona la mejor aproximación de rango k: compresión.",
            "Geométricamente: rotar, estirar a lo largo de los ejes según los valores singulares, rotar nuevamente.",
          ],
        },
      ],
    },
  ],
};
