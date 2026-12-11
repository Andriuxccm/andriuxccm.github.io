import { fix } from '../lib/svg.js';
const r = String.raw;
const VALS = [[48, "Marca A", 'blue'], [52, "Marca B", 'coral']];
// study hours vs exam score
const SX = [1, 2, 3, 4, 5, 6, 7, 8], SY = [52, 55, 61, 62, 68, 71, 73, 79];
const sse = (m, b) => SX.reduce((t, x, i) => t + (SY[i] - m * x - b) ** 2, 0);

// Anscombe's quartet (1973): four data sets with the same summary statistics
const ANS_X = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
const ANS = [
  [ANS_X, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]],
  [ANS_X, [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74]],
  [ANS_X, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]],
  [[8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89]],
];
// blend two of the sets, then nudge the blend so its means, spreads and correlation match exactly
function anscombeAt(t) {
  const i = Math.floor(t) % 4, j = (i + 1) % 4, f = t - Math.floor(t), e = f < 0.55 ? 0 : (f - 0.55) / 0.45, w = e * e * (3 - 2 * e);
  const x = ANS[i][0].map((v, k) => v + (ANS[j][0][k] - v) * w), y = ANS[i][1].map((v, k) => v + (ANS[j][1][k] - v) * w);
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1)); };
  const z = (a) => { const m = mean(a), d = sd(a); return a.map((v) => (v - m) / d); };
  const zx = z(x), zy = z(y), c = zx.reduce((s, v, k) => s + v * zy[k], 0) / (x.length - 1);
  const perp = z(zy.map((v, k) => v - c * zx[k])), r = 0.8164;
  return [zx.map((v) => 9 + 3.3166 * v), zx.map((v, k) => 7.5 + 2.0316 * (r * v + Math.sqrt(1 - r * r) * perp[k]))];
}

