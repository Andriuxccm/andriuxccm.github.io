import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);

// a landscape with two hills: a tall one at (1, 0.6) and a lower one at (−1.3, −1)
const F = (x, y) => 3 * Math.exp(-((x - 1) ** 2 + (y - 0.6) ** 2)) + 2 * Math.exp(-((x + 1.3) ** 2 + (y + 1) ** 2) / 0.7);
const grad = (x, y) => {
  const h = 1e-5;
  return [(F(x + h, y) - F(x - h, y)) / (2 * h), (F(x, y + h) - F(x, y - h)) / (2 * h)];
};
const ascent = (x, y, eta, n) => {
  const pts = [[x, y]];
  for (let i = 0; i < n; i++) {
    const [a, b] = grad(x, y);
    x += eta * a;
    y += eta * b;
    pts.push([x, y]);
  }
  return pts;
};

// contour lines by marching squares, computed once per plot
const LEVELS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75];
const contourCache = new WeakMap();
function contours(plot, s) {
  if (contourCache.has(plot)) return contourCache.get(plot);
  const N = 80, x0 = plot.xmin, y0 = plot.ymin, dx = (plot.xmax - x0) / N, dy = (plot.ymax - y0) / N;
  const V = [];
  for (let i = 0; i <= N; i++) {
    V.push([]);
    for (let j = 0; j <= N; j++) V[i].push(F(x0 + i * dx, y0 + j * dy));
  }
  const els = LEVELS.map((L, li) => {
    let d = '';
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
      const pts = [];
      for (let e = 0; e < 4; e++) {
        const [a, b] = [c[e], c[(e + 1) % 4]];
        const va = V[a[0]][a[1]], vb = V[b[0]][b[1]];
        if ((va < L) !== (vb < L)) {
          const t = (L - va) / (vb - va);
          pts.push([x0 + (a[0] + t * (b[0] - a[0])) * dx, y0 + (a[1] + t * (b[1] - a[1])) * dy]);
        }
      }
      for (let k = 0; k + 1 < pts.length; k += 2) d += `M${plot.X(pts[k][0]).toFixed(1)} ${plot.Y(pts[k][1]).toFixed(1)}L${plot.X(pts[k + 1][0]).toFixed(1)} ${plot.Y(pts[k + 1][1]).toFixed(1)}`;
    }
    const mix = li / (LEVELS.length - 1);
    return s('path', { d, fill: 'none', stroke: mix < 0.5 ? 'var(--blue)' : 'var(--coral)', 'stroke-width': 2, opacity: 0.35 + 0.5 * Math.abs(mix - 0.5) * 2 });
  });
  contourCache.set(plot, els);
  return els;
}
const MAP = { kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -3, ymax: 3, grid: 1, axes: { xlabel: 'x', ylabel: 'y' }, maxWidth: 480 };
const peaks = (plot, s) => [[1, 0.6], [-1.3, -1]].map(([x, y]) => s('path', { d: `M${plot.X(x)} ${plot.Y(y) - 9} l8 14 h-16 Z`, class: 'fl-ink', opacity: 0.6 }));

// midpoint sum of f(x, y) = x² + y² over the unit square with an n × n grid
const midSum = (n) => { let S = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + 0.5) / n, y = (j + 0.5) / n; S += (x * x + y * y) / (n * n); } return S; };

