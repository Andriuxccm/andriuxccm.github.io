import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const A = [1, 3], B = [7, 2];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// rearrangement: three products with prices, three quantities to assign
const PRICE = [5, 3, 2], QTY = [40, 25, 10];
const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const revenue = (k) => PERMS[k].reduce((t, j, i) => t + PRICE[i] * QTY[j], 0);

export default {
  id: 'inequalities',
  subject: 'math',
  title: "Inecuaciones",
  level: "Intermedio",
  cover: 'inequalities',
  tagline: "Encuentra lo mejor posible sin cálculo: cuadrados, AM-GM, triángulos y Cauchy-Schwarz.",
  description: r`Algunos de los hechos más útiles en matemáticas son las desigualdades. Partiendo del humilde hecho de que los cuadrados nunca son negativos, descubra la desigualdad AM-GM y su prueba geométrica, resuelva acertijos de esgrima y promediación, encuentre caminos más cortos con reflexiones y encuentre la desigualdad de Cauchy-Schwarz.`,
  prereq: "Ecuaciones cuadráticas y polinomios",
  chapters: [
    {
      title: "Medios",
      summary: "De cuadrados a AM-GM.",
      lessons: [
        {
          id: 'squares',
          title: "Los cuadrados nunca son negativos",
          summary: "La raíz de todas las desigualdades",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Un comienzo sencillo",
              body: r`Para cualquier número real $t$, $t^2 \ge 0$. Es casi demasiado obvio decirlo, pero genera un gran número de desigualdades. Toma $t = a - b$:
$$(a - b)^2 \ge 0 \quad\Longrightarrow\quad a^2 + b^2 \ge 2ab$$
con igualdad exactamente cuando $a = b$. Para un $x$ positivo, ponga $a = \sqrt x$ y $b = \frac{1}{\sqrt x}$:
$$x + \frac1x \ge 2$$
Un número positivo más su recíproco siempre es al menos 2.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra el mínimo",
              prompt: r`Arrastra el punto para encontrar el valor más pequeño de $f(x) = x + \dfrac{4}{x}$ para $x > 0$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8, ymin: 0, ymax: 10, grid: 1, gridY: 2, height: 300,
                params: { x: { min: 0.5, max: 8, step: 0.05, value: 6, slider: false } },
                curves: [{ f: (x) => x + 4 / x, from: () => 0.4, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.x, y: (p) => p.x + 4 / p.x, drag: { x: 'x' }, color: 'coral' }],
                readout: (p) => r`$f(${p.x.toFixed(2)}) = ${(p.x + 4 / p.x).toFixed(3)}$`,
                goal: (p) => Math.abs(p.x - 2) < 0.026,
                hint: r`Escribe $x + \frac4x = \left(\sqrt x - \frac{2}{\sqrt x}\right)^2 + 4$. ¿Cuándo el cuadrado es cero?`,
                solution: { x: 2 },
              },
              explain: r`El mínimo es **4**, en $x = 2$. Prueba sin cálculo: $x + \frac4x - 4 = \left(\sqrt x - \frac{2}{\sqrt x}\right)^2 \ge 0$, con igualdad cuando $\sqrt x = \frac{2}{\sqrt x}$, es decir $x = 2$.`,
            },
            {
              type: 'numeric',
              title: "Ahora tú",
              prompt: r`¿Cuál es el valor más pequeño de $x + \dfrac{9}{x}$ para $x > 0$?`,
              answer: 6,
              wrong: [{ v: 3, why: r`Ahí es donde ocurre el mínimo ($x = 3$). El valor mínimo es $3 + \frac93$.` }, { v: 10, why: r`Eso es en $x = 1$. Prueba $x = 3$.` }],
              explain: r`Con el mismo truco, $x + \frac9x \ge 2\sqrt{9} = 6$, llegó a $x = 3$. En general $x + \frac{k}{x} \ge 2\sqrt k$.`,
            },
            {
              type: 'numeric',
              title: "Completa el cuadrado",
              prompt: r`¿Cuál es el valor más pequeño de $x^2 - 6x + 13$?`,
              answer: 4,
              wrong: [{ v: 13, why: r`Ese es el valor en $x = 0$. Completa el cuadrado: $(x - 3)^2 + 4$.` }, { v: 3, why: r`Ahí es donde ocurre el mínimo. El valor mínimo es $(3-3)^2 + 4$.` }],
              hint: r`Reduzca a la mitad el $-6$ para obtener $-3$: $(x - 3)^2 = x^2 - 6x + 9$. Entonces $x^2 - 6x + 13 = (x - 3)^2 + 4$. ¿Cuál es el valor más pequeño que puede tomar un cuadrado?`,
              explain: r`$x^2 - 6x + 13 = (x - 3)^2 + 4$. Un cuadrado nunca es negativo, por lo que el mínimo es **4**, en $x = 3$. Completar el cuadrado convierte minimizar en leer un número.`,
            },
            {
              type: 'numeric',
              title: "Dos variables",
              prompt: r`Completa ambos cuadrados para encontrar el valor más pequeño de $x^2 + y^2 - 2x + 4y + 10$.`,
              answer: 5,
              explain: r`$x^2 - 2x + y^2 + 4y + 10 = (x - 1)^2 + (y + 2)^2 + 5$. Ambos cuadrados son al menos 0, por lo que el mínimo es **5**, en $(1, -2)$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un rompecabezas del cuarto poder",
              prompt: r`¿Cuál es el valor más pequeño de $x^4 - 4x^2 + 7$ (para cualquier $x$ real)?`,
              answer: 3,
              wrong: [{ v: 7, why: r`Ese es el valor en $x = 0$, pero otros valores de $x$ funcionan mejor. Trate a $x^2$ como la incógnita y complete el cuadrado.` }, { v: 2, why: r`Ese es el valor mínimo de $x^2$. Vuelva a colocarlo.` }],
              hint: r`Escribe $u = x^2$. Entonces la expresión es $u^2 - 4u + 7$: completa el cuadrado en $u$, como en las preguntas anteriores.`,
              explain: r`Trate a $x^2$ como una única incógnita: $x^4 - 4x^2 + 7 = (x^2 - 2)^2 + 3 \ge 3$, con igualdad cuando $x^2 = 2$, es decir, $x = \pm\sqrt2$. "Escríbelo como un cuadrado más algo" funciona incluso cuando lo que se está elevando al cuadrado es en sí mismo un cuadrado.`,
            },
          ],
          recap: [
            r`$(a - b)^2 \ge 0$ da $a^2 + b^2 \ge 2ab$.`,
            r`Para $x > 0$: $x + \frac{k}{x} \ge 2\sqrt k$, con igualdad en $x = \sqrt k$.`,
            "Los casos de igualdad te dicen dónde está el óptimo.",
          ],
        },
        {
          id: 'amgm',
          title: "La desigualdad AM-GM",
          summary: "Promedios y productos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una prueba de imagen",
              body: r`La **media aritmética** de dos números positivos es $\frac{a + b}{2}$; su **media geométrica** es $\sqrt{ab}$. Coloque $a$ y $b$ de extremo a extremo como el diámetro de un semicírculo. El radio es la media aritmética. La perpendicular en la unión llega hasta el círculo a la altura $\sqrt{ab}$, la media geométrica. Mueve la unión.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 10.5, ymin: -1.2, ymax: 5.6, grid: false, axes: false, equal: true, maxWidth: 540,
                params: { a: { min: 0.5, max: 9.5, step: 0.5, value: 2, label: 'a', color: 'blue', format: (v) => `a = ${fix(v, 1)}, b = ${fix(10 - v, 1)}` } },
                extra: ({ plot, p, s }) => {
                  const g = Math.sqrt(p.a * (10 - p.a)), u = plot.X(1) - plot.X(0);
                  return [
                    s('path', { d: `M${plot.X(0)} ${plot.Y(0)} A${5 * u} ${5 * u} 0 0 1 ${plot.X(10)} ${plot.Y(0)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }),
                    s('line', { x1: plot.X(0), x2: plot.X(p.a), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--blue)', 'stroke-width': 5 }),
                    s('line', { x1: plot.X(p.a), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--coral)', 'stroke-width': 5 }),
                    s('line', { x1: plot.X(5), x2: plot.X(5), y1: plot.Y(0), y2: plot.Y(5), stroke: 'var(--teal)', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }),
                    s('line', { x1: plot.X(p.a), x2: plot.X(p.a), y1: plot.Y(0), y2: plot.Y(g), stroke: 'var(--violet)', 'stroke-width': 4 }),
                    s('circle', { cx: plot.X(p.a), cy: plot.Y(g), r: 6, class: 'fl-violet' }),
                    s('text', { x: plot.X(5) + 8, y: plot.Y(4.4), class: 'lbl', style: 'fill: var(--teal)', text: 'AM' }),
                    s('text', { x: plot.X(p.a) + (p.a < 5 ? -10 : 10), y: plot.Y(g / 2), class: 'lbl', 'text-anchor': p.a < 5 ? 'end' : 'start', style: 'fill: var(--violet)', text: 'GM' }),
                  ];
                },
                readout: (p) => r`$\text{AM} = \frac{${fix(p.a, 1)} + ${fix(10 - p.a, 1)}}{2} = 5$, $\quad \text{GM} = \sqrt{${fix(p.a, 1)} \times ${fix(10 - p.a, 1)}} = ${Math.sqrt(p.a * (10 - p.a)).toFixed(3)}$`,
              },
              after: r`Una media cuerda nunca puede ser más larga que el radio, por lo que
$$\frac{a + b}{2} \ge \sqrt{ab}$$
con igualdad sólo cuando $a = b$ (la cuerda pasa por el centro). Algebraicamente, es simplemente $(\sqrt a - \sqrt b)^2 \ge 0$ nuevamente.`,
            },
            { /*anim:inequalities*/
              type: 'explain',
              kicker: "Explora",
              title: "Cuatro rectángulos en un cuadrado.",
              body: r`Una segunda prueba fotográfica. Toma cuatro rectángulos {blue:$a \times b$} y colócalos como un molinete dentro de un cuadrado de lado $a + b$. Observa cómo $a$ y $b$ cambian, manteniendo $a + b = 10$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.7, xmax: 10.7, ymin: -0.7, ymax: 10.7, grid: false, axes: false, maxWidth: 380,
                animate: { param: 't', speed: 0.6, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const a = 5 + 3.5 * Math.cos(p.t), b = 10 - a;
                  const R = (x0, y0, w, h, o) => s('rect', { x: plot.X(Math.min(x0, x0 + w)), y: plot.Y(Math.max(y0, y0 + h)), width: Math.abs(plot.X(w) - plot.X(0)), height: Math.abs(plot.Y(0) - plot.Y(h)), stroke: 'var(--card)', 'stroke-width': 2, ...o });
                  const els = [R(0, 0, 10, 10, { fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 })];
                  // pinwheel: each rectangle a long and b high, rotated a quarter turn from the last
                  els.push(R(0, 0, a, b, { class: 'fl-blue', opacity: 0.75 }));
                  els.push(R(10, 0, -b, a, { class: 'fl-blue', opacity: 0.6 }));
                  els.push(R(10, 10, -a, -b, { class: 'fl-blue', opacity: 0.75 }));
                  els.push(R(0, 10, b, -a, { class: 'fl-blue', opacity: 0.6 }));
                  const lo = Math.min(a, b), hi = Math.max(a, b);
                  if (hi - lo > 0.02) els.push(R(lo, lo, hi - lo, hi - lo, { class: 'fl-coral', opacity: 0.85 }));
                  return els;
                },
                readout: (p) => { const a = 5 + 3.5 * Math.cos(p.t), b = 10 - a; return r`$a = ${fix(a, 2)},\ b = ${fix(b, 2)}$: $\;\blue{4ab} = ${fix(4 * a * b, 2)}$, $\;\coral{(a - b)^2} = ${fix((a - b) ** 2, 2)}$, total $(a + b)^2 = 100.00$`; },
              },
              after: r`Los cuatro rectángulos más el agujero {coral: en el medio llenan el cuadrado grande: $4ab + (a - b)^2 = (a + b)^2$. El agujero no puede tener un área negativa, por lo que $4ab \le (a + b)^2$, que es $\sqrt{ab} \le \frac{a + b}{2}$. El agujero desaparece sólo cuando $a = b$: eso es exactamente cuando las dos medias son iguales.`,
            },
            {
              type: 'numeric',
              title: "El mejor rectángulo",
              prompt: r`Un rectángulo tiene perímetro de 20 m. ¿Cuál es la mayor superficie que puede tener?`,
              unit: 'm²',
              answer: 25,
              wrong: [{ v: 100, why: "Un cuadrado de 10 × 10 tiene un perímetro de 40, no de 20." }, { v: 24, why: "Un rectángulo de 4 × 6 tiene un área de 24, pero puedes hacerlo mejor." }],
              explain: r`Lados $x$ y $y$ con $x + y = 10$. Por AM–GM, $\sqrt{xy} \le \frac{x + y}{2} = 5$, entonces $xy \le 25$, con igualdad cuando $x = y = 5$: un cuadrado.`,
            },
            {
              type: 'interactive',
              title: "Un número más su recíproco",
              body: r`Para $x$ positivo, ¿qué tan pequeño puede ser $x + \dfrac{4}{x}$? Deslice $x$ para encontrar el mínimo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8, ymin: 0, ymax: 12, grid: false, height: 280, axes: { xlabel: 'x', ylabel: 'x + 4/x', xticks: 1, yticks: 2 },
                params: { x: { min: 0.5, max: 8, step: 0.05, value: 4, label: '$x$', color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => (x > 0.3 ? x + 4 / x : NaN), color: 'violet', width: 3 }, { f: () => 4, color: 'teal', dash: true }],
                points: [{ x: (p) => p.x, y: (p) => p.x + 4 / p.x, color: 'coral' }],
                readout: (p) => `$x + 4/x = ${(p.x + 4 / p.x).toFixed(3)}$`,
                goal: (p) => Math.abs(p.x - 2) < 1e-9,
                hint: "AM-GM dice que la suma es menor cuando los dos términos son iguales.",
                solution: { x: 2 },
              },
              explain: r`Por AM–GM, $x + \frac4x \ge 2\sqrt{x \cdot \frac4x} = 2\sqrt4 = 4$, con igualdad cuando $x = \frac4x$, es decir, $x = 2$. No se necesitan cálculos: AM-GM encuentra el mínimo y demuestra que es el mínimo.`,
            },
            {
              type: 'numeric',
              title: "Tres numeros",
              prompt: r`AM–GM funciona para cualquier número de términos: $\frac{a + b + c}{3} \ge \sqrt[3]{abc}$. Si tres números positivos se multiplican hasta 27, ¿cuál es la suma más pequeña que puede ser?`,
              answer: 9,
              wrong: [{ v: 27, why: "Serían 27 + 1 + 1 sumas tipo. Iguala los tres números." }, { v: 3, why: "Esa es la raíz cúbica de 27, el promedio más pequeño posible. La suma es 3 veces eso." }],
              explain: r`$a + b + c \ge 3\sqrt[3]{27} = 9$, alcanzado cuando $a = b = c = 3$. La misma idea muestra que un cubo tiene la menor superficie de todas las cajas con un volumen determinado.`,
            },
            {
              type: 'numeric',
              title: "Producto más grande",
              prompt: r`Dos números positivos suman 20. Usando AM-GM, ¿cuál es el producto máximo que puede ser?`,
              answer: 100,
              explain: r`$\sqrt{ab} \le \frac{a + b}{2} = 10$, entonces $ab \le 100$, con igualdad cuando $a = b = 10$. Para una suma fija, el producto es mayor cuando las partes son iguales.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cercado por un río",
              widget: {
                kind: 'figure', h: 220, label: "Un rectángulo vallado por tres lados a lo largo de un río.", maxWidth: 480,
                draw: () => {
                  const wave = [...Array(49)].map((_, i) => [60 + i * 10, 34 + 5 * Math.sin(i * 0.9)]);
                  return [Dw.box(60, 26, 480, 22, 'blue', { soft: true, rx: 0 }), Dw.curve(wave, { color: 'blue', width: 2 }), Dw.label(300, 18, "río (sin valla)", { size: 13, color: 'blue' }),
                    Dw.box(150, 48, 300, 120, 'teal', { soft: true, rx: 0 }), Dw.seg([150, 48], [150, 168], { color: 'amber', width: 5 }), Dw.seg([150, 168], [450, 168], { color: 'amber', width: 5 }), Dw.seg([450, 168], [450, 48], { color: 'amber', width: 5 }),
                    Dw.label(138, 114, 'y', { size: 18, anchor: 'end', italic: true }), Dw.label(462, 114, 'y', { size: 18, anchor: 'start', italic: true }), Dw.label(300, 196, 'x', { size: 18, italic: true }), Dw.label(300, 112, "valla: x + 2y = 100", { size: 14, color: 'ink-2' })];
                },
              },
              prompt: r`Un agricultor tiene 100 m de cerca para encerrar un rectángulo a lo largo de un río recto (no se necesita cerca en el lado del río). ¿Cuál es el área más grande posible?`,
              unit: 'm²',
              answer: 1250,
              wrong: [{ v: 2500, why: r`Con lados $x$ (a lo largo del río) y $y$ (dos de ellos), la valla necesita $x + 2y = 100$, por lo que un campo $50 \times 50$ necesitaría 150 m.` }, { v: 1111, tol: 1, why: r`Ese es un cuadrado $33.3 \times 33.3$. Con un lado libre, la mejor forma es el doble de largo que de ancho.` }],
              hint: r`Sea $x$ el lado a lo largo del río y $y$ cada uno de los otros dos lados, entonces $x + 2y = 100$. Los dos números $x$ y $2y$ suman 100, por lo que AM-GM limita su producto $x \cdot 2y$. El área es la mitad de eso.`,
              explain: r`Con $x + 2y = 100$, aplique AM–GM a $x$ y $2y$: $x \cdot 2y \le \left(\frac{x + 2y}{2}\right)^2 = 2500$, entonces $xy \le 1250$. Igualdad cuando $x = 2y$: un campo de 50 m × 25 m.`,
            },
          ],
          recap: [
            r`AM–GM: $\frac{a + b}{2} \ge \sqrt{ab}$, con igualdad cuando $a = b$.`,
            "Un semicírculo lo demuestra: una media cuerda nunca excede el radio.",
            "Suma fija → producto es mayor cuando las partes son iguales.",
          ],
        },
        {
          id: 'means',
          title: "Una familia de medios",
          summary: "Armónico, geométrico, aritmético.",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cuatro medios",
              body: r`Elige dos números positivos y compara sus medias armónicas, geométricas, aritméticas y cuadráticas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5, ymin: 0, ymax: 11, grid: false, axes: false, height: 240,
                params: { a: { min: 1, max: 10, step: 0.5, value: 2, label: 'a', color: 'blue' }, b: { min: 1, max: 10, step: 0.5, value: 8, label: 'b', color: 'coral' } },
                extra: ({ plot, p, s }) => {
                  const m = [2 / (1 / p.a + 1 / p.b), Math.sqrt(p.a * p.b), (p.a + p.b) / 2, Math.sqrt((p.a * p.a + p.b * p.b) / 2)];
                  const names = ['HM', 'GM', 'AM', 'QM'], cols = ['teal', 'violet', 'amber', 'pink'];
                  return m.flatMap((v, i) => [
                    s('rect', { x: plot.X(i + 0.65), y: plot.Y(v), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(v), rx: 4, class: `fl-${cols[i]}` }),
                    s('text', { x: plot.X(i + 1), y: plot.Y(v) - 8, class: 'tick', 'text-anchor': 'middle', text: v.toFixed(2) }),
                    s('text', { x: plot.X(i + 1), y: plot.Y(0) + 18, class: 'lbl', 'text-anchor': 'middle', text: names[i] }),
                  ]);
                },
                readout: (p) => (p.a === p.b ? "Las cuatro medias son iguales cuando a = b." : "HM ≤ GM ≤ AM ≤ QM, siempre."),
              },
              after: r`Las barras siempre suben de izquierda a derecha y todas se encuentran cuando $a = b$. Cuanto más diferentes son $a$ y $b$, más se separan los medios.`,
            },
            {
              type: 'explain',
              title: "La cadena de medios",
              body: r`Para números positivos $a$ y $b$:
$$\underbrace{\frac{2}{\frac1a + \frac1b}}_{\text{armónica}} \;\le\; \underbrace{\sqrt{ab}}_{\text{geométrica}} \;\le\; \underbrace{\frac{a + b}{2}}_{\text{aritmética}} \;\le\; \underbrace{\sqrt{\frac{a^2 + b^2}{2}}}_{\text{cuadrática}}$$
Los cuatro son iguales exactamente cuando $a = b$. Para 60 y 40: $48 \le 48.99 \le 50 \le 50.99$.

AM–GM también funciona para más números: $\frac{a_1 + \dots + a_n}{n} \ge \sqrt[n]{a_1 a_2 \cdots a_n}$.`,
            },
            {
              type: 'numeric',
              title: "Velocidad media",
              prompt: r`Conduces hasta un pueblo a 60 km/h y regresas por la misma carretera a 40 km/h. ¿Cuál es su velocidad promedio para el viaje de ida y vuelta?`,
              unit: "kilómetros por hora",
              answer: 48,
              wrong: [{ v: 50, why: "Pasas más tiempo conduciendo a 40 km/h, por lo que el promedio se inclina hacia 40. Utilice distancia total ÷ tiempo total." }],
              hint: "La velocidad promedio es distancia total ÷ tiempo total. Elige una distancia conveniente, como 120 km en cada sentido, y calcule cuánto dura cada tramo.",
              explain: r`Realiza un viaje de 120 km en cada sentido: 2 h de ida, 3 h de regreso, es decir, 240 km en 5 h $= 48$ km/h. Esta es la **media armónica** $\frac{2}{\frac{1}{60} + \frac{1}{40}}$, que siempre es como máximo la media aritmética.`,
            },
            {
              type: 'numeric',
              title: "La media armónica",
              prompt: r`La media armónica de $a$ y $b$ es $\frac{2ab}{a + b}$. ¿Cuál es la media armónica de 2 y 6?`,
              answer: 3,
              wrong: [{ v: 4, why: r`Esa es la media aritmética.` }],
              explain: r`$\frac{2 \times 2 \times 6}{8} = 3$, menor que la media geométrica $\sqrt{12} \approx 3.46$ y la media aritmética 4. La media armónica es el promedio correcto para tasas en distancias iguales, como la velocidad promedio.`,
            },
            {
              type: 'numeric',
              title: "Media geométrica",
              prompt: r`¿Cuál es la media geométrica de 2 y 18?`,
              answer: 6,
              explain: r`$\sqrt{2 \times 18} = \sqrt{36} = 6$, menor que la media aritmética $10$, como promete AM-GM. Las tasas de crecimiento se combinan según la media geométrica: 100% de crecimiento y luego −50% de promedio hasta $\sqrt{2 \times 0.5} = 1$, sin crecimiento alguno.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tres numeros",
              prompt: r`Tres números positivos suman 12. ¿Cuál es el mayor producto que puede ser?`,
              answer: 64,
              wrong: [{ v: 48, why: r`Ese es $2 \times 4 \times 6$. Hazlos iguales.` }, { v: 1728, why: r`Ese es $12^3$. AM–GM da $\sqrt[3]{abc} \le \frac{12}{3} = 4$.` }],
              explain: r`$\sqrt[3]{abc} \le \frac{a + b + c}{3} = 4$, entonces $abc \le 64$, logrado por $4 \times 4 \times 4$. Partes iguales maximizan un producto con una suma fija.`,
            },
          ],
          recap: [
            "Las velocidades promedio en distancias iguales utilizan la media armónica.",
            "Armónica ≤ geométrica ≤ aritmética ≤ media cuadrática.",
            "AM-GM se extiende a cualquier número de términos.",
          ],
        },
      ],
    },
    {
      title: "Geometría y Vectores",
      summary: "Triángulos, reflejos y productos escalares.",
      lessons: [
        {
          id: 'triangle',
          title: "La desigualdad del triángulo",
          summary: "Atajos y reflexiones",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "El camino recto",
              body: r`En cualquier triángulo, cada lado es más corto que los otros dos combinados. De manera equivalente, para los puntos $P$, $Q$, $R$:
$$PR \le PQ + QR$$
Un desvío por $Q$ nunca es más corto que seguir recto. La igualdad ocurre sólo cuando $Q$ se encuentra en el segmento $PR$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El problema del río Heron",
              prompt: r`Caminas desde $A$ hasta el río (el eje horizontal) para buscar agua y luego hasta $B$. Arrastra el punto $P$ en la orilla del río para que el recorrido total $AP + PB$ sea lo más **corto** posible. (El punto débil $B'$ es $B$ reflejado en el río).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8, ymin: -2.6, ymax: 3.6, grid: 1, equal: true, maxWidth: 520, axes: false,
                params: { x: { min: 0, max: 8, step: 0.1, value: 2, slider: false } },
                points: [{ x: (p) => p.x, y: () => 0, drag: { x: 'x' }, color: 'coral', label: 'P', labelDx: 8, labelDy: 20 }],
                extra: ({ plot, p, s }) => {
                  const P = [p.x, 0], Bp = [B[0], -B[1]];
                  const L = (q1, q2, attrs) => s('line', { x1: plot.X(q1[0]), y1: plot.Y(q1[1]), x2: plot.X(q2[0]), y2: plot.Y(q2[1]), ...attrs });
                  return [
                    s('rect', { x: plot.X(0), y: plot.Y(0), width: plot.X(8) - plot.X(0), height: plot.Y(-2.6) - plot.Y(0), class: 'fl-blue-soft', opacity: 0.6 }),
                    L([0, 0], [8, 0], { stroke: 'var(--blue)', 'stroke-width': 3 }),
                    L(A, P, { stroke: 'var(--violet)', 'stroke-width': 3.5 }),
                    L(P, B, { stroke: 'var(--violet)', 'stroke-width': 3.5 }),
                    L(P, Bp, { stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }),
                    s('circle', { cx: plot.X(A[0]), cy: plot.Y(A[1]), r: 7, class: 'fl-ink' }),
                    s('circle', { cx: plot.X(B[0]), cy: plot.Y(B[1]), r: 7, class: 'fl-ink' }),
                    s('circle', { cx: plot.X(Bp[0]), cy: plot.Y(Bp[1]), r: 6, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('text', { x: plot.X(A[0]) - 12, y: plot.Y(A[1]) - 10, class: 'lbl', text: 'A' }),
                    s('text', { x: plot.X(B[0]) + 10, y: plot.Y(B[1]) - 10, class: 'lbl', text: 'B' }),
                    s('text', { x: plot.X(Bp[0]) + 10, y: plot.Y(Bp[1]) + 6, class: 'tick', text: 'B′' }),
                  ];
                },
                readout: (p) => r`$AP + PB = ${(dist(A, [p.x, 0]) + dist([p.x, 0], B)).toFixed(3)}$`,
                goal: (p) => Math.abs(p.x - 4.6) < 0.051,
                hint: r`$PB = PB'$ por cada $P$ en el río. Así que minimice $AP + PB'$: ¿cuándo será recto ese camino?`,
                solution: { x: 4.6 },
              },
              explain: r`Debido a que $PB = PB'$, la caminata es igual a $AP + PB'$, que según la desigualdad del triángulo es más corta cuando $A$, $P$, $B'$ están en línea recta. Esa línea cruza el río en $x = 4.6$, dando $\sqrt{61} \approx 7.81$. En ese punto, el camino forma ángulos iguales con el río, como un rayo de luz reflejándose en un espejo. Garza de Alejandría utilizó esto para explicar la ley de la reflexión, hace casi 2.000 años.`,
            },
            {
              type: 'mcq',
              title: "¿Puede ser un triángulo?",
              prompt: r`¿Qué conjunto de longitudes puede formar un triángulo?`,
              choices: [
                { t: '4, 5, 8', ok: true },
                { t: '3, 4, 8', why: "3 + 4 = 7 < 8: los dos lados cortos no llegan." },
                { t: '2, 3, 5', why: "2 + 3 = 5 exactamente: el “triángulo” se colapsa formando una línea recta." },
              ],
              explain: r`$4 + 5 = 9 > 8$ ✓. La prueba solo necesita verificar el lado más largo: los dos lados más cortos deben sumar **más** que él.`,
            },
            {
              type: 'mcq',
              title: "Vectores también",
              prompt: r`La desigualdad del triángulo también se cumple para los vectores: $|\mathbf{a} + \mathbf{b}| \le |\mathbf{a}| + |\mathbf{b}|$. ¿Cuándo es una igualdad?`,
              choices: [
                { t: r`Cuando los vectores apuntan en la misma dirección.`, ok: true },
                { t: r`cuando son perpendiculares`, why: r`Entonces $|\mathbf{a} + \mathbf{b}| = \sqrt{|\mathbf a|^2 + |\mathbf b|^2}$, que es menor que la suma.` },
                { t: r`nunca`, why: r`Es una igualdad exactamente cuando los dos caminos van en el mismo sentido, sin girar.` },
              ],
              explain: r`Caminar $\mathbf a$ y luego $\mathbf b$ solo cubre la distancia completa $|\mathbf a| + |\mathbf b|$ si nunca giras: misma dirección. Cualquier ángulo entre ellos acorta el resultado de la línea recta.`,
            },
            {
              type: 'numeric',
              title: "A través de la orilla",
              widget: {
                kind: 'figure', h: 260, label: "Caminando desde (0, 1) hasta la orilla y luego hasta (4, 2), con la reflexión (4, −2)", maxWidth: 460,
                draw: () => {
                  const X = (x) => 120 + x * 80, Y = (y) => 130 - y * 45, A = [X(0), Y(1)], B = [X(4), Y(2)], Bp = [X(4), Y(-2)], Pp = [X(4 / 3), Y(0)];
                  return [Dw.box(60, Y(0), 480, 130 - Y(0) + 120, 'blue', { soft: true, rx: 0 }), Dw.seg([60, Y(0)], [540, Y(0)], { color: 'blue', width: 3 }), Dw.label(530, Y(0) + 22, "orilla (eje x)", { size: 13, anchor: 'end', color: 'blue' }),
                    Dw.seg(A, Pp, { color: 'coral', width: 3 }), Dw.seg(Pp, B, { color: 'coral', width: 3 }), Dw.seg(Pp, Bp, { color: 'coral', width: 2.5, dash: '7 5' }), Dw.seg(B, Bp, { color: 'ink-3', width: 1.5, dash: '3 5' }),
                    ...Dw.point(A, '(0, 1)', { dx: -10, dy: -10, anchor: 'end' }), ...Dw.point(B, '(4, 2)', { dx: 12, dy: 5, anchor: 'start' }), ...Dw.point(Bp, '(4, −2)', { dx: 12, dy: 5, anchor: 'start', color: 'ink-2' })];
                },
              },
              prompt: r`Caminas desde $(0, 1)$ hasta la orilla (el eje $x$) y luego hasta $(4, 2)$. Refleja el segundo punto de la costa hasta $(4, -2)$: la ruta total más corta es la distancia en línea recta hasta el reflejo. ¿Cuánto dura?`,
              answer: 5,
              explain: r`La distancia de $(0, 1)$ a $(4, -2)$ es $\sqrt{4^2 + 3^2} = 5$. Cualquier otro camino hasta la orilla es más largo, según la desigualdad del triángulo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Posibles terceros lados",
              prompt: r`Un triángulo tiene lados 7 y 12. ¿Cuántas longitudes de números enteros son posibles para el tercer lado?`,
              answer: 13,
              wrong: [{ v: 12, why: r`El tercer lado $c$ debe satisfacer $5 < c < 19$: ese es $6, 7, \dots, 18$.` }, { v: 14, why: r`Los propios 5 y 19 forman triángulos degenerados (planos), por lo que están excluidos.` }],
              hint: r`El tercer lado $c$ debe ser más corto que $7 + 12$, o los otros dos lados no podrán cruzarlo. Y $7 + c$ debe ser mayor que 12. ¿Qué números enteros encajan con ambos?`,
              explain: r`Por la desigualdad del triángulo, $12 - 7 < c < 12 + 7$, entonces $5 < c < 19$: los números enteros del 6 al 18, que tienen **13** longitudes.`,
            },
          ],
          recap: [
            r`Desigualdad del triángulo: $PR \le PQ + QR$.`,
            "Reflejar un punto convierte un camino curvo en uno recto.",
            "Tres longitudes forman un triángulo cuando las dos más cortas suman más que la más larga.",
          ],
        },
        {
          id: 'cauchy',
          title: "Cauchy–Schwarz",
          summary: "Los productos escalares están acotados",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Vectores y cosenos",
              body: r`Para los vectores $\mathbf u = (a_1, a_2)$ y $\mathbf v = (b_1, b_2)$, el producto escalar es $\mathbf u \cdot \mathbf v = a_1 b_1 + a_2 b_2 = |\mathbf u|\,|\mathbf v| \cos\theta$. Desde $|\cos\theta| \le 1$:
$$(a_1 b_1 + a_2 b_2)^2 \le (a_1^2 + a_2^2)(b_1^2 + b_2^2)$$
Ésta es la **desigualdad de Cauchy-Schwarz**. Funciona en cualquier número de dimensiones y la igualdad se mantiene cuando los vectores apuntan en la misma (u opuesta) dirección.`,
            },
            {
              type: 'numeric',
              title: "Maximizar en un círculo",
              prompt: r`Si $x^2 + y^2 = 1$, ¿cuál es el mayor valor posible de $3x + 4y$?`,
              answer: 5,
              wrong: [{ v: 7, why: r`Eso necesitaría $x = y = 1$, pero luego $x^2 + y^2 = 2$. Utilice Cauchy-Schwarz.` }, { v: 25, why: r`$(3x + 4y)^2 \le (9 + 16)(x^2 + y^2) = 25$, entonces $3x + 4y \le 5$.` }],
              explain: r`$(3x + 4y)^2 \le (3^2 + 4^2)(x^2 + y^2) = 25$, entonces $3x + 4y \le 5$. Igualdad cuando $(x, y)$ apunta a lo largo de $(3, 4)$: $x = 0.6$, $y = 0.8$. Verificar: $1.8 + 3.2 = 5$ ✓.`,
            },
            {
              type: 'numeric',
              title: "En tres dimensiones",
              prompt: r`Si $x^2 + y^2 + z^2 = 1$, ¿cuál es el mayor valor posible de $2x + 3y + 6z$?`,
              answer: 7,
              wrong: [{ v: 11, why: r`Eso necesitaría $x = y = z = 1$, que rompe la restricción.` }, { v: 49, why: "Ese es el cuadrado del máximo." }],
              explain: r`Cauchy–Schwarz: $(2x + 3y + 6z)^2 \le (4 + 9 + 36)(x^2 + y^2 + z^2) = 49$, por lo que el máximo es $7$, alcanzado cuando $(x, y, z) = \frac17(2, 3, 6)$.`,
            },
            {
              type: 'numeric',
              title: "Punto más cercano a una línea",
              prompt: r`Cauchy-Schwarz dice $(x + 2y)^2 \le (1^2 + 2^2)(x^2 + y^2)$. Si $x + 2y = 5$, ¿cuál es el valor más pequeño posible de $x^2 + y^2$?`,
              answer: 5,
              wrong: [{ v: 25, why: r`Dividir por $1^2 + 2^2 = 5$.` }],
              explain: r`$25 \le 5(x^2 + y^2)$, entonces $x^2 + y^2 \ge 5$, con igualdad cuando $(x, y)$ es paralelo a $(1, 2)$: en el propio $(1, 2)$. Geométricamente: el punto de la recta más cercano al origen está a $\sqrt5$ de distancia.`,
            },
            {
              type: 'interactive',
              title: "Alrededor del circulo",
              body: r`Arrastra el punto alrededor del círculo unitario para hacer que $3x + 4y$ sea lo más grande posible.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.3, ymax: 1.3, grid: 0.5, maxWidth: 400, axes: { xticks: 0.5, yticks: 0.5 },
                params: { a: { min: 0, max: 359, step: 1, value: 200, slider: false } },
                curves: [{ param: { x: (t) => Math.cos(t), y: (t) => Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'ink', width: 2 }, { f: (x, p) => (3 * Math.cos((p.a * Math.PI) / 180) + 4 * Math.sin((p.a * Math.PI) / 180) - 3 * x) / 4, color: 'coral', dash: true }],
                points: [{ x: (p) => Math.cos((p.a * Math.PI) / 180), y: (p) => Math.sin((p.a * Math.PI) / 180), drag: { fn: (x, y) => ({ a: (((Math.atan2(y, x) * 180) / Math.PI) % 360 + 360) % 360 }), key: 'a' }, color: 'violet' }],
                readout: (p) => { const x = Math.cos((p.a * Math.PI) / 180), y = Math.sin((p.a * Math.PI) / 180); return `$(${x.toFixed(2)}, ${y.toFixed(2)})$: $3x + 4y = ${(3 * x + 4 * y).toFixed(3)}$`; },
                goal: (p) => 3 * Math.cos((p.a * Math.PI) / 180) + 4 * Math.sin((p.a * Math.PI) / 180) > 4.998,
                hint: "La línea discontinua es una línea de nivel de 3x + 4y. Empújelo lo más que pueda sin dejar de tocar el círculo.",
                solution: { a: 53 },
              },
              explain: r`El máximo es **5**, en $(0.6, 0.8)$: el punto en la dirección de $(3, 4)$, donde la línea de nivel discontinua apenas toca el círculo. Cauchy-Schwarz lo da al instante: $3x + 4y \le \sqrt{3^2 + 4^2}\sqrt{x^2 + y^2} = 5$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Donde aparece",
              prompt: r`En estadística, el coeficiente de correlación $r$ siempre se encuentra entre $-1$ y $1$. ¿Por qué?`,
              choices: [
                { t: "Es el coseno del ángulo entre dos vectores de datos y Cauchy-Schwarz lo acota", ok: true },
                { t: "Se define redondeando a ese rango.", why: "No se trata de redondeo. El límite es un teorema: Cauchy-Schwarz." },
                { t: "Porque los datos no pueden ser negativos", why: "Los datos pueden ser negativos. El límite proviene de la geometría de los vectores." },
              ],
              explain: r`Resta la media de cada variable y trata los datos como dos vectores largos. Entonces $r$ es exactamente el producto escalar dividido por el producto de longitudes: un coseno. Cauchy-Schwarz garantiza $|r| \le 1$, con $\pm 1$ solo para relaciones perfectamente lineales. La misma desigualdad subyace al principio de incertidumbre de Heisenberg.`,
            },
          ],
          recap: [
            r`Cauchy–Schwarz: $(\mathbf u \cdot \mathbf v)^2 \le |\mathbf u|^2 |\mathbf v|^2$.`,
            "Limita expresiones como 3x + 4y en un círculo.",
            "Los coeficientes de correlación son cosenos, por lo que se encuentran entre −1 y 1.",
          ],
        },
        {
          id: 'rearrange',
          title: "La desigualdad del reordenamiento",
          summary: "Grande con grande, pequeño con pequeño",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Emparejando",
              body: r`Tienes dos listas de números y debes emparejarlas y luego agregar los productos. ¿Qué pareja da el total **más grande**? La **desigualdad de reordenamiento** dice: emparejar el más grande con el más grande, el siguiente con el siguiente, y así sucesivamente (ambas listas ordenadas de la misma manera). Emparejarlos en órdenes opuestos da el total **más pequeño**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Poner precio a las acciones",
              prompt: r`Un puesto vende tres artículos a precios de £5, £3 y £2. Dispone de 40, 25 y 10 unidades de stock para asignarles. Encuentra la tarea que maximice los ingresos totales.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4, grid: false, axes: false, height: 190,
                params: { k: { min: 0, max: 5, step: 1, value: 5, label: "tarea", color: 'violet', format: (v) => `#${v + 1}` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  PRICE.forEach((pr, i) => {
                    const y = 3.3 - i * 1.2, j = PERMS[p.k][i];
                    els.push(s('text', { x: plot.X(1.5), y: plot.Y(y) + 6, class: 'lbl', 'text-anchor': 'middle', text: `£${pr}` }));
                    els.push(s('line', { x1: plot.X(2.3), x2: plot.X(7), y1: plot.Y(y), y2: plot.Y(3.3 - j * 1.2), stroke: 'var(--violet)', 'stroke-width': 3 }));
                  });
                  QTY.forEach((q, j) => els.push(s('text', { x: plot.X(8.2), y: plot.Y(3.3 - j * 1.2) + 6, class: 'lbl', 'text-anchor': 'middle', text: `Unidades ${q}` })));
                  return els;
                },
                readout: (p) => `ingresos: **£${revenue(p.k)}**`,
                goal: (p) => revenue(p.k) === 295,
                hint: "Haga coincidir el precio más alto con la mayor cantidad.",
                solution: { k: 0 },
              },
              explain: r`£5 × 40 + £3 × 25 + £2 × 10 = £295, el máximo. El emparejamiento inverso da sólo £205. Ordenar ambas listas de la misma manera siempre maximiza la suma de productos.`,
            },
            {
              type: 'mcq',
              title: "Estrategia de examen",
              prompt: r`Un examen tiene preguntas que valen 10, 5 y 2 puntos. Tienes 30, 20 y 10 minutos de energía concentrada para darles, y tu puntuación en cada uno crece con el tiempo invertido. ¿Qué plan sugiere la idea de reordenamiento?`,
              choices: [
                { t: "Dedica el máximo tiempo a la pregunta de 10 puntos", ok: true },
                { t: "Dedica el máximo tiempo a la pregunta de 2 puntos", why: "Eso combina el recurso más grande con la recompensa más pequeña: lo opuesto a lo que maximiza el total." },
                { t: "No hace ninguna diferencia", why: "Emparejar grandes con grandes da un total mayor que cualquier otra combinación." },
              ],
              explain: r`Empareje el recurso más grande con el peso más grande. (Los exámenes reales añaden una vuelta de tuerca: los rendimientos decrecientes también pueden hacer que sea sensato repartir el tiempo).`,
            },
            {
              type: 'numeric',
              title: "El mayor total",
              prompt: r`Empareja los números 1, 2, 3 con 4, 5, 6 (cada uno usado una vez) y suma los tres productos. ¿Cuál es el total **mayor** posible?`,
              answer: 1 * 4 + 2 * 5 + 3 * 6,
              wrong: [{ v: 28, why: r`Ese es el total más pequeño. Combine grande con grande para los más grandes.` }],
              explain: r`Emparejar grande con grande: $1 \times 4 + 2 \times 5 + 3 \times 6 = 32$. La desigualdad de reordenamiento dice que los pares ordenados de manera similar dan el máximo y los de orden opuesto el mínimo ($1 \times 6 + 2 \times 5 + 3 \times 4 = 28$).`,
            },
            {
              type: 'numeric',
              title: "Emparejarlos",
              prompt: r`Encuentra el valor más grande posible de $2a + 3b + 5c$, donde $a, b, c$ son los números $1, 4, 9$ en algún orden.`,
              answer: 59,
              wrong: [{ v: 35, why: r`Ese es el total más pequeño: combine grande con grande para obtener el más grande.` }],
              explain: r`Emparejar el más grande con el más grande: $2 \times 1 + 3 \times 4 + 5 \times 9 = 2 + 12 + 45 = 59$. Emparejarlos de manera opuesta da el mínimo, $2 \times 9 + 3 \times 4 + 5 \times 1 = 35$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El trabajo más corto primero",
              prompt: r`Los trabajos de tres clientes tardan 2, 5 y 9 minutos, y se realizan uno a la vez. Cada cliente espera hasta que termine su propio trabajo. Al elegir el mejor orden, ¿cuál es el **total** más pequeño posible de los tres tiempos de finalización, en minutos?`,
              unit: "mín.",
              answer: 25,
              wrong: [{ v: 39, why: r`Ese es el peor orden, el trabajo más largo primero: terminar los tiempos 9, 14 y 16.` }, { v: 16, why: r`16 minutos es cuando termina el último trabajo. Suma los tiempos de finalización de los tres clientes.` }],
              explain: r`Si los trabajos toman $t_1, t_2, t_3$ en orden, los tiempos de finalización son $t_1$, $t_1 + t_2$ y $t_1 + t_2 + t_3$, que suman $3t_1 + 2t_2 + t_3$: el primer trabajo retrasa a todos. Para que esta suma sea **la más pequeña**, empareje de manera opuesta: el peso más grande con el trabajo más corto. Los pedidos 2, 5, 9 terminan en 2, 7 y 16, un total de **25**; El más largo primero da 39. "El trabajo más corto primero" es la forma en que los programadores de computadoras (y las cajas rápidas) reducen los tiempos promedio de espera.`,
            },
          ],
          recap: [
            "El mismo orden (grande con grande) maximiza una suma de productos.",
            "El orden opuesto lo minimiza.",
            "Explica por qué los recursos deberían ir a donde más cuentan.",
          ],
        },
        {
          id: 'bernoulli',
          title: "La desigualdad de Bernoulli",
          summary: "El crecimiento supera a una línea recta",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Compuesto versus simple",
              body: r`Para $x \ge -1$ y cualquier número entero $n \ge 1$:
$$(1 + x)^n \ge 1 + nx$$
Esta es la **desigualdad de Bernoulli** (Jacob Bernoulli, 1689). En términos monetarios: el crecimiento compuesto a una tasa $x$ para períodos $n$ siempre da al menos tanto como el crecimiento simple. El extra proviene de intereses sobre intereses.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Curva sobre línea",
              body: r`Compara $y = (1 + x)^n$ con la línea recta $y = 1 + nx$. Cambiar $n$.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 1, ymin: -2, ymax: 6, grid: 0.25, gridY: 1, height: 280, axes: { xlabel: 'x', ylabel: 'y', xAt: -1 },
                params: { n: { min: 1, max: 8, step: 1, value: 3, label: 'n', color: 'violet' } },
                curves: [{ f: (x, p) => (1 + x) ** p.n, color: 'violet', width: 3 }, { f: (x, p) => 1 + p.n * x, color: 'coral', width: 2.5, dash: true }],
                readout: (p) => r`$(1 + x)^{${p.n}}$ (sólido) permanece por encima de $1 + ${p.n}x$ (discontinuo), tocando en $x = 0$`,
              },
              after: r`La línea es la **tangente** a la curva en $x = 0$, y la curva se curva hacia arriba, por lo que nunca desciende. Incluso para $x$ negativo hasta $-1$, la desigualdad se mantiene.`,
            },
            {
              type: 'numeric',
              title: "Un salto rápido",
              prompt: r`Utiliza Bernoulli para dar un límite inferior para $1.01^{100}$ (como $1 + nx$).`,
              answer: 2,
              wrong: [{ v: 1.01, tol: 0.001, why: r`$1 + nx = 1 + 100 \times 0.01$.` }],
              explain: r`$1.01^{100} \ge 1 + 100 \times 0.01 = 2$. El valor real es aproximadamente $2.70$, cercano a $e$: la capitalización agrega un 70% más allá de la simple estimación.`,
            },
            {
              type: 'numeric',
              title: "Un límite cada vez menor",
              prompt: r`La desigualdad de Bernoulli también funciona para $x$ negativo (siempre que $x \ge -1$). ¿Qué límite inferior da para $0.98^{10}$?`,
              answer: 0.8,
              tol: 0.001,
              explain: r`$(1 - 0.02)^{10} \ge 1 - 10 \times 0.02 = 0.8$. El verdadero valor es aproximadamente $0.817$: perder un 2% diez veces seguidas pierde un poco menos del 20%, porque cada pérdida se toma de una cantidad menor.`,
            },
            {
              type: 'numeric',
              title: "Una duplicación garantizada",
              prompt: r`Los ahorros crecen un 5% al año, por lo que después de $n$ años se multiplican por $1.05^n$. Bernoulli dice $1.05^n \ge 1 + 0.05n$. ¿Cuál es el $n$ más pequeño para el cual esto **garantiza** que los ahorros se hayan duplicado al menos?`,
              unit: "años",
              answer: 20,
              wrong: [{ v: 14, why: r`Los ahorros realmente se duplican después de unos 14 años, pero el $1 + 0.05 \times 14 = 1.7$ vinculado de Bernoulli no puede garantizarlo todavía.` }],
              explain: r`$1 + 0.05n \ge 2$ cuando $n \ge 20$, por lo que después de 20 años los ahorros ciertamente se han duplicado. De hecho, se duplican después de aproximadamente 14,2 años (la regla del 70), porque la capitalización suma más de lo que cuenta el límite. Bernoulli da una fecha límite segura, aunque pesimista: el límite es agudo sólo cuando $nx$ es pequeño.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué x ≥ −1?",
              prompt: r`La desigualdad de Bernoulli necesita $x \ge -1$. Comprueba $x = -3$ con $n = 5$: ¿es $(1 + x)^5 \ge 1 + 5x$?`,
              choices: [
                { t: r`No: $(-2)^5 = -32$, que es menor que $1 - 15 = -14$`, ok: true },
                { t: "Sí: vale para cada x", why: r`$(-2)^5 = -32$ y $1 + 5(-3) = -14$. Desde $-32 < -14$, falla.` },
                { t: "El lado izquierdo no está definido.", why: r`$(-2)^5 = -32$ está perfectamente bien definido.` },
              ],
              explain: r`Con $1 + x < 0$, los poderes impares se vuelven grandes y **negativos**, cayendo por debajo de la línea. La condición $x \ge -1$ mantiene $1 + x \ge 0$, por lo que la curva no puede descender.`,
            },
          ],
          recap: [
            r`Bernoulli: $(1 + x)^n \ge 1 + nx$ para $x \ge -1$.`,
            "El crecimiento compuesto siempre supera al crecimiento simple.",
            "La recta 1 + nx es la tangente a la curva en x = 0.",
          ],
        },
      ],
    },
  ],
};