export default {
  id: 'graphsread',
  subject: 'math',
  title: "Interpretación de gráficas",
  level: "Básico",
  cover: 'graphsread',
  tagline: "Detecte gráficos engañosos, lea escalas logarítmicas y diagramas de dispersión, y compare de manera justa con las tasas.",
  description: r`Los gráficos están por todas partes en las noticias y pueden engañar tan fácilmente como informar. Aprenda a verificar los ejes, a ver a través de pictogramas que exageran, a leer escalas logarítmicas, a notar ventanas de tiempo seleccionadas, a distinguir el riesgo relativo del riesgo absoluto, a ajustar las líneas de tendencia a los diagramas de dispersión, a comparar de manera justa usando tasas y a elegir el gráfico correcto para la pregunta.`,
  chapters: [
    {
      title: "Trucos del ojo",
      summary: "Ejes y áreas.",
      lessons: [
        {
          id: 'axes',
          title: "Comprobar el eje",
          summary: "Gráficos de barras truncados",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Dónde comienza el eje?",
              body: r`Dos marcas tienen el 48% y el 52% del mercado. Mueve el punto donde comienza el eje vertical y observe cómo **se ve** la diferencia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: 0, ymax: 1.12, grid: false, axes: false, height: 280,
                params: { b: { min: 0, max: 46, step: 1, value: 0, label: "El eje comienza en", color: 'violet', format: (v) => `${v}%` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('line', { x1: plot.X(0.3), x2: plot.X(3.7), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 2 })];
                  VALS.forEach(([v, name, c], i) => {
                    const hgt = (v - p.b) / (55 - p.b);
                    const x = 1.2 + i * 1.6;
                    els.push(s('rect', { x: plot.X(x - 0.45), y: plot.Y(hgt), width: plot.X(x + 0.45) - plot.X(x - 0.45), height: plot.Y(0) - plot.Y(hgt), rx: 6, class: `fl-${c}` }));
                    els.push(s('text', { x: plot.X(x), y: plot.Y(hgt) - 8, 'text-anchor': 'middle', class: 'lbl', text: `${v}%` }));
                    els.push(s('text', { x: plot.X(x), y: plot.Y(0) + 20, 'text-anchor': 'middle', class: 'lbl', text: name }));
                  });
                  els.push(s('text', { x: plot.X(0.3), y: plot.Y(0) + 20, class: 'tick', text: `${p.b}%` }));
                  return els;
                },
                readout: (p) => `La barra de la marca B parece **${((52 - p.b) / (48 - p.b)).toFixed(2)}×** tan alta como la de la marca A (la proporción real es 1,08×)`,
              },
              after: r`Comenzar el eje en 46% hace que la barra de la Marca B parezca **tres veces** más alta, aunque solo esté 4 puntos por delante. Un eje truncado no siempre es deshonesto (puede revelar pequeños cambios en, por ejemplo, la temperatura corporal), pero en un gráfico de barras, donde la barra **longitud** sugiere tamaño, induce a error. Comprueba siempre dónde comienza el eje.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto más grande?",
              prompt: r`El eje de un gráfico de barras comienza en 90. Una barra muestra 95 y otra 100. La segunda barra parece dos veces más alta que la primera. ¿En qué porcentaje 100 es realmente mayor que 95? (1 decimal).`,
              unit: '%',
              answer: (5 / 95) * 100,
              tol: 0.06,
              wrong: [{ v: 100, why: "Así se ve, porque el eje está truncado. Calcula (100 − 95) ÷ 95." }, { v: 5, why: r`La diferencia es de 5 puntos, pero como porcentaje de 95 es $\frac{5}{95}$.` }],
              explain: r`$\dfrac{100 - 95}{95} \approx 5.3\%$, ni cerca del "dos veces más alto" que sugiere el gráfico.`,
            },
            {
              type: 'mcq',
              title: "Los gráficos de líneas son diferentes",
              prompt: r`Un gráfico de líneas de la temperatura de un paciente tiene un eje vertical de 36 °C a 40 °C, y no comienza en cero. ¿Eso es engañoso?`,
              choices: [
                { t: "No: en un gráfico de líneas, la forma del cambio importa, y comenzar en 0 reduciría una fiebre peligrosa hasta convertirla en un movimiento invisible.", ok: true },
                { t: "Sí: cada eje debe comenzar en cero.", why: "Esa regla se aplica a los gráficos de barras, donde la longitud de la barra representa la cantidad. Los gráficos de líneas muestran cambios, por lo que hacer zoom puede ser honesto." },
              ],
              explain: r`Las barras codifican la cantidad por **longitud**, por lo que necesitan una línea de base cero. Las líneas codifican el cambio por **posición**, por lo que un eje ampliado puede estar bien, siempre que esté claramente etiquetado. La pregunta siempre es: ¿la impresión visual coincide con el tamaño real de la diferencia?`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto más grande parece?",
              prompt: r`Dos barras muestran 48% y 52%. Si el eje vertical comienza en 46%, las barras se dibujan con 2 y 6 unidades de altura. ¿Cuántas veces más alta parece la segunda barra?`,
              unit: '×',
              answer: 3,
              wrong: [{ v: 1.08, tol: 0.01, why: r`Ésa es la verdadera proporción. Las barras dibujadas miden 2 y 6 unidades de altura.` }],
              explain: r`$\frac{6}{2} = 3$ veces más alto, aunque 52 es sólo alrededor de un 8% más que 48. Un eje truncado puede convertir una pequeña diferencia en una aparentemente enorme.`,
            },
            {
              type: 'numeric',
              title: "¿Porcentaje o puntos porcentuales?",
              prompt: r`Una tasa de desempleo aumenta del 4% al 5%. Eso es un aumento de 1 punto porcentual. ¿En qué **porcentaje** ha aumentado la tasa?`,
              unit: '%',
              answer: 25,
              tol: 0.5,
              explain: r`$\frac{5 - 4}{4} = 25\%$. Ambas afirmaciones son ciertas, pero "el desempleo aumentó un 25%" suena mucho más alarmante que "aumentó 1 punto". Comprueba siempre cuál significa un titular.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dos ejes verticales",
              prompt: r`Un gráfico muestra que las ventas de helados (eje izquierdo) y los ataques de tiburones (eje derecho) aumentan y disminuyen juntos. Los dos ejes tienen diferentes escalas elegidas por el autor. ¿Cuál es el peligro?`,
              choices: [
                { t: "Al estirar cualquiera de los ejes, el autor puede hacer que dos series parezcan estrechamente vinculadas.", ok: true },
                { t: "Ninguno: dos ejes siempre son más informativos", why: "Los ejes duales permiten al autor elegir ambas escalas de forma independiente, por lo que se puede fabricar la superposición visual." },
                { t: "Demuestra que el helado provoca ataques de tiburones", why: "Ambos están impulsados por el clima estival. Y la superposición en el gráfico podría ajustarse de todos modos." },
              ],
              explain: r`Con ejes duales, la alineación visual es una elección editorial, así que trate el aparente "seguimiento" con sospecha. E incluso una correlación real aquí proviene de una causa común: el clima cálido atrae tanto a bañistas como a compradores de helados.`,
            },
          ],
          recap: [
            "En los gráficos de barras, las barras deben comenzar en cero.",
            "Los ejes truncados exageran las pequeñas diferencias.",
            "Lea siempre las etiquetas de los ejes antes de juzgar un gráfico.",
          ],
        },
        {
          id: 'area',
          title: "Imágenes engañosas",
          summary: "Cuando las áreas mienten",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Área de jueces de ojos",
              body: r`Cuando un gráfico utiliza **imágenes** o **círculos** para las cantidades, nuestros ojos juzgan su **área**, no su altura.

Escala una imagen por un factor $k$ en ambas direcciones y su área crece por $k^2$:
- dibújalo **2 veces** más alto (y ancho) y cubre $2^2 = 4$ veces el área,
- Dibújalo **3 veces** más alto y cubre $3^2 = 9$ veces el área.

Entonces, un dibujo dibujado 3 veces más alto *parece* 9 veces más grande, incluso si el número detrás es solo 3 veces más grande.

Honestamente, para mostrar una cantidad $n$ veces mayor, haga el **área** $n$ veces más grande. Eso significa escalar la altura y el ancho en $\sqrt n$, o simplemente dibujar copias $n$ del mismo ícono pequeño.`,
            },
            {
              type: 'mcq',
              title: "La bolsa de dinero más grande",
              prompt: r`Un gráfico muestra el gasto de un país como una imagen de una bolsa de dinero, y el de otro país (el doble) como la misma bolsa dibujada dos veces más alto **y** dos veces más ancho. ¿Cuánto más grande parece la segunda bolsa?`,
              choices: [
                { t: "Aproximadamente 4 veces más grande, porque su área es 4 veces mayor", ok: true },
                { t: "El doble de grande", why: "Duplicar la altura y el ancho cuadriplica el área, y nuestros ojos juzgan por el área." },
                { t: "Ocho veces más grande, siempre", why: "Dibujado en 2D parece 4 veces más grande por área. Si se dibuja como una bolsa en 3D, incluso podría sugerir 8 veces su volumen." },
              ],
              explain: r`Escalar una imagen en 2 en ambas direcciones hace que su área sea $2^2 = 4$ veces más grande, por lo que **parece** cuatro veces más grande. Si se dibuja para que parezca tridimensional, los espectadores pueden percibirlo como $2^3 = 8$ veces más grande. Los pictogramas honestos muestran "el doble" con **dos** imágenes iguales, o escalan el área, no la altura.`,
            },
            {
              type: 'mcq',
              title: "gráficos circulares 3D",
              prompt: r`Un gráfico circular 3D está inclinado para que las porciones del frente parezcan más grandes y las de la parte posterior parezcan más pequeñas. ¿Cuál es el efecto?`,
              choices: [
                { t: "Los cortes iguales parecen desiguales: la inclinación distorsiona los ángulos y áreas que comparamos", ok: true },
                { t: "Hace que el gráfico sea más preciso.", why: "La perspectiva cambia el tamaño aparente de los cortes, que es exactamente lo que el lector debe comparar." },
                { t: "Ningún efecto, porque los porcentajes están escritos en él.", why: "Si los lectores deben leer los números para entenderlos correctamente, la imagen los está engañando." },
              ],
              explain: r`La perspectiva encoge la parte trasera y agranda el frente, por lo que un corte del 25 % por delante puede parecer más grande que un corte del 30 % por detrás. Incluso los gráficos circulares planos son difíciles de comparar a simple vista; un gráfico de barras simple suele ser más claro.`,
            },
            {
              type: 'interactive',
              title: "Burbujas honestas",
              body: r`La ciudad B tiene **4 veces** la población de la ciudad A. El gráfico muestra cada una como un círculo. Establezca el tamaño del círculo de B para que el **área** muestre la proporción real.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: -0.2, ymax: 4.6, grid: false, axes: false, maxWidth: 480,
                params: { k: { min: 1, max: 4, step: 0.1, value: 4, label: "radio de B ÷ radio de A", color: 'coral', format: (v) => `${v.toFixed(1)}×` } },
                extra: ({ plot, p, s }) => { const u = plot.X(1) - plot.X(0), r0 = 0.55; return [s('circle', { cx: plot.X(1.5), cy: plot.Y(r0), r: r0 * u, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }), s('circle', { cx: plot.X(6), cy: plot.Y(r0 * p.k), r: r0 * p.k * u, class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2 }), s('text', { x: plot.X(1.5), y: plot.Y(r0) + 5, 'text-anchor': 'middle', class: 'lbl', text: 'A' }), s('text', { x: plot.X(6), y: plot.Y(r0 * p.k) + 5, 'text-anchor': 'middle', class: 'lbl', text: 'B' })]; },
                readout: (p) => `El círculo de B tiene **${(p.k * p.k).toFixed(1)}×** el área de A (proporción verdadera: 4×)`,
                goal: (p) => Math.abs(p.k - 2) < 1e-9,
                hint: "El área crece con el cuadrado del radio.",
                solution: { k: 2 },
              },
              explain: r`Un radio dos veces más grande da un área $2^2 = 4$ veces más grande: honesto. Escalar el radio en 4 (la opción tentadora) haría que B pareciera **16** veces más grande. Muchos gráficos de burbujas publicados cometen exactamente este error.`,
            },
            {
              type: 'numeric',
              title: "El factor mentira",
              prompt: r`Edward Tufte definió el **factor de mentira** como (tamaño del efecto mostrado en el gráfico) ÷ (tamaño del efecto en los datos). Un valor crece un 50%, pero su pictograma se amplía un 50% tanto en alto como en ancho. ¿Cuál es el factor mentira? (Compara el aumento del área con el aumento de los datos).`,
              answer: 1.25 / 0.5,
              tol: 0.01,
              wrong: [{ v: 1, why: "El área de la imagen crece 1,5 × 1,5 = 2,25, un aumento del 125%, no del 50%." }, { v: 2.25, tol: 0.01, why: "Compárese los aumentos: la superficie subió un 125% mientras que los datos subieron un 50%." }],
              explain: r`El área crece de 1 a $1.5^2 = 2.25$: un aumento del 125%, frente a un aumento real del 50%. Factor de mentira $= \frac{125\%}{50\%} = 2.5$. Tufte sugirió que cualquier valor fuera de 0,95-1,05 es engañoso.`,
            },
            {
              type: 'mcq',
              title: "Pictogramas honestos",
              prompt: r`Un gráfico muestra un país con el doble de producción de petróleo que otro. ¿Qué pictograma es honesto?`,
              choices: [
                { t: r`Dos cañones idénticos para uno, un cañón para el otro`, ok: true },
                { t: r`Un barril dibujado dos veces más alto y dos veces más ancho`, why: r`Ese barril tiene cuatro veces el área (y parece ocho veces el volumen).` },
                { t: r`Un cañón sólo el doble de ancho`, why: r`El área dos veces es honesta en principio, pero los lectores juzgan mal estas formas; Los iconos repetidos son más claros.` },
              ],
              explain: r`La repetición de íconos idénticos hace que el conteo sea obvio. Escalar un ícono en ambas direcciones cuadra el efecto visual, una de las formas más comunes en que los gráficos engañan.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dibújalo honestamente",
              prompt: r`Para mostrar un valor 9 veces mayor con un círculo, ¿cuántas veces debes escalar el **radio** del círculo?`,
              unit: '×',
              answer: 3,
              wrong: [{ v: 9, why: "Escalar el radio en 9 haría que el área fuera 81 veces más grande." }, { v: 81, why: "El área se expresa como radio al cuadrado. Quieres que el área, no el radio, sea 9×." }],
              explain: r`Área $\propto r^2$, por lo que 9× el área necesita $\sqrt9 = 3$× el radio. Se trata de nuevo de la ley del cuadrado y el cubo, esta vez engañando a la vista.`,
            },
          ],
          recap: [
            "Nuestros ojos juzgan las imágenes por área (o volumen), no por altura.",
            "Duplicar la altura y el ancho de una imagen hace que parezca 4 veces más grande.",
            "Escala círculos e imágenes por área para representar valores honestamente.",
          ],
        },
      ],
    },
    {
      title: "Escalas y contexto",
      summary: "Logaritmos, ventanas de tiempo y riesgo.",
      lessons: [
        {
          id: 'log',
          title: "Escalas logarítmicas",
          summary: "Pasos iguales, proporciones iguales",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dos visiones del crecimiento",
              body: r`Algo se duplica cada 3 días, comenzando en 10. Cambia entre un eje vertical ordinario (lineal) y uno **logarítmico**, donde cada línea de cuadrícula es 10 veces mayor que la anterior.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 36, ymin: 0, ymax: 1, grid: false, axes: false, height: 300, padL: 64,
                params: { log: { min: 0, max: 1, step: 1, value: 0, label: "eje vertical", color: 'violet', format: (v) => (v ? "logarítmico" : 'linear') } },
                extra: ({ plot, p, s }) => {
                  const f = (t) => 10 * 2 ** (t / 3);
                  const maxV = f(36);
                  const Y = (v) => (p.log ? Math.log10(v) / Math.log10(maxV * 1.2) : v / (maxV * 1.1));
                  const els = [];
                  const lines = p.log ? [10, 100, 1000, 10000] : [10000, 20000, 30000, 40000];
                  for (const v of lines) {
                    els.push(s('line', { x1: plot.X(0), x2: plot.X(36), y1: plot.Y(Y(v)), y2: plot.Y(Y(v)), stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                    els.push(s('text', { x: plot.X(0) - 8, y: plot.Y(Y(v)) + 5, class: 'tick', 'text-anchor': 'end', text: v.toLocaleString('es-ES') }));
                  }
                  let d = '';
                  for (let i = 0; i <= 144; i++) {
                    const t = i / 4;
                    d += `${i ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(Y(f(t))).toFixed(1)}`;
                  }
                  els.push(s('path', { d, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(36), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 2 }));
                  for (let t = 0; t <= 36; t += 6) els.push(s('text', { x: plot.X(t), y: plot.Y(0) + 20, class: 'tick', 'text-anchor': t === 36 ? 'end' : 'middle', text: t === 36 ? "36 días" : String(t) }));
                  return els;
                },
                readout: (p) => (p.log ? "En una escala logarítmica, la duplicación constante es una **línea recta**: cada paso igual hacia arriba significa multiplicar por el mismo factor." : "En una escala lineal, parece que no pasa nada durante semanas y luego explota."),
              },
              after: r`En un eje lineal, el crecimiento inicial es invisible y luego, de repente, vertical. En un eje logarítmico, el crecimiento exponencial es una línea recta y la **pendiente** muestra la tasa de crecimiento. Ambos son honestos, pero responden a preguntas diferentes: "¿cuántos?" versus "¿qué tan rápido se está multiplicando?".`,
            },
            {
              type: 'numeric',
              title: "Leer un eje logarítmico",
              prompt: r`En un eje logarítmico, las líneas de la cuadrícula van 1, 10, 100, 1000. Un punto se encuentra exactamente a medio camino entre las líneas 100 y 1000. ¿Qué valor representa? (Número entero más cercano).`,
              answer: Math.round(10 ** 2.5),
              tol: 1,
              wrong: [{ v: 550, why: r`La mitad en una escala logarítmica no es el promedio. Es $10^{2.5}$.` }, { v: 500, why: r`En un eje logarítmico, el punto medio entre 100 y 1000 es $\sqrt{100 \times 1000}$, no 500.` }],
              hint: r`En un eje logarítmico, distancias iguales significan **multiplicaciones** iguales. Pasar de 100 a 1000 se multiplica por 10. A mitad de camino se multiplica por el mismo factor dos veces: $100 \times k \times k = 1000$, entonces $k = \sqrt{10} \approx 3.16$.`,
              explain: r`A mitad de camino en términos logarítmicos está $10^{2.5} = \sqrt{100 \times 1000} \approx 316$. En una escala logarítmica, los puntos medios son medias **geométricas**. Interpretar erróneamente los ejes logarítmicos como lineales es un error común en la cobertura de noticias.`,
            },
            {
              type: 'interactive',
              title: "Encuentra 50 en un eje logarítmico",
              body: r`Este eje es logarítmico: 1, 10, 100, 1000 están igualmente espaciados. Desliza el marcador hasta el valor **50**.`,
              widget: {
                kind: 'graph', xmin: -0.1, xmax: 3.1, ymin: -1, ymax: 1, grid: false, axes: false, height: 140,
                params: { x: { min: 0, max: 3, step: 0.005, value: 1.5, label: "posición del marcador", color: 'coral', format: (v) => `${(10 ** v).toFixed(1)}` } },
                extra: ({ plot, p, s }) => { const els = [s('line', { x1: plot.X(0), x2: plot.X(3), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 2 })]; for (let dec = 0; dec < 3; dec++) for (let m = 1; m <= 10; m++) { const x = dec + Math.log10(m), major = m === 1 || m === 10; els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(0), y2: plot.Y(major ? 0.45 : 0.22), stroke: 'var(--ink-3)', 'stroke-width': major ? 2 : 1 })); if (m === 1) els.push(s('text', { x: plot.X(x), y: plot.Y(-0.35) + 6, 'text-anchor': 'middle', class: 'tick', text: String(10 ** dec) })); } els.push(s('text', { x: plot.X(3), y: plot.Y(-0.35) + 6, 'text-anchor': 'middle', class: 'tick', text: '1000' })); els.push(s('path', { d: `M${plot.X(p.x)} ${plot.Y(0.05)}l-8 -16h16Z`, class: 'fl-coral' })); return els; },
                readout: (p) => `marcador en **${(10 ** p.x).toFixed(1)}**, ${((p.x % 1) * 100).toFixed(0)}% del recorrido de su década`,
                goal: (p) => Math.abs(10 ** p.x - 50) < 1,
                hint: "Entre 10 y 100. A mitad de esa década son unos 32.",
                solution: { x: 1.699 },
              },
              explain: r`50 representa aproximadamente el **70%** del camino de 10 a 100, porque $\log_{10} 50 \approx 1.70$. Los pequeños ticks se agrupan hacia cada potencia de 10: en un eje logarítmico 2, 3, 4... no están espaciados uniformemente, pero las **proporciones** 1→2, 10→20, 100→200 parecen todas del mismo tamaño.`,
            },
            {
              type: 'numeric',
              title: "Duplicar el tiempo desde una pendiente",
              prompt: r`En un gráfico de escala logarítmica, una línea aumenta una década completa (×10) en 10 días. ¿Cuál es el tiempo de duplicación? ($\log_{10} 2 \approx 0.301$.)`,
              unit: "dias",
              answer: 10 * Math.log10(2),
              tol: 0.02,
              wrong: [{ v: 5, why: "Duplicar no es la mitad de ×10. Una duplicación es 0,301 de década." }, { v: 1, why: "Eso sería ×1024 en 10 días." }],
              hint: r`Multiplicando por 2 se cubre $\log_{10} 2 \approx 0.301$ de la distancia que multiplicando por 10 se cubre. Si un paso completo de ×10 toma 10 días, ¿cuánto tiempo toma 0.301 de ese paso?`,
              explain: r`Una duplicación es $\log_{10} 2 \approx 0.301$ de una década, por lo que lleva $0.301 \times 10 \approx 3.0$ días. La lectura de las pendientes en gráficos logarítmicos fue la forma en que los epidemiólogos rastrearon los tiempos de duplicación durante la pandemia de COVID-19.`,
            },
            {
              type: 'numeric',
              title: "Duplicaciones en tres décadas",
              prompt: r`En una escala logarítmica, pasar de 1 a 1000 abarca tres factores de 10. ¿Aproximadamente cuántas **duplicaciones** son eso? (Número entero más cercano).`,
              answer: 10,
              explain: r`$2^{10} = 1024 \approx 1000$, aproximadamente 10 duplicaciones. En un gráfico de registro de algo que se duplica regularmente, cada factor de 10 requiere aproximadamente 3,3 veces de duplicación.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Comparando pendientes",
              prompt: r`En un gráfico de escala logarítmica de casos en dos países, la línea del país A es más pronunciada que la del B, pero más baja. ¿Qué te dice eso?`,
              choices: [
                { t: "A tiene menos casos ahora pero se están multiplicando más rápido", ok: true },
                { t: "A tiene más casos", why: "Su línea es más baja, por lo que tiene menos casos en estos momentos." },
                { t: "Ambos crecen al mismo ritmo.", why: "En una escala logarítmica, la pendiente es la tasa de crecimiento y la de A es más pronunciada." },
              ],
              explain: r`En una escala logarítmica, **altura** muestra el número actual y **pendiente** muestra qué tan rápido se está multiplicando. Si nada cambia, A superará a B, lo que un gráfico lineal ocultaría hasta tarde.`,
            },
          ],
          recap: [
            "En una escala logarítmica, pasos iguales significan multiplicaciones iguales.",
            "El crecimiento exponencial aparece como una línea recta en una escala logarítmica.",
            "El punto medio entre 100 y 1000 en un eje logarítmico es aproximadamente 316.",
          ],
        },
        {
          id: 'risk',
          title: "El contexto importa",
          summary: "Selección selectiva y riesgo",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Mismos datos, diferentes historias",
              body: r`Una cifra verdadera aún puede contar una historia engañosa. Un truco común es elegir **cuándo empezar y dejar de contar**.

Ejemplo: las precipitaciones de una ciudad durante 10 años aumentaron y disminuyeron sin una tendencia general. Pero compare el año más seco con el año más lluvioso que le siguió y podrá afirmar que "¡las precipitaciones aumentaron un 60%!". Compara un año húmedo con uno seco posterior y obtendrá "¡las precipitaciones disminuyeron un 40%!". Mismos datos, titulares opuestos.

Elegir los puntos inicial y final para respaldar la conclusión que desea se llama **seleccionar**. Siempre que un gráfico o una reclamación utilice una ventana de tiempo, pregunte: *¿por qué esta ventana? ¿Qué sucede en uno más largo?*`,
            },
            {
              type: 'mcq',
              title: "Elige tu ventana",
              prompt: r`El precio de las acciones de una empresa aumentó de 80 a 100 el mes pasado, pero cayó de 150 a 100 en los últimos dos años. Un anuncio dice "¡Las acciones subieron un 25%!" ¿Cuál es el problema?`,
              choices: [
                { t: "La ventana temporal fue elegida para contar una historia halagadora.", ok: true },
                { t: "Nada: el 25% es correcto", why: "El número es correcto para ese mes, pero la elección de la ventana oculta el panorama general." },
                { t: "el porcentaje esta mal", why: r`De 80 a 100 realmente es $+25\%$. El truco está en elegir qué período mostrar.` },
              ],
              explain: r`Elegir fechas de inicio y finalización para respaldar una conclusión se denomina **selección selectiva**. En dos años, las acciones perdieron un tercio de su valor. Pregunte siempre: ¿por qué este rango de tiempo y qué sucede si alejo el zoom?`,
            },
            {
              type: 'explain',
              title: "Relativo versus absoluto",
              body: r`Un titular dice: "¡Comer un determinado alimento **duplica** el riesgo de sufrir una enfermedad rara!" Eso es un aumento del riesgo **relativo** del 100%. Pero si el riesgo pasa de 1 en 10.000 a 2 en 10.000, el aumento del riesgo **absoluto** es sólo de 1 en 10.000, o 0,01 puntos porcentuales.

Ambos números son ciertos. El número relativo suena alarmante; el absoluto te dice cuánto te importa.`,
            },
            {
              type: 'numeric',
              title: "Riesgo absoluto",
              prompt: r`Un medicamento reduce el riesgo de sufrir un efecto secundario del 4% al 3%. El anuncio dice que "reduce el riesgo en un 25%". ¿Cuál es la reducción **absoluta**, en puntos porcentuales?`,
              unit: "puntos",
              answer: 1,
              wrong: [{ v: 25, why: "Esa es la reducción relativa (1 de 4). La reducción absoluta es del 4% − 3%." }, { v: 75, why: "El nuevo riesgo es el 75% del anterior. La caída absoluta es 4 − 3." }],
              explain: r`$4\% - 3\% = 1$ punto porcentual: de cada 100 personas que lo tomaban, aproximadamente una menos sufriría el efecto secundario. "25% menos" también es cierto ($1/4$), pero suena mucho más impresionante. Los buenos informes ofrecen ambas cosas.`,
            },
            {
              type: 'numeric',
              title: "Número necesario a tratar",
              prompt: r`Un fármaco reduce el riesgo de sufrir un ataque cardíaco del 2% al 1,5% en cinco años. ¿Cuántas personas necesitan tomarlo durante cinco años para prevenir un ataque cardíaco?`,
              unit: "gente",
              answer: 200,
              wrong: [{ v: 25, why: "Eso utiliza la reducción relativa (25%). Utilice la diferencia absoluta: 0,5 puntos porcentuales." }, { v: 50, why: "El 0,5% es 1 entre 200, no 1 entre 50." }],
              explain: r`La reducción absoluta es $0.5\% = \frac{1}{200}$, por lo que unas **200** personas deben tomarlo para prevenir un ataque cardíaco. Este "número necesario a tratar" concreta el beneficio y permite sopesarlo frente a los costos y efectos secundarios.`,
            },
            {
              type: 'interactive',
              title: "Duplicar un pequeño riesgo",
              body: r`Un tratamiento **duplica** el riesgo de sufrir un efecto secundario. Elige el riesgo de referencia de modo que la duplicación agregue exactamente **1 punto porcentual** de riesgo absoluto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2, grid: false, axes: false, height: 140,
                params: { b: { min: 0.1, max: 10, step: 0.1, value: 5, label: "riesgo base", color: 'blue', format: (v) => `${v.toFixed(1)}%` } },
                extra: ({ plot, p, s }) => [s('rect', { x: plot.X(0.5), y: plot.Y(1.7), width: plot.X(p.b * 0.45) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), rx: 3, class: 'fl-blue' }), s('rect', { x: plot.X(0.5), y: plot.Y(0.9), width: plot.X(p.b * 0.9) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), rx: 3, class: 'fl-coral' }), s('text', { x: plot.X(0.4), y: plot.Y(1.45) + 4, 'text-anchor': 'end', class: 'tick', text: "antes" }), s('text', { x: plot.X(0.4), y: plot.Y(0.65) + 4, 'text-anchor': 'end', class: 'tick', text: "después" })],
                readout: (p) => `${p.b.toFixed(1)}% → ${(2 * p.b).toFixed(1)}%: aumento relativo **100%**, aumento absoluto **${p.b.toFixed(1)} puntos porcentuales**`,
                goal: (p) => Math.abs(p.b - 1) < 1e-9,
                hint: "La duplicación añade la propia línea de base.",
                solution: { b: 1 },
              },
              explain: r`Del 1% al 2%: el riesgo relativo se duplica (aumento del 100%) para cada valor de referencia, pero el cambio **absoluto** es igual al valor de referencia. "Duplica tu riesgo" significa un caso adicional por cada 100 personas aquí, pero sólo uno por cada 10.000 si la línea de base es del 0,01%.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Duplicar un pequeño riesgo",
              prompt: r`Un titular informa que un medicamento "duplica el riesgo" de sufrir un efecto secundario, de 1 en 10.000 a 2 en 10.000. ¿Cuál es el aumento del riesgo **absoluto**, como porcentaje?`,
              unit: '%',
              answer: 0.01,
              tol: 0.001,
              wrong: [{ v: 100, why: r`Ese es el aumento relativo. El aumento absoluto es de 1 entre 10.000.` }],
              explain: r`Del 0,01% al 0,02%: un aumento absoluto de **0,01 puntos porcentuales**, o un caso adicional por cada 10.000 personas. "Dobles" es cierto, pero sin la línea de fondo suena mucho más aterrador.`,
            },
          ],
          recap: [
            "Las ventanas de tiempo seleccionadas pueden contar cualquier historia.",
            "El riesgo relativo (“duplica”) puede parecer dramático cuando el riesgo absoluto es pequeño.",
            "Pregunte por números absolutos y el rango de tiempo completo.",
          ],
        },
      ],
    },
    {
      title: "Datos en contexto",
      summary: "Tendencias, tasas y buenas opciones de gráficos.",
      lessons: [
        {
          id: 'scatter',
          title: "Gráficos de dispersión y líneas de tendencia",
          summary: "Ajustar una línea a los datos",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Dos variables a la vez",
              body: r`Un **diagrama de dispersión** coloca una variable hacia arriba y otra hacia arriba, un punto por caso: horas estudiadas y puntuación de exámenes, altura y peso, temperatura y ventas de helados. Las nubes de puntos que se inclinan hacia arriba sugieren una **correlación positiva**; hacia abajo, uno negativo.

