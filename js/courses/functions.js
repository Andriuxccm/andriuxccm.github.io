import { machine } from './_figs.js';
import { fix } from '../lib/svg.js';
import { label, box, seg } from '../lib/draw.js';

const r = String.raw;
// f2: number for KaTeX (ASCII minus); t2: number for SVG text (typographic minus). Both show a
// fixed d decimals, so live readouts never change length as a value moves (DESIGN.md, Live numbers).
const f2 = (v, d = 2) => fix(v, d).replace('−', '-');
const t2 = (v, d = 2) => fix(v, d);
// signed term for formulas like "x − 3" or "x + 2"
const sgn = (v, sym = '', d = 1) => (v === 0 ? '' : v > 0 ? ` + ${f2(v, d)}${sym}` : ` - ${f2(-v, d)}${sym}`);
const XY = { xlabel: 'x', ylabel: 'y' };

export default {
  id: 'functions',
  subject: 'math',
  title: "Funciones y sus gráficas",
  level: "Intermedio",
  cover: 'functions',
  tagline: "Máquinas, líneas, parábolas y crecimiento exponencial, vistos como formas.",
  description: r`Vea las funciones como máquinas y como imágenes. Lea pendientes, mueva gráficos, encuentre la mejor valla para su campo y descubra por qué el crecimiento exponencial supera a todo al final.`,
  prereq: "Resolución de ecuaciones",
  chapters: [
    {
      title: "Funciones y líneas",
      summary: "Entradas, salidas y los gráficos más simples.",
      lessons: [
        {
          id: 'input-output',
          title: "Entrada → Salida",
          summary: "Funciona como maquinas",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Notación de funciones",
              body: r`Una **función** es una regla que convierte cada entrada en exactamente una salida. Le damos un nombre, como $f$, y escribimos la regla como
$$f(x) = 2x + 1$$
Lea $f(x)$ como "$f$ de $x$": la salida cuando la entrada es $x$. Entonces $f(3) = 2 \cdot 3 + 1 = 7$. Piense en $f$ como una máquina: entra un número, la regla actúa sobre él (aquí: duplicarlo, luego sumar 1) y sale un número.

::: callout
$f(x)$ **no** significa $f$ multiplicado por $x$. Los corchetes contienen la entrada.
:::`,
            },
            {
              type: 'numeric',
              title: "Alimentar la maquina",
              widget: machine(['×2', '+1'], { input: '5', output: '?' }),
              prompt: "Introduces 5 en esta máquina. ¿Qué sale?",
              answer: 11,
              wrong: [
                { v: 12, why: r`La máquina dobla primero, luego suma 1: $5 \times 2 = 10$, luego $10 + 1$.` },
                { v: 15, why: r`Se multiplica por 2, no por 3.` },
              ],
              explain: r`$5 \times 2 = 10$, luego $10 + 1 = 11$.`,
            },
            {
              type: 'numeric',
              title: "Evaluar",
              prompt: r`Si $g(x) = x^2 - 3$, ¿qué es $g(4)$?`,
              lhs: r`$g(4) =$`,
              answer: 13,
              wrong: [
                { v: 5, why: r`$x^2$ significa $x \times x$, no $2x$. Entonces $4^2 = 16$.` },
                { v: 1, why: r`Sustituye 4 por $x$: $4^2 - 3$.` },
              ],
              explain: r`$g(4) = 4^2 - 3 = 16 - 3 = 13$.`,
            },
            {
              type: 'numeric',
              title: "Cuidado con los negativos",
              prompt: r`Con el mismo $g(x) = x^2 - 3$, ¿qué es $g(-2)$?`,
              lhs: r`$g(-2) =$`,
              answer: 1,
              wrong: [
                { v: -7, why: r`Al elevar al cuadrado un número negativo se obtiene uno positivo: $(-2)^2 = (-2)(-2) = +4$.` },
                { v: -1, why: r`$(-2)^2 = 4$, luego $4 - 3$.` },
              ],
              explain: r`Pon toda la entrada entre paréntesis: $g(-2) = (-2)^2 - 3 = 4 - 3 = 1$.`,
            },
            {
              type: 'mcq',
              title: "Encuentra la regla",
              body: r`Una función proporciona estas salidas:

<table style="border-collapse:collapse;margin:8px 0;font-variant-numeric:tabular-nums"><tr><td style="padding:6px 14px;border-bottom:2px solid var(--line-2)"><b>x</b></td><td style="padding:6px 14px;border-bottom:2px solid var(--line-2)">1</td><td style="padding:6px 14px;border-bottom:2px solid var(--line-2)">2</td><td style="padding:6px 14px;border-bottom:2px solid var(--line-2)">3</td><td style="padding:6px 14px;border-bottom:2px solid var(--line-2)">4</td></tr><tr><td style="padding:6px 14px"><b>f(x)</b></td><td style="padding:6px 14px">3</td><td style="padding:6px 14px">5</td><td style="padding:6px 14px">7</td><td style="padding:6px 14px">9</td></tr></table>`,
              prompt: "¿Qué regla se ajusta a cada columna?",
              cols: 2,
              choices: [
                { t: r`$f(x) = 2x + 1$`, ok: true },
                { t: r`$f(x) = x + 2$`, why: r`Funciona para $x = 1$, pero $f(2)$ sería 4, no 5.` },
                { t: r`$f(x) = 3x$`, why: r`Funciona para $x = 1$, pero $f(2)$ sería 6, no 5.` },
                { t: r`$f(x) = x^2 + 2$`, why: r`Funciona para $x = 1$, pero $f(2)$ sería 6, no 5.` },
              ],
              explain: r`Cada vez que $x$ aumenta en 1, la salida aumenta en 2, por lo que la regla contiene $2x$. Entonces $2(1) + 1 = 3$ repara el $+1$. ¡Prueba siempre una regla en más de una columna!`,
            },
            {
              type: 'explain',
              title: "Las gráficas son imágenes de funciones.",
              body: r`Cada par entrada-salida $(x, f(x))$ es un punto. Trazalos todos y obtendrás el **gráfico** de la función. Arrastra el punto a lo largo de la gráfica de $f(x) = \tfrac12 x^2$:`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 4, ymin: -1, ymax: 8, grid: 1, height: 340, axes: XY,
                params: { a: { min: -3.5, max: 3.5, step: 0.5, value: 2, slider: false } },
                curves: [{ f: (x) => 0.5 * x * x, color: 'blue' }],
                points: [{ x: (p) => p.a, y: (p) => 0.5 * p.a * p.a, drag: { x: 'a' }, color: 'coral', label: (p) => `(${t2(p.a, 1)}, ${t2(0.5 * p.a * p.a)})` }],
                extra: ({ plot, p, s }) => [
                  s('line', { x1: plot.X(p.a), x2: plot.X(p.a), y1: plot.Y(0), y2: plot.Y(0.5 * p.a * p.a), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }),
                ],
                readout: (p) => r`$f(${f2(p.a, 1)}) = \tfrac12 (${f2(p.a, 1)})^2 = ${f2(0.5 * p.a * p.a)}$`,
              },
              after: "La altura del gráfico sobre cada $x$ es la salida para esa entrada.",
            },
            {
              type: 'multi',
              title: "¿Funciona o no?",
              body: r`Una función debe dar **exactamente una** salida para cada entrada.`,
              prompt: "¿Cuáles de estas reglas son funciones? Selecciona todo lo que corresponda.",
              choices: [
                { t: "Cada persona → su fecha de nacimiento", ok: true },
                { t: "Cada número → su cuadrado", ok: true },
                { t: "Cada fecha → la persona nacida en ella", why: "Muchas personas comparten la misma fecha de nacimiento, por lo que una entrada puede tener muchas salidas." },
                { t: "Cada número positivo → un número que le eleva al cuadrado", why: r`9 tiene dos de esos números, $3$ y $-3$. Son dos salidas para una entrada.` },
              ],
              explain: r`Cada persona tiene exactamente un cumpleaños y cada número tiene exactamente un cuadrado. Pero una fecha puede pertenecer a muchas personas y un número positivo tiene dos raíces cuadradas ($\pm$). Esos rompen la regla de "una salida".`,
            },
            {
              type: 'mcq',
              title: "La prueba de la línea vertical",
              widget: {
                kind: 'graph', equal: true, xmin: -4.5, xmax: 4.5, ymin: -4, ymax: 5, grid: 1, height: 340, axes: XY,
                curves: [
                  { param: { x: (t) => 3 * Math.cos(t), y: (t) => 3 * Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'blue' },
                  { f: (x) => x * x - 3, color: 'coral' },
                ],
                params: { v: { min: -4, max: 4, step: 0.1, value: 1.5, slider: false } },
                points: [{ x: (p) => p.v, y: () => -3.6, drag: { x: 'v' }, color: 'ink', r: 7, label: "arrastrar" }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.v), x2: plot.X(p.v), y1: plot.top, y2: plot.bottom, stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '6 5' })],
              },
              prompt: "Arrastra la línea vertical. ¿Qué curva **no** es la gráfica de una función?",
              fixed: true,
              choices: [
                { t: "el circulo azul", ok: true },
                { t: "La parábola coralina", why: "Dondequiera que coloques la línea vertical, cruza la parábola como máximo una vez. Entonces cada $x$ tiene solo un $y$." },
                { t: "ambas son funciones", why: "Pasa la línea por el círculo: lo cruza dos veces." },
              ],
              explain: r`Una línea vertical marca una entrada $x$. Si llega a una curva **dos veces**, esa entrada tiene dos salidas, por lo que la curva no es una función. El círculo no pasa esta prueba; pasa la parábola.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ejecutarlo al revés",
              prompt: r`$f(x) = 3x - 4$. ¿Para qué entrada es la salida 11?`,
              lhs: r`$x =$`,
              answer: 5,
              wrong: [
                { v: 29, why: r`Ese es $f(11)$. La pregunta le da la *salida*, 11, y solicita la entrada.` },
                { v: 7 / 3, tol: 0.01, why: r`Deshaga el $-4$ **agregando** 4: $3x = 15$.` },
              ],
              explain: r`Resuelva $3x - 4 = 11$: agregue 4 para obtener $3x = 15$, luego $x = 5$. Verificar: $f(5) = 15 - 4 = 11$. ✓`,
            },
          ],
          recap: [
            r`Una función convierte cada entrada en exactamente una salida. $f(x)$ es la salida para la entrada $x$.`,
            r`La gráfica son todos los puntos $(x, f(x))$.`,
            "Una curva es la gráfica de una función sólo si cada línea vertical la cruza como máximo una vez.",
          ],
        },
        {
          id: 'lines',
          title: "Ecuaciones de la recta",
          summary: "Pendiente e intercepción",
          icon: 'pencil',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Planta en crecimiento",
              body: r`Una planta mide 4 cm de altura y crece 3 cm cada semana.`,
              prompt: "¿Cuánto mide después de 5 semanas?",
              unit: 'cm',
              answer: 19,
              wrong: [
                { v: 15, why: "Eso es lo que creció. Al principio ya medía 4 cm." },
                { v: 35, why: r`Crece 3 cm por semana, por lo que los 4 cm iniciales no se multiplican por 5.` },
              ],
              explain: r`Altura $= 4 + 3 \times 5 = 19$ cm. En general, después de $w$ semanas la altura es $h = 3w + 4$.`,
            },
            {
              type: 'explain',
              title: 'y = mx + b',
              body: r`Toda línea recta (excepto las verticales) se puede escribir como
$$y = \blue{m}x + \coral{b}$$

- $\blue{m}$, la **pendiente**, es cuánto cambia $y$ cuando $x$ aumenta en 1. Para la planta, eso es 3 cm por semana.
- $\coral{b}$, el **intersección**, es el valor de $y$ cuando $x = 0$: donde la línea cruza el eje $y$. Para la planta, son 4 cm.

Juega con ambos controles deslizantes:`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -6, ymax: 6, grid: 1, height: 360, axes: XY,
                params: { m: { min: -3, max: 3, step: 0.5, value: 1, label: '$m$', color: 'blue' }, b: { min: -4, max: 4, step: 0.5, value: 1, label: '$b$', color: 'coral' } },
                curves: [{ f: (x, p) => p.m * x + p.b, color: 'blue' }],
                points: [{ x: () => 0, y: (p) => p.b, color: 'coral' }],
                readout: (p) => r`$y = ${f2(p.m, 1)}x ${p.b < 0 ? '-' : '+'} ${f2(Math.abs(p.b), 1)}$`,
              },
              after: "Una pendiente negativa inclina la línea cuesta abajo. Una pendiente de cero lo hace plano.",
            },
            {
              type: 'interactive',
              title: "Enhebre la aguja",
              body: r`Configura $m$ y $b$ para que la línea pase por **ambos** puntos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 6, ymin: -1, ymax: 8, grid: 1, height: 380, axes: XY,
                params: { m: { min: -4, max: 4, step: 0.5, value: 0.5, label: '$m$', color: 'blue' }, b: { min: -5, max: 5, step: 0.5, value: 0, label: '$b$', color: 'coral' } },
                curves: [{ f: (x, p) => p.m * x + p.b, color: 'blue' }],
                points: [{ x: () => 1, y: () => 3, color: 'teal', label: '(1, 3)' }, { x: () => 3, y: () => 7, color: 'teal', label: '(3, 7)' }],
                readout: (p) => r`$y = ${f2(p.m, 1)}x ${p.b < 0 ? '-' : '+'} ${f2(Math.abs(p.b), 1)}$`,
                goal: (p) => p.m === 2 && p.b === 1,
                hint: "Pasando de (1, 3) a (3, 7), ¿cuánto aumenta y en cada paso en x?",
                solution: { m: 2, b: 1 },
              },
              explain: r`De $(1, 3)$ a $(3, 7)$, $x$ sube 2 y $y$ sube 4, por lo que la pendiente es $\frac{4}{2} = 2$. Entonces $3 = 2(1) + b$ da $b = 1$. La línea es $y = 2x + 1$.`,
            },
            {
              type: 'explain',
              title: "Pendiente desde dos puntos",
              body: r`Para dos puntos cualesquiera en una recta,
$$m = \frac{\text{incremento vertical}}{\text{recorrido horizontal}} = \frac{y_2 - y_1}{x_2 - x_1}$$
Arrastra cualquiera de los puntos y observa el triángulo de pendiente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -6, ymax: 6, grid: 1, height: 380, axes: XY,
                params: {
                  x1: { min: -5, max: 5, step: 1, value: -3, slider: false }, y1: { min: -5, max: 5, step: 1, value: -2, slider: false },
                  x2: { min: -5, max: 5, step: 1, value: 2, slider: false }, y2: { min: -5, max: 5, step: 1, value: 3, slider: false },
                },
                curves: [{ f: (x, p) => (p.x2 === p.x1 ? NaN : p.y1 + ((p.y2 - p.y1) / (p.x2 - p.x1)) * (x - p.x1)), color: 'blue' }],
                extra: ({ plot, p, s }) => [
                  s('line', { x1: plot.X(p.x1), y1: plot.Y(p.y1), x2: plot.X(p.x2), y2: plot.Y(p.y1), stroke: 'var(--teal)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }),
                  s('line', { x1: plot.X(p.x2), y1: plot.Y(p.y1), x2: plot.X(p.x2), y2: plot.Y(p.y2), stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }),
                  s('text', { x: ((mx) => (Math.abs(mx - plot.X(0)) < 56 ? plot.X(0) + (mx < plot.X(0) ? -58 : 58) : mx))((plot.X(p.x1) + plot.X(p.x2)) / 2), y: plot.Y(p.y1) + (p.y2 >= p.y1 ? 20 : -10), 'text-anchor': 'middle', class: 'lbl fl-teal halo-text', text: `ejecutar ${t2(p.x2 - p.x1, 0)}` }), // stepped aside from the y-axis numbers
                  s('text', { x: plot.X(p.x2) + 8, y: (plot.Y(p.y1) + plot.Y(p.y2)) / 2, class: 'lbl fl-coral', text: `subir ${t2(p.y2 - p.y1, 0)}` }),
                ],
                points: [
                  { x: (p) => p.x1, y: (p) => p.y1, drag: { x: 'x1', y: 'y1' }, color: 'blue' },
                  { x: (p) => p.x2, y: (p) => p.y2, drag: { x: 'x2', y: 'y2' }, color: 'blue' },
                ],
                readout: (p) => (p.x2 === p.x1 ? r`Línea vertical: la carrera es 0, por lo que la pendiente no está definida.` : r`$m = \dfrac{${f2(p.y2 - p.y1, 0)}}{${f2(p.x2 - p.x1, 0)}} = ${f2((p.y2 - p.y1) / (p.x2 - p.x1))}$`),
              },
            },
            {
              type: 'numeric',
              title: "Calcular una pendiente",
              prompt: r`¿Cuál es la pendiente de la recta que pasa por $(-1, 5)$ y $(3, -3)$?`,
              lhs: r`$m =$`,
              answer: -2,
              wrong: [
                { v: 2, why: "La línea va *hacia abajo* de izquierda a derecha, por lo que la pendiente es negativa." },
                { v: -0.5, why: r`Eso es un aumento atropellado. La pendiente es subida sobre carrera: $\frac{-8}{4}$.` },
                { v: -4, why: r`La carrera es $3 - (-1) = 4$, no 2.` },
              ],
              explain: r`$$m = \frac{-3 - 5}{3 - (-1)} = \frac{-8}{4} = -2$$`,
            },
            {
              type: 'mcq',
              title: "¿Más empinado?",
              prompt: r`¿Qué línea es más pronunciada: $y = -3x + 1$ o $y = 2x + 5$?`,
              choices: [
                { t: r`$y = -3x + 1$`, ok: true },
                { t: r`$y = 2x + 5$`, why: r`La pendiente es el tamaño de la pendiente, ignorando su signo. $|-3| = 3$ es más grande que $|2| = 2$.` },
                { t: "Son igualmente empinados", why: r`Las pistas tienen diferentes tamaños: 3 y 2.` },
              ],
              explain: r`La pendiente es el tamaño de la pendiente. $y = -3x + 1$ baja 3 por cada paso a la derecha, mientras que $y = 2x + 5$ sube sólo 2. El letrero solo dice cuesta arriba o cuesta abajo.`,
            },
            {
              type: 'mcq',
              title: "Líneas paralelas",
              prompt: r`¿Qué línea es paralela a $y = 2x - 3$?`,
              cols: 2,
              choices: [
                { t: r`$y = 2x + 7$`, ok: true },
                { t: r`$y = -2x - 3$`, why: "Éste se inclina cuesta abajo mientras que el original se inclina cuesta arriba." },
                { t: r`$y = \tfrac12 x - 3$`, why: r`Su pendiente es $\tfrac12$, no 2. Las rectas paralelas necesitan pendientes iguales.` },
                { t: r`$y = -\tfrac12 x + 1$`, why: r`Esa línea es en realidad **perpendicular** a $y = 2x - 3$: las pendientes se multiplican hasta $-1$.` },
              ],
              explain: r`Las rectas paralelas nunca se encuentran, por lo que ascienden al mismo ritmo: pendientes iguales. $y = 2x + 7$ tiene pendiente 2, recién cambiada hacia arriba.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Encuentra la intersección",
              prompt: r`Una recta tiene pendiente 3 y pasa por $(2, 5)$. ¿Cuál es su intercepción $y$ $b$?`,
              lhs: r`$b =$`,
              answer: -1,
              wrong: [
                { v: 11, why: r`Pasar de $x = 2$ a $x = 0$ significa ir 2 pasos **a la izquierda**, por lo que $y$ cae por $2 \times 3 = 6$.` },
                { v: 5, why: r`5 es el valor $y$ en $x = 2$. La intersección es el valor $y$ en $x = 0$.` },
              ],
              explain: r`Sustituya en $y = 3x + b$: $5 = 3(2) + b$, entonces $b = -1$.

O imagínese: camine 2 pasos a la izquierda desde $(2, 5)$ para llegar a $x = 0$. Cada paso reduce $y$ en 3, por lo que $y = 5 - 6 = -1$.`,
            },
          ],
          recap: [
            r`$y = mx + b$: pendiente $m$ (cambio en $y$ por unidad de $x$) e intercepción $b$ (el valor en $x = 0$).`,
            r`Pendiente desde dos puntos: $m = \dfrac{y_2 - y_1}{x_2 - x_1}$.`,
            "Las rectas paralelas tienen pendientes iguales. La pendiente es el tamaño de la pendiente.",
          ],
        },
      ],
    },
    {
      title: "Gráficos en movimiento",
      summary: "Mueve, estira y voltea, luego pon las parábolas a trabajar.",
      lessons: [
        {
          id: 'transformations',
          title: "Traslaciones y cambios de escala",
          summary: "Mueve cualquier gráfico",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Levantando un gráfico",
              body: r`Aquí están $y = x^2$ (discontinuo) y $y = x^2 + \coral{k}$ (sólido). Mueve el control deslizante.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: -5, ymax: 8, grid: 1, height: 340, axes: XY,
                params: { k: { min: -4, max: 4, step: 0.5, value: 2, label: '$k$', color: 'coral' } },
                curves: [{ f: (x) => x * x, color: 'muted', dash: true, width: 2 }, { f: (x, p) => x * x + p.k, color: 'blue' }],
                readout: (p) => r`$y = x^2 ${sgn(p.k)}$`,
              },
              after: r`Agregar $\coral{k}$ a la salida mueve cada punto hacia arriba en $k$ (o hacia abajo, si $k$ es negativo).`,
            },
            {
              type: 'explain',
              title: "El interior se mueve hacia los lados",
              body: r`Reemplazar $x$ con $x - \teal{h}$ desplaza el gráfico **a la derecha** en $\teal{h}$. Todo lo que hizo el antiguo gráfico en $x$, el nuevo gráfico lo hace ahora en $x + h$: sucede más tarde.`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 6, ymin: -2, ymax: 8, grid: 1, height: 320, axes: XY,
                params: { h: { min: -4, max: 4, step: 0.5, value: 3, label: '$h$', color: 'teal' } },
                curves: [{ f: (x) => x * x, color: 'muted', dash: true, width: 2 }, { f: (x, p) => (x - p.h) ** 2, color: 'blue' }],
                points: [{ x: (p) => p.h, y: () => 0, color: 'teal' }],
                readout: (p) => (p.h === 0 ? r`$y = x^2$` : r`$y = (x ${sgn(-p.h)})^2$`),
              },
              after: r`::: key
$f(x) + k$ se desplaza **hacia arriba** en $k$. $\;f(x - h)$ se desplaza **a la derecha** por $h$.
:::`,
            },
            {
              type: 'mcq',
              title: "¿De qué manera?",
              prompt: r`En comparación con $y = x^2$, ¿cómo se ve el gráfico de $y = (x - 3)^2$?`,
              choices: [
                { t: "Desplazado 3 unidades a la derecha", ok: true },
                { t: "Se desplazaron 3 unidades a la izquierda", why: r`Ésa es la suposición natural, debido al signo menos. Prueba $x = 3$: $y = (3 - 3)^2 = 0$, por lo que el punto más bajo está en $x = +3$.` },
                { t: "Cambiado 3 unidades hacia arriba", why: r`El cambio hacia arriba sería $x^2 + 3$, que cambia la salida. Aquí el 3 está dentro, con la entrada.` },
                { t: "Desplazado 3 unidades hacia abajo", why: r`Ese sería $x^2 - 3$, que cambia la salida. Aquí el 3 está dentro, con la entrada.` },
              ],
              explain: r`El punto más bajo de $y = x^2$ es donde la entrada es 0. Para $y = (x - 3)^2$, la parte al cuadrado es 0 cuando $x = 3$, por lo que el punto más bajo se mueve a $x = 3$: tres unidades **derecha**.`,
            },
            {
              type: 'interactive',
              title: "Aterriza en la estrella",
              body: r`Mueve la parábola $y = (x - h)^2 + k$ para que su punto más bajo (el **vértice**) aterrice en la estrella en $(2, -2)$.`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 6, ymin: -5, ymax: 7, grid: 1, height: 360, axes: XY,
                params: { h: { min: -4, max: 4, step: 0.5, value: -1, label: '$h$', color: 'teal' }, k: { min: -4, max: 4, step: 0.5, value: 2, label: '$k$', color: 'coral' } },
                curves: [{ f: (x, p) => (x - p.h) ** 2 + p.k, color: 'blue' }],
                points: [{ x: () => 2, y: () => -2, color: 'amber', r: 9, label: '(2, −2)', labelDy: 26 }],
                readout: (p) => r`$y = (x ${sgn(-p.h)})^2 ${sgn(p.k)}$`,
                goal: (p) => p.h === 2 && p.k === -2,
                hint: "h mueve el vértice hacia la izquierda y hacia la derecha. k lo mueve hacia arriba y hacia abajo.",
                solution: { h: 2, k: -2 },
              },
              explain: r`El vértice de $y = (x - h)^2 + k$ está en $(h, k)$. Para $(2, -2)$ ese es $y = (x - 2)^2 - 2$.`,
            },
            {
              type: 'explain',
              title: "Estirar y voltear",
              body: r`Multiplicar la salida por $\violet{a}$ estira el gráfico verticalmente.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: -6, ymax: 6, grid: 1, height: 340, axes: XY,
                params: { a: { min: -3, max: 3, step: 0.25, value: 2, label: '$a$', color: 'violet' } },
                curves: [{ f: (x) => x * x, color: 'muted', dash: true, width: 2 }, { f: (x, p) => p.a * x * x, color: 'violet' }],
                readout: (p) => r`$y = ${f2(p.a)}x^2$`,
              },
              after: r`- $a > 1$: más estrecho (estirado).
- $0 < a < 1$: más ancho (aplastado).
- $a < 0$: volteado al revés.`,
            },
            {
              type: 'interactive',
              title: "Coincidir con la curva",
              body: r`Utiliza los tres controles deslizantes para hacer que $y = a(x - h)^2 + k$ quede exactamente en la curva discontinua.`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 6, ymin: -5, ymax: 6, grid: 1, height: 380, axes: XY,
                params: {
                  a: { min: -2, max: 2, step: 0.5, value: 1, label: '$a$', color: 'violet' },
                  h: { min: -4, max: 4, step: 0.5, value: 0, label: '$h$', color: 'teal' },
                  k: { min: -4, max: 4, step: 0.5, value: 0, label: '$k$', color: 'coral' },
                },
                curves: [{ f: (x) => -0.5 * (x + 1) ** 2 + 3, color: 'ink', dash: true, width: 3 }, { f: (x, p) => p.a * (x - p.h) ** 2 + p.k, color: 'blue' }],
                readout: (p) => r`$y = ${f2(p.a, 1)}(x ${sgn(-p.h)})^2 ${sgn(p.k)}$`,
                goal: (p) => p.a === -0.5 && p.h === -1 && p.k === 3,
                hint: "Encuentra primero el vértice (que fija h y k). Entonces: ¿se abre hacia arriba o hacia abajo y qué ancho tiene?",
                solution: { a: -0.5, h: -1, k: 3 },
              },
              explain: r`El vértice de la curva discontinua es $(-1, 3)$, por lo que $h = -1$ y $k = 3$. Se abre hacia abajo y es más ancho que $x^2$: a un paso del vértice cae sólo $\tfrac12$. Entonces $a = -\tfrac12$, dando $y = -\tfrac12(x + 1)^2 + 3$.`,
            },
            {
              type: 'mcq',
              title: "Desplazamiento a la izquierda",
              prompt: r`La gráfica de $y = f(x)$ se desplaza 4 unidades hacia la **izquierda**. ¿Cuál es la nueva ecuación?`,
              cols: 2,
              choices: [
                { t: r`$y = f(x + 4)$`, ok: true },
                { t: r`$y = f(x - 4)$`, why: r`$f(x - 4)$ se desplaza **a la derecha**. La izquierda necesita $x - (-4) = x + 4$.` },
                { t: r`$y = f(x) + 4$`, why: "Agregar a la salida desplaza el gráfico hacia arriba, no hacia los lados." },
                { t: r`$y = f(x) - 4$`, why: "Restar del resultado desplaza el gráfico hacia abajo, no hacia los lados." },
              ],
              explain: r`Al desplazarse hacia la derecha en $h$ se obtiene $f(x - h)$. Desplazarse a la izquierda en 4 es desplazarse a la derecha en $-4$: $f(x - (-4)) = f(x + 4)$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos movimientos",
              prompt: r`La gráfica de $y = x^2$ se desplaza 1 unidad hacia la derecha y 2 unidades hacia arriba. En el nuevo gráfico, ¿qué es $y$ cuando $x = 4$?`,
              lhs: r`$y =$`,
              answer: 11,
              wrong: [
                { v: 27, why: r`Cambiar a la derecha significa $(x - 1)^2$, no $(x + 1)^2$.` },
                { v: 18, why: r`Ese es $4^2 + 2$. No olvides el desplazamiento hacia la derecha: $(4 - 1)^2 + 2$.` },
                { v: 7, why: r`Ese es $(4 - 1)^2 - 2$. Cambiar **hacia arriba** suma 2.` },
              ],
              explain: r`La nueva gráfica es $y = (x - 1)^2 + 2$. En $x = 4$: $(4 - 1)^2 + 2 = 9 + 2 = 11$.`,
            },
          ],
          recap: [
            r`$f(x) + k$: sube por $k$. $\;f(x - h)$: justo al lado de $h$, que es lo contrario de lo que sugiere el cartel.`,
            r`$a \cdot f(x)$: estiramiento vertical por $a$, y giro si $a < 0$.`,
            r`$y = a(x - h)^2 + k$ tiene su vértice en $(h, k)$.`,
          ],
        },
        {
          id: 'composition',
          title: "Composición de funciones y función inversa",
          summary: "Composición y funciones inversas.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Máquinas en fila",
              body: r`Introduce la salida de una función en otra y obtendrá una **composición**: $(f \circ g)(x) = f(g(x))$, "haga $g$ primero, luego $f$". El orden importa: no es lo mismo ponerse calcetines y luego zapatos que ponerse zapatos y luego calcetines.

Si $g(x) = x + 3$ y $f(x) = 2x$, entonces $f(g(x)) = 2(x + 3) = 2x + 6$, mientras que $g(f(x)) = 2x + 3$.`,
              widget: machine(['+3', '×2'], { input: 'x', output: '2(x + 3)' }),
            },
            {
              type: 'numeric',
              title: "De adentro hacia afuera",
              prompt: r`Con $f(x) = x^2$ y $g(x) = x - 4$, ¿qué es $f(g(7))$?`,
              answer: 9,
              wrong: [{ v: 45, why: r`Ese es $g(f(7)) = 49 - 4$. Trabaja de adentro hacia afuera: $g$ primero.` }, { v: 3, why: r`$g(7) = 3$, luego aplique $f$: $3^2$.` }],
              explain: r`Primero el interior: $g(7) = 3$. Entonces $f(3) = 9$. (El otro orden, $g(f(7)) = 49 - 4 = 45$, es diferente).`,
            },
            {
              type: 'explain',
              title: "Botones deshacer",
              body: r`Una **función inversa** $f^{-1}$ deshace $f$: si $f$ envía 3 a 10, entonces $f^{-1}$ envía 10 de vuelta a 3. Para $f(x) = 2x + 4$ ("doble, luego suma 4"), deshacer en orden inverso: restar 4, luego dividir a la mitad:
$$f^{-1}(x) = \frac{x - 4}{2}$$
En un gráfico, al intercambiar entradas y salidas se intercambia $x$ y $y$: el gráfico de $f^{-1}$ es el **reflejo** del gráfico de $f$ en la línea $y = x$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Reflejar un punto",
              prompt: r`El punto $(1, 6)$ está en la gráfica de $f(x) = 2x + 4$. Arrastra el punto de coral al punto coincidente en el gráfico de $f^{-1}$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 8, ymin: -1, ymax: 8, grid: 1, maxWidth: 440, axes: XY,
                params: { x: { min: -1, max: 8, step: 0.5, value: 3, slider: false }, y: { min: -1, max: 8, step: 0.5, value: 4, slider: false } },
                curves: [{ f: (x) => 2 * x + 4, color: 'blue', width: 3 }, { f: (x) => (x - 4) / 2, color: 'coral', width: 3, dash: true }, { f: (x) => x, color: 'ink', width: 1.5, dash: true }],
                points: [{ x: () => 1, y: () => 6, color: 'blue' }, { x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral' }],
                readout: (p) => r`punto de coral: $(${fix(p.x, 1)}, ${fix(p.y, 1)})$${p.x === 6 && p.y === 1 ? " a la inversa ✓" : ''}`,
                goal: (p) => p.x === 6 && p.y === 1,
                hint: "Lo inverso intercambia entrada y salida.",
                solution: { x: 6, y: 1 },
              },
              explain: r`$(1, 6) \to (6, 1)$: desde $f(1) = 6$, $f^{-1}(6) = 1$. Cada punto cruza la línea $y = x$, llevando la línea azul a la línea coral discontinua.`,
            },
            {
              type: 'mcq',
              title: "No siempre se puede deshacer",
              prompt: r`¿Por qué $f(x) = x^2$ (para todos los $x$ reales) no tiene una función inversa?`,
              choices: [
                { t: "Diferentes entradas dan la misma salida (3 y −3 dan 9), por lo que no puedes saber a cuál volver", ok: true },
                { t: "Porque los cuadrados no se pueden deshacer", why: "Las raíces cuadradas deshacen la elevación al cuadrado de números no negativos. El problema es que dos entradas comparten cada salida." },
                { t: "Lo hace: la inversa es √x", why: r`$\sqrt{9} = 3$ recupera sólo una de las dos entradas. Restringir $f$ a $x \ge 0$ soluciona este problema.` },
              ],
              explain: r`Una función tiene inversa solo si cada salida proviene exactamente de **una** entrada (es **uno a uno**): cada línea horizontal se encuentra con el gráfico como máximo una vez. Restrinja $x^2$ a $x \ge 0$ y $\sqrt{x}$ se convierte en su inverso.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Deshacer la temperatura",
              prompt: r`$F(C) = 1.8C + 32$ convierte grados Celsius a Fahrenheit. Su inverso se convierte nuevamente. ¿Qué es $F^{-1}(212)$?`,
              answer: 100,
              wrong: [{ v: 413.6, tol: 0.1, why: r`Ese es $F(212)$. Lo inverso es al revés: $\frac{212 - 32}{1.8}$.` }],
              explain: r`$F^{-1}(y) = \frac{y - 32}{1.8}$, entonces $F^{-1}(212) = \frac{180}{1.8} = 100$: el agua hierve a 212 °F = 100 °C.`,
            },
          ],
          recap: [
            r`Composición $f(g(x))$: aplicar primero $g$, luego $f$; el orden importa.`,
            r`Una inversa deshace una función; su gráfica es el reflejo en $y = x$.`,
            "Sólo las funciones uno a uno tienen inversas (prueba de línea horizontal).",
          ],
        },
        {
          id: 'piecewise',
          title: "Valor absoluto y funciones definidas a trozos",
          summary: "Funciones con diferentes reglas.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Diferentes reglas en diferentes lugares.",
              body: r`Algunas funciones siguen fórmulas diferentes en diferentes partes de su dominio. Un aparcamiento cobra £3 por hasta una hora y £2 por cada hora extra; las tasas impositivas aumentan en los umbrales de ingresos; El franqueo salta en los límites de peso. Estas son funciones **por partes**.

El más famoso es el **valor absoluto** $|x|$, la distancia desde 0:
$$|x| = \begin{cases} x & x \ge 0 \\ -x & x < 0 \end{cases}$$
Su gráfica tiene forma de V.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mueve la V",
              prompt: r`La gráfica de $y = a|x - h|$ es una V con su esquina en $(h, 0)$. Ajusta $a$ y $h$ para que coincidan con la V discontinua.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: -1, ymax: 8, grid: 1, height: 280, axes: XY,
                params: {
                  a: { min: 0.5, max: 3, step: 0.5, value: 1, label: 'a', color: 'violet' },
                  h: { min: -4, max: 4, step: 0.5, value: 0, label: 'h', color: 'teal' },
                },
                curves: [{ f: (x) => 2 * Math.abs(x - 1.5), color: 'ink', dash: true, width: 2 }, { f: (x, p) => p.a * Math.abs(x - p.h), color: 'violet', width: 3 }],
                readout: (p) => r`$y = ${fix(p.a, 1)}\,|x ${p.h >= 0 ? '-' : '+'} ${fix(Math.abs(p.h), 1)}|$`,
                goal: (p) => p.a === 2 && p.h === 1.5,
                hint: "La esquina te dice h; la inclinación de cada brazo te indica a.",
                solution: { a: 2, h: 1.5 },
              },
              explain: r`$y = 2|x - 1.5|$: la esquina se asienta en $x = 1.5$ y cada brazo tiene pendiente $\pm 2$. Las mismas reglas de cambio y estiramiento funcionan para todas las funciones.`,
            },
            {
              type: 'numeric',
              title: "Impuesto sobre la renta",
              widget: {
                kind: 'figure', h: 175, label: "Unos ingresos de 60.000 libras esterlinas divididos en tramos impositivos",
                draw: () => {
                  const X = (k) => 40 + k * 8.6;
                  return [box(X(0), 60, X(12) - X(0), 50, 'surface-2', { stroke: 'ink', rx: 0 }), box(X(12), 60, X(50) - X(12), 50, 'amber', { soft: true, stroke: 'ink', rx: 0 }), box(X(50), 60, X(60) - X(50), 50, 'coral', { soft: true, stroke: 'ink', rx: 0 }),
                    label((X(0) + X(12)) / 2, 92, '0%', { size: 15, halo: false }), label((X(12) + X(50)) / 2, 92, '20%', { size: 15, halo: false }), label((X(50) + X(60)) / 2, 92, '40%', { size: 15, halo: false }),
                    ...[[0, '£0'], [12, '£12,000'], [50, '£50,000']].map(([k, t]) => label(X(k), 134, t, { size: 13 })),
                    seg([X(0), 44], [X(60), 44], { width: 1.5 }), seg([X(0), 38], [X(0), 50], { width: 1.5 }), seg([X(60), 38], [X(60), 50], { width: 1.5 }), label(X(30), 34, "ingresos: £60,000", { size: 14 }),
                    label(X(30), 160, "cada porción está gravada a su propia tasa", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`Un sistema fiscal simplificado: sin impuestos sobre las primeras 12.000 libras esterlinas, el 20% sobre los ingresos entre 12.000 y 50.000 libras esterlinas y el 40% por encima de las 50.000 libras esterlinas. ¿Cuántos impuestos paga alguien que gana 60.000 libras esterlinas?`,
              unit: '£',
              answer: 0.2 * 38000 + 0.4 * 10000,
              wrong: [{ v: 24000, why: "Sólo los ingresos superiores a 50.000 libras esterlinas tributan al 40%. Cada banda tiene su propia tarifa." }, { v: 12000, why: "Eso es el 20% de todo. Las primeras 12.000 libras esterlinas están libres de impuestos y las 10.000 libras esterlinas superiores están gravadas al 40%." }],
              explain: r`el 20% de £38.000 (de £12.000 a £50.000) son £7.600; El 40% de las 10.000 £ por encima de 50.000 £ son 4.000 £. Total: **£11,600**, una tasa promedio de alrededor del 19%, aunque la tasa máxima es del 40%. Pasar a una banda más alta sólo aumenta el impuesto sobre los kilos de más.`,
            },
            {
              type: 'mcq',
              title: "Un mito sobre las bandas impositivas",
              prompt: r`Alguien rechaza un aumento salarial de £49.000 a £51.000 porque "los empujaría a la banda del 40%". Con las mismas bandas que antes (0% hasta £12.000, 20% hasta £50.000, 40% más), ¿tienen razón en preocuparse?`,
              choices: [
                { t: "No: sólo las £1.000 por encima de £50.000 pagan un impuesto del 40%, por lo que todavía se llevan a casa más", ok: true },
                { t: "Sí: todos sus ingresos tributarían al 40%", why: "Las tarifas se aplican banda por banda. Sólo los ingresos por encima del umbral pagan la tasa más alta." },
              ],
              explain: r`La función impositiva es por partes pero **continua**: no tiene saltos, solo puntos donde cambia la pendiente (la tasa). Del aumento de £2.000, £1.000 se gravan al 20% y £1.000 al 40%, lo que deja £1.400 más después de impuestos.`,
            },
            {
              type: 'numeric',
              title: "¿Qué regla se aplica?",
              prompt: r`$f(x) = x^2$ para $x < 0$ y $f(x) = 2x + 1$ para $x \ge 0$. ¿Qué es $f(-3)$?`,
              answer: 9,
              explain: r`$-3 < 0$, así que usa la primera regla: $(-3)^2 = 9$. (Tenga en cuenta que $f(0) = 1$, usando la segunda regla: el gráfico salta a 0.)`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Resolviendo con |x|",
              prompt: r`¿Cuántas soluciones tiene $|x - 3| = 5$? Ingrese la **suma** de todas las soluciones.`,
              answer: 6,
              wrong: [{ v: 8, why: r`$x - 3 = 5$ da 8, pero $x - 3 = -5$ da otra solución, $-2$.` }, { v: 2, why: "Ésa es la cantidad de soluciones. La pregunta pide su suma." }],
              hint: r`$|x - 3|$ es la distancia entre $x$ y 3 en la recta numérica. ¿Qué números están exactamente a 5 de 3? (Mira a ambos lados.)`,
              explain: r`$|x - 3| = 5$ significa que $x$ está a 5 de 3: $x = 8$ o $x = -2$. Su suma es 6 (el doble del centro, 3). Las ecuaciones de valor absoluto suelen tener dos soluciones, una en cada brazo de la V.`,
            },
          ],
          recap: [
            "Las funciones por partes utilizan diferentes reglas en diferentes intervalos.",
            r`$|x|$ es la distancia desde 0; $a|x - h|$ es una V con esquina en $(h, 0)$.`,
            "Las bandas impositivas aplican tasas sólo a los ingresos dentro de cada banda.",
          ],
        },
        {
          id: 'parabolas',
          title: "Parábolas en acción",
          summary: "Raíces, vértices y el mejor cerco.",
          icon: 'target',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "El mejor campo",
              body: r`Tienes **20 m** de valla para hacer un corral rectangular. Si un lado mide $w$ metros, el otro lado mide $10 - w$ metros (la mitad de la cerca va en cada par de lados).

El gráfico muestra el área $A = w(10 - w)$. Arrastra el punto para encontrar el ancho que da el área **más grande**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10.5, ymin: 0, ymax: 30, grid: 1, gridY: 5, height: 340, axes: { xlabel: 'w (m)', ylabel: 'A (m²)' },
                params: { w: { min: 0.5, max: 9.5, step: 0.5, value: 2, slider: false } },
                curves: [{ f: (x) => x * (10 - x), color: 'blue', from: () => 0, to: () => 10 }],
                points: [{ x: (p) => p.w, y: (p) => p.w * (10 - p.w), drag: { x: 'w' }, color: 'coral' }],
                extra: ({ plot, p, s }) => {
                  // little rectangle preview
                  const sc = 9, x0 = plot.right - 140, y0 = plot.top + 6;
                  return [s('rect', { x: x0, y: y0, width: p.w * sc, height: (10 - p.w) * sc, rx: 3, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 })];
                },
                readout: (p) => r`$w = ${f2(p.w, 1)}$ m, otro lado $= ${f2(10 - p.w, 1)}$ m, $\;A = ${f2(p.w * (10 - p.w))}$ m²`,
                goal: (p) => p.w === 5,
                hint: "Busca el punto más alto de la curva.",
                solution: { w: 5 },
              },
              explain: r`El área alcanza su punto máximo en $w = 5$: un **cuadrado**, de 5 m por 5 m, con un área de 25 m². Cualquier otra forma con el mismo perímetro encierra menos.`,
            },
            {
              type: 'explain',
              title: "Simetria",
              body: r`La gráfica de área $A = w(10 - w)$ es una parábola. Es cero en $w = 0$ y en $w = 10$ (una pluma sin ancho no tiene área). Estos ceros se llaman **raíces**.

Las parábolas son **simétricas**, por lo que el vértice se encuentra exactamente a medio camino entre las raíces: en $w = \frac{0 + 10}{2} = 5$.

::: key
El vértice de una parábola está a medio camino entre sus raíces.
:::`,
            },
            {
              type: 'mcq',
              title: "Raíces de factores",
              prompt: r`¿Dónde cruza $y = (x - 2)(x + 4)$ el eje $x$?`,
              cols: 2,
              choices: [
                { t: r`$x = 2$ y $x = -4$`, ok: true },
                { t: r`$x = -2$ y $x = 4$`, why: r`Prueba $x = -2$: $(-2 - 2)(-2 + 4) = (-4)(2) = -8 \ne 0$. Observa las señales.` },
                { t: r`$x = 2$ y $x = 4$`, why: r`Prueba $x = 4$: $(2)(8) = 16 \ne 0$.` },
                { t: r`Sólo $x = -8$`, why: r`$-8$ es la intersección $y$, el valor cuando $x = 0$.` },
              ],
              hint: r`La curva cruza el eje $x$ donde $y = 0$. Un producto es cero sólo cuando uno de sus factores es cero: ¿cuándo es $x - 2 = 0$? ¿Cuándo es $x + 4 = 0$?`,
              explain: r`Un producto es cero exactamente cuando uno de sus factores es cero. $x - 2 = 0$ da $x = 2$ y $x + 4 = 0$ da $x = -4$.`,
            },
            {
              type: 'numeric',
              title: "Encuentra el vértice",
              prompt: r`¿Cuál es la coordenada $x$ del vértice de $y = (x - 2)(x + 4)$?`,
              lhs: r`$x =$`,
              answer: -1,
              wrong: [
                { v: 1, why: r`A medio camino entre 2 y $-4$ está $\frac{2 + (-4)}{2}$.` },
                { v: 3, why: r`Eso está a medio camino entre 2 y 4, pero las raíces son 2 y $-4$.` },
              ],
              explain: r`A medio camino entre las raíces: $\frac{2 + (-4)}{2} = -1$.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan bajo?",
              prompt: r`¿Cuál es el valor más bajo de $y = (x - 2)(x + 4)$?`,
              lhs: r`$y =$`,
              answer: -9,
              wrong: [
                { v: -8, why: r`$-8$ es el valor en $x = 0$. El punto más bajo está en el vértice, $x = -1$.` },
                { v: 9, why: r`En el vértice, $(x - 2)$ es negativo y $(x + 4)$ es positivo, por lo que el producto es negativo.` },
              ],
              explain: r`Sustituye el vértice $x = -1$: $(-1 - 2)(-1 + 4) = (-3)(3) = -9$.`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 4, ymin: -10, ymax: 8, grid: 1, gridY: 2, height: 320, axes: XY,
                curves: [{ f: (x) => (x - 2) * (x + 4), color: 'blue' }],
                points: [{ x: () => 2, y: () => 0, color: 'teal' }, { x: () => -4, y: () => 0, color: 'teal' }],
              },
            },
            {
              type: 'explain',
              title: "Forma estándar",
              body: r`Al expandirse se obtiene la **forma estándar**: $(x - 2)(x + 4) = x^2 + 2x - 8$.

Para cualquier $y = ax^2 + bx + c$, el vértice está en
$$x = -\frac{b}{2a}$$
Verificar: $-\frac{2}{2 \cdot 1} = -1$. ✓ (Esto proviene de la idea del punto medio entre las raíces).`,
            },
            {
              type: 'numeric',
              title: "Arriba y abajo",
              body: r`Se lanza una pelota hacia arriba. Su altura después de $t$ segundos es de $h(t) = 20t - 5t^2$ metros.`,
              prompt: "¿Cuál es la altura máxima?",
              unit: 'm',
              answer: 20,
              wrong: [
                { v: 2, why: "Ahí es *cuando* llega a la cima. Ahora encuentra la altura en ese momento." },
                { v: 4, why: "Entonces es cuando aterriza de nuevo. La cima está a mitad de camino." },
              ],
              hint: r`Las raíces son $t = 0$ y $t = 4$ (de $5t(4 - t) = 0$). La cima está a medio camino entre ellos.`,
              explain: r`Factor: $h = 5t(4 - t)$, con raíces $t = 0$ y $t = 4$. La mitad del camino es $t = 2$, por lo que la altura máxima es $h(2) = 40 - 20 = 20$ m.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Cuántas raíces?",
              prompt: "¿Cuántas veces puede una parábola cruzar el eje x?",
              choices: [
                { t: "0, 1 o 2 veces", ok: true },
                { t: "Siempre exactamente 2 veces", why: r`$y = x^2 + 1$ nunca toca el eje $x$: siempre es al menos 1.` },
                { t: "1 o 2 veces", why: r`$y = x^2 + 1$ permanece por encima del eje y nunca lo cruza.` },
                { t: "Cualquier cantidad de veces", why: "Una parábola desciende y luego sube (o sube y luego baja), por lo que no puede cruzar una línea horizontal más de dos veces." },
              ],
              explain: r`Deslice $y = x^2 + k$ hacia arriba y hacia abajo. Para $k < 0$ se cruza dos veces. Para $k = 0$ solo toca una vez, en el vértice. Para $k > 0$ nunca llega al eje.`,
            },
          ],
          recap: [
            r`La forma factorizada $a(x - p)(x - q)$ muestra las raíces $p$ y $q$.`,
            r`El vértice está a medio camino entre las raíces. En forma estándar está en $x = -b/(2a)$.`,
            "Los problemas de máximo y mínimo suelen tener que ver con encontrar un vértice.",
          ],
        },
      ],
    },
    {
      title: "Crecimiento",
      summary: "Exponenciales y su botón deshacer.",
      lessons: [
        {
          id: 'exponential',
          title: "Crecimiento exponencial",
          summary: "Multiplicar, no sumar",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Sumar versus multiplicar",
              body: r`El crecimiento **lineal** agrega la misma cantidad en cada paso. El crecimiento **exponencial** se multiplica por el mismo factor en cada paso:
$$y = a \cdot b^{x}$$
donde $a$ es el valor inicial y $b$ es el factor de crecimiento. Estire la ventana y compare $y = 2^x$ con la línea recta $y = 10x$:`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 120, grid: 1, gridY: 20, height: 340, axes: XY,
                params: { X: { min: 1, max: 9, step: 0.5, value: 3, label: '$x$', color: 'ink' } },
                curves: [{ f: (x) => 10 * x, color: 'teal' }, { f: (x) => 2 ** x, color: 'coral' }],
                points: [
                  { x: (p) => p.X, y: (p) => 10 * p.X, color: 'teal' },
                  { x: (p) => p.X, y: (p) => Math.min(2 ** p.X, 119), color: 'coral' },
                ],
                readout: (p) => r`$10x = ${f2(10 * p.X, 0)}$ $\quad 2^x = ${f2(2 ** p.X)}$`,
              },
              after: r`La línea comienza adelante, pero $2^x$ la adelanta un poco antes que $x = 6$ y nunca mira hacia atrás. **Cualquier** exponencial con $b > 1$ eventualmente supera cualquier línea.`,
            },
            {
              type: 'mcq',
              title: "¿Aceptar el trato?",
              body: r`¿Qué premio preferirías tener?

- **A:** \$1,000 todos los días durante 30 días.
- **B:** 1 céntimo el día 1, luego duplica la cantidad del día anterior todos los días. Te quedas sólo con el pago del día 30.`,
              prompt: "¿Cuál vale más?",
              choices: [
                { t: "B, los centavos duplicados", ok: true },
                { t: r`R, \$1,000 por día`, why: r`La opción A asciende a \$30.000. Duplicar 29 veces convierte 1 centavo en $2^{29}$ centavos. ¡Averigua qué es eso!` },
                { t: "son casi iguales", why: "Uno es aproximadamente 180 veces el otro." },
              ],
              explain: r`La opción A asciende a \$30.000. En la opción B, el pago del día 30 es $0.01 \times 2^{29} = \$5{,}368{,}709.12$. La duplicación comienza lentamente y luego explota.`,
            },
            {
              type: 'numeric',
              title: "Bacterias",
              body: r`Una colonia de 100 bacterias se duplica cada hora.`,
              prompt: "¿Cuántas bacterias hay después de 5 horas?",
              answer: 3200,
              wrong: [
                { v: 1000, why: r`Duplicar no es sumar 100 cada hora. Cada hora **se multiplica** por 2.` },
                { v: 500, why: r`Duplicar 5 veces multiplica por $2^5 = 32$, no por 5.` },
                { v: 1600, why: "Cuenta las duplicaciones: hay una para cada una de las 5 horas." },
              ],
              explain: r`$100 \times 2^5 = 100 \times 32 = 3200$.`,
            },
            {
              type: 'numeric',
              title: "Interés compuesto",
              body: r`\$1000 se invierte a un interés del 10% anual, compuesto anualmente.`,
              prompt: "¿Cuánto vale después de 2 años?",
              unit: "dolares",
              answer: 1210,
              wrong: [{ v: 1200, why: r`En el año 2, también ganas intereses sobre los intereses: 10% de \$1100, no de \$1000.` }],
              explain: r`Crecer un 10% supone multiplicar por 1,1 cada año: $1000 \times 1.1^2 = 1000 \times 1.21 = \$1210$.`,
            },
            {
              type: 'mcq',
              title: "La carrera larga",
              prompt: r`Para $x$ muy grande, ¿cuál es más grande: $x^{10}$ o $1.1^x$?`,
              cols: 2,
              choices: [
                { t: r`$1.1^x$`, ok: true },
                { t: r`$x^{10}$`, why: r`$x^{10}$ gana durante mucho tiempo. Pero $1.1^x$ se multiplica por 1,1 en cada paso, mientras que $x^{10}$ crece en porcentajes cada vez más pequeños.` },
              ],
              explain: r`En $x = 1000$, $x^{10} = 10^{30}$, pero $1.1^{1000} \approx 2.5 \times 10^{41}$. Un exponencial con cualquier base por encima de 1 eventualmente supera cualquier potencia de $x$, aunque puede llevar un tiempo.`,
            },
            { /*anim:functions*/
              type: 'explain',
              kicker: "Explora",
              title: "Alejándonos de la carrera",
              body: r`Traza {blue:$x^{10}$} y {coral:$1.1^x$} juntos, luego sigue alejándote. El eje vertical cambia de escala en cada momento para que la curva más grande siempre encaje.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1.08, grid: false, axes: false, height: 300, padL: 20,
                animate: { param: 't', speed: 0.11, max: 1.15, autoplay: true },
                curves: [
                  { f: (u, p) => { const X = 20 * 50 ** Math.min(1, p.t), M = Math.max(10 * Math.log(X), X * Math.log(1.1)); return u <= 0 ? 0 : Math.exp(10 * Math.log(u * X) - M); }, color: 'blue', width: 3 },
                  { f: (u, p) => { const X = 20 * 50 ** Math.min(1, p.t), M = Math.max(10 * Math.log(X), X * Math.log(1.1)); return Math.exp(u * X * Math.log(1.1) - M); }, color: 'coral', width: 3 },
                ],
                extra: ({ plot, p, s }) => {
                  const X = 20 * 50 ** Math.min(1, p.t), els = [];
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(1), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.6 }));
                  for (const u of [0, 0.25, 0.5, 0.75, 1]) {
                    els.push(s('line', { x1: plot.X(u), x2: plot.X(u), y1: plot.Y(0), y2: plot.Y(0) + 5, stroke: 'var(--axis)', 'stroke-width': 1.4 }));
                    els.push(s('text', { x: plot.X(u), y: plot.Y(0) + 20, 'text-anchor': u === 1 ? 'end' : u === 0 ? 'start' : 'middle', class: 'tick', text: `x = ${Math.round(u * X)}` }));
                  }
                  return els;
                },
                readout: (p) => { const X = 20 * 50 ** Math.min(1, p.t), a = 10 * Math.log10(X), b = X * Math.log10(1.1); const sci = (e) => `${fix(10 ** (e - Math.floor(e)), 1)} \\veces 10^{${Math.floor(e)}}`; return r`en $x = ${Math.round(X)}$: $\;\blue{x^{10}} \approx ${sci(a)}$, $\;\coral{1.1^x} \approx ${sci(b)}$`; },
              },
              after: r`Durante mucho tiempo, $x^{10}$ gana tanto que $1.1^x$ parece una línea plana en el suelo. Pero cerca de $x \approx 685$ se cruzan, y a partir de entonces el exponencial deja atrás el poder para siempre: en $x = 1000$ es aproximadamente 250 mil millones de veces más grande. Una potencia de $x$ crece en un porcentaje **cada vez menor** en cada paso ($x^{10}$ crece solo aproximadamente un 1 % de $x = 1000$ a $1001$), mientras que $1.1^x$ siempre crece un 10 %.`,
            },
            {
              type: 'numeric',
              title: "Vida media",
              body: r`La cantidad de medicamento en el torrente sanguíneo se reduce a la mitad cada 6 horas. Un paciente comienza con 80 mg.`,
              prompt: "¿Cuánto queda después de 24 horas?",
              unit: 'mg',
              answer: 5,
              wrong: [
                { v: 20, why: r`24 horas son **cuatro** vidas medias, no dos: $24 \div 6 = 4$.` },
                { v: 0, why: "La reducción a la mitad nunca llega a cero. Reducir a la mitad 80 cuatro veces." },
              ],
              explain: r`24 horas es la vida media de $24 / 6 = 4$: mg de $80 \to 40 \to 20 \to 10 \to 5$. Como fórmula: $80 \times (\tfrac12)^4 = 5$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La regla del 72",
              body: r`Los banqueros estiman duplicar el tiempo con la **regla del 72**: dividir 72 por la tasa de crecimiento porcentual.`,
              prompt: "¿Aproximadamente cuántos años tarda el dinero en duplicarse al 6% anual?",
              unit: "años",
              answer: 12,
              tol: 0.5,
              wrong: [{ v: 16.7, tol: 0.5, why: "Eso sería interés simple (100 ÷ 6). La combinación lo hace más rápido." }],
              explain: r`$72 / 6 = 12$ años. Verificar: $1.06^{12} \approx 2.01$. ✓ La respuesta exacta es unos 11,9 años. La regla funciona porque $\ln 2 \approx 0.69$ y 72 son un número cercano con muchos divisores.`,
            },
          ],
          recap: [
            r`Exponencial: $y = a \cdot b^x$ multiplica por $b$ en cada paso. Lineal agrega la misma cantidad en cada paso.`,
            "Crecer en r% significa multiplicar por (1 + r/100) en cada período.",
            "El crecimiento exponencial eventualmente vence a cualquier línea o poder. Reducir a la mitad produce una caída exponencial.",
          ],
        },
        {
          id: 'logarithms',
          title: "Logaritmos",
          summary: "Deshacer exponenciales",
          icon: 'reset',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Potencias de dos",
              guide: [
                r`Empieza con $2^0=1$ y anota que llevas cero duplicaciones.`,
                r`Multiplica por 2 en cada paso: 1 → 2 → 4 → 8 → 16 → 32. Cuenta los saltos.`,
                r`Usa el número de saltos como exponente y comprueba que la potencia vale 32.`,
              ],
              prompt: r`¿2 elevado a qué potencia es igual a 32?`,
              lhs: r`$2^{?} = 32 \quad ? =$`,
              answer: 5,
              wrong: [{ v: 16, why: r`$32 \div 2 = 16$, pero la pregunta es cuántos 2 se multiplican para dar 32.` }],
              explain: r`$2 \times 2 \times 2 \times 2 \times 2 = 32$, entonces $2^5 = 32$. La respuesta es 5.`,
            },
            {
              type: 'explain',
              title: "¿Qué es un logaritmo?",
              guide: [
                r`En $2^5=32$, señala la base 2, el exponente 5 y el resultado 32.`,
                r`Tapa el 5. La pregunta «¿a qué exponente elevo 2 para obtener 32?» se escribe $\log_2 32$.`,
                r`Destapa el 5 y comprueba la respuesta volviendo a la potencia.`,
              ],
              body: r`Un **logaritmo** responde exactamente a esa pregunta: ¿qué potencia necesito?
$$\log_b y = x \quad\Longleftrightarrow\quad b^x = y$$
La **base** $b$ es el número que elevas, el **exponente** $x$ indica a qué potencia lo elevas y el **argumento** $y$ es el resultado de esa potencia. En los números reales se requiere $b>0$, $b\ne1$ e $y>0$.

Por ejemplo, $\log_2 32 = 5$, porque $2^5 = 32$. Y $\log_{10} 1000 = 3$, porque $10^3 = 1000$.

Los logaritmos **deshacen** exponenciales, del mismo modo que la resta deshace la suma.`,
            },
            {
              type: 'numeric',
              title: "Calcular",
              guide: [
                r`Reescribe la pregunta como $3^x=81$. Buscas el exponente $x$.`,
                r`Empieza en 1 y multiplica por 3 hasta llegar a 81. Lleva la cuenta de los saltos.`,
                r`Eleva 3 al exponente que has contado. Debes recuperar 81.`,
              ],
              prompt: r`¿Qué es $\log_3 81$?`,
              answer: 4,
              wrong: [{ v: 27, why: r`$81 \div 3 = 27$. El logaritmo pide la potencia: $3^? = 81$.` }],
              explain: r`$3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 81$, entonces $\log_3 81 = 4$.`,
            },
            {
              type: 'mcq',
              title: "El logaritmo de 1",
              guide: [
                r`Escribe $2^x=1$.`,
                r`Sabes que $2^1=2$. Para bajar un exponente, divide el resultado entre 2.`,
                r`Anota en qué exponente llegas a 1 y comprueba la potencia.`,
              ],
              prompt: r`¿Qué es $\log_2 1$?`,
              cols: 2,
              choices: [
                { t: '0', ok: true },
                { t: '1', why: r`$2^1 = 2$, no 1.` },
                { t: r`$\tfrac12$`, why: r`$2^{1/2} = \sqrt2 \approx 1.41$.` },
                { t: "Indefinido", why: r`Está definido: hay una potencia de 2 que es igual a 1.` },
              ],
              explain: r`Cualquier número distinto de cero elevado a 0 es 1: $2^0 = 1$. Entonces $\log_2 1 = 0$, y lo mismo ocurre en todas las bases.`,
            },
            {
              type: 'explain',
              title: "Multiplicar se convierte en sumar.",
              guide: [
                r`Escribe 8 y 4 como potencias de 2.`,
                r`Al multiplicar $2^3$ por $2^2$, cuenta cuántos factores iguales a 2 hay en total.`,
                r`Comprueba que el exponente del producto coincide con la suma de los dos exponentes.`,
              ],
              body: r`Cuando multiplicas potencias de la misma base, los exponentes **se suman**: $2^3 \cdot 2^2 = 2^5$. Por eso, para dos argumentos positivos y una misma base, se cumple esta regla:
$$\log(xy) = \log x + \log y$$

Antes de las calculadoras, la gente usaba esto para convertir multiplicaciones difíciles en sumas fáciles. Buscaban logaritmos en tablas impresas o usaban una **regla de cálculo**, una regla marcada con una escala logarítmica.`,
            },
            {
              type: 'numeric',
              title: "Usa la regla",
              guide: [
                r`Reescribe cada logaritmo como una pregunta: $2^a=8$ y $2^b=4$.`,
                r`Encuentra los dos exponentes y súmalos.`,
                r`Comprueba por otra vía: multiplica 8 por 4 y busca el exponente que produce ese resultado en base 2.`,
              ],
              prompt: r`Simplifica $\log_2 8 + \log_2 4$.`,
              answer: 5,
              wrong: [
                { v: 12, why: r`$\log_2 8 = 3$ y $\log_2 4 = 2$. Suma esos exponentes.` },
                { v: 32, why: r`$32 = 8 \times 4$, es el argumento del logaritmo. Todavía tienes que calcular $\log_2 32$.` },
              ],
              explain: r`$\log_2 8 + \log_2 4 = 3 + 2 = 5$. También puedes usar la regla: $\log_2 (8 \cdot 4) = \log_2 32 = 5$.`,
            },
            {
              type: 'explain',
              title: "Imágenes espejo",
              guide: [
                r`Localiza el punto $(3,8)$ en la exponencial: significa que $2^3=8$.`,
                r`Intercambia las coordenadas. El punto $(8,3)$ pertenece al logaritmo porque $\log_2 8=3$.`,
                r`Arrastra el punto y comprueba que las coordenadas siguen apareciendo en orden inverso.`,
              ],
              body: r`Debido a que $\log_2$ deshace $2^x$, sus gráficas son **reflejos** entre sí en la línea $y = x$. Si $(3, 8)$ está en $y = 2^x$, entonces $(8, 3)$ está en $y = \log_2 x$. Arrastra el punto:`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 9, ymin: -3, ymax: 9, grid: 1, height: 400, axes: XY,
                params: { a: { min: -2, max: 3, step: 0.25, value: 2, slider: false } },
                curves: [
                  { f: (x) => x, color: 'muted', dash: true, width: 2 },
                  { f: (x) => 2 ** x, color: 'coral' },
                  { f: (x) => (x > 0 ? Math.log2(x) : NaN), color: 'blue', from: () => 0.01 },
                ],
                points: [
                  { x: (p) => p.a, y: (p) => 2 ** p.a, drag: { x: 'a' }, color: 'coral', label: (p) => `(${t2(p.a)}, ${t2(2 ** p.a)})`, labelDx: -100 },
                  { x: (p) => 2 ** p.a, y: (p) => p.a, color: 'blue', label: (p) => `(${t2(2 ** p.a)}, ${t2(p.a)})` },
                ],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.a), y1: plot.Y(2 ** p.a), x2: plot.X(2 ** p.a), y2: plot.Y(p.a), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '3 4' })],
              },
              after: r`{coral:$y = 2^x$} y {blue:$y = \log_2 x$}. Intercambiar $x$ y $y$ deshace la función.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto tiempo ha pasado?",
              guide: [
                r`Escribe los tres datos: al principio hay 1 bacteria, la cantidad se duplica cada hora y al final hay 1024. Buscas el número de horas.`,
                r`Construye la relación $1\cdot 2^t=1024$. Cuenta duplicaciones o calcula $\log_2 1024$.`,
                r`Comprueba que $2^{10}=1024$ y que cada duplicación dura una hora.`,
              ],
              body: r`Una sola bacteria se duplica cada hora.`,
              prompt: "¿Después de cuántas horas habrá 1024 bacterias?",
              unit: "horas",
              answer: 10,
              wrong: [{ v: 512, why: r`Ese es $1024 \div 2$. Quieres el número de duplicaciones: $2^? = 1024$.` }],
              explain: r`Necesitamos $2^t = 1024$, entonces $t = \log_2 1024 = 10$ horas.`,
            },
            {
              type: 'mcq',
              title: "¿Alcanzan los datos?",
              prompt: "Un contador duplica su valor cada hora y ahora marca 1024. ¿Puedes saber cuánto tiempo ha pasado desde que se puso en marcha?",
              choices: [
                { t: "Hace falta saber el valor inicial.", ok: true },
                { t: "Siempre han pasado 10 horas.", why: "Diez horas encajan si empezó en 1. También podría haber empezado en 2." },
                { t: "Siempre han pasado 512 horas.", why: "Dividir 1024 entre 2 da el valor de hace una hora, no el tiempo total." },
              ],
              guide: [
                "Escribe lo que sabes: el valor final y la frecuencia de duplicación. Deja un hueco para el valor inicial.",
                "Prueba dos comienzos. Si empieza en 1, necesita diez duplicaciones. Si empieza en 2, necesita nueve.",
                "Los dos recorridos terminan en 1024. Decide qué dato permitiría elegir entre ellos.",
              ],
              explain: r`La relación es $N_0 \cdot 2^t=1024$. Tanto $1\cdot 2^{10}$ como $2\cdot 2^9$ dan 1024. Sin el valor inicial $N_0$, el tiempo no queda determinado.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Terremotos",
              guide: [
                r`Calcula la diferencia de magnitudes: $7-5$. Esa diferencia cuenta los saltos de la escala.`,
                r`Por cada salto multiplica la amplitud por 10. Escribe un factor 10 por salto.`,
                r`Comprueba tu comparación al revés: divide la amplitud mayor entre 10 por cada salto hasta volver a la menor.`,
              ],
              body: r`En la escala de magnitud de Richter, cada paso de 1 significa que la **amplitud** de onda del sismógrafo es 10 veces mayor.`,
              prompt: "¿Cómo se compara la amplitud de un terremoto de magnitud 7 con uno de magnitud 5?",
              cols: 2,
              choices: [
                { t: "100 veces más grande", ok: true },
                { t: "2 veces más grande", why: "La escala se multiplica por 10 por paso. No suma." },
                { t: "20 veces más grande", why: r`Dos pasos se multiplican: $10 \times 10$, no $10 + 10$.` },
                { t: "1,4 veces más grande", why: r`$7/5 = 1.4$, pero la escala es logarítmica: cada paso se multiplica por 10.` },
              ],
              explain: r`Dos pasos de 10: $10^2 = 100$. Escalas logarítmicas como esta comprimen rangos enormes en números pequeños. La misma idea se esconde detrás de los decibeles para el sonido y el pH para la acidez.`,
            },
          ],
          recap: [
            r`$\log_b y$ es la potencia a la que se debe elevar $b$ para obtener $y$.`,
            r`$\log(xy) = \log x + \log y$: la multiplicación se convierte en suma.`,
            r`$y = b^x$ y $y = \log_b x$ son imágenes inversas, reflejadas en la línea $y = x$.`,
          ],
        },
      ],
    },
  ],
};
