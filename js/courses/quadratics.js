import { fix } from '../lib/svg.js';
import { label, box, seg } from '../lib/draw.js';

const r = String.raw;
// fixed d decimals, so live readouts never change length as a value moves (DESIGN.md, Live numbers)
const f2 = (v, d = 2) => fix(v, d).replace('−', '-');
const sgn = (v, sym = '', d = 1) => (v === 0 ? '' : v > 0 ? ` + ${f2(v, d)}${sym}` : ` - ${f2(-v, d)}${sym}`);
const XY = { xlabel: 'x', ylabel: 'y' };

export default {
  id: 'quadratics',
  subject: 'math',
  title: "Ecuaciones cuadráticas y polinomios",
  level: "Intermedio",
  cover: 'quadratics',
  tagline: "Factorizar, completar el cuadrado, la fórmula cuadrática, Vieta y más.",
  description: r`Las cuadráticas describen proyectiles, ganancias y áreas. Aprenda a factorizarlos con imágenes de áreas, complete el cuadrado para encontrar el vértice, obtenga la fórmula cuadrática usted mismo, relacione raíces con coeficientes con las fórmulas de Vieta, vea cómo se comportan los polinomios de mayor grado y use cuadráticas para encontrar el ingreso y el área máximos.`,
  prereq: "Funciones y sus gráficas",
  chapters: [
    {
      title: "Resolver cuadráticas",
      summary: "Tres métodos, una idea.",
      lessons: [
        {
          id: 'factoring',
          title: "Factorización",
          summary: "Imágenes de área y el producto cero.",
          icon: 'layers',
          intro: [
            {
              type:'explain',title:'Un rectángulo en cuatro piezas',
              body:r`Un rectángulo mide $x+2$ de alto y $x+1$ de ancho. La letra $x$ representa una longitud. Corta donde termina cada tramo de longitud $x$. Mira las cuatro piezas: ¿cuáles tienen un lado de longitud $x$ y el otro de longitud 1 o 2?`,
              widget:{kind:'figure',w:380,h:185,label:'Rectángulo dividido en cuatro partes de áreas x², x, 2x y 2.',
                draw:({s})=>{
                  const piece=(x,y,w,h,fill,text)=>[s('rect',{x,y,width:w,height:h,fill,stroke:'var(--card)','stroke-width':3}),
                    s('text',{x:x+w/2,y:y+h/2+5,text,'text-anchor':'middle',class:'lbl-math'})];
                  return [piece(103,14,100,100,'var(--blue-soft)','x²'),piece(203,14,32,100,'var(--teal-soft)','x'),
                    piece(103,114,100,54,'var(--teal-soft)','2x'),piece(203,114,32,54,'var(--amber-soft)','2')];
                }},
              after:r`Las dos piezas verdes tienen áreas $x$ y $2x$. Juntas suman $3x$. Las otras dos piezas aportan $x²$ y $2$. Al sumar las cuatro áreas obtenemos $(x+2)(x+1)=x²+3x+2$.`,
            },
            {
              type:'explain',title:'¿Qué significa «coeficiente»?',
              body:r`En $3x$, el 3 cuenta cuántas veces aparece $x$. Ese número se llama **coeficiente** de $x$. Escribir el producto como una suma se llama **desarrollar**. Recuperar el producto a partir de la suma se llama **factorizar**.`,
              after:r`Prueba ahora con otro rectángulo. Multiplica los tramos de los lados para obtener las cuatro áreas y junta las dos que llevan una sola $x$.`,
            },
          ],
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Expandir",
              prompt: r`Desarrolla $(x + 3)(x + 5)$. ¿Cuál es el coeficiente de $x$?`,
              answer: 8,
              wrong: [{ v: 15, why: r`15 es el término constante ($3 \times 5$). Los términos $x$ son $5x + 3x$.` }],
              explain: r`$(x + 3)(x + 5) = x^2 + 5x + 3x + 15 = x^2 + 8x + 15$. El coeficiente del medio es la **suma** $3 + 5$ y la constante es el **producto** $3 \times 5$.`,
            },
            {
              type: 'explain',
              title: "El modelo de área",
              body: r`Imagina $(x + 3)(x + 5)$ como el área de un rectángulo con lados $x + 3$ y $x + 5$. Se divide en cuatro partes: $x^2$, $3x$, $5x$ y $15$.`,
              widget: {
                kind: 'figure', w: 600, h: 260, label: "Modelo de área para (x+3)(x+5)",
                draw: ({ s }) => {
                  const X = 140, A = 60, B = 100, x0 = 150, y0 = 30;
                  const box = (x, y, w, h, cls, t) => [s('rect', { x, y, width: w, height: h, class: cls, stroke: 'var(--card)', 'stroke-width': 3 }), s('text', { x: x + w / 2, y: y + h / 2 + 7, 'text-anchor': 'middle', class: 'lbl-math', text: t })];
                  return [
                    ...box(x0, y0, X, X, 'fl-blue-soft', 'x²'), ...box(x0 + X, y0, B, X, 'fl-teal-soft', '5x'),
                    ...box(x0, y0 + X, X, A, 'fl-coral-soft', '3x'), ...box(x0 + X, y0 + X, B, A, 'fl-amber-soft', '15'),
                    s('text', { x: x0 + X / 2, y: y0 - 8, 'text-anchor': 'middle', class: 'lbl-math', text: 'x' }), s('text', { x: x0 + X + B / 2, y: y0 - 8, 'text-anchor': 'middle', class: 'lbl-math', text: '5' }),
                    s('text', { x: x0 - 12, y: y0 + X / 2, 'text-anchor': 'end', class: 'lbl-math', text: 'x' }), s('text', { x: x0 - 12, y: y0 + X + A / 2 + 6, 'text-anchor': 'end', class: 'lbl-math', text: '3' }),
                  ];
                },
              },
              after: r`**Factorizar** ejecuta esto al revés: para factorizar $x^2 + bx + c$, busca dos números que **sumen** $b$ y cuyo **producto** sea $c$.`,
            },
            {
              type: 'mcq',
              title: "Factorízalo",
              prompt: r`Factoriza $x^2 - x - 12$.`,
              cols: 2,
              choices: [
                { t: r`$(x - 4)(x + 3)$`, ok: true },
                { t: r`$(x + 4)(x - 3)$`, why: r`Eso le da $x^2 + x - 12$. El término medio sale $+x$, no $-x$.` },
                { t: r`$(x - 6)(x + 2)$`, why: r`Producto $-12$ ✓, pero la suma es $-4$, no $-1$.` },
                { t: r`$(x - 12)(x + 1)$`, why: r`La suma es $-11$, no $-1$.` },
              ],
              explain: r`Necesitas dos números con producto $-12$ y suma $-1$: son $-4$ y $+3$. Entonces $x^2 - x - 12 = (x - 4)(x + 3)$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Construye el rectángulo",
              prompt: r`Elige $p$ y $q$ para que el rectángulo $(x + p)(x + q)$ tenga el área $x^2 + 7x + 12$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 12, ymin: 0, ymax: 12, grid: false, axes: false, maxWidth: 380,
                params: { p: { min: 1, max: 6, step: 1, value: 1, label: 'p', color: 'coral' }, q: { min: 1, max: 6, step: 1, value: 6, label: 'q', color: 'teal' } },
                extra: ({ plot, p, s }) => {
                  const X = 5, box = (x, y, w, h, cls, t) => [s('rect', { x: plot.X(x), y: plot.Y(y + h), width: plot.X(x + w) - plot.X(x), height: plot.Y(y) - plot.Y(y + h), class: cls, stroke: 'var(--card)', 'stroke-width': 3 }), s('text', { x: plot.X(x + w / 2), y: plot.Y(y + h / 2) + 6, 'text-anchor': 'middle', class: 'lbl-math', text: t })];
                  return [...box(0.5, 11.5 - X, X, X, 'fl-blue-soft', 'x²'), ...box(0.5 + X, 11.5 - X, p.q, X, 'fl-teal-soft', `${p.q}x`), ...box(0.5, 11.5 - X - p.p, X, p.p, 'fl-coral-soft', `${p.p}x`), ...box(0.5 + X, 11.5 - X - p.p, p.q, p.p, 'fl-amber-soft', `${p.p * p.q}`)];
                },
                readout: (p) => r`$(x + ${p.p})(x + ${p.q}) = x^2 + ${p.p + p.q}x + ${p.p * p.q}$`,
                goal: (p) => p.p + p.q === 7 && p.p * p.q === 12,
                hint: "Necesitas dos números que sumen 7 y multipliquen hasta 12.",
                solution: { p: 3, q: 4 },
              },
              explain: r`$3 + 4 = 7$ y $3 \times 4 = 12$, entonces $x^2 + 7x + 12 = (x + 3)(x + 4)$. Las dos franjas dan el término medio; la esquina da la constante.`,
            },
            {
              type: 'mcq',
              title: "Diferencia de cuadrados",
              prompt: r`Factoriza $x^2 - 49$.`,
              cols: 2,
              choices: [
                { t: r`$(x - 7)(x + 7)$`, ok: true },
                { t: r`$(x - 7)^2$`, why: r`$(x - 7)^2 = x^2 - 14x + 49$, con un término medio.` },
                { t: r`$(x - 49)(x + 1)$`, why: r`Eso le da $x^2 - 48x - 49$.` },
                { t: "No se puede factorizar", why: r`Dos números que suman 0 y se multiplican hasta $-49$: $7$ y $-7$.` },
              ],
              explain: r`$a^2 - b^2 = (a - b)(a + b)$: los términos medios se cancelan. Cálculos mentales útiles: $51 \times 49 = 50^2 - 1^2 = 2499$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Resolver",
              prompt: r`Resuelve $x^2 - x - 12 = 0$. ¿Cuál es la solución positiva?`,
              lhs: r`$x =$`,
              answer: 4,
              wrong: [{ v: 3, why: r`$(x - 4)(x + 3) = 0$ da $x = 4$ o $x = -3$.` }, { v: 12, why: "Primero factorice, luego establezca cada factor en cero." }],
              explain: r`$(x - 4)(x + 3) = 0$, y un producto es cero sólo cuando un factor es cero: $x = 4$ o $x = -3$. La solución positiva es 4.`,
            },
          ],
          recap: [
            r`$(x + p)(x + q) = x^2 + (p+q)x + pq$.`,
            "Para factorizar, encuentra dos números que suman b y multiplican hasta c.",
            "Producto cero: si AB = 0, entonces A = 0 o B = 0.",
          ],
        },
        {
          id: 'completing-square',
          title: "Completando el cuadrado",
          summary: "Encuentra el vértice, cada vez.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "¿Por qué se llama así?",
              body: r`Imagina $x^2 + 6x$ como un cuadrado $x \times x$ más una tira $6 \times x$. Divide la tira en dos mitades y coloca una a cada lado del cuadrado. Eso deja una esquina $3 \times 3$ faltante. Sumar 9 **completa el cuadrado**:
$$x^2 + 6x + 9 = (x + 3)^2$$

Para reescribir cualquier cuadrática, suma y resta la esquina que falta:
$$x^2 + 6x + 5 = (x + 3)^2 - 9 + 5 = (x + 3)^2 - 4$$
Esta **forma de vértice** muestra el punto más bajo a la vez: $(-3, -4)$.`,
            },
            {
              type: 'mcq',
              title: "Un cuadrado perfecto",
              prompt: r`¿Qué número completa el cuadrado: $x^2 + 6x + \square = (x + ?)^2$?`,
              cols: 2,
              choices: [
                { t: '9', ok: true },
                { t: '6', why: r`$(x + 3)^2 = x^2 + 6x + 9$. Necesitas la mitad de 6, al cuadrado.` },
                { t: '36', why: "Eso es 6 al cuadrado. Toma primero la mitad de 6 y luego eleva al cuadrado." },
                { t: '3', why: r`$x + 3$ está dentro del paréntesis, pero la constante que agregas es $3^2 = 9$.` },
              ],
              explain: r`$(x + 3)^2 = x^2 + 6x + 9$. En general, $x^2 + bx$ necesita que se agregue $\left(\tfrac b2\right)^2$ para convertirse en un cuadrado perfecto.`,
            },
            { /*anim:quadratics*/
              type: 'explain',
              kicker: "Explora",
              title: "Completándolo, literalmente",
              body: r`La misma idea en movimiento, tal como la dibujó al-Khwarizmi alrededor del año 820 d.C.: un cuadrado {blue:$x \times x$} y una franja {coral:$6 \times x$}. Dividir la tira y mover las mitades.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.8, xmax: 11.4, ymin: -0.9, ymax: 8.2, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 0.5, max: 5, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const X = 4.5, sm = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
                  const e1 = sm((p.t - 0.6) / 1.2), e2 = sm((p.t - 2.1) / 1.4), e3 = sm((p.t - 3.6) / 0.6);
                  const rect = (x0, y0, w, h, o) => s('rect', { x: plot.X(x0), y: plot.Y(y0 + h), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(h), stroke: 'var(--card)', 'stroke-width': 2, ...o });
                  const T = (x, y, text, fill, fs = 18) => s('text', { x: plot.X(x), y: plot.Y(y) + 6, 'text-anchor': 'middle', class: 'lbl-math halo-text', style: `font-size:max(calc(${fs}px * var(--fs, 1)), var(--fmin, 0px));fill:${fill}`, text });
                  const els = [];
                  // the square sits at the top left: x from 0 to X, y from 8 - X to 8 (top edge at y = 7.6)
                  const top = 7.6, y0 = top - X;
                  els.push(rect(0, y0, X, X, { class: 'fl-blue', opacity: 0.75 }));
                  // strip halves: start side by side to the right of the square (each 3 wide, X tall)
                  els.push(rect(X, y0, 3, X, { class: 'fl-coral', opacity: 0.75 }));
                  // second half: starts at x = X + 3, then turns and moves under the square
                  const th = (-Math.PI / 2) * e2, c0 = [X + 3 + 1.5 + 0.4 * e1, y0 + X / 2], c1 = [X / 2, y0 - 1.5], cx = c0[0] + (c1[0] - c0[0]) * e2, cy = c0[1] + (c1[1] - c0[1]) * e2;
                  const corner = ([dx, dy]) => [cx + dx * Math.cos(th) - dy * Math.sin(th), cy + dx * Math.sin(th) + dy * Math.cos(th)];
                  const pts = [[-1.5, -X / 2], [1.5, -X / 2], [1.5, X / 2], [-1.5, X / 2]].map(corner);
                  els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-coral', opacity: 0.75, stroke: 'var(--card)', 'stroke-width': 2 }));
                  // the missing corner
                  if (e2 > 0.98) els.push(rect(X, y0 - 3, 3, 3, e3 > 0 ? { class: 'fl-amber', opacity: 0.25 + 0.6 * e3 } : { fill: 'none', stroke: 'var(--ink-3)', 'stroke-dasharray': '5 5', 'stroke-width': 1.5 }));
                  els.push(T(X / 2, y0 + X / 2, 'x²', '#fff', 22));
                  els.push(T(X / 2, top + 0.35, 'x', 'var(--blue)'));
                  els.push(T(X + 1.5, top + 0.35, '3', 'var(--coral)'));
                  if (e2 > 0.98) { els.push(T(X + 1.5, y0 - 1.5, e3 > 0.5 ? '9' : '?', 'var(--ink)')); els.push(T(-0.4, y0 - 1.5, '3', 'var(--coral)')); }
                  if (e2 < 0.02) els.push(T(X + 4.5 + 0.4 * e1, top + 0.35, '3', 'var(--coral)'));
                  return els;
                },
                readout: (p) => (p.t < 2.1 ? r`$x^2 + 6x$: un cuadrado y una tira de ancho 6, cortados por la mitad` : p.t < 3.6 ? r`una mitad a cada lado: en forma de L, todavía con área $x^2 + 6x$` : r`llenar el vacío: $x^2 + 6x + \amber{9} = (x + 3)^2$`),
              },
              after: r`Las dos mitades de la tira forman una L que es un cuadrado al que le falta una esquina. La esquina que falta es $3 \times 3$, la mitad del ancho de la tira al cuadrado. Agrégalo y la forma es un cuadrado completo de lado $x + 3$. Eso es todo "completar el cuadrado" significa: $x^2 + bx + \left(\tfrac{b}{2}\right)^2 = \left(x + \tfrac{b}{2}\right)^2$.`,
            },
            {
              type: 'numeric',
              title: "Vértice",
              prompt: r`Completa el cuadrado: $x^2 - 8x + 10 = (x - 4)^2 + k$. ¿Qué es $k$?`,
              lhs: r`$k =$`,
              answer: -6,
              wrong: [{ v: 26, why: r`$(x - 4)^2 = x^2 - 8x + 16$, entonces resta 16: $10 - 16$.` }, { v: 6, why: r`$10 - 16 = -6$.` }],
              explain: r`$(x - 4)^2 = x^2 - 8x + 16$, entonces $x^2 - 8x + 10 = (x - 4)^2 - 6$. El vértice está en $(4, -6)$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra el vértice",
              prompt: r`Arrastra el vértice de $y = (x - h)^2 + k$ para que coincida con la parábola discontinua $y = x^2 - 4x + 1$.`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 7, ymin: -5, ymax: 8, grid: 1, height: 300, axes: XY,
                params: { h: { min: -3, max: 6, step: 0.5, value: 0, slider: false }, k: { min: -5, max: 6, step: 0.5, value: 0, slider: false } },
                curves: [{ f: (x) => x * x - 4 * x + 1, color: 'ink', dash: true, width: 2 }, { f: (x, p) => (x - p.h) ** 2 + p.k, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.h, y: (p) => p.k, drag: { x: 'h', y: 'k' }, color: 'coral' }],
                readout: (p) => r`$y = (x ${sgn(-p.h)})^2 ${sgn(p.k)}$`,
                goal: (p) => p.h === 2 && p.k === -3,
                hint: r`Completa el cuadrado: $x^2 - 4x = (x - 2)^2 - 4$.`,
                solution: { h: 2, k: -3 },
              },
              explain: r`$x^2 - 4x + 1 = (x - 2)^2 - 4 + 1 = (x - 2)^2 - 3$: vértice $(2, -3)$. Completar el cuadrado convierte una fórmula en una imagen.`,
            },
            {
              type: 'numeric',
              title: "Punto mas alto",
              prompt: r`La altura de una pelota es $h(t) = -5t^2 + 20t + 1$ metros. Completar el cuadrado da $h = -5(t - 2)^2 + k$. ¿Cuál es su altura máxima $k$?`,
              unit: 'm',
              answer: 21,
              wrong: [{ v: 1, why: "Esa es la altura inicial. El pico llega en t = 2." }, { v: 20, why: r`Verificar: $h(2) = -20 + 40 + 1$.` }],
              hint: r`Saque $-5$ de los dos primeros términos: $-5t^2 + 20t = -5(t^2 - 4t)$. Completa el cuadrado dentro del corchete ($t^2 - 4t = (t - 2)^2 - 4$), multiplíquelo nuevamente por $-5$ y luego agregue 1.`,
              explain: r`$-5t^2 + 20t = -5(t^2 - 4t) = -5[(t - 2)^2 - 4] = -5(t - 2)^2 + 20$, entonces $h = -5(t - 2)^2 + 21$. El pico es de 21 m, en $t = 2$ s.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Resuelve completando el cuadrado.",
              prompt: r`Resuelve $x^2 + 6x + 5 = 0$ completando el cuadrado. ¿Cuál es la solución más amplia?`,
              lhs: r`$x =$`,
              answer: -1,
              wrong: [{ v: -5, why: "Esa es la solución más pequeña." }, { v: 1, why: r`$(x + 3)^2 = 4$ da $x + 3 = \pm 2$, entonces $x = -1$ o $x = -5$.` }],
              explain: r`$(x + 3)^2 - 4 = 0$, entonces $(x + 3)^2 = 4$ y $x + 3 = \pm 2$. Eso da $x = -1$ o $x = -5$. El más grande es el $-1$.`,
            },
          ],
          recap: [
            r`$x^2 + bx$ se convierte en un cuadrado perfecto sumando $(b/2)^2$.`,
            r`La forma de vértice $(x - h)^2 + k$ muestra el vértice $(h, k)$.`,
            "Completar el cuadrado resuelve todas las cuadráticas, incluso aquellas que no se factorizan bien.",
          ],
        },
        {
          id: 'formula',
          title: "La fórmula cuadrática",
          summary: "Y el discriminante",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Una fórmula para cada cuadrática",
              body: r`Completar el cuadrado en $ax^2 + bx + c = 0$ da la **fórmula cuadrática**:
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$
La expresión bajo la raíz, $\Delta = b^2 - 4ac$, es el **discriminante**. Te dice cuántas soluciones reales hay, antes de que resuelvas algo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El discriminante",
              body: r`Ajusta $a$, $b$ y $c$. Observa dónde $y = ax^2 + bx + c$ cruza el eje $x$.`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 6, ymin: -6, ymax: 6, grid: 1, height: 360, axes: XY,
                params: {
                  a: { min: -2, max: 2, step: 0.5, value: 1, label: '$a$', color: 'blue' },
                  b: { min: -5, max: 5, step: 0.5, value: -1, label: '$b$', color: 'teal' },
                  c: { min: -5, max: 5, step: 0.5, value: -2, label: '$c$', color: 'coral' },
                },
                curves: [{ f: (x, p) => p.a * x * x + p.b * x + p.c, color: 'blue' }],
                extra: ({ plot, p, s }) => {
                  const D = p.b * p.b - 4 * p.a * p.c;
                  if (p.a === 0 || D < 0) return [];
                  const rts = D === 0 ? [-p.b / (2 * p.a)] : [(-p.b + Math.sqrt(D)) / (2 * p.a), (-p.b - Math.sqrt(D)) / (2 * p.a)];
                  return rts.filter((x) => x >= plot.xmin && x <= plot.xmax).map((x) => s('circle', { cx: plot.X(x), cy: plot.Y(0), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 }));
                },
                readout: (p) => {
                  if (p.a === 0) return r`$a = 0$: no es una cuadrática (es una recta)`;
                  const D = p.b * p.b - 4 * p.a * p.c;
                  return r`$\Delta = b^2 - 4ac = ${f2(D)}$: ${D > 0 ? "dos raíces reales" : D === 0 ? "una raíz repetida" : "sin raíces reales"}`;
                },
              },
              after: r`$\Delta > 0$: dos raíces reales. $\Delta = 0$: la parábola apenas toca el eje (una raíz repetida). $\Delta < 0$: nunca llega al eje, por lo que no hay raíces reales. (Hay dos complejos: consulte el curso de Números complejos).`,
            },
            {
              type: 'numeric',
              title: "Usa la fórmula",
              prompt: r`Resuelve $2x^2 + 3x - 2 = 0$. ¿Cuál es la raíz positiva? (Dé un decimal o una fracción).`,
              lhs: r`$x =$`,
              answer: 0.5,
              wrong: [{ v: -2, why: "Esa es la raíz negativa." }, { v: 2, why: r`$x = \frac{-3 \pm 5}{4}$, entonces $\frac{2}{4}$ o $\frac{-8}{4}$.` }],
              explain: r`$\Delta = 9 + 16 = 25$. $x = \frac{-3 \pm 5}{4}$: ya sea $\frac{2}{4} = \frac12$ o $-2$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Solo tocando",
              prompt: r`Ajusta $c$ para que $y = x^2 + 6x + c$ simplemente **toque** el eje $x$.`,
              widget: {
                kind: 'graph', xmin: -8, xmax: 2, ymin: -4, ymax: 8, grid: 1, height: 280, axes: XY,
                params: { c: { min: 0, max: 15, step: 0.5, value: 5, label: '$c$', color: 'coral' } },
                curves: [{ f: (x, p) => x * x + 6 * x + p.c, color: 'blue', width: 3 }],
                readout: (p) => r`$\Delta = 36 - 4c = ${36 - 4 * p.c}$`,
                goal: (p) => p.c === 9,
                hint: "Tocar significa exactamente una raíz: el discriminante debe ser cero.",
                solution: { c: 9 },
              },
              explain: r`$\Delta = 36 - 4c = 0$ da $c = 9$ y, de hecho, $x^2 + 6x + 9 = (x + 3)^2$. La tangencia es un discriminante de cero.`,
            },
            {
              type: 'numeric',
              title: "La proporción áurea",
              prompt: r`Resuelve $x^2 - x - 1 = 0$. ¿Cuál es la raíz positiva? (3 decimales).`,
              answer: (1 + Math.sqrt(5)) / 2,
              tol: 0.0006,
              wrong: [{ v: (1 - Math.sqrt(5)) / 2, tol: 0.001, why: "Esa es la raíz negativa." }],
              explain: r`$x = \frac{1 \pm \sqrt{5}}{2}$, por lo que la raíz positiva es $\frac{1 + \sqrt5}{2} \approx 1.618$: la **proporción áurea** $\varphi$, que satisface $\varphi^2 = \varphi + 1$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Cuántas raíces?",
              prompt: r`¿Cuántas soluciones reales tiene $3x^2 - 6x + 3 = 0$?`,
              cols: 2,
              choices: [
                { t: "exactamente uno", ok: true },
                { t: "dos", why: r`$\Delta = 36 - 36 = 0$: la parábola apenas toca el eje.` },
                { t: "Ninguno", why: r`$\Delta = 0$, no negativo. Hay una raíz (repetida).` },
              ],
              explain: r`$\Delta = (-6)^2 - 4(3)(3) = 36 - 36 = 0$: una raíz repetida, $x = 1$. De hecho $3x^2 - 6x + 3 = 3(x - 1)^2$.`,
            },
          ],
          recap: [
            r`$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ resuelve cada cuadrática.`,
            r`Discriminante $\Delta = b^2 - 4ac$: positivo significa 2 raíces, cero significa 1, negativo significa ninguna (real).`,
            "Revisa tus raíces sustituyéndolas nuevamente.",
          ],
        },
      ],
    },
    {
      title: "Polinomios",
      summary: "Poderes superiores.",
      lessons: [
        {
          id: 'polynomials',
          title: "Formas polinomiales",
          summary: "Grado, raíces y giros.",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Raíces y meneos",
              body: r`Un polinomio en forma factorizada, $y = (x - r_1)(x - r_2)(x - r_3)$, cruza el eje en cada raíz. Arrastra las tres raíces.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: -8, ymax: 8, grid: 1, gridY: 2, height: 360, axes: XY,
                params: {
                  r1: { min: -4.5, max: 4.5, step: 0.5, value: -3, slider: false },
                  r2: { min: -4.5, max: 4.5, step: 0.5, value: 0, slider: false },
                  r3: { min: -4.5, max: 4.5, step: 0.5, value: 2, slider: false },
                },
                curves: [{ f: (x, p) => 0.4 * (x - p.r1) * (x - p.r2) * (x - p.r3), color: 'violet' }],
                points: ['r1', 'r2', 'r3'].map((k) => ({ x: (p) => p[k], y: () => 0, drag: { x: k }, color: 'coral' })),
                readout: (p) => r`$y = 0.4(x ${sgn(-p.r1)})(x ${sgn(-p.r2)})(x ${sgn(-p.r3)})$`,
              },
              after: r`Una cúbica (grado 3) tiene como máximo 3 raíces y como máximo 2 puntos de inflexión. Arrastra dos raíces juntas y la curva simplemente **toca** el eje allí: una raíz repetida.`,
            },
            {
              type: 'mcq',
              title: "¿Cuántas raíces?",
              prompt: r`¿Cuáles son las raíces más reales que puede tener un polinomio de grado 5?`,
              cols: 2,
              choices: [
                { t: '5', ok: true },
                { t: '4', why: "Un polinomio de grado n puede tener hasta n raíces reales, y algunos polinomios de grado 5 tienen las 5." },
                { t: "infinitamente muchos", why: "Un polinomio distinto de cero de grado n tiene como máximo n raíces." },
              ],
              explain: r`Un polinomio de grado $n$ tiene como máximo raíces reales $n$ y como máximo puntos de inflexión $n - 1$. Contando raíces complejas (con repeticiones), tiene **exactamente** $n$: ese es el **teorema fundamental del álgebra**.`,
            },
            {
              type: 'mcq',
              title: "Comportamiento final",
              prompt: r`Para $x$ positivos y negativos muy grandes, ¿qué hace $y = -2x^4 + 100x^3$?`,
              choices: [
                { t: "baja por ambos lados", ok: true },
                { t: "Sube por ambos lados", why: "El término principal −2x⁴ tiene un coeficiente negativo, por lo que eventualmente se hunde en ambos lados." },
                { t: "Arriba por un lado, abajo por el otro", why: "Eso sucede con extraño grado. Aquí la potencia principal (4) es pareja." },
              ],
              explain: r`Para el enorme $|x|$, domina la potencia más alta. $-2x^4$ es muy negativo para $x$ positivo grande ** y ** negativo grande, por lo que ambos extremos bajan. (El término $100x^3$ importa en el medio, no en los extremos).`,
            },
            {
              type: 'numeric',
              title: "El teorema del factor",
              prompt: r`¿Para qué valor de $k$ es $(x - 2)$ un factor de $x^3 + kx - 4$?`,
              lhs: r`$k =$`,
              answer: -2,
              wrong: [{ v: 2, why: r`Ajusta $p(2) = 0$: $8 + 2k - 4 = 0$, entonces $2k = -4$.` }],
              hint: r`Si $(x - 2)$ es un factor, el polinomio es $(x - 2) \times (\text{algo})$. Poner $x = 2$ hace que el primer factor sea cero, por lo que todo el polinomio debe ser cero en $x = 2$. Resuelve $2^3 + 2k - 4 = 0$.`,
              explain: r`$(x - 2)$ es un factor exactamente cuando $p(2) = 0$: $8 + 2k - 4 = 0$, entonces $k = -2$. Luego $x^3 - 2x - 4 = (x - 2)(x^2 + 2x + 2)$.`,
            },
            {
              type: 'numeric',
              title: "Puntos de inflexión",
              prompt: r`¿Cuál es el mayor número de puntos de inflexión (colinas y valles) que puede tener un polinomio de grado 5?`,
              answer: 4,
              explain: r`Los puntos de inflexión se dan cuando la derivada, un polinomio de grado 4, es cero, por lo que hay como máximo 4.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Teorema del resto",
              body: r`El **teorema del resto**: cuando un polinomio $p(x)$ se divide por $(x - a)$, el resto es $p(a)$. En particular, $p(a) = 0$ exactamente cuando $(x - a)$ es un factor.`,
              prompt: r`¿Cuál es el resto cuando $x^3 - 2x^2 + 5$ se divide por $(x - 3)$?`,
              answer: 14,
              wrong: [{ v: 5, why: r`Sustituir $x = 3$: $27 - 18 + 5$.` }, { v: 32, why: r`$3^3 = 27$ y $2 \times 3^2 = 18$, entonces $27 - 18 + 5$.` }],
              explain: r`$p(3) = 27 - 18 + 5 = 14$. ¡No se necesita una división larga!`,
            },
          ],
          recap: [
            "Un polinomio de grado n tiene como máximo n raíces reales y como máximo n − 1 vueltas.",
            "El término principal decide lo que sucede en los extremos.",
            r`Teorema del resto: al dividir $p(x)$ por $(x - a)$ se obtiene $p(a)$.`,
          ],
        },
        {
          id: 'vieta',
          title: "Las fórmulas de Vieta",
          summary: "Raíces de coeficientes",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Suma y producto",
              body: r`Si un $x^2 + bx + c$ cuadrático tiene raíces $r_1$ y $r_2$, se factoriza como $(x - r_1)(x - r_2) = x^2 - (r_1 + r_2)x + r_1 r_2$. Coeficientes coincidentes:
$$r_1 + r_2 = -b, \qquad r_1 r_2 = c$$
Éstas son **fórmulas de Vieta** (François Viète, década de 1590). Puedes aprender sobre las raíces sin resolver.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Coloca las raíces",
              prompt: r`Arrastra las dos raíces para que la parábola se convierta en $y = x^2 - 5x + 6$.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 6, ymin: -4, ymax: 8, grid: 1, height: 280, axes: XY,
                params: { r1: { min: -4, max: 5, step: 0.5, value: -1, slider: false }, r2: { min: -4, max: 5, step: 0.5, value: 4, slider: false } },
                curves: [{ f: (x, p) => (x - p.r1) * (x - p.r2), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.r1, y: () => 0, drag: { x: 'r1' }, color: 'coral' }, { x: (p) => p.r2, y: () => 0, drag: { x: 'r2' }, color: 'coral' }],
                readout: (p) => r`$y = x^2 ${sgn(-(p.r1 + p.r2), 'x')} ${sgn(p.r1 * p.r2, '', 2)}$: $\;$ suma $= ${f2(p.r1 + p.r2, 1)}$, producto $= ${f2(p.r1 * p.r2)}$`,
                goal: (p) => p.r1 + p.r2 === 5 && p.r1 * p.r2 === 6,
                hint: "Necesitas dos raíces que sumen 5 y multipliquen hasta 6.",
                solution: { r1: 2, r2: 3 },
              },
              explain: r`Raíces 2 y 3: suma $5 = -b$ y producto $6 = c$ ✓. Mover las raíces cambia los coeficientes de una forma completamente predecible.`,
            },
            {
              type: 'numeric',
              title: "Sin resolver",
              prompt: r`Para $2x^2 - 7x + 3 = 0$, ¿cuál es la **suma** de las raíces? (Para $ax^2 + bx + c$, la suma es $-\frac{b}{a}$).`,
              answer: 3.5,
              tol: 0.001,
              wrong: [{ v: 7, why: r`Dividir por $a = 2$: $\frac{7}{2}$.` }, { v: 1.5, tol: 0.001, why: r`Ese es el producto, $\frac{c}{a}$.` }],
              explain: r`Suma $= -\frac{b}{a} = \frac{7}{2} = 3.5$, producto $= \frac{c}{a} = 1.5$. (Las raíces son 3 y $\frac12$.)`,
            },
            {
              type: 'numeric',
              title: "Construir una cuadrática",
              prompt: r`Un $x^2 + bx + c$ cuadrático tiene raíces $1 + \sqrt2$ y $1 - \sqrt2$. ¿Qué es $c$?`,
              lhs: r`$c =$`,
              answer: -1,
              wrong: [{ v: 2, why: "Esa es la suma de las raíces. c es el producto." }, { v: 3, why: r`$(1 + \sqrt2)(1 - \sqrt2) = 1 - 2$.` }],
              explain: r`Producto $= (1 + \sqrt2)(1 - \sqrt2) = 1 - 2 = -1$ y suma $= 2$, por lo que la cuadrática es $x^2 - 2x - 1$. Las raíces cuadradas se cancelan: las raíces irracionales de cuadráticas con coeficientes de números enteros vienen en estos pares.`,
            },
            {
              type: 'numeric',
              title: "Vieta por un cúbico",
              prompt: r`Para $x^3 - 6x^2 + 11x - 6 = 0$, las fórmulas de Vieta dicen que las raíces suman el negativo del coeficiente $x^2$. ¿Cuál es la suma de las raíces?`,
              answer: 6,
              explain: r`Las raíces suman 6 (son 1, 2 y 3). También se multiplican hasta 6, y la suma de sus productos en pares es 11.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Suma de cuadrados de raíces",
              prompt: r`Las raíces $r, s$ de $x^2 - 7x + 10 = 0$ satisfacen $r + s = 7$ y $rs = 10$. Sin resolver, encuentre $r^2 + s^2$.`,
              answer: 29,
              wrong: [{ v: 49, why: r`Ese es $(r + s)^2$. Resta $2rs$.` }],
              explain: r`$r^2 + s^2 = (r + s)^2 - 2rs = 49 - 20 = 29$. Verifica: las raíces son 2 y 5, y $4 + 25 = 29$ ✓. Las fórmulas de Vieta suelen dar respuestas más rápidamente que encontrar las raíces.`,
            },
          ],
          recap: [
            r`Para $x^2 + bx + c$: suma de raíces $= -b$, producto $= c$.`,
            r`Para $ax^2 + bx + c$: suma $= -b/a$, producto $= c/a$.`,
            "Las fórmulas de Vieta revelan las propiedades de las raíces sin resolverlas.",
          ],
        },
        {
          id: 'applications',
          title: "Cuadráticas en acción",
          summary: "Maximizar los ingresos y el área",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "¿Por qué aparecen las parábolas?",
              body: r`Siempre que una cantidad es producto de dos cosas que tiran en direcciones opuestas, aparece una cuadrática. Si aumenta el precio de una entrada, ganará más por entrada pero venderá menos: ingresos = precio × entradas vendidas. Su gráfica es una parábola invertida y el mejor precio se encuentra en el **vértice**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Establecer el precio",
              prompt: r`Un teatro vende entradas de $100 - 2p$ a un precio de £$p$. Encuentra el precio que maximiza los ingresos $R = p(100 - 2p)$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 1400, grid: 5, gridY: 200, height: 280, padL: 52, axes: { xlabel: "precio (£)", ylabel: "ingresos (£)" },
                params: { p: { min: 0, max: 50, step: 1, value: 10, slider: false } },
                curves: [{ f: (x) => x * (100 - 2 * x), color: 'violet', width: 3 }],
                points: [{ x: (q) => q.p, y: (q) => q.p * (100 - 2 * q.p), drag: { x: 'p' }, color: 'coral' }],
                readout: (q) => r`precio £${q.p}: entradas ${100 - 2 * q.p}, ingresos £${q.p * (100 - 2 * q.p)}`,
                goal: (q) => q.p === 25,
                hint: "Las raíces de R están en p = 0 y p = 50. El vértice está a medio camino entre ambos.",
                solution: { p: 25 },
              },
              explain: r`$R = p(100 - 2p)$ es cero en $p = 0$ y $p = 50$, y el vértice se encuentra a mitad de camino: $p = £25$, vendiendo 50 entradas por £1250. Un precio más alto pierde más ventas de las que gana por billete.`,
            },
            {
              type: 'numeric',
              title: "Tiempo de vuelo",
              prompt: r`Se lanza una piedra hacia arriba: $h(t) = 15t - 5t^2$. ¿Después de cuántos segundos aterriza ($h = 0$, $t > 0$)?`,
              unit: 's',
              answer: 3,
              wrong: [{ v: 1.5, why: "Ahí es cuando alcanza su punto máximo. Aterriza en la otra raíz." }],
              explain: r`$15t - 5t^2 = 5t(3 - t) = 0$, entonces $t = 0$ (lanzado) o $t = 3$ s (aterrizando). El pico está a mitad de camino, a los 1,5 s.`,
            },
            {
              type: 'numeric',
              title: "Valla contra una pared",
              widget: {
                kind: 'figure', h: 210, label: "Un rectángulo cercado por tres lados contra una pared.", maxWidth: 480,
                draw: () => [box(60, 26, 480, 20, 'ink-3', { rx: 0 }), label(300, 18, "pared (no se necesita valla)", { size: 13, color: 'ink-2' }),
                  box(150, 46, 300, 120, 'teal', { soft: true }), seg([150, 46], [150, 166], { color: 'amber', width: 5 }), seg([150, 166], [450, 166], { color: 'amber', width: 5 }), seg([450, 166], [450, 46], { color: 'amber', width: 5 }),
                  label(138, 112, 'x', { size: 18, anchor: 'end', italic: true }), label(462, 112, 'x', { size: 18, anchor: 'start', italic: true }), label(300, 194, '40 − 2x', { size: 17, italic: true }),
                  label(300, 112, "área A", { size: 15, color: 'ink-2' })],
              },
              prompt: r`Con 40 m de valla se cierra un rectángulo contra un muro largo (tres lados vallados). Con el lado $x$ perpendicular a la pared, el área es $A = x(40 - 2x)$. ¿Cuál es el área más grande posible?`,
              unit: 'm²',
              answer: 200,
              wrong: [{ v: 100, why: r`Es un cuadrado $10 \times 10$, pero aquí sólo hay tres lados vallados: prueba $x = 10$ en $x(40 - 2x)$.` }, { v: 400, why: r`$A(10) = 10 \times 20 = 200$.` }],
              explain: r`Raíces en $x = 0$ y $x = 20$, vértice en $x = 10$: $A = 10 \times 20 = 200$ m². El lado a lo largo de la pared es el doble que los demás.`,
            },
            {
              type: 'numeric',
              title: "Descontar un tour",
              prompt: r`Un recorrido en autocar cuesta £40 por persona y reserva para 30 personas. Por cada £1 de descuento en el precio, 2 personas más reservan, por lo que un recorte de £$x$ genera ingresos $R = (40 - x)(30 + 2x)$. ¿Qué precio por persona maximiza los ingresos?`,
              unit: '£',
              answer: 27.5,
              wrong: [{ v: 12.5, why: r`Ese es el mejor **corte**, $x = 12.5$. El precio es $40 - 12.5$.` }, { v: 40, why: r`A £40, los ingresos son £1200, pero un recorte atrae suficiente gente extra para hacerlo mejor.` }],
              explain: r`$R = 0$ cuando $x = 40$ o $x = -15$, por lo que el vértice está a mitad de camino, en $x = \frac{40 + (-15)}{2} = 12.5$. El mejor precio es $40 - 12.5 = £27.50$: 55 personas pagan un total de £1512,50, contra £1200 al precio completo. No es necesario que las raíces estén en cero; el vértice siempre está a medio camino entre ellos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Punto mas alto",
              prompt: r`La altura de una pelota es $h = 20t - 5t^2$ metros después de $t$ segundos. ¿Cuál es su altura máxima?`,
              unit: 'm',
              answer: 20,
              wrong: [{ v: 2, why: r`Ese es el momento del punto más alto. Conéctalo: $h(2) = 20$.` }],
              explain: r`El vértice está en $t = \frac{20}{2 \times 5} = 2$ s, donde $h = 40 - 20 = 20$ m. Por simetría aterriza en $t = 4$ s.`,
            },
          ],
          recap: [
            "Los productos de factores opuestos dan cuadráticas.",
            "El máximo (o mínimo) está en el vértice, a medio camino entre las raíces.",
            "Los ingresos, la altura del proyectil y las áreas valladas son todos cuadráticos.",
          ],
        },
        {
          id: 'differences',
          title: "Diferencias finitas",
          summary: "Detectar cuadráticas en datos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Diferencias de diferencias",
              body: r`Toma una secuencia y resta cada término del siguiente: estas son las **primeras diferencias**. Hazlo de nuevo para obtener las **segundas diferencias**.

Para los cuadrados $1, 4, 9, 16, 25$: primeras diferencias $3, 5, 7, 9$, segundas diferencias $2, 2, 2$. Las segundas diferencias constantes son la huella digital de una cuadrática. Para $an^2 + bn + c$ la segunda diferencia es siempre $2a$, sean cuales sean $b$ y $c$.`,
            },
            {
              type: 'numeric',
              title: "Siguiente en la fila",
              prompt: r`La secuencia $3, 8, 15, 24, 35, \dots$ tiene segundas diferencias constantes. ¿Cuál es el próximo trimestre?`,
              answer: 48,
              wrong: [{ v: 46, why: "Las primeras diferencias son 5, 7, 9, 11, por lo que la siguiente es 13." }],
              explain: r`Primeras diferencias $5, 7, 9, 11$, segundas diferencias todas 2. La siguiente primera diferencia es 13, por lo que el siguiente término es $35 + 13 = 48$. (La secuencia es $n^2 + 2n$.)`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ajustar la fórmula",
              prompt: r`Los puntos muestran los datos $4, 11, 22, 37, 56$ en $n = 1, \dots, 5$. Encuentra $a$, $b$ y $c$ para que $an^2 + bn + c$ pase por los cinco. (Las segundas diferencias te dan $a$ de inmediato).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5.5, ymin: 0, ymax: 70, grid: false, height: 260, axes: { xlabel: 'n', yticks: 10, xticks: 1 },
                params: { a: { min: -3, max: 3, step: 0.5, value: 1, label: 'a', color: 'coral', format: (v) => v.toFixed(1) }, b: { min: -5, max: 5, step: 0.5, value: 0, label: 'b', color: 'blue', format: (v) => v.toFixed(1) }, c: { min: -5, max: 5, step: 0.5, value: 0, label: 'c', color: 'teal', format: (v) => v.toFixed(1) } },
                curves: [{ f: (x, p) => p.a * x * x + p.b * x + p.c, color: 'violet', width: 3 }],
                extra: ({ plot, s }) => [4, 11, 22, 37, 56].map((v, i) => s('circle', { cx: plot.X(i + 1), cy: plot.Y(v), r: 6, class: 'fl-amber' })),
                readout: (p) => { const f = (n) => p.a * n * n + p.b * n + p.c, hit = [4, 11, 22, 37, 56].filter((v, i) => Math.abs(f(i + 1) - v) < 1e-9).length; return `la fórmula da ${[1, 2, 3, 4, 5].map((n) => fix(f(n), 1)).join(', ')} · **${hit} de 5** puntos de acierto`; },
                goal: (p) => p.a === 2 && p.b === 1 && p.c === 1,
                hint: "Las segundas diferencias son 4, entonces 2a = 4. Luego usa la primera diferencia 11 − 4 = 7, que es igual a 3a + b.",
                solution: { a: 2, b: 1, c: 1 },
              },
              explain: r`Las segundas diferencias $4$ dan $a = 2$. La primera diferencia entre $n = 1$ y $n = 2$ es $(4a + 2b + c) - (a + b + c) = 3a + b = 7$, por lo tanto $b = 1$. Finalmente $a + b + c = 4$ da $c = 1$: la fórmula es $2n^2 + n + 1$.`,
            },
            {
              type: 'mcq',
              title: "Yendo más lejos",
              prompt: r`Los cubos $1, 8, 27, 64, 125, 216$ no tienen diferencias de segundos constantes. ¿Qué esperas?`,
              choices: [
                { t: "Las terceras diferencias son constantes.", ok: true },
                { t: "Ninguna diferencia es nunca constante", why: "Pruébelo: primeras diferencias 7, 19, 37, 61, 91; segundo 12, 18, 24, 30; tercero 6, 6, 6." },
                { t: "Las segundas diferencias se duplican cada vez.", why: "Van 12, 18, 24, 30: crecen de manera constante, por lo que el siguiente nivel es constante." },
              ],
              explain: r`Un polinomio de grado $d$ tiene diferencias $d$-ésimas constantes (igual a $d!$ multiplicado por el coeficiente principal: $3! = 6$ para $n^3$). Charles Babbage diseñó su motor diferencial para tabular polinomios usando sólo sumas, explotando exactamente esto.`,
            },
            {
              type: 'numeric',
              title: "Números pentagonales",
              prompt: r`Los números pentagonales son $1, 5, 12, 22, 35, \dots$. Sus segundas diferencias son todas 3. ¿Cuál es el décimo número pentagonal?`,
              answer: 145,
              hint: r`La segunda diferencia 3 significa $a = \frac32$. La fórmula resulta ser $\frac{n(3n - 1)}{2}$.`,
              explain: r`Con $a = \frac32$, al ajustar los primeros términos se obtiene $\frac{n(3n-1)}{2}$, por lo que el décimo es $\frac{10 \times 29}{2} = 145$. (O siga sumando: las primeras diferencias aumentan en 3 cada vez: 4, 7, 10, 13, 16, 19, 22, 25, 28.)`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cortar una pizza",
              prompt: r`La mayor cantidad de trozos en los que puede cortar una pizza con cortes rectos $n$ es $1, 2, 4, 7, 11, \dots$ por $n = 0, 1, 2, 3, 4$. Encuentra la fórmula a partir de las diferencias y úsala: ¿cuántas piezas con **10** cortes?`,
              answer: 56,
              wrong: [{ v: 1024, why: "La secuencia comienza como duplicando (1, 2, 4) pero luego continúa 7, 11: las segundas diferencias son todas 1." }],
              explain: r`Primeras diferencias $1, 2, 3, 4$; La segunda diferencia es 1, entonces $a = \frac12$. El ajuste da $\frac{n(n+1)}{2} + 1$ y para $n = 10$: $55 + 1 = 56$. Cada nuevo corte cruza todos los anteriores y así agrega nuevas piezas $n$.`,
            },
          ],
          recap: [
            "Una secuencia cuadrática tiene segundas diferencias constantes, iguales a 2a.",
            "Utiliza las diferencias para recuperar a, luego byc de los primeros términos.",
            "Los polinomios de grado d tienen diferencias d-ésimas constantes.",
          ],
        },
      ],
    },
  ],
};