Una **línea de tendencia** resume la nube. La elección habitual, la línea de **mínimos cuadrados**, hace que el total de los espacios verticales al cuadrado (residuales) sea lo más pequeño posible.

El **coeficiente de correlación** $r$ mide qué tan cerca están los puntos de una línea recta. Va de $-1$ a $1$: $r = 1$ significa que cada punto se encuentra exactamente en una línea ascendente, $r = -1$ exactamente en una línea descendente y $r = 0$ significa que no hay ningún patrón de línea recta.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ajustar la línea",
              prompt: r`Se representan las horas de estudio y las puntuaciones de los exámenes de ocho estudiantes. Ajusta la pendiente y la intersección para que el error cuadrático total sea lo más pequeño posible (por debajo de 9).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 9, ymin: 40, ymax: 90, grid: 1, gridY: 10, height: 300, padL: 48, axes: { xlabel: "horas estudiadas", ylabel: "puntuación", yAt: 40 },
                params: {
                  m: { min: 2, max: 6, step: 0.25, value: 5, label: "pendiente", color: 'violet', format: (v) => `${v.toFixed(2)} puntos por hora` },
                  b: { min: 40, max: 56, step: 0.25, value: 42, label: "interceptar", color: 'teal', format: (v) => v.toFixed(2) },
                },
                curves: [{ f: (x, p) => p.m * x + p.b, color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => SX.flatMap((x, i) => [
                  s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(SY[i]), y2: plot.Y(p.m * x + p.b), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }),
                  s('circle', { cx: plot.X(x), cy: plot.Y(SY[i]), r: 6, class: 'fl-coral' }),
                ]),
                readout: (p) => r`$y = ${p.m.toFixed(2)}x + ${p.b.toFixed(2)}$, $\;$ error cuadrático total $= ${sse(p.m, p.b).toFixed(2)}$`,
                goal: (p) => sse(p.m, p.b) < 9,
                hint: "Primero, obtenga la pendiente correcta (¿cuánto aumenta la puntuación por hora?), luego deslice la línea hacia arriba o hacia abajo.",
                solution: { m: 3.75, b: 48.25 },
              },
              explain: r`La mejor línea es la de $y = 3.75x + 48.25$: aproximadamente 3,75 puntos extra por hora de estudio. Las brechas discontinuas son los **residuales**. Cuadrarlos castiga los grandes errores y proporciona una mejor línea única; Legendre y Gauss desarrollaron este método alrededor de 1805-1809.`,
            },
            {
              type: 'numeric',
              title: "Hacer una predicción",
              prompt: r`Usando la línea de tendencia $y = 3.75x + 48.25$, ¿qué puntaje predeciría para un estudiante que estudia 6 horas? (1 decimal).`,
              answer: 70.75,
              tol: 0.06,
              wrong: [{ v: 71, why: "Esa es la puntuación real del estudiante que estudió 6 horas. La línea da una predicción." }],
              explain: r`$3.75 \times 6 + 48.25 = 70.75$, cercano al 71 del estudiante real. Las predicciones dentro del rango de los datos (**interpolación**) son bastante seguras.`,
            },
            {
              type: 'mcq',
              title: "Extrapolación",
              prompt: r`¿Puede la misma recta predecir el puntaje de un estudiante que estudia 20 horas?`,
              choices: [
                { t: "No es fiable: predice 123 sobre 100, porque el patrón no puede continuar para siempre.", ok: true },
                { t: "Sí: la línea funciona durante cualquier número de horas.", why: r`$3.75 \times 20 + 48.25 = 123.25$, más que la puntuación máxima posible.` },
              ],
              explain: r`**Extrapolar** mucho más allá de los datos supone que la tendencia continúa sin cambios, lo que a menudo falla: las puntuaciones se limitan a 100 y comienza el agotamiento. Mark Twain se burló de la extrapolación al "predecir" a partir del acortamiento del río que algún día el Mississippi tendría una milla y tres cuartos de largo.`,
            },
            {
              type: 'numeric',
              title: "Una linea perfecta",
              prompt: r`Cada punto de un diagrama de dispersión se encuentra exactamente en la línea $y = -3x + 2$. ¿Cuál es el coeficiente de correlación $r$?`,
              answer: -1,
              explain: r`Todos los puntos de una recta con pendiente negativa: $r = -1$. La correlación mide qué tan cerca de una línea están los puntos, no qué tan pronunciada es la línea; $y = -0.01x$ también daría $r = -1$.`,
            },
            { /*anim:graphsread*/
              type: 'explain',
              kicker: "Explora",
              title: "Mismos números, diferentes imágenes.",
              body: r`En 1973, el estadístico Francis Anscombe construyó cuatro pequeños conjuntos de datos que comparten **las mismas** medias, diferenciales, correlación y línea de mejor ajuste. Observa cómo los puntos pasan de un set al siguiente. Los números en la lectura nunca cambian.`,
              widget: {
                kind: 'graph', xmin: 2, xmax: 20, ymin: 2, ymax: 14, grid: 2, gridY: 2, height: 320, axes: { xAt: 2, yAt: 2, xticks: 2, yticks: 2 },
                animate: { param: 't', speed: 0.3, max: 4, autoplay: true },
                curves: [{ f: (x) => 3 + 0.5 * x, color: 'coral', width: 2.5 }],
                extra: ({ plot, p, s }) => {
                  const [x, y] = anscombeAt(p.t);
                  return x.map((v, k) => s('circle', { cx: plot.X(v), cy: plot.Y(y[k]), r: 7, class: 'fl-blue', stroke: 'var(--card)', 'stroke-width': 2 }));
                },
                readout: (p) => `conjunto ${['I', 'II', 'III', 'IV'][Math.floor(p.t + 0.45) % 4]} · media $x$ = 9,00, media $y$ = 7,50 · correlación 0,82 · mejor línea $y = 3.00 + 0.50x$`,
              },
              after: r`Una nube recta, una curva suave, una línea perfecta estropeada por un valor atípico y una pila vertical con un punto lejano: cuatro historias completamente diferentes con estadísticas resumidas **idénticas**. La correlación y la línea de tendencia no pueden diferenciarlas; Sólo la imagen puede. Traza siempre tus datos antes de confiar en un resumen de ellos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un valor atípico",
              prompt: r`Un estudiante más estudió 8 horas pero obtuvo 20 (estaba enfermo). ¿Qué pasa con la recta de mínimos cuadrados?`,
              choices: [
                { t: "Se inclina notablemente hacia el valor atípico, porque elevar al cuadrado hace que un gran error sea muy costoso.", ok: true },
                { t: "Nada: un punto sobre nueve apenas importa", why: r`Su residual sería de unos 60 puntos; al cuadrado, eso es 3600, mucho más que todos los demás combinados. La línea se mueve para reducirlo.` },
              ],
              explain: r`Los mínimos cuadrados son sensibles a los **valores atípicos**: un punto salvaje puede arrastrar la línea. Siempre trace sus datos y pregunte si pertenece un punto inusual, antes de confiar en el ajuste.`,
            },
          ],
          recap: [
            "Los diagramas de dispersión muestran relaciones entre dos variables.",
            "La línea de mínimos cuadrados minimiza los residuos cuadrados totales.",
            "La interpolación es bastante segura; la extrapolación y los valores atípicos pueden inducir a error.",
          ],
        },
        {
          id: 'rates',
          title: "Totales y tasas",
          summary: "Por persona, por año, por milla",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Los grandes lugares tienen grandes números",
              body: r`Un mapa que muestra los países según el número total de muertes en carretera muestra principalmente dónde vive mucha gente. Para comparar de manera justa, divida por el tamaño del grupo: muertes **por cada 100.000 personas**, delitos por cada 1.000 residentes, accidentes por millón de millas recorridas.

Los totales responden "¿cuánto?"; las tasas responden "¿qué probabilidad hay?".`,
            },
            {
              type: 'numeric',
              title: "¿Cuál es más seguro?",
              prompt: r`La ciudad A tuvo 50 robos en 10.000 hogares; la ciudad B tenía 400 entre 160.000 hogares. ¿Cuál es la tasa de robos por cada 1000 viviendas de la ciudad B? (1 decimal).`,
              unit: "por 1000",
              answer: 2.5,
              tol: 0.01,
              wrong: [{ v: 400, why: "Ese es el total. Dividir por 160 (miles de viviendas)." }, { v: 5, why: "Esa es la tarifa de la ciudad A. B es 400 ÷ 160." }],
              explain: r`B: $\frac{400}{160} = 2.5$ por 1000 viviendas. R: $\frac{50}{10} = 5$ por 1000. A pesar de que hay ocho veces más robos, la ciudad es **la mitad** de riesgosa por hogar.`,
            },
            {
              type: 'mcq',
              title: "¿La edad más segura para conducir?",
              prompt: r`Los conductores mayores de 80 años causan menos accidentes en total que los conductores de entre 30 y 50 años. ¿Eso significa que son más seguros?`,
              choices: [
                { t: "No necesariamente: hay muchos menos y recorren muchos menos kilómetros.", ok: true },
                { t: "Sí: menos accidentes significan más seguridad", why: "Los totales ignoran la exposición. Por milla recorrida, los conductores más jóvenes y mayores tienen las tasas de accidentes más altas." },
              ],
              explain: r`El denominador correcto es **exposición**: accidentes por millón de millas recorridas. Según esa medida, tanto los conductores más jóvenes como los mayores son más riesgosos que los de mediana edad. Elegir el denominador es parte de hacer la pregunta correcta.`,
            },
            {
              type: 'mcq',
              title: "Gráficos acumulativos",
              prompt: r`Un cuadro acumulado de vacunaciones totales siempre sube. ¿Puede demostrar que las vacunaciones se están desacelerando?`,
              choices: [
                { t: "Sí: la curva se aplana, aunque nunca cae", ok: true },
                { t: "No: sigue aumentando, por lo que las cosas están mejorando.", why: "El total acumulado aumenta incluso cuando las nuevas incorporaciones se reducen. Mira su pendiente." },
              ],
              explain: r`Un total acumulado sólo puede aumentar, lo que lo hace parecer tranquilizador. Los números **diarios** (su pendiente) revelan desaceleraciones. Al leer un gráfico, verifique si muestra totales hasta el momento o cantidades por día.`,
            },
            {
              type: 'interactive',
              title: "Tarifas iguales",
              body: r`La ciudad A tiene 50 accidentes de tráfico al año y 100.000 personas. La ciudad B tiene 20 accidentes. ¿Cuántas personas deben vivir en B para que los dos pueblos tengan la **misma tasa de accidentes**?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2, grid: false, axes: false, height: 160,
                params: { pop: { min: 10000, max: 100000, step: 1000, value: 80000, label: "población de B", color: 'coral', format: (v) => v.toLocaleString('es-ES') } },
                extra: ({ plot, p, s }) => { const ra = 50, rb = (20 / p.pop) * 1e5; return [[ra, 1.4, 'fl-blue', 'A'], [rb, 0.5, 'fl-coral', 'B']].flatMap(([v, y, cls, l]) => [s('rect', { x: plot.X(0.8), y: plot.Y(y + 0.3), width: plot.X(v / 20) - plot.X(0), height: plot.Y(0) - plot.Y(0.6), rx: 3, class: cls }), s('text', { x: plot.X(0.6), y: plot.Y(y) + 5, 'text-anchor': 'end', class: 'lbl', text: l })]); },
                readout: (p) => `por 100.000 personas: A **50**, B **${((20 / p.pop) * 1e5).toFixed(1)}**`,
                goal: (p) => p.pop === 40000,
                hint: "A tiene 50 accidentes por cada 100.000 habitantes. ¿Qué población le da lo mismo a B?",
                solution: { pop: 40000 },
              },
              explain: r`Con 40.000 personas, B tiene $\frac{20}{40{,}000} = 50$ por cada 100.000, exactamente como A, aunque A tiene 2,5 veces más accidentes. La comparación de totales mide principalmente el tamaño; comparar **tasas** mide el riesgo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Per cápita",
              prompt: r`El país X tiene 1.400 millones de habitantes y emite 11.000 millones de toneladas de CO₂ al año; El país Y tiene 330 millones de habitantes y emite 5 mil millones de toneladas. ¿Cuántas toneladas por persona emite Y? (1 decimal).`,
              unit: 't',
              answer: 5 / 0.33,
              tol: 0.1,
              wrong: [{ v: 11 / 1.4, tol: 0.1, why: "Ese es el país X. Y emite 5 mil millones ÷ 330 millones." }],
              explain: r`Y: $\frac{5}{0.33} \approx 15.2$ toneladas por persona, casi el doble que $\frac{11}{1.4} \approx 7.9$. X emite más en total; Y emite más por persona. Ambos hechos son ciertos; Lo que importa depende de la pregunta.`,
            },
          ],
          recap: [
            "Los totales escalan con la población; las tarifas permiten una comparación justa.",
            "Elige el denominador que coincida con la pregunta (personas, hogares, millas recorridas).",
            "Los gráficos acumulativos siempre suben; verifique su pendiente para conocer la tendencia real.",
          ],
        },
        {
          id: 'choosing',
          title: "Elegir el gráfico correcto",
          summary: "Relaciona el cuadro con la pregunta",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Diferentes gráficos, diferentes trabajos.",
              body: r`- **Gráfico de barras:** compara importes entre categorías.
- **Gráfico de líneas:** muestra los cambios a lo largo del tiempo.
- **Gráfico de dispersión:** muestra la relación entre dos variables.
- **Histograma:** muestra cómo se distribuye una variable.
- **Gráfico circular:** muestra partes de un todo, pero solo con unas pocas porciones claramente diferentes.

Un buen gráfico responde a una pregunta de un vistazo.`,
            },
            {
              type: 'mcq',
              title: "Precipitación mensual",
              prompt: r`Quiere mostrar cómo cambiaron las precipitaciones de una ciudad mes a mes durante tres años. ¿Qué gráfico es mejor?`,
              cols: 2,
              choices: [
                { t: "gráfico de líneas", ok: true },
                { t: "gráfico circular", why: "Los pasteles muestran partes de un todo, no cambian con el tiempo, y 36 porciones serían ilegibles." },
                { t: "diagrama de dispersión", why: "Los diagramas de dispersión relacionan dos variables; aquí el tiempo es el eje horizontal natural de un gráfico de líneas." },
                { t: "histograma", why: "Un histograma muestra una distribución, perdiendo el orden en el tiempo." },
              ],
              explain: r`Las series temporales pertenecen a un **gráfico de líneas**: el ojo sigue las subidas, las caídas y los ciclos estacionales de forma natural.`,
            },
            {
              type: 'mcq',
              title: "Alturas en una clase",
              prompt: r`Mediste las alturas de 200 estudiantes y quieres mostrar qué tan común es cada rango de altura. ¿Qué gráfico?`,
              cols: 2,
              choices: [
                { t: "histograma", ok: true },
                { t: "gráfico de líneas", why: "Aquí no hay orden de tiempo; quieres recuentos por banda de altura." },
                { t: "gráfico circular", why: "Un pastel oculta el orden natural de las bandas de altura." },
                { t: "diagrama de dispersión", why: "Sólo tienes una variable, la altura." },
              ],
              explain: r`Un **histograma** agrupa valores en contenedores y muestra cuántos caen en cada uno, revelando la forma: aquí, probablemente una curva de campana.`,
            },
            {
              type: 'mcq',
              title: "Revisión y resultados",
              prompt: r`Para 50 estudiantes, conoces dos números: las horas dedicadas a revisar y la puntuación del examen. Quiere ver si una mayor revisión tiende a generar puntuaciones más altas. ¿Qué gráfico?`,
              cols: 2,
              choices: [
                { t: "diagrama de dispersión", ok: true },
                { t: "gráfico de barras", why: "Las barras comparan cantidades entre categorías. Aquí cada estudiante tiene dos números y quieres ver cómo se relacionan." },
                { t: "gráfico de líneas", why: "Unir a los estudiantes con una línea implica un orden (como el tiempo) que no existe." },
                { t: "gráfico circular", why: "No hay un todo dividido en partes." },
              ],
              explain: r`Un **diagrama de dispersión** coloca una variable en cada eje, con un punto por estudiante. Si la nube de puntos se desplaza hacia la derecha, una mayor revisión conlleva puntuaciones más altas y los estudiantes inusuales se destacan como valores atípicos. (Un patrón muestra correlación, no prueba de que uno cause el otro).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Pastel o barra?",
              body: r`Cinco vendedores tienen cuotas de mercado del 22%, 20%, 19%, 20% y 19%. Cambia entre un gráfico circular y un gráfico de barras. ¿En qué se puede saber quién va por delante?`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 6.5, ymin: -1.2, ymax: 1.3, grid: false, axes: false, maxWidth: 520,
                params: { t: { min: 0, max: 1, step: 1, value: 0, label: "gráfico", color: 'violet', format: (v) => (v ? "gráfico de barras" : "gráfico circular") } },
                extra: ({ plot, p, s }) => { const v = [22, 20, 19, 20, 19], cls = ['fl-blue', 'fl-coral', 'fl-teal', 'fl-amber', 'fl-violet']; if (!p.t) { let a = Math.PI / 2; return v.map((x, i) => { const b = a - (2 * Math.PI * x) / 100, P = (t) => `${plot.X(Math.cos(t))} ${plot.Y(Math.sin(t))}`; const d = `M${plot.X(0)} ${plot.Y(0)}L${P(a)}A${plot.X(1) - plot.X(0)} ${plot.X(1) - plot.X(0)} 0 0 1 ${P(b)}Z`; a = b; return s('path', { d, class: cls[i], stroke: 'var(--card)', 'stroke-width': 2 }); }); } return v.map((x, i) => s('rect', { x: plot.X(-1 + i * 1.4), y: plot.Y(-1 + x / 12), width: plot.X(1) - plot.X(0), height: plot.Y(-1) - plot.Y(-1 + x / 12), class: cls[i] })); },
                readout: (p) => (p.t ? "Las barras comparten una línea de base, por lo que la barra del 22 % es claramente la más alta." : "¿Puedes decir cuál porción es más grande?"),
              },
              after: r`Nuestros ojos comparan longitudes a lo largo de una línea de base común mucho mejor que ángulos o áreas. En el pastel, las rebanadas parecen casi idénticas; En el gráfico de barras, el líder es obvio. Los gráficos circulares están bien para "la mitad frente a un cuarto", pero las barras ganan en comparaciones cercanas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Demasiadas rebanadas",
              prompt: r`Un gráfico circular muestra la participación de mercado de 12 marcas de teléfonos, varias de ellas con entre el 3% y el 5%. ¿Cuál es la mejor alternativa?`,
              choices: [
                { t: "Un gráfico de barras ordenado de mayor a menor", ok: true },
                { t: "Un gráfico circular en 3D", why: "El 3D hace que las comparaciones sean aún más difíciles." },
                { t: "Un gráfico de líneas", why: "No hay un eje temporal a seguir." },
              ],
              explain: r`Nuestros ojos juzgan **longitudes** a lo largo de una línea de base común mucho mejor que ángulos o áreas. Un gráfico de barras ordenado hace visible una diferencia del 4% frente al 5%; un pastel con 12 rebanadas finas hace que sea una conjetura.`,
            },
          ],
          recap: [
            "Las barras comparan categorías; las líneas muestran cambios a lo largo del tiempo; los scatters muestran relaciones.",
            "Los histogramas muestran distribuciones; Los pasteles solo sirven para unas pocas partes de un todo.",
            "La gente compara longitudes mejor que ángulos o áreas.",
          ],
        },
      ],
    },
  ],
};
