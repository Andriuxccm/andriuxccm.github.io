import { fix, s } from '../lib/svg.js';
import { label, box, poly, seg } from '../lib/draw.js';

const r = String.raw;

// fraction bar: a/b shaded
const bar = (plot, s, y, a, b, cls) => {
  const els = [];
  for (let i = 0; i < b; i++) {
    const x0 = (i / b) * 10, x1 = ((i + 1) / b) * 10;
    els.push(s('rect', { x: plot.X(x0) + 1, y: plot.Y(y + 1), width: plot.X(x1) - plot.X(x0) - 2, height: plot.Y(0) - plot.Y(1), rx: 4, class: i < a ? cls : 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
  }
  return els;
};
// isometric cube made of n × n × n small cubes, centred on (ox, oy), edge of a small cube u; lit: face to colour amber
const isoCube = (ox, oy, n, u, lit) => {
  const c = Math.cos(Math.PI / 6);
  const P = (x, y, z) => [ox + (x - y) * u * c, oy + (x + y) * u * 0.5 - z * u];
  const faces = [
    ["arriba", [P(0, 0, n), P(n, 0, n), P(n, n, n), P(0, n, n)], 'blue'],
    ['right', [P(n, 0, 0), P(n, n, 0), P(n, n, n), P(n, 0, n)], 'teal'],
    ['left', [P(0, n, 0), P(n, n, 0), P(n, n, n), P(0, n, n)], 'violet'],
  ];
  const els = faces.map(([k, pts, col]) => poly(pts, { fill: lit === k || lit === 'all' ? 'amber' : col, stroke: 'ink', width: 2.5 }));
  for (let i = 1; i < n; i++) {
    els.push(seg(P(i, 0, n), P(i, n, n), { width: 1.5 }), seg(P(0, i, n), P(n, i, n), { width: 1.5 }));
    els.push(seg(P(n, i, 0), P(n, i, n), { width: 1.5 }), seg(P(n, 0, i), P(n, n, i), { width: 1.5 }));
    els.push(seg(P(i, n, 0), P(i, n, n), { width: 1.5 }), seg(P(0, n, i), P(n, n, i), { width: 1.5 }));
  }
  return els;
};
// a pie cut into equal slices; shade: slice index -> palette colour
const pie = (cx, cy, r, n, shade) => [...Array(n)].map((_, i) => {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  const P = (a) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
  return s('path', { d: `M${cx} ${cy} L${P(a0)} A${r} ${r} 0 0 1 ${P(a1)} Z`, fill: `var(--${shade[i] || 'surface-2'})`, stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
});

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const simplest = (a, b) => {
  const g = gcd(a, b) || 1;
  return `${a / g} : ${b / g}`;
};

export default {
  id: 'ratios',
  subject: 'math',
  title: "Razones y porcentajes",
  level: "Básico",
  cover: 'ratios',
  tagline: "Fracciones, tasas, proporcionalidad, escalas e intereses. Aprende también a detectar porcentajes engañosos.",
  description: r`¿Cómo ajustas una receta para seis personas? ¿Qué significa una rebaja del 20 %? Trabaja con fracciones y razones, distingue la proporcionalidad directa de la inversa y aprende a interpretar escalas, variaciones porcentuales e interés compuesto. Después podrás detectar cuándo un anuncio o un titular usa los porcentajes de forma engañosa.`,
  chapters: [
    {
      title: "Fracciones y razones",
      summary: "Cómo representar partes de un todo y compararlas.",
      lessons: [
        {
          id: 'fractions',
          title: "Fracciones",
          summary: "Partes de un todo",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Qué representa una fracción",
              body: r`Una fracción como $\tfrac38$ representa una parte de un todo.

- El número de abajo, el **denominador**, indica en cuántas **partes iguales** se divide el todo: en este caso, ocho.
- El número de arriba, el **numerador**, indica cuántas partes tomamos: en este caso, tres.

Si cortas una pizza en ocho porciones iguales y tomas tres, tienes $\tfrac38$ de la pizza.

Cuanto mayor es el denominador, más pequeña es cada porción de la misma pizza: $\tfrac18$ es menos que $\tfrac14$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Fracciones equivalentes",
              body: r`Divide cada parte de la barra en $k$ trozos iguales. La **cantidad** sombreada sigue siendo la misma. Lo que cambia es la fracción con la que la escribimos: $\tfrac23 = \tfrac46 = \tfrac69 = \cdots$.`,
              widget: {
                kind: 'graph', xmin: -0.2, xmax: 10.2, ymin: -0.3, ymax: 3.3, grid: false, axes: false, height: 200,
                params: { k: { min: 1, max: 5, step: 1, value: 2, label: "Partes en que se divide cada trozo", color: 'blue', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => [...bar(plot, s, 2, 2, 3, 'fl-blue'), ...bar(plot, s, 0.3, 2 * p.k, 3 * p.k, 'fl-teal')],
                readout: (p) => r`$\dfrac{2}{3} = \dfrac{2 \times ${p.k}}{3 \times ${p.k}} = \dfrac{${2 * p.k}}{${3 * p.k}}$`,
              },
              after: r`Si multiplicas o divides el numerador y el denominador por el mismo número distinto de cero, obtienes una **fracción equivalente**. Para simplificar, divide ambos por un factor común: $\tfrac{12}{18} = \tfrac{2}{3}$.`,
            },
            {
              type: 'explain',
              title: "Cómo comparar fracciones",
              body: r`**¿Tienen el mismo denominador?** Cada porción tiene el mismo tamaño. Basta con comparar los numeradores: $\tfrac58$ es mayor que $\tfrac38$.

**¿Tienen distinto denominador?** Escribe fracciones equivalentes con un denominador común. Puedes usar cualquier múltiplo común de los dos denominadores, por ejemplo, su producto.

¿Cuál es mayor, $\tfrac23$ o $\tfrac34$? Como 12 es múltiplo de 3 y de 4, expresamos ambas en doceavos:
- $\tfrac23 = \tfrac{8}{12}$ (multiplicamos numerador y denominador por 4).
- $\tfrac34 = \tfrac{9}{12}$ (multiplicamos numerador y denominador por 3).

Ahora las porciones son del mismo tamaño. Nueve doceavos son más que ocho, así que $\tfrac34$ es mayor.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál es mayor?",
              prompt: r`¿Cuál de estas fracciones es mayor: $\tfrac{3}{8}$ o $\tfrac{2}{5}$?`,
              cols: 2,
              choices: [
                { t: r`$\tfrac25$`, ok: true },
                { t: r`$\tfrac38$`, why: r`Aunque 3 y 8 sean números mayores que 2 y 5, lo que cuenta es el valor de cada fracción: $\tfrac38 = 0{,}375$ y $\tfrac25 = 0{,}4$.` },
                { t: "Son iguales", why: r`Si usas el mismo denominador, verás la diferencia: $\tfrac38 = \tfrac{15}{40}$ y $\tfrac25 = \tfrac{16}{40}$.` },
              ],
              explain: r`Expresa ambas fracciones con el mismo denominador: $\tfrac38 = \tfrac{15}{40}$ y $\tfrac25 = \tfrac{16}{40}$. Por tanto, $\tfrac25$ es algo mayor.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Las fracciones en la recta numérica",
              prompt: r`Cada fracción ocupa un punto en la recta numérica. El tramo entre 0 y 1 está dividido en octavos. Arrastra el punto hasta $\tfrac58$.`,
              widget: {
                kind: 'graph', xmin: -0.08, xmax: 1.08, ymin: -0.5, ymax: 0.6, grid: false, axes: false, height: 150,
                params: { v: { min: 0, max: 1, step: 0.125, value: 0.25, slider: false } },
                points: [{ x: (p) => p.v, y: () => 0, drag: { x: 'v' }, color: 'coral' }],
                extra: ({ plot, s }) => {
                  const els = [s('line', { x1: plot.X(0), x2: plot.X(1), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 })];
                  for (let i = 0; i <= 8; i++) {
                    els.push(s('line', { x1: plot.X(i / 8), x2: plot.X(i / 8), y1: plot.Y(i % 4 ? 0.12 : 0.22), y2: plot.Y(i % 4 ? -0.12 : -0.22), stroke: 'var(--ink)', 'stroke-width': 2 }));
                  }
                  els.push(s('text', { x: plot.X(0), y: plot.Y(-0.42), class: 'lbl', 'text-anchor': 'middle', text: '0' }));
                  els.push(s('text', { x: plot.X(0.5), y: plot.Y(-0.42), class: 'lbl', 'text-anchor': 'middle', text: '½' }));
                  els.push(s('text', { x: plot.X(1), y: plot.Y(-0.42), class: 'lbl', 'text-anchor': 'middle', text: '1' }));
                  return els;
                },
                readout: (p) => r`El punto está en $\tfrac{${Math.round(p.v * 8)}}{8} = ${p.v.toFixed(3)}$.`,
                goal: (p) => Math.abs(p.v - 0.625) < 1e-9,
                hint: r`Para llegar a $\tfrac58$, avanza cinco pasos de $\tfrac18$ desde el cero. Es un paso más allá de la mitad.`,
                solution: { v: 0.625 },
              },
              explain: r`$\tfrac58 = 0{,}625$ queda un octavo a la derecha de $\tfrac12 = \tfrac48$. En la recta numérica, el número que está más a la derecha es el mayor.`,
            },
            {
              type: 'explain',
              title: "Cómo sumar y restar fracciones",
              body: r`Para sumar porciones, deben ser **del mismo tamaño**.

**Con el mismo denominador**, suma los numeradores y conserva el denominador. Un quinto más dos quintos son tres quintos: $\tfrac15 + \tfrac25 = \tfrac35$.

**Con denominadores distintos**, convierte primero las fracciones en porciones del mismo tamaño, como hiciste al compararlas. Para sumar $\tfrac14 + \tfrac16$, usa doceavos:
$$\tfrac14 + \tfrac16 = \tfrac{3}{12} + \tfrac{2}{12} = \tfrac{5}{12}$$

El denominador se mantiene porque al juntar porciones no cambia el tamaño de cada una. Por eso sería un error sumar también los denominadores.

Para restar, sigue la misma regla: $\tfrac34 - \tfrac14 = \tfrac24 = \tfrac12$.`,
            },
            {
              type: 'numeric',
              title: "Suma de fracciones",
              prompt: r`¿Cuánto es $\tfrac12 + \tfrac13$? Escribe la respuesta como fracción, por ejemplo, 3/4.`,
              answer: 5 / 6,
              tol: 0.002,
              wrong: [{ v: 2 / 5, tol: 0.002, why: r`Usa un denominador común antes de sumar: $\tfrac36 + \tfrac26$.` }],
              explain: r`Usa sextos: $\tfrac12 = \tfrac36$ y $\tfrac13 = \tfrac26$. La suma es $\tfrac56$. Si sumaras numeradores y denominadores por separado, obtendrías $\tfrac25$, que es menos que $\tfrac12$. Al sumar una cantidad positiva, eso es imposible.`,
            },
            {
              type: 'explain',
              title: "Cómo multiplicar y dividir fracciones",
              body: r`Para multiplicar fracciones, multiplica los numeradores entre sí y los denominadores entre sí: $\tfrac23 \times \tfrac34 = \tfrac{6}{12} = \tfrac12$. Puedes leerlo como «dos tercios **de** tres cuartos».

Una división puede responder a la pregunta «¿cuántas veces cabe esta cantidad en la otra?». Para dividir por una fracción, multiplica el dividendo por la inversa del divisor:
$$6 \div \tfrac34 = 6 \times \tfrac43 = 8$$
Con seis tazas llenas puedes servir ocho medidas de tres cuartos de taza.

Un **número mixto** como $2\tfrac13$ significa $2 + \tfrac13$. Antes de multiplicar o dividir, escríbelo como una sola fracción. Como dos unidades equivalen a $\tfrac63$, resulta que $2\tfrac13 = \tfrac63 + \tfrac13 = \tfrac73$.`,
            },
            {
              type: 'numeric',
              title: "Medidas de arroz",
              prompt: r`Tienes $4\tfrac12$ tazas de arroz. En tu medidor caben $\tfrac34$ de taza. ¿Cuántas veces puedes llenarlo?`,
              unit: "cucharadas",
              answer: 6,
              wrong: [{ v: 3.375, tol: 0.01, why: r`Ese sería el resultado de $4{,}5 \times \frac34$. Para dividir entre $\frac34$, multiplica por $\frac43$.` }],
              explain: r`Puedes llenarlo seis veces: $4\tfrac12 \div \tfrac34 = \tfrac92 \times \tfrac43 = \tfrac{36}{6} = 6$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuánta pizza queda?",
              widget: {
                kind: 'figure', h: 250, label: "Una pizza con un cuarto comido.",
                draw: () => [
                  ...pie(300, 125, 105, 4, ['coral-soft', 'amber-soft', 'amber-soft', 'amber-soft']),
                  label(352, 82, "tu", { size: 15, color: 'coral' }), label(352, 102, '¼', { size: 18, color: 'coral' }),
                  label(160, 70, "lo que queda: ¾", { size: 15, anchor: 'end' }),
                  label(160, 92, "tu amigo come", { size: 14, anchor: 'end', weight: 600, color: 'ink-2' }),
                  label(160, 112, "⅔ de esta parte", { size: 14, anchor: 'end', weight: 600, color: 'ink-2' }),
                ],
              },
              prompt: r`Te comes $\tfrac14$ de una pizza y tu amigo se come $\tfrac23$ de lo que queda. ¿Qué fracción de la pizza original queda al final?`,
              hint: r`«Dos tercios de lo que queda» significa $\tfrac23 \times \tfrac34$. Calcula cuánto come tu amigo y réstaselo a lo que quedaba.`,
              answer: 0.25,
              tol: 0.002,
              wrong: [{ v: 1 / 12, tol: 0.002, why: r`Tu amigo come $\tfrac23$ de los $\tfrac34$ que quedaban, es decir, $\tfrac12$ de la pizza original. Al final queda $\tfrac34 - \tfrac12$.` }],
              explain: r`Después de comer tú, quedan $\tfrac34$. Tu amigo come $\tfrac23 \times \tfrac34 = \tfrac12$ de la pizza original. Así que queda $\tfrac34 - \tfrac12 = \tfrac14$.`,
            },
          ],
          recap: [
            "Para obtener una fracción equivalente, multiplica o divide el numerador y el denominador por el mismo número distinto de cero.",
            "Las fracciones representan puntos en la recta numérica. Para sumarlas, usa un denominador común.",
            "Para calcular una fracción de una cantidad, multiplica. Para dividir por una fracción, multiplica por su inversa.",
          ],
        },
        {
          id: 'ratios',
          title: "Razones y tasas",
          summary: "Recetas escalables y mejores compras",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Ratios y tasas unitarias",
              body: r`Una **proporción** compara cantidades: una mezcla 2:3 de jugo y agua significa 2 partes de jugo por cada 3 partes de agua. Ese es el jugo $\tfrac25$ en general: una proporción compara parte con parte, mientras que una fracción compara parte con el todo.

Una **tarifa unitaria** indica cuánto por unidad: precio por gramo, kilómetros por hora, personas por kilómetro cuadrado. Las tarifas unitarias facilitan las comparaciones.`,
            },
            {
              type: 'numeric',
              title: "Panqueques",
              prompt: "Una receta para 4 personas utiliza 300 g de harina. ¿Cuánta harina necesitas para 10 personas?",
              unit: 'g',
              answer: 750,
              wrong: [{ v: 306, why: r`Escale proporcionalmente: 10 personas es $\tfrac{10}{4} = 2.5$ veces la receta.` }, { v: 1200, why: "Eso es para 16 personas. Cada persona necesita 300 ÷ 4 = 75 g." }],
              explain: r`Por persona: $300 / 4 = 75$ g. Para 10: $75 \times 10 = 750$ g. O escalar por $\tfrac{10}{4} = 2.5$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mezclar la calabaza",
              prompt: r`La etiqueta dice: mezcle calabaza y agua en la proporción **2: 3**. Has servido 8 tazas de calabaza. Agrega la cantidad adecuada de agua.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 21, ymin: 0, ymax: 3, grid: false, axes: false, height: 160,
                params: { w: { min: 0, max: 20, step: 1, value: 4, label: "tazas de agua", color: 'blue' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let i = 0; i < 8; i++) els.push(s('rect', { x: plot.X(0.5 + i) + 1, y: plot.Y(2.6), width: plot.X(1) - plot.X(0) - 3, height: plot.Y(1.7) - plot.Y(2.6), rx: 4, class: 'fl-amber' }));
                  for (let i = 0; i < p.w; i++) els.push(s('rect', { x: plot.X(0.5 + i) + 1, y: plot.Y(1.2), width: plot.X(1) - plot.X(0) - 3, height: plot.Y(0.3) - plot.Y(1.2), rx: 4, class: 'fl-blue' }));
                  return els;
                },
                readout: (p) => r`calabaza: agua $= 8 : ${p.w}${p.w ? ` = ${simplest(8, p.w)}` : ''}$; La calabaza $\;$ es $${p.w ? Math.round((800 / (8 + p.w))) : 100}\%$ de la bebida.`,
                goal: (p) => p.w === 12,
                hint: r`2: 3 significa 3 tazas de agua por cada 2 tazas de calabaza. 8 tazas son 4 lotes de 2.`,
                solution: { w: 12 },
              },
              explain: r`8 tazas de calabaza son $4 \times 2$, por lo que necesitas $4 \times 3 = 12$ tazas de agua: $8 : 12 = 2 : 3$. La bebida es calabaza $\tfrac{8}{20} = 40\%$, a juego con $\tfrac{2}{2 + 3} = \tfrac25$.`,
            },
            {
              type: 'mcq',
              title: "Mejor compra",
              prompt: "¿Cuál es la mejor oferta?",
              choices: [
                { t: r`750 g de cereal por \$4.50`, ok: true },
                { t: r`500 g de cereal por \$3.20`, why: r`Por 100 g: $3.20 / 5 = 64$¢, frente a $4.50 / 7.5 = 60$¢.` },
                { t: "son el mismo valor", why: "Compara el precio por 100 g: 60 ¢ frente a 64 ¢." },
              ],
              explain: r`Precios unitarios: $\$4.50 / 7.5 = \$0.60$ por 100 g, frente a $\$3.20 / 5 = \$0.64$ por 100 g. La caja más grande aquí es más barata por gramo, pero no siempre es así, ¡así que compruébalo!`,
            },
            {
              type: 'numeric',
              title: "Una velocidad es un ritmo.",
              prompt: r`Un ciclista recorre 36 km en 1 hora 30 minutos. ¿Cuál es su velocidad promedio en km/h?`,
              unit: "kilómetros por hora",
              answer: 24,
              wrong: [{ v: 27.7, tol: 0.1, why: r`1 hora y 30 minutos son 1,5 horas, no 1,3.` }, { v: 36, why: "Tardó más de una hora. Dividir por 1,5 horas." }],
              explain: r`$36 \div 1.5 = 24$ kilómetros por hora. La velocidad es solo una tasa unitaria: distancia por unidad de tiempo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Mezclando pintura",
              widget: {
                kind: 'figure', h: 200, label: "Modelo de barra de la relación 2 : 5",
                draw: () => [
                  ...[...Array(7)].map((_, i) => box(90 + i * 60, 70, 60, 54, i < 2 ? 'blue' : 'amber', { soft: true, stroke: 'ink', rx: 4 })),
                  label(150, 56, "azul: 2 partes", { size: 14, color: 'blue' }), label(360, 56, "amarillo: 5 partes", { size: 14 }),
                  seg([90, 140], [90, 152], { width: 2 }), seg([510, 140], [510, 152], { width: 2 }), seg([90, 152], [510, 152], { width: 2 }),
                  label(300, 178, "las 7 partes juntas: 21 litros", { size: 15 }),
                ],
              },
              prompt: "La pintura verde se mezcla de azul y amarillo en una proporción de 2: 5. ¿Cuánto azul se necesita para producir 21 litros de verde?",
              unit: 'L',
              answer: 6,
              wrong: [{ v: 8.4, why: r`Las piezas se suman a $2 + 5 = 7$. El azul es $\tfrac27$ del total.` }, { v: 15, why: "Esa es la pintura amarilla." }],
              hint: "Cuenta las partes: 2 partes de azul y 5 partes de amarillo hacen 7 partes, y esas 7 partes son 21 litros. ¿Cuánto es una parte?",
              explain: r`Piezas $2 + 5 = 7$. Cada parte es $21 / 7 = 3$ L, por lo que el azul es $2 \times 3 = 6$ L y el amarillo es $15$ L.`,
            },
          ],
          recap: [
            "Escale recetas multiplicando cada cantidad por el mismo factor.",
            "Una relación a: b significa que a/(a + b) del total es la primera parte.",
            "Compara ofertas y velocidades con tarifas unitarias (cantidad por unidad).",
          ],
        },
        {
          id: 'proportional',
          title: "Relaciones proporcionales",
          summary: "Líneas rectas que pasan por el origen.",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Doble uno, doble el otro",
              body: r`Dos cantidades son **proporcionales** cuando su proporción nunca cambia: una se duplica y la otra se duplica, una se triplica y la otra se triplica. escribimos
$$y = k\,x$$
donde $k$ es la **constante de proporcionalidad**: la tasa unitaria. Paga £15 la hora: paga $= 15 \times$ horas. Gasolina a 1,50 libras el litro: cuesta $= 1.5 \times$ litros.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra la tarifa",
              prompt: r`Los puntos muestran el salario de una niñera por diferente número de horas. Ajusta la línea $y = kx$ hasta que pase por todos los puntos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 9, ymin: 0, ymax: 140, grid: 1, gridY: 20, height: 280, padL: 48, axes: { xlabel: "horas", ylabel: "pagar (£)" },
                params: { k: { min: 5, max: 25, step: 1, value: 10, label: "tasa k", color: 'violet', format: (v) => `£${v} por hora` } },
                curves: [{ f: (x, p) => p.k * x, color: 'violet', width: 3 }],
                extra: ({ plot, s }) => [2, 4, 6, 8].map((h) => s('circle', { cx: plot.X(h), cy: plot.Y(15 * h), r: 7, class: 'fl-coral' })),
                readout: (p) => r`$y = ${p.k}x$`,
                goal: (p) => p.k === 15,
                hint: "Lea un punto: ¿cuánto por 2 horas? Dividir por 2.",
                solution: { k: 15 },
              },
              explain: r`30 £ por 2 horas, 60 £ por 4, … siempre 15 £ por hora: $y = 15x$. Una relación proporcional siempre se representa gráficamente como una **línea recta que pasa por el origen** (0 horas, £0) y su pendiente es la tasa unitaria.`,
            },
            {
              type: 'mcq',
              title: "¿Proporcional o no?",
              prompt: r`Un taxi cobra una tarifa de recogida de £3 más £2 por kilómetro. ¿La tarifa es proporcional a la distancia?`,
              choices: [
                { t: "No: un viaje de 0 km todavía cuesta £3, por lo que el gráfico no pasa por el origen", ok: true },
                { t: "Sí: sube 2£ por cada kilómetro.", why: "Aumenta constantemente, pero duplicar la distancia no duplica la tarifa: 1 km cuesta £5, 2 km cuesta £7." },
                { t: "Sí, porque la gráfica es una línea recta.", why: "La heterosexualidad no es suficiente. Una gráfica proporcional también debe pasar por el origen." },
              ],
              explain: r`La tarifa $= 3 + 2d$ es **lineal** pero no proporcional. Comprueba: 1 km cuesta £5, 2 km cuesta £7, no £10. La relación tarifa/distancia cambia, por lo que no existe una constante única de proporcionalidad.`,
            },
            {
              type: 'numeric',
              title: "Usa la constante",
              prompt: r`Una impresora imprime 84 páginas en 6 minutos, a un ritmo constante. ¿Cuántas páginas imprime en 25 minutos?`,
              unit: "paginas",
              answer: 350,
              wrong: [{ v: 103, why: "Las páginas son proporcionales al tiempo: primero encuentre la velocidad por minuto, 84 ÷ 6." }],
              explain: r`Páginas $k = \frac{84}{6} = 14$ por minuto, entonces páginas $14 \times 25 = 350$.`,
            },
            {
              type: 'numeric',
              title: "Escalar una receta",
              prompt: r`Una receta para 4 personas utiliza 300 g de harina. ¿Cuánta harina necesitas para 6 personas?`,
              unit: 'g',
              answer: 450,
              explain: r`La harina es proporcional a las personas: $300 \times \frac64 = 450$ g. La constante de proporcionalidad es de 75 g por persona.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tipos de cambio",
              prompt: r`En una bolsa de vacaciones, con 50 libras se compran 58 euros. Al mismo precio, ¿cuántas libras necesitas para 203€?`,
              unit: '£',
              answer: 175,
              wrong: [{ v: 235.48, tol: 0.1, why: "Eso convierte de manera incorrecta. Los euros por libra son 58/50, por lo que libras = euros ÷ 1,16." }],
              explain: r`El tipo de cambio es $\frac{58}{50} = 1.16$ euros por libra, por lo que $203 \div 1.16 = £175$. Las relaciones proporcionales funcionan en ambos sentidos: el tipo inverso es $\frac{1}{1.16}$ libras por euro.`,
            },
          ],
          recap: [
            r`Proporcional: $y = kx$, con una relación constante $k$ (la tasa unitaria).`,
            "La gráfica es una línea recta que pasa por el origen.",
            "Una tarifa fija rompe la proporcionalidad, incluso si el gráfico es recto.",
          ],
        },
        {
          id: 'inverse',
          title: "Proporción inversa",
          summary: "Más trabajadores, menos tiempo",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Cuando uno sube, el otro baja.",
              body: r`Algunas cantidades están vinculadas al revés: una se duplica y la otra **mitades**. El número de pintores y los días para pintar una casa; velocidad y tiempo de viaje para una distancia fija; el ancho y largo de un rectángulo con área fija. Su **producto** se mantiene constante:
$$x \times y = k \qquad\text{or}\qquad y = \frac{k}{x}$$
Esta es **proporción inversa**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un viaje de 120 km",
              body: r`El tiempo para un viaje de 120 km depende de tu velocidad. Cambia la velocidad.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 130, ymin: 0, ymax: 8, grid: 20, gridY: 1, height: 260, axes: { xlabel: "velocidad (km/h)", ylabel: "tiempo (horas)" },
                params: { v: { min: 20, max: 120, step: 10, value: 60, label: "velocidad", color: 'coral', format: (v) => `${v} kilómetros por hora` } },
                curves: [{ f: (x) => 120 / x, from: () => 15, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.v, y: (p) => 120 / p.v, color: 'coral' }],
                readout: (p) => r`tiempo $= \dfrac{120}{${p.v}} = ${(120 / p.v).toFixed(2)}$ h, $\;$ velocidad × tiempo $= 120$`,
              },
              after: r`Duplicar la velocidad de 30 a 60 km/h reduce el tiempo a la mitad de 4 h a 2 h. La gráfica es una curva (una **hipérbola**), no una línea recta, y nunca llega a cero: ninguna velocidad finita te lleva allí instantáneamente.`,
            },
            {
              type: 'numeric',
              title: "Pintar una valla",
              prompt: r`6 pintores tardan 10 días en pintar una valla larga. ¿Cuántos días tardarían 4 pintores trabajando al mismo ritmo?`,
              unit: "dias",
              answer: 15,
              wrong: [{ v: 6.67, tol: 0.02, why: "Menos pintores tardan más, no menos. El trabajo total es 6 × 10 = 60 días-pintor." }, { v: 8, why: "La proporción inversa multiplica, no resta: 60 días-pintor ÷ 4 pintores." }],
              explain: r`El trabajo lleva $6 \times 10 = 60$ días de pintor. Con 4 pintores: $60 \div 4 = 15$ días.`,
            },
            {
              type: 'mcq',
              title: "Encuentra el tipo",
              prompt: r`¿Qué par de cantidades es inversamente proporcional?`,
              choices: [
                { t: "El número de personas que comparten equitativamente un billete de £60 y la parte de cada persona", ok: true },
                { t: "El número de entradas compradas y el coste total.", why: "Más billetes significa un coste proporcionalmente mayor: proporción directa." },
                { t: "La edad y la altura de una persona.", why: "Ni directa ni inversa: la altura crece, luego se detiene." },
              ],
              explain: r`Compartir $= \frac{60}{\text{personas}}$: personas × compartir estancias 60€. El doble de personas, la mitad de la participación cada uno.`,
            },
            {
              type: 'numeric',
              title: "Una conducción más rápida",
              prompt: r`Un viaje dura 3 horas a 80 km/h. ¿Cuánto tiempo tarda a 120 km/h, en horas?`,
              unit: 'h',
              answer: 2,
              wrong: [{ v: 4.5, why: "Más rápido significa menos tiempo, no más: aquí la velocidad y el tiempo son inversamente proporcionales." }],
              explain: r`La distancia es fija: $80 \times 3 = 240$ km. A 120 km/h eso tarda $\frac{240}{120} = 2$ horas. La velocidad × el tiempo permanece constante, por lo que 1,5 veces la velocidad significa $\frac{1}{1.5}$ del tiempo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Bombas más rápidas",
              prompt: r`Tres bombas idénticas vacían una piscina en 8 horas. Después de 2 horas, se suma una cuarta bomba idéntica. ¿Cuántas horas lleva en total todo el trabajo?`,
              unit: "horas",
              answer: 6.5,
              tol: 0.01,
              wrong: [{ v: 6, why: r`Las primeras 2 horas utilizan 3 bombas (6 horas de bomba). Las 18 horas de bombeo restantes se comparten entre 4 bombas.` }, { v: 8, why: "La bomba adicional acelera las cosas después de que se une." }],
              explain: r`El trabajo es $3 \times 8 = 24$ horas de bomba. En las primeras 2 horas, 3 bombas realizan 6 horas de bombeo, lo que deja 18. Cuatro bombas terminan eso en $18 \div 4 = 4.5$ horas. Total: $2 + 4.5 = 6.5$ horas.`,
            },
          ],
          recap: [
            r`Proporción inversa: $xy = k$ o $y = k/x$.`,
            "Duplicar una cantidad y la otra mitad; la gráfica es una hipérbola.",
            "Problemas de trabajo: encuentre el trabajo total (por ejemplo, días de pintor) y luego divídalo.",
          ],
        },
        {
          id: 'scale',
          title: "Dibujos a escala y mapas",
          summary: "Longitudes, áreas y volúmenes.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Factores de escala",
              body: r`Un mapa a escala **1 : 25.000** muestra todo 25.000 veces más pequeño que en la vida real: 1 cm en el mapa son 25.000 cm $= 250$ m en el suelo. Un modelo de coche a escala 1:18 es 18 veces más corto que un coche real en todas las direcciones.

El número que multiplica cada longitud es el **factor de escala**.`,
            },
            {
              type: 'numeric',
              title: "Leyendo un mapa",
              prompt: r`En un mapa de 1:25.000, dos pueblos están separados por 6 cm. ¿A qué distancia están en realidad, en km?`,
              unit: 'km',
              answer: 1.5,
              tol: 0.001,
              wrong: [{ v: 150, why: "6 × 25.000 = 150.000 cm. Convertir a km: 100.000 cm hacen 1 km." }, { v: 15, why: "Comprobar la conversión: 150.000 cm = 1.500 m = 1,5 km." }],
              explain: r`$6 \times 25{,}000 = 150{,}000$ cm $= 1500$ m $= 1.5$ km.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Áreas de escala",
              prompt: r`Amplíe el rectángulo pequeño en un factor de escala. Encuentra el factor de escala que hace que su **área** sea 9 veces más grande.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 14, ymin: 0, ymax: 8, grid: 1, equal: true, axes: false, maxWidth: 520,
                params: { k: { min: 1, max: 4, step: 0.5, value: 2, label: "factor de escala", color: 'teal', format: (v) => `× ${fix(v, 1)}` } },
                extra: ({ plot, p, s }) => [
                  s('rect', { x: plot.X(0.5), y: plot.Y(1.5 + 1), width: plot.X(2) - plot.X(0.5), height: plot.Y(1.5) - plot.Y(2.5), class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2.5 }),
                  s('rect', { x: plot.X(3), y: plot.Y(0.5 + p.k), width: plot.X(3 + 1.5 * p.k) - plot.X(3), height: plot.Y(0.5) - plot.Y(0.5 + p.k), class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2.5 }),
                ],
                readout: (p) => r`longitudes $\times ${fix(p.k, 1)}$, $\;$ área $\times ${fix(p.k, 1)}^2 = ${fix(p.k * p.k, 2)}$`,
                goal: (p) => p.k === 3,
                hint: r`Tanto el ancho como el alto se multiplican por el factor de escala.`,
                solution: { k: 3 },
              },
              explain: r`Un factor de escala de 3 multiplica el ancho por 3 **y** el alto por 3, por lo que el área crece $3 \times 3 = 9$ veces. En general: las longitudes escalan por $k$, las áreas por $k^2$ y los volúmenes por $k^3$.`,
            },
            {
              type: 'numeric',
              title: "Pintura modelo",
              prompt: r`Un modelo de barco a escala 1:10 necesita 0,3 litros de pintura para cubrir su casco. ¿Cuánta pintura necesitaría el casco del barco real?`,
              unit: 'L',
              answer: 30,
              wrong: [{ v: 3, why: r`La pintura cubre el área, que escala en $10^2 = 100$, no en 10.` }, { v: 300, why: r`Ese es el factor de volumen, $10^3$. Área de cubiertas de pintura: $10^2$.` }],
              explain: r`Escala de áreas por $10^2 = 100$: $0.3 \times 100 = 30$ litros. (Si en cambio estuviera lleno de agua, el factor sería $10^3 = 1000$).`,
            },
            {
              type: 'explain',
              title: "De cuadrados a cubos",
              body: r`La pintura cubre **área**. Pero el agua llena **volumen** y el volumen crece aún más rápido. Haga clic en **Siguiente paso** para ver por qué.`,
              widget: {
                kind: 'walk', h: 330, label: "Escalando un cubo",
                draw: ({ k }) => {
                  const n = k >= 3 ? 3 : 2, lit = k === 1 ? "arriba" : k >= 2 ? 'all' : null;
                  return [
                    ...isoCube(150, 280 - 38, 1, 38, lit === 'top' ? "arriba" : lit === 'all' ? 'all' : null), label(150, 314, "borde 1", { size: 14 }),
                    ...isoCube(390, 280 - 38 * n, n, 38, lit), label(390, 314, `borde ${n}: factor de escala ${n}`, { size: 14 }),
                    k === 1 ? label(390, 30, `cara superior: ${n} × ${n} = ${n * n} cuadrados`, { size: 15 }) : null,
                    k >= 2 ? label(390, 30, `${n} × ${n} × ${n} = ${n ** 3} cubos pequeños`, { size: 15 }) : null,
                  ];
                },
                steps: [
                  r`Un cubo pequeño con aristas de 1 y una copia ampliada en un factor de 2: cada arista ahora es 2.`,
                  r`**Área.** Cada cara del cubo grande es $2 \times 2 = 4$ cuadrados pequeños. Las áreas crecen en $2^2 = 4$.`,
                  r`**Volumen.** El cubo grande tiene 2 capas, cada una $2 \times 2$: son cubos pequeños $2 \times 2 \times 2 = 8$. Los volúmenes crecen en $2^3 = 8$.`,
                  r`En su lugar, escale en 3: cada cara contiene $3^2 = 9$ cuadrados y el cubo contiene $3^3 = 27$ cubos pequeños.`,
                  r`**La regla para cualquier factor de escala $k$:** las longitudes crecen $k$ veces, las áreas $k^2$ veces, los volúmenes $k^3$ veces. La pintura sigue el área; el agua, el peso y la cantidad de material siguen al volumen.`,
                ],
              },
            },
            {
              type: 'numeric',
              title: "Los volúmenes escalan por el cubo.",
              prompt: r`Un modelo a escala 1:50 de un tanque de agua tiene capacidad para 1 litro. ¿Cuántos litros cabe en el tanque real?`,
              hint: r`El agua llena el volumen, así que multiplíquelo por $50^3$.`,
              unit: 'L',
              answer: 125000,
              explain: r`Los volúmenes aumentan a $50^3 = 125{,}000$, por lo que el depósito tiene capacidad para 125.000 litros. Las longitudes aumentan en 50, las áreas en 2.500 y los volúmenes en 125.000.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El peso de un gigante",
              prompt: r`Una estatua es una copia exacta de una persona de 70 kg, ampliada 3 veces en todas direcciones, hecha de un material de la misma densidad. ¿Cuál es su masa, en kg?`,
              unit: 'kg',
              answer: 1890,
              wrong: [{ v: 210, why: "La masa depende del volumen, que aumenta en 3³ = 27." }, { v: 630, why: "Ese es el factor de área (9). La masa va con el volumen: 27." }],
              explain: r`El volumen (y por tanto la masa) escala en $3^3 = 27$: $70 \times 27 = 1890$ kg. Las secciones transversales de los huesos de sus piernas solo crecen $3^2 = 9$, por lo que cada centímetro cuadrado de hueso soporta tres veces la carga. Por eso los verdaderos gigantes colapsarían, una idea que Galileo explicó en 1638.`,
            },
          ],
          recap: [
            "Una escala de 1: n significa que las longitudes reales son n veces las dibujadas.",
            r`Longitudes de escala por $k$: las áreas escalan por $k^2$, los volúmenes por $k^3$.`,
            "Esta ley del cubo cuadrado limita el tamaño que pueden crecer los animales y las estructuras.",
          ],
        },
      ],
    },
    {
      title: "Porcentajes",
      summary: "Por cien, cambios, intereses y trampas.",
      lessons: [
        {
          id: 'percent',
          title: "Tanto por ciento",
          summary: "Porcentaje de un número",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Porcentaje significa por cien",
              body: r`"Porcentaje" significa "sobre 100": $35\% = \tfrac{35}{100} = 0.35$.

- Para encontrar $p\%$ de $x$: multiplica $x$ por $\frac{p}{100}$.
- Para encontrar qué porcentaje $a$ es de $b$: calcule $\frac{a}{b} \times 100\%$.

Dato útil: $x\%$ de $y$ = $y\%$ de $x$. Entonces el 8% de 25 es lo mismo que el 25% de 8, que es 2.`,
            },
            {
              type: 'numeric',
              title: "Un consejo",
              prompt: r`¿Qué es el 15% de \$60?`,
              unit: "dolares",
              answer: 9,
              wrong: [{ v: 4, why: r`15% significa $\tfrac{15}{100}$: $0.15 \times 60$.` }, { v: 900, why: "Dividir por 100: 15% es 0,15." }],
              explain: r`$15\% = 0.15$ y $0.15 \times 60 = 9$. Atajo mental: el 10% es \$6, el 5% es \$3, por lo que el 15% es \$9.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Sombrea el porcentaje",
              prompt: r`Un jugador de baloncesto anota 18 de sus 24 tiros libres. Sombrea el cuadrado de cien para mostrar su tasa de éxito como porcentaje.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 10, grid: false, axes: false, equal: true, maxWidth: 300,
                params: { p: { min: 0, max: 100, step: 1, value: 50, label: "porcentaje sombreado", color: 'violet', format: (v) => `${v}%` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let i = 0; i < 100; i++) {
                    const x = i % 10, y = 9 - Math.floor(i / 10);
                    els.push(s('rect', { x: plot.X(x) + 1, y: plot.Y(y + 1) + 1, width: plot.X(1) - plot.X(0) - 2, height: plot.Y(0) - plot.Y(1) - 2, rx: 2, class: i < p.p ? 'fl-violet' : 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 1 }));
                  }
                  return els;
                },
                readout: (p) => r`$${p.p}\%$ $= \tfrac{${p.p}}{100}$`,
                goal: (p) => p.p === 75,
                hint: r`$\tfrac{18}{24}$ simplifica a una fracción que conoces bien.`,
                solution: { p: 75 },
              },
              explain: r`$\tfrac{18}{24} = \tfrac34 = \tfrac{75}{100} = 75\%$. La conversión a "sobre 100" le permite comparar tasas con diferentes totales: el 75% supera, digamos, a 13 sobre 20 (65%).`,
            },
            {
              type: 'numeric',
              title: "Puntuación de la prueba",
              prompt: "Obtuviste una puntuación de 42 sobre 60 en un examen. ¿Qué porcentaje es ese?",
              unit: '%',
              answer: 70,
              wrong: [{ v: 42, why: r`$\frac{42}{60} \times 100$.` }],
              explain: r`$\frac{42}{60} = 0.7 = 70\%$.`,
            },
            {
              type: 'mcq',
              title: "Fracciones, decimales, porcentajes.",
              prompt: r`¿Cuál es más grande: $\tfrac58$, $0.6$ o $62\%$?`,
              cols: 3,
              choices: [
                { t: r`$\tfrac58$`, ok: true },
                { t: r`$0.6$`, why: r`$0.6 = 60\%$, menos que $\tfrac58 = 62.5\%$.` },
                { t: r`$62\%$`, why: r`Cerca, pero $\tfrac58 = 62.5\%$.` },
              ],
              explain: r`Convierte todo a porcentajes: $\tfrac58 = 62.5\%$, $0.6 = 60\%$ y $62\%$. Entonces $\tfrac58$ gana por un pelo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El truco del intercambio",
              prompt: "Sin calculadora: ¿cuánto es el 4% de 75?",
              answer: 3,
              wrong: [{ v: 30, why: r`Utiliza el swap: 4% de 75 = 75% de 4 = 3.` }],
              explain: r`4% de 75 = 75% de 4 = 3. Eso es porque $\frac{4}{100} \times 75 = \frac{75}{100} \times 4$.`,
            },
          ],
          recap: [
            r`$p\%$ significa $\frac{p}{100}$. Para encontrar $p\%$ de $x$, multiplique.`,
            r`$a$ como porcentaje de $b$ es $\frac{a}{b} \times 100\%$.`,
            "Convertir a porcentajes para comparar fracciones y decimales; x% de y es igual a y% de x.",
          ],
        },
        {
          id: 'percent-change',
          title: "Cambio porcentual",
          summary: "Arriba, abajo y atrás otra vez",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Multiplicadores",
              body: r`Un cambio porcentual es más fácil como **multiplicador**:
- hasta $p\%$: multiplicar por $1 + \frac{p}{100}$ (hasta un 20% significa × 1,2),
- bajar $p\%$: multiplicar por $1 - \frac{p}{100}$ (bajar un 20% significa × 0,8).

Los cambios sucesivos se multiplican juntos. Y el **cambio porcentual** de un valor antiguo a uno nuevo es
$$\frac{\text{nuevo} - \text{anterior}}{\text{anterior}} \times 100\%.$$`,
            },
            {
              type: 'mcq',
              title: "Arriba y luego abajo",
              prompt: "Una acción sube un 50% y luego cae un 50%. En general, en comparación con el lugar donde empezó, es...",
              choices: [
                { t: "25% menos", ok: true },
                { t: "De vuelta donde empezó", why: r`La caída del 50% se aplica al valor mayor y aumentado. $\$100 \to \$150 \to \$75$.` },
                { t: "25% más alto", why: r`$100 \times 1.5 \times 0.5 = 75$, que es más bajo.` },
              ],
              explain: r`$\$100 \to \$150$ (hasta un 50%) $\to \$75$ (hasta un 50% **de 150**). Los cambios porcentuales se multiplican: $1.5 \times 0.5 = 0.75$, una pérdida del 25%.`,
            },
            {
              type: 'numeric',
              title: "¿Qué base?",
              prompt: r`El precio va desde £80 hasta £100. ¿En qué porcentaje aumentó?`,
              unit: '%',
              answer: 25,
              wrong: [{ v: 20, why: "Eso se divide por el nuevo precio. El cambio porcentual utiliza el valor anterior: 20 ÷ 80." }],
              explain: r`$\frac{100 - 80}{80} = \frac{20}{80} = 25\%$. Pero volver de £100 a £80 es una disminución del **20 %**, ya que ahora la base es 100. La misma brecha de £20, diferentes porcentajes.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Deshacer un descuento",
              prompt: r`Un artículo de £100 se reduce en un 50%. ¿Qué porcentaje de aumento lo lleva de nuevo a exactamente £100?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 140, grid: false, axes: false, height: 240,
                params: { p: { min: 0, max: 150, step: 5, value: 50, label: "aumentar", color: 'teal', format: (v) => `${v}%` } },
                extra: ({ plot, p, s }) => {
                  const vals = [[1, 100, 'blue', 'start'], [3, 50, 'coral', '−50%'], [5, 50 * (1 + p.p / 100), 'teal', `+${p.p}%`]];
                  const els = [], labels = [];
                  for (const [x, v, c, lab] of vals) {
                    els.push(s('rect', { x: plot.X(x - 0.6), y: plot.Y(v), width: plot.X(x + 0.6) - plot.X(x - 0.6), height: plot.Y(0) - plot.Y(v), rx: 5, class: `fl-${c}` }));
                    labels.push(s('text', { x: plot.X(x), y: plot.Y(v) - 8, class: 'lbl halo-text', 'text-anchor': 'middle', text: `£${v.toFixed(2)}` }));
                    els.push(s('text', { x: plot.X(x), y: plot.Y(0) + 18, class: 'tick', 'text-anchor': 'middle', text: lab }));
                  }
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(6), y1: plot.Y(100), y2: plot.Y(100), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }), ...labels);
                  return els;
                },
                readout: (p) => r`$100 \times 0.5 \times ${(1 + p.p / 100).toFixed(2)} = ${(50 * (1 + p.p / 100)).toFixed(2)}$`,
                goal: (p) => Math.abs(50 * (1 + p.p / 100) - 100) < 1e-9,
                hint: r`Necesitas $50 \times m = 100$, entonces $m = \frac{100}{50}$.`,
                solution: { p: 100 },
              },
              explain: r`Necesitas un multiplicador de $\frac{100}{50} = 2$: un aumento del **100%**, no del 50%. El recorte del 50% se tomó de £100; el aumento se calcula sobre las 50 libras esterlinas más pequeñas. Lo mismo ocurre con cualquier descuento: deshacer un recorte del 25% implica un aumento de $\frac{100}{75} \approx 1.333$, alrededor del 33,3%.`,
            },
            {
              type: 'numeric',
              title: "Precio de venta",
              prompt: r`Después de un descuento del 20%, una chaqueta cuesta \$80. ¿Cuál era el precio original?`,
              unit: "dolares",
              answer: 100,
              wrong: [{ v: 96, why: r`Agregar el 20% de \$80 utiliza la base incorrecta. El descuento fue del 20% del precio **original**: $0.8 \times P = 80$.` }],
              explain: r`$0.8 \times P = 80$, entonces $P = 80 / 0.8 = \$100$. Un error muy común es volver a agregar un 20% al \$80 (dando como resultado \$96), pero el 20% se tomó del original.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El precio sube",
              prompt: "Los precios suben un 10% un año y un 10% el siguiente. ¿Cuál es el aumento porcentual total durante los dos años?",
              unit: '%',
              answer: 21,
              wrong: [{ v: 20, why: r`El segundo 10% se aplica al precio ya aumentado: $1.1 \times 1.1 = 1.21$.` }],
              explain: r`$1.1 \times 1.1 = 1.21$: un aumento del 21%. El 1% adicional es el 10% del 10% del primer año. Eso es agravar la acción.`,
            },
          ],
          recap: [
            "Arriba p% significa × (1 + p/100). Abajo p% significa × (1 − p/100). Los cambios sucesivos se multiplican.",
            "El cambio porcentual siempre se mide a partir del valor anterior.",
            "Para deshacer un descuento, divida por el multiplicador: −50% necesita +100% para recuperarse y −25% necesita alrededor de +33,3%.",
          ],
        },
        {
          id: 'interest',
          title: "Interés y capitalización",
          summary: "Dinero que crece sobre sí mismo",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Simple versus compuesto",
              body: r`Pon £1000 en una cuenta de ahorros pagando el 5% al año.

- **El interés simple** paga el 5% de las £1000 originales cada año: £50 al año, por lo que después de 10 años tendrías £1500.
- **El interés compuesto** paga el 5 % de lo que haya en la cuenta, incluidos los intereses pasados. Cada año se multiplica el saldo por 1,05:
$$\text{saldo después de } n \text{ años} = 1000 \times 1.05^n$$`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Viéndolo crecer",
              body: r`Compara el interés simple y compuesto sobre £1000. Cambiar la tasa de interés.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 0, ymax: 10000, grid: 5, gridY: 2000, height: 280, padL: 56, axes: { xlabel: "años", ylabel: "saldo (£)" },
                params: { rate: { min: 1, max: 10, step: 0.5, value: 5, label: "tasa de interés", color: 'violet', format: (v) => `${fix(v, 1)}%` } },
                curves: [
                  { f: (n, p) => 1000 * (1 + (p.rate / 100) * n), color: 'blue', width: 2.5, dash: true },
                  { f: (n, p) => 1000 * (1 + p.rate / 100) ** n, color: 'violet', width: 3.5 },
                ],
                readout: (p) => r`después de 30 años: simple £${Math.round(1000 * (1 + (p.rate / 100) * 30)).toLocaleString('es-ES')}, $\;$ compuesto **£${Math.round(1000 * (1 + p.rate / 100) ** 30).toLocaleString('es-ES')}**`,
              },
              after: r`Al principio, los dos apenas difieren, pero la capitalización disminuye dramáticamente con el paso de las décadas: el interés genera interés. Al 8% durante 30 años, la capitalización genera casi tres veces más que el interés simple.`,
            },
            {
              type: 'numeric',
              title: "Diez años al 5%",
              prompt: r`Se invierten £1000 al 5% de interés compuesto. ¿Cuánto vale después de 10 años? (Libra más cercana).`,
              unit: '£',
              answer: Math.round(1000 * 1.05 ** 10),
              tol: 1,
              wrong: [{ v: 1500, why: "Eso es interés simple. El interés compuesto se multiplica por 1,05 diez veces." }],
              explain: r`$1000 \times 1.05^{10} \approx £1629$, alrededor de £129 más de lo que daría el simple interés.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Duplica tu dinero",
              prompt: r`Encuentra la tasa de interés (al 0,1%) más cercano que duplica su dinero en exactamente **10 años**, con una precisión del 1%.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 3, grid: 1, gridY: 0.5, height: 260, axes: { xlabel: "años", ylabel: "factor de crecimiento" },
                params: { rate: { min: 3, max: 12, step: 0.1, value: 5, label: "tasa de interés", color: 'teal', format: (v) => `${v.toFixed(1)}%` } },
                curves: [{ f: (n, p) => (1 + p.rate / 100) ** n, color: 'teal', width: 3 }, { f: () => 2, color: 'coral', dash: true, width: 2 }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(10), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(3), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' })],
                readout: (p) => r`$${(1 + p.rate / 100).toFixed(3)}^{10} = ${((1 + p.rate / 100) ** 10).toFixed(3)}$`,
                goal: (p) => Math.abs((1 + p.rate / 100) ** 10 - 2) < 0.01,
                hint: "Prueba una tasa un poco por encima del 7%.",
                solution: { rate: 7.2 },
              },
              explain: r`Aproximadamente **7,2%**: $1.072^{10} \approx 2.00$. Aviso $7.2 \times 10 = 72$. Esa es la **regla del 72**: el dinero se duplica en aproximadamente $\frac{72}{\text{tasa}}$ años.`,
            },
            {
              type: 'numeric',
              title: "Capitalización mensual",
              prompt: r`Una tarjeta cobra un 12 % anual, compuesto **mensual** (1 % cada mes). ¿Cuál es la tasa anual efectiva? (Porcentaje, 2 decimales.)`,
              unit: '%',
              answer: (Math.pow(1.01, 12) - 1) * 100,
              tol: 0.01,
              explain: r`$1.01^{12} - 1 \approx 12.68\%$. Cuanto más a menudo se acumula el interés, más se acumula; esta "tasa anual efectiva" (a menudo llamada AER o APY) es el verdadero costo anual.`,
            },
            { /*anim:ratios*/
              type: 'explain',
              kicker: "Explora",
              title: "La pregunta de Bernoulli",
              body: r`En 1683, Jacob Bernoulli hizo una extraña pregunta. Un banco paga **100%** de interés al año. ¿Es mejor obtener el 100% una vez, el 50% dos veces o una pequeña porción cada día? Observa cómo crecen £1000 en un año a medida que los intereses se pagan cada vez con más frecuencia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 800, ymax: 2900, grid: 0.25, gridY: 250, height: 300, padL: 60,
                axes: { xlabel: "año", ylabel: "saldo (£)", yAt: 800, yticks: 500, xticks: 0.25 },
                animate: { param: 't', speed: 0.6, max: 11, autoplay: true },
                curves: [
                  { f: (x) => 1000 * Math.exp(x), color: 'muted', dash: true, width: 1.5 },
                  { f: (x, p) => { const n = [1, 2, 3, 4, 6, 12, 24, 52, 365][Math.min(8, Math.floor(p.t))]; return 1000 * (1 + 1 / n) ** Math.floor(n * x + 1e-9); }, color: 'violet', width: 3, n: 1500 },
                ],
                extra: ({ plot, p, s }) => {
                  const n = [1, 2, 3, 4, 6, 12, 24, 52, 365][Math.min(8, Math.floor(p.t))], v = 1000 * (1 + 1 / n) ** n;
                  return [
                    s('circle', { cx: plot.X(1), cy: plot.Y(v), r: 6, class: 'fl-violet' }),
                    s('text', { x: plot.X(0.97), y: plot.Y(1000 * Math.E) - 12, 'text-anchor': 'end', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-3)', text: "límite: £2718.28" }),
                  ];
                },
                readout: (p) => { const k = Math.min(8, Math.floor(p.t)), n = [1, 2, 3, 4, 6, 12, 24, 52, 365][k]; return `pagado ${["una vez al año", "dos veces al año", "3 veces al año", "trimestralmente", "cada 2 meses", "mensual", "dos veces al mes", "semanal", "diariamente"][k]} (${n}×, cada uno a ${fix(100 / n, 2)}%): **£${fix(1000 * (1 + 1 / n) ** n, 2)}** después de un año`; },
              },
              after: r`Pagar más a menudo ayuda, pero cada vez menos: una vez al año da 2.000 £, mensualmente 2.613,04 £, diario 2.714,57 £. Ni siquiera pagar cada instante puede superar **£2718,28**, la curva discontinua. Ese techo es $1000 \times e$, donde $e = 2.71828\ldots$ es el número que Bernoulli encontró escondido dentro del interés compuesto:
            $$\left(1 + \tfrac1n\right)^n \to e \quad\text{as } n \to \infty.$$`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Regla del 72",
              prompt: r`Utilizando la regla del 72, ¿aproximadamente cuántos años se necesitan para que los precios se dupliquen si la inflación es del 6% anual?`,
              unit: "años",
              answer: 12,
              tol: 0.1,
              wrong: [{ v: 16.7, tol: 0.1, why: "Eso es 100 ÷ 6, crecimiento simple. La capitalización se duplica más rápido: 72 ÷ 6." }],
              explain: r`$\frac{72}{6} = 12$ años (la respuesta exacta es 11,9). La misma regla se aplica a las deudas: una tarjeta de crédito que cobra un 24% al año duplica el saldo impago en aproximadamente 3 años.`,
            },
          ],
          recap: [
            "El interés simple se paga sobre el monto original; El interés compuesto se paga sobre el saldo creciente.",
            r`Crecimiento compuesto: cantidad $= P(1 + r)^n$.`,
            "Regla del 72: tiempo de duplicación ≈ 72 ÷ tasa (en %).",
          ],
        },
        {
          id: 'percent-traps',
          title: "Trampas porcentuales",
          summary: "Lee atentamente los números",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Dos formas de describir un cambio",
              body: r`Un club crece de 20 miembros a 30. Puedes describir eso de dos maneras:

- **Cambio absoluto:** cuánto se agregó. Aumentó en **10 miembros**.
- **Cambio relativo:** el cambio comparado con donde comenzó. $\frac{10}{20} = 50\%$, por lo que creció un **50%**.

Ambas cosas son ciertas, pero pueden parecer muy diferentes. Una cosa pequeña que se duplica tiene un cambio relativo de +100%, incluso si el cambio absoluto es pequeño.

Cuando la cantidad *ya* es un porcentaje, como una tasa de interés, la brecha absoluta tiene su propio nombre: **puntos porcentuales**. Una tasa que iba del 4% al 6% aumentó **2 puntos porcentuales**, pero $\frac{2}{4} = 50\%$ en términos relativos.

La mayoría de las trampas porcentuales provienen de mezclarlos o de olvidar de qué se toma **el porcentaje**.`,
            },
            {
              type: 'mcq',
              title: "Riesgo duplicado",
              body: r`Un titular dice: "Nuevo estudio: ¡Beber X **duplica** el riesgo de padecer una enfermedad rara!" El riesgo pasa de 1 entre 100.000 a 2 entre 100.000.`,
              prompt: "¿Cuánto ha aumentado el riesgo real?",
              choices: [
                { t: "En 0,001 puntos porcentuales: del 0,001% al 0,002%", ok: true },
                { t: "En un 100%, por lo que ahora es muy peligroso.", why: "Es un aumento del 100% **relativo**, pero el riesgo **absoluto** sigue siendo pequeño." },
              ],
              explain: r`El riesgo **relativo** se duplicó (+100%), pero el riesgo **absoluto** aumentó solo 1 entre 100.000. Los titulares suelen citar cambios relativos porque suenan dramáticos. Pregunte siempre: ¿cuál es el riesgo real?`,
            },
            {
              type: 'mcq',
              title: "Puntos vs porcentaje",
              prompt: "Una tasa de interés aumenta del 2% al 3%. ¿Qué descripción es correcta?",
              choices: [
                { t: "Aumentó 1 punto porcentual, lo que supone un aumento del 50%.", ok: true },
                { t: "Aumentó un 1%", why: r`Aumentó 1 **punto porcentual**. Como porcentaje del 2% original, eso es un aumento del 50%.` },
                { t: "Aumentó un 3%", why: "Compara 3 con 2: aumento de 1 punto porcentual, o 50% en relación con la tasa inicial." },
              ],
              explain: r`La diferencia entre dos porcentajes se mide en **puntos porcentuales**: $3 - 2 = 1$ punto. El cambio relativo es $\frac{1}{2} = 50\%$. Mezclarlos causa una confusión infinita en las noticias.`,
            },
            {
              type: 'mcq',
              title: "Porcentajes promedio",
              prompt: r`Las ventas de una tienda aumentaron un 10% en su pequeña tienda en línea (10.000 libras esterlinas de ventas) y cayeron un 10% en su gran tienda de la calle principal (90.000 libras esterlinas). ¿Las ventas totales aumentaron, disminuyeron o se mantuvieron igual?`,
              choices: [
                { t: "Cayó un 8%", ok: true },
                { t: "Se mantuvo igual: +10% y −10% cancelar", why: "Los porcentajes de diferentes bases no se pueden promediar simplemente. La caída del 10% corresponde a una cantidad mucho mayor." },
                { t: "rosa", why: "En línea ganó £1.000 pero la calle principal perdió £9.000." },
              ],
              explain: r`En línea: $+£1{,}000$. Calle principal: $-£9{,}000$. Total: de £100.000 a £92.000, una caída del 8%. Los porcentajes sólo promedian de manera justa cuando sus bases son del mismo tamaño.`,
            },
            {
              type: 'numeric',
              title: "Precio con impuestos incluidos",
              prompt: r`Un portátil cuesta £720, 20% de IVA incluido. ¿Cuál es su precio antes del IVA?`,
              unit: '£',
              answer: 600,
              wrong: [{ v: 576, why: "Restar el 20% de £720 utiliza la base incorrecta. El IVA era el 20% del precio antes de impuestos: 1,2 × P = 720." }],
              explain: r`$1.2 \times P = 720$, por lo que $P = £600$ (el IVA es de £120). La misma trampa del "porcentaje inverso" que ocurre con los descuentos.`,
            },
            {
              type: 'interactive',
              title: "Arriba, luego abajo",
              body: r`Un precio sube $x\%$ y luego baja $x\%$. Elige $x$ para que el precio final sea **91%** del original.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 3, grid: false, axes: false, height: 200,
                params: { x: { min: 0, max: 60, step: 1, value: 10, label: "porcentaje $x$", color: 'coral', format: (v) => `${v}%` } },
                extra: ({ plot, p, s }) => { const a = 100, b = 100 * (1 + p.x / 100), c = b * (1 - p.x / 100), W = (v) => (v / 170) * 8.5; return [[a, 2.4, 'fl-blue', 'start'], [b, 1.5, 'fl-coral', `+${p.x}%`], [c, 0.6, 'fl-teal', `−${p.x}%`]].flatMap(([v, y, cls, lab]) => [s('rect', { x: plot.X(1.2), y: plot.Y(y + 0.3), width: plot.X(W(v)) - plot.X(0), height: plot.Y(0) - plot.Y(0.6), rx: 4, class: cls }), s('text', { x: plot.X(1.1), y: plot.Y(y) + 5, 'text-anchor': 'end', class: 'tick', text: lab }), s('text', { x: plot.X(1.2 + W(v)) + 6, y: plot.Y(y) + 5, class: 'tick', text: v.toFixed(1) })]); },
                readout: (p) => `precio final: **${(100 * (1 + p.x / 100) * (1 - p.x / 100)).toFixed(1)}%** del original`,
                goal: (p) => Math.abs((1 + p.x / 100) * (1 - p.x / 100) - 0.91) < 1e-9,
                hint: r`El precio final es $(1 + x)(1 - x) = 1 - x^2$ del original.`,
                solution: { x: 30 },
              },
              explain: r`$(1.3)(0.7) = 0.91$: una subida del 30% seguida de una caída del 30% te deja un 9% abajo, porque la caída se toma de un número mayor. En general, con $x$ escrito como decimal, $(1 + x)(1 - x) = 1 - x^2$, la pérdida es $x^2$. Por eso "un 50% más, un 50% menos" deja sólo el 75%.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Encuesta de 10",
              body: r`Un anuncio dice: "¡El 80% de los dentistas recomiendan la pasta de dientes Brite!" La letra pequeña dice que se preguntó a 10 dentistas y cada uno de ellos podía recomendar varias marcas.`,
              prompt: "¿Cuántos dentistas recomendaron Brite?",
              answer: 8,
              wrong: [{ v: 80, why: "Sólo se encuestaron 10 dentistas. El 80% de 10 es 8." }],
              explain: r`El 80% de 10 son solo 8 dentistas y, dado que podrían recomendar varias marcas, es posible que otras pastas de dientes hayan obtenido una puntuación igual de alta. Una pequeña muestra más una pregunta vaga forman un porcentaje que suena impresionante pero casi sin sentido.`,
            },
          ],
          recap: [
            "El cambio relativo (un porcentaje) difiere del cambio absoluto (la cantidad real).",
            "Las diferencias entre porcentajes se miden en puntos porcentuales.",
            "No se pueden promediar porcentajes de diferentes bases; Siempre verifique la base y el tamaño de la muestra.",
          ],
        },
      ],
    },
  ],
};