export default {
  id: 'multivariable',
  subject: 'math',
  title: "Cálculo en varias variables",
  level: "Avanzado",
  cover: 'multivariable',
  tagline: "Mapas de contorno, derivadas parciales, gradientes, optimización restringida e integrales dobles.",
  description: r`El mundo real tiene más de una variable. Lea funciones de dos variables como un excursionista lee un mapa, tome derivadas parciales, siga el gradiente cuesta arriba, descubra el descenso del gradiente (el algoritmo que entrena la IA moderna), encuentre el mejor punto en una restricción con multiplicadores de Lagrange y calcule volúmenes con integrales dobles.`,
  prereq: "Cálculo: derivadas",
  chapters: [
    {
      title: "Paisajes",
      summary: "Funciones de dos variables.",
      lessons: [
        {
          id: 'contours',
          title: "Mapas de contorno",
          summary: "Leyendo un paisaje",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Altura como función",
              body: r`Una función de dos variables, $f(x, y)$, da un número para cada punto del plano, como la **altura** de un paisaje en cada posición del mapa. Los mapas de los excursionistas muestran la altura con **líneas de contorno**: curvas que unen puntos de igual altura. Aquí hay un paisaje con dos colinas. Arrastra el punto para leer la altura.`,
              widget: {
                ...MAP,
                params: { x: { min: -3, max: 3, step: 0.05, value: -0.2, slider: false }, y: { min: -3, max: 3, step: 0.05, value: 1.8, slider: false } },
                extra: ({ plot, s }) => [...contours(plot, s), ...peaks(plot, s)],
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet' }],
                readout: (p) => r`$f(${f2(p.x)}, ${f2(p.y)}) = ${f2(F(p.x, p.y))}$ $\;$ (contornos cada 0,25)`,
              },
              after: r`Cada línea de contorno es una **curva de nivel**: $f(x, y) = c$ para un valor $c$. Los dos triángulos marcan las cimas de las colinas: uno alto (altura 3) y otro más pequeño (altura 2).`,
            },
            {
              type: 'mcq',
              title: "¿Empinado o suave?",
              prompt: r`En un mapa de curvas de nivel, ¿qué significa que las curvas de nivel estén **muy juntas**?`,
              choices: [
                { t: "El terreno es empinado allí", ok: true },
                { t: "El suelo es plano allí.", why: "El terreno plano cambia de altura lentamente, por lo que las líneas están muy separadas." },
                { t: "es una colina", why: "Las cimas de las colinas se encuentran dentro de los circuitos cerrados más pequeños. Las líneas muy apretadas significan pendientes pronunciadas." },
              ],
              explain: r`Las líneas vecinas se diferencian por un escalón de altura fija. Si están muy juntos, la altura cambia mucho en una distancia corta: la pendiente es **empinada**. Las líneas muy espaciadas significan un terreno suave.`,
            },
            {
              type: 'numeric',
              title: "Un cuenco",
              prompt: r`La función $f(x, y) = x^2 + y^2$ es un cuenco. Su contorno en la altura 4 es el conjunto de puntos con $x^2 + y^2 = 4$. ¿Qué forma y tamaño tiene? Da su radio.`,
              answer: 2,
              wrong: [{ v: 4, why: r`$x^2 + y^2 = 4$ es un círculo de radio $\sqrt4$.` }, { v: 16, why: r`$x^2 + y^2 = r^2$ con $r^2 = 4$.` }],
              explain: r`$x^2 + y^2 = 4$ es un círculo de radio 2. Los contornos del cuenco son círculos de radio $\sqrt{c}$: en las alturas 1, 4, 9 los radios son 1, 2, 3, por lo que los círculos se **acercan** a medida que asciendes. A medida que avanzamos, el cuenco se vuelve más empinado.`,
            },
            {
              type: 'numeric',
              title: "Una silla de montar",
              prompt: r`La superficie $z = x^2 - y^2$ es una silla de montar. ¿Cuál es su altura en el punto $(2, 1)$?`,
              answer: 3,
              explain: r`$2^2 - 1^2 = 3$. A lo largo del eje $x$ se curva hacia arriba como un valle; a lo largo del eje $y$ se curva hacia abajo como una cresta. En el origen es llano pero ni máximo ni mínimo: un puerto de montaña.`,
            },
            {
              type: 'numeric',
              title: "Leyendo el gradiente",
              prompt: r`En un mapa, las curvas de nivel se dibujan cada 10 m de altura y están separadas 50 m (horizontalmente) en una ladera. ¿Cuál es la pendiente, en porcentaje?`,
              unit: '%',
              answer: 20,
              tol: 0.5,
              explain: r`$\frac{10}{50} = 0.2$: pendiente del 20%, empinada para ser carretera. Las curvas de nivel más cerradas significan un terreno más empinado.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un paso de montaña",
              body: r`En un mapa, dos colinas se encuentran una al lado de la otra. Entre ellas, las curvas de nivel forman una X: en un sentido el suelo sube (hacia cada colina), en el otro sentido desciende (hacia los valles a ambos lados).`,
              prompt: "¿Qué tipo de punto hay en el centro de la X?",
              choices: [
                { t: "Un punto de silla: un punto alto en una dirección y un punto bajo en otra", ok: true },
                { t: "Una colina", why: "Desde la cima de una colina, todas las direcciones descienden. Aquí suben dos direcciones." },
                { t: "Un fondo de valle", why: "Desde el fondo del valle todas las direcciones ascienden. Aquí bajan dos direcciones." },
              ],
              explain: r`Es un **punto de silla** (un paso de montaña): el punto más bajo de la cresta entre las colinas, pero el punto más alto del camino que cruza la cresta. El terreno allí es plano (gradiente cero) sin ser un pico ni un hoyo. La función $x^2 - y^2$ tiene una silla de montar en el origen y tiene la forma de la silla de un caballo.`,
            },
          ],
          recap: [
            r`Una función $f(x, y)$ se puede representar como un paisaje.`,
            r`Las curvas de nivel unen puntos de igual altura: $f(x, y) = c$.`,
            "Las curvas de nivel cerradas significan terreno empinado. Las curvas de nivel alejadas significan un terreno suave.",
          ],
        },
        {
          id: 'partials',
          title: "Derivadas parciales",
          summary: "Pendientes en una dirección",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Manteniendo una variable todavía",
              body: r`En una ladera, la pendiente depende de hacia dónde se mire. La **derivada parcial** $\dfrac{\partial f}{\partial x}$ es la pendiente si caminas en la dirección $x$, manteniendo $y$ fijo. Para calcularlo, diferencia con respecto a $x$ y trata a $y$ como una constante. Lo mismo ocurre con el $\dfrac{\partial f}{\partial y}$.

Por ejemplo, si $f(x, y) = x^2 y + 3y$:
$$\frac{\partial f}{\partial x} = 2xy, \qquad \frac{\partial f}{\partial y} = x^2 + 3$$`,
            },
            {
              type: 'numeric',
              title: "Evaluar un parcial",
              prompt: r`Para $f(x, y) = x^2 y + 3y$, ¿cuál es $\dfrac{\partial f}{\partial x}$ en el punto $(1, 2)$?`,
              hint: r`Trate a $y$ como un número fijo: $\frac{\partial}{\partial x}(x^2 y + 3y) = 2xy$. Luego ponga $x = 1$, $y = 2$.`,
              answer: 4,
              wrong: [{ v: 2, why: r`$\frac{\partial f}{\partial x} = 2xy = 2 \times 1 \times 2$.` }, { v: 8, why: r`Ese es $f(1, 2) = 1^2 \times 2 + 3 \times 2$. Necesitas el derivado $2xy$.` }],
              explain: r`$\dfrac{\partial f}{\partial x} = 2xy = 2(1)(2) = 4$. Caminando en la dirección $x$ desde $(1, 2)$, la altura aumenta a 4 unidades por paso unitario.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cortando el paisaje",
              body: r`Corta el paisaje de dos colinas a lo largo de la línea horizontal $y = y_0$. El corte es una curva ordinaria, $f(x, y_0)$, y su pendiente en $x_0$ es la derivada parcial $\frac{\partial f}{\partial x}$. Mueve el corte y el punto.`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 3, ymin: -0.3, ymax: 3.3, grid: 1, height: 280, axes: { xlabel: 'x', ylabel: "altura" },
                params: {
                  y0: { min: -2.5, max: 2.5, step: 0.05, value: 0.6, label: "corte en y₀", color: 'blue', format: (v) => v.toFixed(2) },
                  x0: { min: -2.8, max: 2.8, step: 0.05, value: 0, slider: false },
                },
                curves: [
                  { f: (x, p) => F(x, p.y0), color: 'blue', width: 3 },
                  { f: (x, p) => F(p.x0, p.y0) + grad(p.x0, p.y0)[0] * (x - p.x0), from: (p) => p.x0 - 0.8, to: (p) => p.x0 + 0.8, color: 'coral', width: 2 },
                ],
                points: [{ x: (p) => p.x0, y: (p) => F(p.x0, p.y0), drag: { x: 'x0' }, color: 'coral' }],
                readout: (p) => r`$\dfrac{\partial f}{\partial x}(${f2(p.x0)}, ${f2(p.y0)}) = ${f2(grad(p.x0, p.y0)[0])}$`,
              },
              after: r`Cada elección de $y_0$ ofrece una porción diferente, con sus propias vertientes. Una derivada parcial convierte un problema de dos variables en uno familiar de una variable, simplemente congelando la otra variable.`,
            },
            {
              type: 'numeric',
              title: "Parciales mixtos",
              prompt: r`Para $f(x, y) = x^2 y^3$, primero encuentre $\frac{\partial f}{\partial x}$, luego diferencie **ese** con respecto a $y$. ¿Cuál es el resultado en $(1, 1)$?`,
              hint: r`$\frac{\partial f}{\partial x} = 2x y^3$. Ahora trate a $x$ como fijo y diferencie $2xy^3$ con respecto a $y$.`,
              answer: 6,
              wrong: [{ v: 2, why: r`$\frac{\partial f}{\partial x} = 2xy^3$. Ahora diferencia con respecto a $y$: $6xy^2$.` }, { v: 3, why: r`Comience con $\frac{\partial f}{\partial x} = 2xy^3$, luego $\frac{\partial}{\partial y}$ da $2x \cdot 3y^2$.` }],
              explain: r`$\frac{\partial f}{\partial x} = 2xy^3$, luego $\frac{\partial}{\partial y}(2xy^3) = 6xy^2 = 6$ en $(1, 1)$. Haciéndolo al revés, $\frac{\partial f}{\partial y} = 3x^2y^2$ y luego $\frac{\partial}{\partial x}$ dan de nuevo $6xy^2$. Para funciones fluidas, el orden nunca importa (**teorema de Clairaut**).`,
            },
            {
              type: 'numeric',
              title: "Los pequeños cambios se suman",
              prompt: r`Para $f(x, y) = x^2y$ en $(2, 3)$, $f_x = 12$ y $f_y = 4$. Estima el cambio en $f$ si $x$ aumenta en 0,1 y $y$ disminuye en 0,2, utilizando $\Delta f \approx f_x\Delta x + f_y\Delta y$.`,
              answer: 0.4,
              tol: 0.001,
              explain: r`$12 \times 0.1 + 4 \times (-0.2) = 1.2 - 0.8 = 0.4$. El cambio exacto es $2.1^2 \times 2.8 - 12 = 0.348$: cerca, y la aproximación mejora para pasos más pequeños.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La otra direccion",
              prompt: r`Para $f(x, y) = x^3 + 5xy^2$, calcule $\dfrac{\partial f}{\partial y}$ en $(2, 1)$.`,
              answer: 20,
              wrong: [{ v: 17, why: r`Ese es $\frac{\partial f}{\partial x} = 3x^2 + 5y^2$. En cambio, diferenciarse con respecto a $y$.` }, { v: 10, why: r`Mantenga el factor constante $x$: $\frac{\partial}{\partial y}(5xy^2) = 10xy$.` }],
              explain: r`$x^3$ no tiene $y$, por lo que su parcial es 0. $\dfrac{\partial}{\partial y}(5xy^2) = 10xy$. En $(2, 1)$: $10 \times 2 \times 1 = 20$.`,
            },
          ],
          recap: [
            r`$\partial f/\partial x$: la pendiente en la dirección $x$, manteniendo fijo $y$.`,
            "Calcúlelo derivando normalmente y tratando las otras variables como constantes.",
            "Cada dirección puede tener una pendiente diferente.",
          ],
        },
      ],
    },
    {
      title: "Yendo cuesta arriba",
      summary: "Degradados y optimización.",
      lessons: [
        {
          id: 'gradient',
          title: "El gradiente",
          summary: "La dirección del ascenso más empinado.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una flecha apuntando cuesta arriba",
              body: r`Combina las derivadas parciales en un vector, el **gradiente**:
$$\nabla f = \left(\frac{\partial f}{\partial x},\ \frac{\partial f}{\partial y}\right)$$
Arrastra el punto y observe la flecha de degradado.`,
              widget: {
                ...MAP,
                params: { x: { min: -3, max: 3, step: 0.05, value: 0.2, slider: false }, y: { min: -3, max: 3, step: 0.05, value: -0.6, slider: false } },
                extra: ({ plot, p, s, arrow }) => {
                  const [gx, gy] = grad(p.x, p.y);
                  const k = 0.6;
                  return [...contours(plot, s), ...peaks(plot, s), arrow(plot.X(p.x), plot.Y(p.y), plot.X(p.x + k * gx), plot.Y(p.y + k * gy), { color: 'var(--violet)', width: 4, head: 13 })];
                },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet' }],
                readout: (p) => {
                  const [gx, gy] = grad(p.x, p.y);
                  return r`$\nabla f = (${f2(gx)}, ${f2(gy)})$, $\;|\nabla f| = ${f2(Math.hypot(gx, gy))}$`;
                },
              },
              after: r`La pendiente siempre apunta en la dirección del **ascenso más empinado**, hacia arriba de la colina y **perpendicular a las curvas de nivel**. Su longitud es la pendiente. En la cima de una colina (o cualquier punto plano) se reduce a cero.`,
            },
            {
              type: 'mcq',
              title: "A lo largo de un contorno",
              prompt: r`Caminas exactamente a lo largo de una línea de contorno. ¿Qué tan rápido está cambiando tu altura?`,
              cols: 2,
              choices: [
                { t: "En absoluto", ok: true },
                { t: "Lo más rápido posible", why: "Esa es la dirección del gradiente, perpendicular al contorno." },
                { t: "Depende de la colina", why: "Un contorno une puntos de igual altura, por lo que caminar a lo largo de él nunca cambia tu altura." },
              ],
              explain: r`Un contorno une puntos de igual altura, por lo que caminar a lo largo de él mantiene constante $f$. Es por eso que el gradiente (la dirección del cambio más rápido) es perpendicular a los contornos: es la dirección "más alejada" de no cambiar en absoluto.`,
            },
            {
              type: 'numeric',
              title: "Caminando en diagonal",
              body: r`La pendiente en la dirección de un vector unitario $\mathbf{u}$ es la **derivada direccional** $\nabla f \cdot \mathbf{u}$.`,
              prompt: r`Si $\nabla f = (3, 4)$, ¿cuál es la pendiente que recorre en la dirección diagonal $\mathbf{u} = \left(\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right)$? (2 decimales.)`,
              hint: r`Producto escalar: $(3, 4) \cdot \left(\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right) = \frac{3}{\sqrt2} + \frac{4}{\sqrt2}$.`,
              answer: 7 / Math.SQRT2,
              tol: 0.01,
              wrong: [{ v: 7, why: r`Dividir por $\sqrt2$: el producto escalar es $\frac{3}{\sqrt2} + \frac{4}{\sqrt2}$.` }, { v: 5, why: r`5 es la pendiente más pronunciada, en la propia dirección de la pendiente. La diagonal es una dirección ligeramente diferente.` }],
              explain: r`$\nabla f \cdot \mathbf{u} = \frac{3 + 4}{\sqrt2} \approx 4.95$, justo por debajo del máximo de 5. En general, $\nabla f \cdot \mathbf{u} = |\nabla f| \cos\theta$, mayor cuando $\mathbf{u}$ apunta a lo largo del gradiente ($\theta = 0$) y cero a lo largo de un contorno ($\theta = 90°$).`,
            },
            {
              type: 'numeric',
              title: "Subida más empinada",
              prompt: r`Para $f(x, y) = x^2 + y^2$, el gradiente en $(3, 4)$ es $(6, 8)$. ¿Cuál es el ritmo de ascenso más pronunciado allí (la longitud de la pendiente)?`,
              answer: 10,
              wrong: [{ v: 14, why: r`La longitud de un vector no es la suma de sus partes: $\sqrt{6^2 + 8^2}$.` }],
              explain: r`$\sqrt{6^2 + 8^2} = 10$. El gradiente apunta directamente desde el origen, perpendicular a los contornos circulares, y su longitud da la pendiente en esa dirección más pronunciada.`,
            },
            {
              type: 'numeric',
              title: "Una colina torcida",
              prompt: r`Para $f(x, y) = x^2 y$, encuentre la pendiente en $(1, 2)$, luego su longitud: la pendiente más pronunciada allí. (2 decimales.)`,
              hint: r`$\nabla f = (2xy,\ x^2)$, que es $(4, 1)$ en $(1, 2)$. Su longitud es $\sqrt{4^2 + 1^2}$.`,
              answer: Math.sqrt(17),
              tol: 0.01,
              wrong: [{ v: 5, tol: 0.01, why: r`Consulta los parciales: $\frac{\partial f}{\partial x} = 2xy = 4$ y $\frac{\partial f}{\partial y} = x^2 = 1$.` }],
              explain: r`$\nabla f = (2xy,\ x^2) = (4, 1)$, con longitud $\sqrt{17} \approx 4.12$. Apunta principalmente en la dirección $x$: en este punto la superficie es cuatro veces más empinada a lo largo de $x$ que a lo largo de $y$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pendiente",
              prompt: r`En algún momento, $\dfrac{\partial f}{\partial x} = 3$ y $\dfrac{\partial f}{\partial y} = 4$. ¿Cuál es la pendiente más pronunciada disponible allí?`,
              hint: r`La pendiente más pronunciada es la longitud de la pendiente $(3, 4)$: $\sqrt{3^2 + 4^2}$.`,
              answer: 5,
              wrong: [{ v: 7, why: r`El gradiente es el vector $(3, 4)$: su longitud es $\sqrt{3^2 + 4^2}$, no $3 + 4$.` }, { v: 4, why: r`Caminar exclusivamente en $y$ da 4, pero una dirección diagonal funciona mejor: $|\nabla f| = \sqrt{9 + 16}$.` }],
              explain: r`La pendiente más pronunciada es la longitud del gradiente: $\sqrt{3^2 + 4^2} = 5$. Caminar en la dirección $(3, 4)/5$ sube a 5 unidades por paso, más rápido que cualquier dirección del eje por sí sola.`,
            },
          ],
          recap: [
            r`$\nabla f = (\partial f/\partial x, \partial f/\partial y)$ apunta en la dirección del ascenso más pronunciado.`,
            "El gradiente es perpendicular a las curvas de nivel.",
            r`Su longitud $|\nabla f|$ es la pendiente más pronunciada. En los picos es cero.`,
          ],
        },
        {
          id: 'descent',
          title: "Ascenso y descenso de gradiente",
          summary: "Cómo aprenden las máquinas",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Subiendo en la niebla",
              body: r`Imagínese subiendo una colina en medio de una espesa niebla. No puedes ver la cumbre, pero puedes sentir la pendiente bajo tus pies. Una buena estrategia: dar un paso en la dirección más empinada cuesta arriba y luego repetir. Eso es **ascenso en gradiente**:
$$\mathbf{x}_{\text{nuevo}} = \mathbf{x} + \eta\,\nabla f(\mathbf{x})$$
donde $\eta$ (eta), el **tamaño del paso** o la **tasa de aprendizaje**, establece el tamaño de cada paso. Dar un paso en dirección opuesta, $-\nabla f$, es **descenso en gradiente**, que se utiliza para encontrar mínimos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Qué cumbre?",
              prompt: r`El camino muestra 60 escalones de ascenso en gradiente desde el punto de partida. Arrastra el inicio a un lugar desde el cual el escalador llegue a la colina **más alta** (altura 3).`,
              widget: {
                ...MAP,
                params: { x: { min: -3, max: 3, step: 0.1, value: -2, slider: false }, y: { min: -3, max: 3, step: 0.1, value: -2, slider: false } },
                extra: ({ plot, p, s }) => {
                  const pts = ascent(p.x, p.y, 0.3, 60);
                  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('');
                  const end = pts[pts.length - 1];
                  return [...contours(plot, s), ...peaks(plot, s), s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }), ...pts.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 2.5, class: 'fl-violet' })), s('circle', { cx: plot.X(end[0]), cy: plot.Y(end[1]), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 })];
                },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'blue' }],
                readout: (p) => {
                  const pts = ascent(p.x, p.y, 0.3, 60), [ex, ey] = pts[pts.length - 1];
                  return r`termina en $(${f2(ex)}, ${f2(ey)})$, altura $${f2(F(ex, ey))}$`;
                },
                goal: (p) => { const pts = ascent(p.x, p.y, 0.3, 60), [ex, ey] = pts[pts.length - 1]; return Math.hypot(ex - 1, ey - 0.6) < 0.1; },
                hint: "Comience en las laderas de la colina más grande, hacia arriba y hacia la derecha.",
                solution: { x: 0.5, y: 2 },
              },
              explain: r`El ascenso en gradiente sube hasta el pico **más cercano**, que puede no ser el más alto. Comenzar cerca de la pequeña colina te atrapa en su cima: un **máximo local**. El lugar donde empiezas decide dónde terminas.`,
            },
            {
              type: 'numeric',
              title: "Un paso a mano",
              prompt: r`Utiliza un paso de gradiente **descenso** en $f(x, y) = x^2 + y^2$ desde $(1, 2)$ con un tamaño de paso $\eta = 0.1$. El gradiente es $(2x, 2y)$. ¿Cuál es la coordenada $y$ del nuevo punto?`,
              hint: r`Pasos de descenso en contra de la pendiente: nuevo punto $= (1, 2) - 0.1 \times (2, 4)$.`,
              answer: 1.6,
              tol: 0.001,
              wrong: [{ v: 2.4, tol: 0.001, why: r`El descenso va **contra** la pendiente: $y - \eta \cdot 2y$.` }, { v: 1.8, tol: 0.001, why: r`El componente $y$ del gradiente es $2y = 4$, por lo que el paso es $0.1 \times 4 = 0.4$.` }],
              explain: r`$\nabla f(1, 2) = (2, 4)$, entonces el nuevo punto es $(1, 2) - 0.1(2, 4) = (0.8, 1.6)$. Cada paso multiplica ambas coordenadas por $0.8$, deslizándose hacia abajo hasta el fondo del recipiente en el origen.`,
            },
            {
              type: 'mcq',
              title: "Un paso demasiado grande",
              prompt: r`¿Qué puede salir mal si el tamaño del paso $\eta$ es demasiado grande?`,
              choices: [
                { t: "Los escalones sobrepasan el pico y pueden rebotar o salir volando.", ok: true },
                { t: "Nada: los pasos más grandes siempre llegan más rápido", why: "Unos escalones enormes saltan más allá de la cima y posiblemente aterricen en un lugar peor." },
                { t: "El gradiente se vuelve cero", why: "El gradiente depende del paisaje, no del tamaño del paso." },
              ],
              explain: r`Un paso demasiado pequeño avanza lentamente. Un paso demasiado grande se sobrepasa, oscila o diverge. Elegir la tasa de aprendizaje es una de las artes clásicas del aprendizaje automático.`,
            },
            {
              type: 'numeric',
              title: "Tres pasos hacia abajo",
              prompt: r`Descenso de gradiente en $f(x) = x^2$ con tasa de aprendizaje de 0,25 actualizaciones $x \to x - 0.25 \times 2x = 0.5x$. A partir de $x = 8$, ¿dónde estás después de 3 pasos?`,
              answer: 1,
              explain: r`$8 \to 4 \to 2 \to 1$: cada paso reduce a la mitad la distancia al mínimo. Con una tasa de aprendizaje de 0,5, llegarías exactamente a 0 en un solo paso; por encima de 1, los pasos se sobrepasarían y crecerían.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Entrenando una red neuronal",
              prompt: r`Una red neuronal tiene millones de números ajustables (pesos). El entrenamiento mide qué tan equivocadas son sus predicciones con una función de "pérdida". ¿Cómo lo entrena el descenso de gradiente?`,
              choices: [
                { t: "Calcula el gradiente de pérdida con respecto a cada peso y los empuja a todos un poco cuesta abajo, una y otra vez.", ok: true },
                { t: "Prueba todas las combinaciones posibles de pesos.", why: "Con millones de pesos, existen infinitas combinaciones. En cambio, los degradados señalan el camino." },
                { t: "Ajusta un peso a la vez hasta que quede perfecto.", why: "Todos los pesos se actualizan juntos, utilizando el vector de gradiente completo." },
              ],
              explain: r`La pérdida es un "paisaje" sobre millones de dimensiones en lugar de dos, pero la idea es idéntica: calcular el gradiente (de manera eficiente, usando un algoritmo llamado **propagación hacia atrás**) y avanzar cuesta abajo. Repetido miles de millones de veces, así es como aprenden los sistemas modernos de IA.`,
            },
          ],
          recap: [
            r`Ascenso en pendiente: $\mathbf{x} \leftarrow \mathbf{x} + \eta\nabla f$. Descent utiliza $-\nabla f$.`,
            "Encuentra el pico (o valle) más cercano, que puede ser solo local.",
            "El tamaño del paso importa. El descenso de gradientes es la forma en que se entrenan las redes neuronales.",
          ],
        },
      ],
    },
    {
      title: "Restricciones y volúmenes",
      summary: "Multiplicadores de Lagrange e integrales dobles.",
      lessons: [
        {
          id: 'lagrange',
          title: "Multiplicadores de Lagrange",
          summary: "El mejor punto en un camino.",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Cercar un campo",
              prompt: "Tienes 40 m de valla para encerrar un rectángulo. ¿Qué forma encierra la mayor área?",
              choices: [
                { t: "Un cuadrado de 10 m × 10 m", ok: true },
                { t: "Una tira larga y delgada de 19 m × 1 m", why: "Su superficie es de sólo 19 m², mucho menos que la de un cuadrado." },
                { t: "Todos los rectángulos con perímetro de 40 m tienen la misma área.", why: r`Compara $10 \times 10 = 100$ con $15 \times 5 = 75$.` },
              ],
              explain: r`La plaza da 100 m²; un rectángulo $15 \times 5$ de sólo 75 m². Este es un problema **restringido**: maximiza el área $xy$, pero sólo sobre rectángulos cuyo perímetro sea fijo. El cálculo con restricciones tiene una hermosa respuesta geométrica.`,
            },
            {
              type: 'explain',
              title: "El punto más alto de un camino.",
              body: r`Imagina una colina (la función $f$) atravesada por un sendero (la restricción $g(x, y) = c$). Caminando por el camino se sube y se baja. En el **punto más alto del camino**, el camino debe tocar apenas una curva de nivel sin cruzarla: si se cruza, puedes seguir subiendo por el camino.

Entonces, en el mejor punto, el camino y el contorno son **tangentes**.`,
            },
            {
              type: 'interactive',
              title: "Toca el contorno",
              body: r`Maximice $f(x, y) = xy$ (contornos grises) a lo largo de la línea $x + y = 10$ (azul). Desliza el punto a lo largo de la línea. Encuentra el lugar donde $f$ es más grande y observe el contorno allí.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 11, ymin: -0.5, ymax: 11, grid: false, maxWidth: 440, axes: { xlabel: 'x', ylabel: 'y', xticks: 2, yticks: 2 },
                params: { t: { min: 0.5, max: 9.5, step: 0.05, value: 2, slider: false } },
                curves: [
                  ...[4, 9, 16, 25, 36, 49].map((c) => ({ f: (x) => c / x, from: c / 11, to: 11, color: c === 25 ? 'amber' : 'muted', width: c === 25 ? 2.5 : 1.2 })),
                  { f: (x) => 10 - x, from: 0, to: 10, color: 'blue', width: 3 },
                ],
                points: [{ x: (p) => p.t, y: (p) => 10 - p.t, drag: { key: 't', fn: (x, y) => ({ t: Math.round(Math.max(0.5, Math.min(9.5, (x - y + 10) / 2)) * 20) / 20 }) }, color: 'coral' }],
                extra: ({ plot, p, arrow }) => { const x = p.t, y = 10 - p.t, k = 0.25; return [arrow(plot.X(x), plot.Y(y), plot.X(x + k * y), plot.Y(y + k * x), { color: 'var(--coral)', width: 3, head: 10 })]; },
                readout: (p) => r`En $(${f2(p.t)}, ${f2(10 - p.t)})$: $f = ${f2(p.t * (10 - p.t))}$ · la flecha coralina es $\nabla f$`,
                goal: (p) => Math.abs(p.t - 5) < 0.03,
                hint: "Deslice hasta que la flecha del degradado de coral quede perpendicular a la línea azul.",
                solution: { t: 5 },
              },
              explain: r`El máximo está en $(5, 5)$, con $f = 25$: el cuadrado nuevamente. Allí, el contorno ámbar $xy = 25$ apenas toca la línea y la flecha de degradado es **perpendicular** a la línea. En cualquier otro lugar, la flecha se inclina a lo largo de la línea, señalando el camino hacia un valor más alto.`,
            },
            {
              type: 'explain',
              title: "La condición de Lagrange",
              body: r`El gradiente $\nabla f$ es perpendicular a los contornos de $f$ y $\nabla g$ es perpendicular a la curva de restricción. En el mejor punto, las dos curvas son tangentes, por lo que los gradientes son **paralelos**:

::: key
$$\nabla f = \lambda \nabla g, \qquad g(x, y) = c.$$
:::

El número $\lambda$ es un **multiplicador de Lagrange** (Joseph-Louis Lagrange, 1788). Para $f = xy$, $g = x + y$: $(y, x) = \lambda(1, 1)$ fuerza a $x = y$ y $x + y = 10$ da a $(5, 5)$. Como beneficio adicional, $\lambda$ mide cuánto mejora el mejor valor si la restricción se relaja un poco, como los precios sombra del curso de Programación lineal.`,
            },
            { /*anim:multivariable*/
              type: 'explain',
              kicker: "Explora",
              title: "Viendo los gradientes alinearse",
              body: r`Un caminante avanza por el sendero $x + y = 10$ (azul), a través del paisaje $f(x, y) = xy$. En cada punto dibujamos el gradiente {coral: de $f$}, $\nabla f = (y, x)$ y el gradiente {blue: de la ecuación del camino}, $\nabla g = (1, 1)$, junto con el {tinta:contorno de $f$} a través del andador.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 11, ymin: -0.5, ymax: 11, grid: true, maxWidth: 380, clipExtra: true,
                animate: { param: 't', speed: 0.5, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const x = 5 - 4 * Math.cos(p.t), y = 10 - x, c = x * y, els = [];
                  const arrow = (x0, y0, dx, dy, col) => { const X1 = plot.X(x0 + dx), Y1 = plot.Y(y0 + dy), a = Math.atan2(Y1 - plot.Y(y0), X1 - plot.X(x0)); return s('path', { d: `M${plot.X(x0)} ${plot.Y(y0)}L${X1} ${Y1}M${X1 - 10 * Math.cos(a - 0.4)} ${Y1 - 10 * Math.sin(a - 0.4)}L${X1} ${Y1}L${X1 - 10 * Math.cos(a + 0.4)} ${Y1 - 10 * Math.sin(a + 0.4)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); };
                  const hyp = [];
                  for (let i = 0; i <= 80; i++) { const xx = c / 11 + ((11 - c / 11) * i) / 80; hyp.push(`${i ? 'L' : 'M'}${plot.X(xx).toFixed(1)} ${plot.Y(c / xx).toFixed(1)}`); }
                  els.push(s('path', { d: hyp.join(''), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
                  els.push(s('line', { x1: plot.X(-0.5), y1: plot.Y(10.5), x2: plot.X(10.5), y2: plot.Y(-0.5), stroke: 'var(--blue)', 'stroke-width': 3 }));
                  const gl = Math.hypot(y, x), sc = 2.6 / gl;
                  els.push(arrow(x, y, y * sc, x * sc, 'coral'));
                  els.push(arrow(x, y, 1.6 / Math.SQRT2, 1.6 / Math.SQRT2, 'blue'));
                  els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 6, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => { const x = 5 - 4 * Math.cos(p.t), y = 10 - x, ang = Math.abs(Math.atan2(x, y) - Math.PI / 4) * 180 / Math.PI; return `$(${fix(x, 2)}, ${fix(y, 2)})$ · $f = ${fix(x * y, 2)}$ · ángulo entre los gradientes ${fix(ang, 0)}°`; },
              },
              after: r`Lejos del mejor punto, la flecha de coral se inclina a lo largo del camino: caminar en esa dirección todavía sube, por lo que $f$ aún puede crecer. Sólo en $(5, 5)$, donde $f = 25$, los dos gradientes apuntan en la misma dirección. Allí el contorno simplemente toca el camino en lugar de cruzarlo, y $\nabla f = \lambda \nabla g$ con $\lambda = 5$: esa es la condición de Lagrange, vista sucediendo.`,
            },
            {
              type: 'numeric',
              title: "En un circulo",
              prompt: r`Encuentra el valor más grande de $x + y$ en el círculo $x^2 + y^2 = 2$. (Lagrange: $(1, 1) = \lambda(2x, 2y)$.)`,
              answer: 2,
              wrong: [{ v: Math.SQRT2, tol: 0.01, why: r`Ese es el radio del círculo. El mejor punto es $(1, 1)$, donde $x + y = 2$.` }, { v: 4, why: r`Comprueba que el punto esté en el círculo: $(2, 2)$ tiene $x^2 + y^2 = 8$.` }],
              hint: r`La condición da $x = y$. Sustituir por $x^2 + y^2 = 2$.`,
              explain: r`$1 = 2\lambda x$ y $1 = 2\lambda y$ fuerzan a $x = y$; entonces $2x^2 = 2$ da $x = y = 1$ y $x + y = 2$. Geométricamente, la línea $x + y = 2$ apenas toca el círculo y el gradiente $(1, 1)$ apunta directamente desde el centro.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "A lo largo del río",
              prompt: r`Un agricultor cerca un campo rectangular al lado de un río recto, necesitando cercar solo en 3 lados: dos de longitud $x$ y uno de longitud $y$, con $2x + y = 20$ m. ¿Cuál es la mayor superficie posible, en m²?`,
              unit: 'm²',
              answer: 50,
              wrong: [{ v: 25, why: r`Se trata de un cuadrado $5 \times 5$, que utiliza sólo 15 m de valla. El lado del río es libre, por lo que la mejor forma no es un cuadrado.` }, { v: 100, why: r`Verificar: $x = 5$, $y = 10$ usa $2(5) + 10 = 20$ m, lo que da 50 m².` }],
              hint: r`$\nabla(xy) = \lambda \nabla(2x + y)$ da $y = 2\lambda$ y $x = \lambda$, entonces $y = 2x$.`,
              explain: r`$(y, x) = \lambda(2, 1)$ da $y = 2x$. Con $2x + y = 20$: $x = 5$, $y = 10$, superficie 50 m². El lado a lo largo del río es dos veces más largo que cada uno de los demás: la orilla libre del río "cuenta" como un espejo y el campo es la mitad de un cuadrado de 10 × 10 reflejado en él.`,
            },
          ],
          recap: [
            "En un máximo restringido, la curva de restricción es tangente a un contorno de f.",
            r`Condición de Lagrange: $\nabla f = \lambda \nabla g$ junto con $g = c$.`,
            "El multiplicador λ mide qué tan sensible es el mejor valor a la restricción.",
          ],
        },
        {
          id: 'double',
          title: "Integrales dobles",
          summary: "Volumen bajo una superficie",
          icon: 'grip',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Un techo plano",
              prompt: r`Un techo plano a una altura $f(x, y) = 3$ m cubre una habitación rectangular de 2 m por 4 m. ¿Qué volumen hay debajo?`,
              unit: 'm³',
              answer: 24,
              wrong: [{ v: 8, why: "Esa es el área del piso. Multiplica por la altura." }],
              explain: r`Volumen = altura × área = $3 \times 8 = 24$ m³. Cuando la altura varía de un punto a otro, corte el piso en cuadrados pequeños, trate cada columna como una caja y súmelos.`,
            },
            {
              type: 'explain',
              title: "Agregar columnas",
              body: r`La **integral doble** de $f(x, y)$ sobre una región $R$ es el volumen bajo la superficie:
$$\iint_R f(x, y)\,dA = \lim \sum f(x_i, y_j)\,\Delta A.$$
Es la versión bidimensional de una suma de Riemann: una cuadrícula de columnas delgadas en lugar de tiras delgadas. Además de los volúmenes, las integrales dobles calculan la masa total a partir de una densidad, la precipitación total a partir de un mapa de precipitaciones y las probabilidades a partir de una distribución conjunta.`,
            },
            {
              type: 'interactive',
              title: "Cuadrícula de columnas",
              body: r`La superficie $f(x, y) = x^2 + y^2$ sobre el cuadrado unitario, vista desde arriba: las celdas más oscuras son columnas más altas, cada una usando la altura en su centro. El volumen exacto es $\frac23$. Refine la cuadrícula hasta que la estimación esté dentro de **0,001**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.08, xmax: 1.08, ymin: -0.08, ymax: 1.08, grid: false, maxWidth: 380, axes: { xlabel: 'x', ylabel: 'y', xticks: 0.5, yticks: 0.5 },
                params: { n: { min: 1, max: 20, step: 1, value: 3, label: "tamaño de cuadrícula", color: 'violet', format: (v) => `${v} × ${v}` } },
                extra: ({ plot, p, s }) => {
                  const els = [], w = 1 / p.n;
                  for (let i = 0; i < p.n; i++) for (let j = 0; j < p.n; j++) {
                    const x = (i + 0.5) * w, y = (j + 0.5) * w, h = x * x + y * y;
                    els.push(s('rect', { x: plot.X(i * w), y: plot.Y((j + 1) * w), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(w), class: 'fl-violet', opacity: 0.1 + 0.45 * h, stroke: 'var(--card)', 'stroke-width': p.n > 12 ? 0.5 : 1 }));
                  }
                  return els;
                },
                readout: (p) => r`Estimar $${midSum(p.n).toFixed(5)}$ · exacto $0.66667$ · error $${(2 / 3 - midSum(p.n)).toFixed(5)}$`,
                goal: (p) => Math.abs(2 / 3 - midSum(p.n)) < 0.001,
                hint: "El error aquí es 1/(6n²).",
                solution: { n: 13 },
              },
              explain: r`Usando la altura en el centro de cada celda (la **regla del punto medio**), el error es exactamente $\frac{1}{6n^2}$, por lo que una cuadrícula $13 \times 13$ (169 columnas) está dentro de 0,001. En tres o más dimensiones, las cuadrículas se vuelven costosas rápidamente, que es donde los métodos de Monte Carlo del curso de Métodos Numéricos toman el relevo.`,
            },
            {
              type: 'explain',
              title: "Una variable a la vez",
              body: r`Para calcular una integral doble exactamente, integra una variable a la vez, tratando la otra como una constante, como una derivada parcial:
$$\int_0^1 \!\! \int_0^1 (x^2 + y^2)\,dy\,dx = \int_0^1 \left[x^2 y + \tfrac{y^3}{3}\right]_0^1 dx = \int_0^1 \left(x^2 + \tfrac13\right)dx = \tfrac13 + \tfrac13 = \tfrac23.$$
**El teorema de Fubini** dice que el orden no importa: dividir el volumen en losas a lo largo de $x$ o a lo largo de $y$ da el mismo total.`,
            },
            {
              type: 'numeric',
              title: "Iterar",
              prompt: r`Calcula $\displaystyle\int_0^1 \!\! \int_0^2 xy\,dy\,dx$.`,
              answer: 1,
              wrong: [{ v: 2, why: r`$\int_0^2 y\,dy = 2$, luego $\int_0^1 2x\,dx = 1$.` }, { v: 0.5, why: r`La integral interna es $x \int_0^2 y\,dy = 2x$, no $\frac{x}{2}$.` }],
              hint: r`Interior: $\int_0^2 xy\,dy = x \cdot \frac{y^2}{2}\Big|_0^2 = 2x$.`,
              explain: r`Interior: $\int_0^2 xy\,dy = 2x$. Exterior: $\int_0^1 2x\,dx = 1$. Cuando la función se divide como $g(x)h(y)$ sobre un rectángulo, la integral doble es solo el producto $\int g \cdot \int h = \frac12 \times 2 = 1$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La integral gaussiana",
              body: r`La curva de campana $e^{-x^2}$ no tiene antiderivada elemental, sin embargo, una integral doble encuentra su área total. Cambiando a coordenadas polares, el volumen bajo $e^{-(x^2 + y^2)}$ en todo el plano es exactamente $\pi$. Pero ese volumen también es igual a $\left(\int_{-\infty}^{\infty} e^{-x^2}dx\right)^2$, porque la función se divide como $e^{-x^2} e^{-y^2}$.`,
              prompt: r`Entonces, ¿qué es $\displaystyle\int_{-\infty}^{\infty} e^{-x^2}\,dx$? (3 decimales).`,
              answer: Math.sqrt(Math.PI),
              tol: 0.001,
              wrong: [{ v: Math.PI, tol: 0.001, why: r`$\pi$ es el **cuadrado** de la integral. Saca la raíz cuadrada.` }, { v: Math.PI / 2, tol: 0.001, why: r`La integral al cuadrado es $\pi$, por lo que la integral es $\sqrt\pi$.` }],
              explain: r`La integral es $\sqrt{\pi} \approx 1.772$. Subir una dimensión hizo fácil una integral unidimensional imposible. Este resultado es el motivo por el cual $\sqrt{2\pi}$ aparece en la fórmula de la distribución normal, la curva más importante en estadística.`,
            },
          ],
          recap: [
            r`$\iint_R f\,dA$ es el volumen bajo $f$: el límite de sumas de columnas delgadas.`,
            "Calcúlelo como una integral iterada, una variable a la vez; el orden no importa (Fubini).",
            r`Una integral doble en coordenadas polares da $\int e^{-x^2}dx = \sqrt\pi$.`,
          ],
        },
        {
          id: 'second-derivative',
          title: "Máximos, mínimos y puntos de silla",
          summary: "La prueba de la segunda derivada",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Lo plano no es suficiente",
              body: r`En una cima, un foso o un puerto de montaña (una **silla**), la pendiente es cero: la superficie es momentáneamente plana. Para diferenciarlos, mira las segundas derivadas y calcula
$$D = f_{xx}\,f_{yy} - f_{xy}^2.$$
- $D > 0$ y $f_{xx} > 0$: un **mínimo** (curvándose hacia arriba en todas las direcciones);
- $D > 0$ y $f_{xx} < 0$: un **máximo**;
- $D < 0$: una **silla** (arriba en algunas direcciones, abajo en otras);
- $D = 0$: la prueba no puede decidir.`,
            },
            {
              type: 'numeric',
              title: "Un cuenco",
              prompt: r`Para $f(x, y) = x^2 + 3y^2$, calcule $D$ en el origen.`,
              answer: 12,
              explain: r`$f_{xx} = 2$, $f_{yy} = 6$, $f_{xy} = 0$, entonces $D = 12 > 0$ con $f_{xx} > 0$: un mínimo, como sugiere la forma del cuenco.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Del cuenco a la silla",
              prompt: r`Se muestran los contornos de $f(x, y) = x^2 + a\,xy + y^2$ (verde azulado para valores positivos, coral para negativos). Aumenta $a$ y encuentra el valor en el que el origen **deja de ser mínimo**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2, xmax: 2, ymin: -2, ymax: 2, grid: false, maxWidth: 360, axes: { xticks: 1, yticks: 1 },
                params: { a: { min: 0, max: 4, step: 0.01, value: 1, label: 'a', color: 'violet', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => { const l1 = 1 + p.a / 2, l2 = 1 - p.a / 2, out = [], c = Math.SQRT1_2, rot = (u, v) => [c * (u - v), c * (u + v)], path = (pts, col) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: col, 'stroke-width': 2 }); for (const lev of [0.25, 0.75, 1.5, 2.5]) { if (l2 > 1e-3) { const pts = []; for (let i = 0; i <= 120; i++) { const t = (2 * Math.PI * i) / 120; pts.push(rot(Math.sqrt(lev / l1) * Math.cos(t), Math.sqrt(lev / l2) * Math.sin(t))); } out.push(path(pts, 'var(--teal)')); } else if (l2 < -1e-3) { for (const sg of [1, -1]) { const pts = [], pts2 = []; for (let i = -60; i <= 60; i++) { const t = i / 20; pts.push(rot(sg * Math.sqrt(lev / l1) * Math.cosh(t), Math.sqrt(lev / -l2) * Math.sinh(t))); pts2.push(rot(Math.sqrt(lev / l1) * Math.sinh(t), sg * Math.sqrt(lev / -l2) * Math.cosh(t))); } out.push(path(pts, 'var(--teal)'), path(pts2, 'var(--coral)')); } } } return out; },
                readout: (p) => { const D = 4 - p.a * p.a; return `f_xx = 2, f_yy = 2, f_xy = ${p.a.toFixed(2)} · D = **${D.toFixed(2)}** · ${D > 1e-6 ? "mínimo (elipses cerradas)" : D < -1e-6 ? "silla de montar (hipérbolas)" : "límite: la prueba falla"}`; },
                goal: (p) => Math.abs(p.a - 2) < 0.01,
                hint: r`$D = 2 \times 2 - a^2$. ¿Cuándo llega a cero?`,
                solution: { a: 2 },
              },
              explain: r`$D = 4 - a^2$ llega a cero en $a = 2$, donde $f = (x + y)^2$: un fondo de valle que es plano a lo largo de la línea $y = -x$. Más allá de $a = 2$, $f$ es negativo a lo largo de esa línea y positivo a lo largo de ella: las elipses se han convertido en hipérbolas alrededor de una silla de montar.`,
            },
            {
              type: 'mcq',
              title: "La silla de montar más sencilla.",
              prompt: r`¿Qué tipo de punto crítico tiene $f(x, y) = xy$ en el origen?`,
              choices: [
                { t: "una silla de montar", ok: true },
                { t: "un minimo", why: r`A lo largo de $y = -x$, $f = -x^2 < 0$, por lo que el origen no es el punto más bajo.` },
                { t: "un máximo", why: r`Junto a $y = x$, $f = x^2 > 0$.` },
              ],
              explain: r`$f_{xx} = f_{yy} = 0$ y $f_{xy} = 1$, entonces $D = -1 < 0$: una silla de montar. Es la misma superficie que $\frac12(u^2 - v^2)$, girada 45°: un Pringle.`,
            },
            {
              type: 'numeric',
              title: "Dos puntos críticos",
              prompt: r`$f(x, y) = x^3 - 3x + y^2$ tiene puntos críticos en $(1, 0)$ y $(-1, 0)$. Calcula $D$ en $(-1, 0)$.`,
              hint: r`$f_{xx} = 6x$, $f_{yy} = 2$, $f_{xy} = 0$. En $x = -1$: $D = (-6)(2) - 0^2$.`,
              answer: -12,
              explain: r`$f_{xx} = 6x = -6$, $f_{yy} = 2$, $f_{xy} = 0$, entonces $D = -12 < 0$: una silla de montar. En $(1, 0)$, $D = 12$ con $f_{xx} = 6 > 0$: mínimo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Clasificarlo",
              prompt: r`¿Qué tipo de punto crítico tiene $f(x, y) = 4 - x^2 - y^2 + xy$ en el origen?`,
              hint: r`$f_{xx} = -2$, $f_{yy} = -2$, $f_{xy} = 1$, entonces $D = 4 - 1 = 3 > 0$. Con $D > 0$, el signo de $f_{xx}$ indica el pico desde el hoyo.`,
              choices: [
                { t: "un máximo", ok: true },
                { t: "una silla de montar", why: r`$D = (-2)(-2) - 1^2 = 3 > 0$, entonces no es una silla de montar.` },
                { t: "un minimo", why: r`$D > 0$, pero $f_{xx} = -2 < 0$: la superficie se curva hacia abajo.` },
              ],
              explain: r`$f_{xx} = f_{yy} = -2$, $f_{xy} = 1$, entonces $D = 4 - 1 = 3 > 0$ y $f_{xx} < 0$: un **máximo** (altura 4). El término $xy$ inclina los contornos de la colina, pero no es lo suficientemente fuerte como para formar una silla de montar.`,
            },
          ],
          recap: [
            "Los puntos críticos tienen pendiente cero: máximos, mínimos o sillas de montar.",
            r`$D = f_{xx}f_{yy} - f_{xy}^2$: positivo significa máximo o mínimo (por el signo de $f_{xx}$), negativo significa silla.`,
            "Los contornos son bucles cerrados alrededor de los extremos y se cruzan como una X en las sillas de montar.",
          ],
        },
      ],
    },
  ],
};
