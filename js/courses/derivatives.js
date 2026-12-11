import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed d decimals, so they never change length (DESIGN.md, Live numbers)
const f3 = (v, d = 3) => fix(v, d);
const XY = { xlabel: 'x', ylabel: 'y' };
const sq = (x) => x * x;
const cubic = (x) => (x * x * x) / 3 - x; // f'(x) = x² − 1
const dcubic = (x) => x * x - 1;

// tangent line through (a, f(a)) with slope m, drawn across the plot
const tangent = (f, df) => (x, p) => f(p.a) + df(p.a) * (x - p.a);

// slope of b^x at x = 0, estimated with a tiny step
const slopeAt0 = (b) => (b ** 1e-6 - 1) / 1e-6;

// f(x) = x³ − 3x² + 1: peak at 0, valley at 2, and it bends the other way at x = 1
const hill = (x) => x ** 3 - 3 * x * x + 1;
const dhill = (x) => 3 * x * x - 6 * x;

export default {
  id: 'derivatives',
  subject: 'math',
  title: "Cálculo: derivadas",
  level: "Avanzado",
  cover: 'calculus',
  tagline: "Acérquese hasta que las curvas parezcan rectas, mida el cambio en un instante y encuentre e.",
  description: r`¿Qué tan rápido está cambiando algo **ahora mismo**? Reduzca las líneas secantes a tangentes, descubra la regla de la potencia, lea la forma de una gráfica a partir de su pendiente, descubra por qué $e$ es especial, domine las reglas del producto y de la cadena y use derivadas para encontrar la mejor respuesta posible a problemas reales.`,
  prereq: "Funciones y sus gráficas",
  chapters: [
    {
      title: "La idea de un derivado",
      summary: "Del cambio medio al cambio en un instante.",
      lessons: [
        {
          id: 'instantaneous',
          title: "Velocidad al instante",
          summary: "Las secantes se reducen a tangentes",
          icon: 'clock',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Velocidad media",
              body: r`Una pelota rueda por una rampa. Después de $t$ segundos ha recorrido $d(t) = t^2$ metros.`,
              prompt: "¿Cuál es su rapidez promedio entre t = 1 s y t = 3 s?",
              hint: r`Velocidad media = distancia recorrida ÷ tiempo empleado: $\frac{d(3) - d(1)}{3 - 1}$.`,
              unit: 'm/s',
              answer: 4,
              wrong: [
                { v: 8, why: "Esa es la distancia recorrida (9 − 1). Dividir por el tiempo empleado." },
                { v: 3, why: r`La velocidad promedio es el cambio en la distancia respecto al cambio en el tiempo: $\frac{9 - 1}{3 - 1}$.` },
              ],
              explain: r`Recorre de $d(1) = 1$ m a $d(3) = 9$ m: 8 m en 2 s, una media de 4 m/s.`,
            },
            {
              type: 'mcq',
              title: "Ahora mismo",
              prompt: "Un velocímetro muestra tu velocidad en un instante. ¿Cómo podrías calcular la rapidez de la pelota exactamente en t = 1 s a partir de la fórmula?",
              choices: [
                { t: "Encuentra la velocidad promedio en intervalos de tiempo cada vez más cortos comenzando en t = 1", ok: true },
                { t: "Divide la distancia por el tiempo: d(1) ÷ 1", why: "Esa es la velocidad promedio desde t = 0 hasta t = 1. La pelota estaba acelerando, por lo que no es la velocidad en t = 1." },
                { t: "No se puede: la velocidad necesita un intervalo de tiempo", why: "Se puede hacer viendo a qué se acerca la velocidad promedio a medida que el intervalo se reduce. Ésa es la gran idea del cálculo." },
              ],
              explain: r`Durante un solo instante, la distancia y el tiempo son ambos cero, y $\frac{0}{0}$ no nos dice nada. Pero podemos observar las velocidades promedio en intervalos cada vez más cortos y ver a qué número **se acercan**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Reducir el intervalo",
              body: r`La línea secante {violet:} conecta los puntos en $t = 1$ y $t = 1 + h$. Su pendiente es la velocidad promedio durante ese intervalo. Reduzca $h$ hacia 0.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 3.5, ymin: -1, ymax: 9.5, grid: 0.5, gridY: 1, height: 360, axes: { xlabel: 't', ylabel: 'd' },
                params: { h: { min: 0.01, max: 2, step: 0.01, value: 2, label: '$h$', color: 'violet' } },
                curves: [
                  { f: sq, color: 'blue' },
                  { f: (x, p) => 1 + ((sq(1 + p.h) - 1) / p.h) * (x - 1), color: 'violet', width: 2.5 },
                ],
                points: [{ x: () => 1, y: () => 1, color: 'blue' }, { x: (p) => 1 + p.h, y: (p) => sq(1 + p.h), color: 'violet' }],
                readout: (p) => r`pendiente $= \dfrac{(1 + h)^2 - 1^2}{h} = ${f3((sq(1 + p.h) - 1) / p.h)}$`,
              },
              after: r`A medida que $h \to 0$, la pendiente se aproxima a **2** y la recta secante se convierte en la recta **tangente**, que justo toca la curva en $t = 1$. La rapidez de la pelota en ese instante es de 2 m/s.`,
            },
            {
              type: 'explain',
              title: "¿Por qué se acerca a 2?",
              body: r`Haz el álgebra para un $h$ general:
$$\frac{(1 + h)^2 - 1}{h} = \frac{1 + 2h + h^2 - 1}{h} = \frac{2h + h^2}{h} = 2 + h$$
A medida que $h$ se reduce a 0, $2 + h$ se acerca tanto a 2 como queramos. escribimos
$$\lim_{h \to 0} \frac{(1 + h)^2 - 1}{h} = 2.$$
Este **límite** es la pendiente de la recta tangente, la **tasa de cambio instantánea**.`,
            },
            { /*anim:derivatives*/
              type: 'explain',
              kicker: "Explora",
              title: "Haz zoom hasta que quede recto",
              body: r`Aquí está la gráfica {blue: de $d(t) = t^2$} alrededor del punto $(1, 1)$, con la línea {violet: de pendiente 2} que la atraviesa. Hacemos zoom sobre el punto manteniendo la misma escala en ambos ejes.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 1, ymin: -1, ymax: 1, grid: false, axes: false, maxWidth: 360, clipExtra: true,
                animate: { param: 't', speed: 1, max: 8, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const u = Math.min(1, Math.max(0, (p.t - 0.6) / 6)), w = 1.5 * 1000 ** -u, pts = [], els = [];
                  // screen coordinates: (t - 1) / w across, (t² - 1) / w up
                  for (let i = 0; i <= 160; i++) { const X = -1.1 + (2.2 * i) / 160, tt = 1 + X * w; pts.push(`${i ? 'L' : 'M'}${plot.X(X).toFixed(1)} ${plot.Y((tt * tt - 1) / w).toFixed(1)}`); }
                  els.push(s('line', { x1: plot.X(-1), x2: plot.X(1), y1: plot.Y(-2), y2: plot.Y(2), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '7 5' }));
                  els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5.5, class: 'fl-coral' }));
                  els.push(s('rect', { x: plot.X(-1), y: plot.Y(1), width: plot.X(1) - plot.X(-1), height: plot.Y(-1) - plot.Y(1), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  return els;
                },
                readout: (p) => { const u = Math.min(1, Math.max(0, (p.t - 0.6) / 6)), w = 1.5 * 1000 ** -u; return `zoom ×${fix(1.5 / w, 0)} · mostrando $t$ de ${fix(1 - w, 4)} a ${fix(1 + w, 4)}`; },
              },
              after: r`Al principio, la curva se aleja visiblemente de la línea. Acércate 100 veces y será difícil distinguirlas; a 1000 veces son la misma línea. Una curva suave, vista con suficiente atención, **es** una línea recta, y la derivada es la pendiente de esa línea. No todos los gráficos hacen esto: $|t|$ tiene una esquina en 0 que sigue siendo una esquina por mucho que hagas zoom, por lo que no tiene derivada allí.`,
            },
            {
              type: 'numeric',
              title: "En t = 3",
              prompt: r`Utilizando el mismo método, ¿cuál es la velocidad de la pelota exactamente $t = 3$ s? (Pista: simplifique $\frac{(3 + h)^2 - 9}{h}$.)`,
              unit: 'm/s',
              answer: 6,
              wrong: [
                { v: 9, why: r`Esa es la distancia en $t = 3$. Quieres la pendiente allí.` },
                { v: 4, why: "Esa es la velocidad promedio de 1 a 3 s. La pelota va más rápido en t = 3." },
                { v: 3, why: r`Esa es $d(3)/3$, la velocidad promedio de $t = 0$. Necesitas el límite como $h \to 0$.` },
              ],
              explain: r`$\frac{(3 + h)^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h \to 6$ m/s.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Encuentra el lugar plano",
              body: r`Arrastra el punto a lo largo de $y = x^2 - 4x + 5$. La recta muestra la tangente en ese punto. Encuentra dónde la tangente es perfectamente **horizontal** (pendiente 0).`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 5, ymin: -1, ymax: 8, grid: 1, height: 340, axes: XY,
                params: { a: { min: -0.5, max: 4.5, step: 0.25, value: 3.5, slider: false } },
                curves: [{ f: (x) => x * x - 4 * x + 5, color: 'blue' }, { f: tangent((x) => x * x - 4 * x + 5, (x) => 2 * x - 4), color: 'coral', width: 2.5 }],
                points: [{ x: (p) => p.a, y: (p) => p.a * p.a - 4 * p.a + 5, drag: { x: 'a' }, color: 'coral' }],
                readout: (p) => r`pendiente en $x = ${f3(p.a, 2)}$: $\;${f3(2 * p.a - 4, 1)}$`,
                goal: (p) => p.a === 2,
                hint: "La tangente es plana en la parte inferior de la curva.",
                solution: { a: 2 },
              },
              explain: r`En la parte inferior de la curva, $x = 2$, la tangente es plana: pendiente 0. Hacia la izquierda la curva va cuesta abajo (pendiente negativa) y hacia la derecha va cuesta arriba (pendiente positiva).`,
            },
          ],
          recap: [
            "La tasa de cambio promedio es la pendiente de una recta secante.",
            "Al reducir el intervalo, las secantes se convierten en recta tangente: la tasa instantánea.",
            r`Para $d = t^2$, la velocidad en el momento $t$ resulta como $2t$.`,
          ],
        },
        {
          id: 'derivative',
          title: "La derivada",
          summary: "Una pendiente para cada punto",
          icon: 'sigma',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Encuentra el patrón",
              body: r`Para $f(x) = x^2$ encontraste pendientes tangentes de 2 en $x = 1$ y 6 en $x = 3$.`,
              prompt: r`¿Cuál crees que es la pendiente en cualquier $x$?`,
              cols: 2,
              choices: [
                { t: r`$2x$`, ok: true },
                { t: r`$x^2$`, why: r`En $x = 1$ eso da 1, no 2.` },
                { t: r`$x + 1$`, why: r`En $x = 3$ eso da 4, no 6.` },
                { t: r`$x^2 - 2x + 3$`, why: r`¡Da 2 en $x = 1$ y 6 en $x = 3$! Pero intente con $x = 0$: la parábola es plana en su parte inferior (pendiente 0), mientras que esto da 3.` },
              ],
              explain: r`La pendiente de $x^2$ en cualquier punto $x$ es $2x$. Prueba: $\frac{(x + h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \to 2x$.`,
            },
            {
              type: 'explain',
              title: "La función derivada",
              body: r`La **derivada** de $f$ es una nueva función, $f'$, cuyo valor en cada $x$ es la pendiente de $f$ allí:
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$
Arrastra el punto. La pendiente tangente {coral:} en cada $x$ se representa como la altura del gráfico derivada {violet:}.`,
              widget: {
                kind: 'graph', xmin: -2.5, xmax: 2.5, ymin: -3, ymax: 4, grid: 1, height: 380, axes: XY,
                params: { a: { min: -2.2, max: 2.2, step: 0.05, value: -1.6, slider: false } },
                curves: [
                  { f: cubic, color: 'blue' },
                  { f: tangent(cubic, dcubic), color: 'coral', width: 2 },
                  { f: dcubic, color: 'violet', width: 2.5, to: (p) => p.a },
                  { f: dcubic, color: 'violet', width: 1.5, dash: true },
                ],
                points: [
                  { x: (p) => p.a, y: (p) => cubic(p.a), drag: { x: 'a' }, color: 'coral' },
                  { x: (p) => p.a, y: (p) => dcubic(p.a), color: 'violet', r: 6 },
                ],
                readout: (p) => r`Pendiente $f(x) = \tfrac13 x^3 - x$, $\quad$ en $x = ${f3(p.a, 2)}$: $\;f'(x) = ${f3(dcubic(p.a))}$`,
              },
              after: r`Donde $f$ sube, $f'$ es positivo. Donde cae $f$, $f'$ es negativo. Donde $f$ tiene un pico o un valle, $f' = 0$.`,
            },
            {
              type: 'numeric',
              title: "Usa la definición",
              prompt: r`Para $f(x) = 3x + 2$, simplifique $\frac{f(x + h) - f(x)}{h}$. ¿Qué es $f'(x)$?`,
              lhs: r`$f'(x) =$`,
              answer: 3,
              wrong: [
                { v: 2, why: r`El $+2$ cancela: $(3x + 3h + 2) - (3x + 2) = 3h$.` },
                { v: 5, why: r`$\frac{(3(x + h) + 2) - (3x + 2)}{h} = \frac{3h}{h}$.` },
              ],
              explain: r`$\frac{3(x + h) + 2 - (3x + 2)}{h} = \frac{3h}{h} = 3$. Una recta tiene la misma pendiente en todas partes y la derivada es esa pendiente.`,
            },
            {
              type: 'mcq',
              title: "Constante",
              prompt: r`¿Cuál es la derivada de la función constante $f(x) = 7$?`,
              cols: 2,
              choices: [
                { t: '0', ok: true },
                { t: '7', why: r`$f(x+h) - f(x) = 7 - 7 = 0$. Una recta plana tiene pendiente 0.` },
                { t: '1', why: r`Su gráfica es una recta horizontal, con pendiente 0.` },
                { t: r`$7x$`, why: r`Eso es al revés: la derivada de $7x$ es 7.` },
              ],
              explain: r`Una constante nunca cambia, por lo que su tasa de cambio es cero: su gráfica es plana.`,
            },
            {
              type: 'numeric',
              title: "Pendiente de un cúbico",
              prompt: r`La derivada de $x^3$ es $3x^2$. ¿Cuál es la pendiente de $y = x^3$ en $x = -1$?`,
              answer: 3,
              explain: r`$3 \times (-1)^2 = 3$: positivo, igual que en $x = 1$. La cúbica sube en todas partes excepto momentáneamente en $x = 0$, donde la pendiente es 0.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cúbrelo",
              prompt: r`Usando $(x + h)^3 = x^3 + 3x^2h + 3xh^2 + h^3$, encuentre la pendiente de $f(x) = x^3$ en $x = 2$.`,
              hint: r`Pon $x = 2$: $\frac{(2 + h)^3 - 8}{h} = \frac{12h + 6h^2 + h^3}{h} = 12 + 6h + h^2$. Ahora deja que $h$ se reduzca a 0.`,
              answer: 12,
              wrong: [
                { v: 8, why: r`Esa es $f(2) = 2^3$, la altura. Quieres la pendiente.` },
                { v: 6, why: r`La derivada es $3x^2$, por lo que en $x = 2$ es $3 \times 4$.` },
              ],
              explain: r`$\frac{(x + h)^3 - x^3}{h} = 3x^2 + 3xh + h^2 \to 3x^2$. En $x = 2$: $3 \times 4 = 12$.`,
            },
          ],
          recap: [
            r`$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$ es la pendiente de $f$ en $x$.`,
            r`Líneas: $f'$ es la pendiente constante. Constantes: $f' = 0$. $(x^2)' = 2x$ y $(x^3)' = 3x^2$.`,
            r`$f' > 0$ donde $f$ aumenta, $f' < 0$ donde disminuye y $f' = 0$ en picos y valles.`,
          ],
        },
      ],
    },
    {
      title: "Reglas y gráficos",
      summary: "Atajos y lectura de formas.",
      lessons: [
        {
          id: 'power-rule',
          title: "La regla de la potencia",
          summary: "Derivados sin límites",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Patrón",
              body: r`Hasta ahora: $(x)' = 1$, $(x^2)' = 2x$, $(x^3)' = 3x^2$.`,
              prompt: r`¿Qué predices para $(x^4)'$?`,
              cols: 2,
              choices: [
                { t: r`$4x^3$`, ok: true },
                { t: r`$4x^4$`, why: r`En cada caso la potencia cae en uno: $x^3 \to 3x^2$.` },
                { t: r`$x^3$`, why: r`El viejo poder también viene al frente como multiplicador.` },
                { t: r`$3x^4$`, why: r`El poder viene al frente y el nuevo poder es uno menos.` },
              ],
              explain: r`El patrón: bajar la potencia al frente, luego bajar la potencia en 1. $(x^4)' = 4x^3$.`,
            },
            {
              type: 'explain',
              title: "La regla de la potencia",
              body: r`::: key
$$\frac{d}{dx}\, x^n = n\,x^{n-1}$$
:::

Esto funciona para **cualquier** potencia $n$: negativos y fracciones también. Dos reglas más lo hacen poderoso:

- **Constantes multiplicadas por:** $(c\,f)' = c\,f'$. Por ejemplo, $(5x^3)' = 15x^2$.
- **Sumas divididas:** $(f + g)' = f' + g'$. Diferenciar término por término.

La notación $\frac{d}{dx}$ significa "la derivada con respecto a $x$". Es el límite de $\frac{\Delta y}{\Delta x}$.`,
            },
            {
              type: 'numeric',
              title: "Practica",
              prompt: r`Si $f(x) = 5x^3$, ¿qué es $f'(2)$?`,
              answer: 60,
              wrong: [
                { v: 40, why: r`Ese es $f(2) = 5 \times 8$. La derivada es $15x^2$.` },
                { v: 30, why: r`$f'(x) = 15x^2$, entonces $f'(2) = 15 \times 4$.` },
              ],
              explain: r`$f'(x) = 5 \cdot 3x^2 = 15x^2$, entonces $f'(2) = 15 \times 4 = 60$.`,
            },
            {
              type: 'mcq',
              title: "Término por término",
              prompt: r`¿Cuál es la derivada de $f(x) = x^4 - 3x^2 + 6x - 2$?`,
              choices: [
                { t: r`$4x^3 - 6x + 6$`, ok: true },
                { t: r`$4x^3 - 6x + 6 - 2$`, why: r`La constante $-2$ tiene derivada 0, por lo que desaparece.` },
                { t: r`$4x^3 - 3x + 6$`, why: r`$(3x^2)' = 3 \cdot 2x = 6x$.` },
                { t: r`$x^3 - 6x + 6$`, why: r`$(x^4)' = 4x^3$: el 4 baja al frente.` },
              ],
              explain: r`Término por término: $4x^3$, luego $-6x$, luego $+6$, luego $0$. Resultado: $4x^3 - 6x + 6$.`,
            },
            {
              type: 'numeric',
              title: "Poderes negativos",
              prompt: r`La regla de la potencia también funciona para las potencias negativas. ¿Cuál es la derivada de $f(x) = \dfrac{1}{x} = x^{-1}$ en $x = 2$?`,
              answer: -0.25,
              wrong: [
                { v: 0.25, why: r`$(x^{-1})' = -1 \cdot x^{-2}$. No sueltes el signo menos: $1/x$ está disminuyendo.` },
                { v: -0.5, why: r`$-x^{-2}$ en $x = 2$ es $-\frac{1}{4}$, no $-\frac12$.` },
              ],
              explain: r`$(x^{-1})' = -x^{-2} = -\frac{1}{x^2}$. En $x = 2$: $-\frac14 = -0.25$. Es negativo porque $1/x$ disminuye a medida que $x$ crece.`,
            },
            {
              type: 'numeric',
              title: "Raíces cuadradas",
              prompt: r`¿Cuál es la pendiente de $f(x) = \sqrt{x} = x^{1/2}$ en $x = 9$? Da un decimal o una fracción.`,
              answer: 1 / 6,
              tol: 0.002,
              wrong: [
                { v: 3, why: r`Esa es $\sqrt9$, la altura. La pendiente es $\frac{1}{2}x^{-1/2}$.` },
                { v: 1.5, tol: 0.002, why: r`Es $\frac12 x^{-1/2} = \frac{1}{2\sqrt x}$, por lo que se divide por $\sqrt9$, no se multiplica.` },
              ],
              explain: r`$(x^{1/2})' = \tfrac12 x^{-1/2} = \frac{1}{2\sqrt x}$. En $x = 9$: $\frac{1}{2 \cdot 3} = \frac16 \approx 0.167$.`,
            },
            {
              type: 'interactive',
              title: "Encuentra el lugar empinado",
              body: r`La tangente a $y = x^3$ en $x = a$ tiene pendiente $3a^2$ según la regla de la potencia. Desliza el punto a lo largo de la curva y encuentra dónde (para $a > 0$) la pendiente de la tangente es exactamente **12**.`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 3, ymin: -12, ymax: 20, grid: false, height: 280, axes: { xticks: 1, yticks: 4 },
                params: { a: { min: -2.8, max: 2.8, step: 0.01, value: 1, label: 'a', color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => x ** 3, color: 'violet', width: 3 }, { f: (x, p) => p.a ** 3 + 3 * p.a ** 2 * (x - p.a), color: 'coral', width: 2 }],
                points: [{ x: (p) => p.a, y: (p) => p.a ** 3, drag: { x: 'a' }, color: 'coral' }],
                readout: (p) => `punto (${p.a.toFixed(2)}, ${(p.a ** 3).toFixed(2)}) · pendiente tangente 3a² = **${(3 * p.a * p.a).toFixed(2)}**`,
                goal: (p) => Math.abs(p.a - 2) < 0.006,
                hint: "Resuelve 3a² = 12.",
                solution: { a: 2 },
              },
              explain: r`$3a^2 = 12$ da $a = 2$ (y $a = -2$, donde la curva es igualmente pronunciada). En $a = 0$ la pendiente es 0: la curva se aplana por un instante sin girar.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Recta tangente",
              prompt: r`La tangente a $y = x^2$ en el punto $(3, 9)$ tiene ecuación $y = mx + b$. ¿Qué es $b$?`,
              hint: r`La pendiente es $m = 2x = 6$ en $x = 3$. La línea pasa por $(3, 9)$, por lo que $9 = 6 \times 3 + b$.`,
              lhs: r`$b =$`,
              answer: -9,
              wrong: [
                { v: 9, why: r`Utiliza $y = 9 + 6(x - 3) = 6x - 9$.` },
                { v: 3, why: r`La pendiente es $m = 6$. Entonces $9 = 6(3) + b$.` },
              ],
              explain: r`La pendiente es $m = 2(3) = 6$. La línea pasa por $(3, 9)$: $9 = 6 \cdot 3 + b$, entonces $b = -9$. La tangente es $y = 6x - 9$.`,
            },
          ],
          recap: [
            r`Regla de potencia: $\frac{d}{dx}x^n = n x^{n-1}$, para cualquier potencia $n$.`,
            "Los múltiplos constantes se llevan a cabo, las sumas se dividen término por término y las constantes tienen derivada 0.",
            r`La tangente en $x = a$ es $y = f(a) + f'(a)(x - a)$.`,
          ],
        },
        {
          id: 'reading-graphs',
          title: "Lectura de formas",
          summary: "¿Qué dice f′ sobre f?",
          icon: 'eye',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Cuesta arriba",
              prompt: r`En un intervalo donde $f'(x) > 0$, ¿qué hace la gráfica de $f$?`,
              cols: 2,
              choices: [
                { t: "se levanta", ok: true },
                { t: "cae", why: "Una pendiente negativa significa caída. Positivo significa ascender." },
                { t: "Está por encima del eje x.", why: r`$f' > 0$ dice que $f$ está aumentando, no que $f$ en sí sea positivo. Un gráfico ascendente puede estar debajo del eje.` },
              ],
              explain: r`Pendiente positiva significa cuesta arriba (de izquierda a derecha). Tenga en cuenta que $f' > 0$ le informa sobre la **dirección** de $f$, no su signo: $f$ puede ser negativo y seguir aumentando.`,
            },
            {
              type: 'mcq',
              title: "Emparejar la derivada",
              body: r`La curva {blue:blue} es $f$. ¿Qué descripción se ajusta a su derivado $f'$?`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 3, ymin: -3, ymax: 3, grid: 1, height: 300, axes: XY,
                curves: [{ f: (x) => -(x * x) + 2, color: 'blue' }],
              },
              prompt: r`$f$ es una parábola descendente con su pico en $x = 0$. Su derivada es...`,
              choices: [
                { t: r`Una línea que cae de izquierda a derecha y cruza el cero en $x = 0$`, ok: true },
                { t: r`Una parábola descendente`, why: r`La derivada de una parábola es una **línea** (una potencia menor): $(-x^2 + 2)' = -2x$.` },
                { t: r`Una línea que sube de izquierda a derecha.`, why: r`A la izquierda del pico sube $f$ ($f' > 0$), a la derecha cae $f$ ($f' < 0$). Entonces $f'$ pasa de positivo a negativo.` },
                { t: r`Cero en todas partes`, why: "Sólo una línea plana tiene pendiente cero en todas partes." },
              ],
              explain: r`$f(x) = -x^2 + 2$ da $f'(x) = -2x$: positivo a la izquierda (donde $f$ sube), cero en el pico, negativo a la derecha (donde $f$ cae).`,
            },
            {
              type: 'explain',
              title: "Puntos críticos",
              body: r`Los picos (**máximos locales**) y valles (**mínimos locales**) de una función suave ocurren donde $f'(x) = 0$. Estos se denominan **puntos críticos**.

Para saber cuál es cuál, verifique el signo de $f'$ en cada lado:
- $+$ luego $-$: el gráfico sube y luego baja, por lo que es un **máximo**.
- $-$ luego $+$: el gráfico baja y luego sube, por lo que es un **mínimo**.

Cuidado: $f' = 0$ no garantiza un pico o un valle. $y = x^3$ tiene $f'(0) = 0$, pero se aplana por un momento y sigue subiendo.`,
            },
            {
              type: 'numeric',
              title: "Encontrar el valle",
              prompt: r`¿Dónde tiene $f(x) = x^2 - 6x + 11$ su mínimo?`,
              hint: r`El mínimo es donde la pendiente es cero: $f'(x) = 2x - 6 = 0$.`,
              lhs: r`$x =$`,
              answer: 3,
              wrong: [
                { v: 2, why: r`Ese es el *valor* mínimo, $f(3) = 2$. La pregunta es dónde (cuál $x$).` },
                { v: 6, why: r`Ajusta $f'(x) = 2x - 6 = 0$.` },
                { v: -3, why: r`$2x - 6 = 0$ da $x = +3$.` },
              ],
              explain: r`$f'(x) = 2x - 6 = 0$ da $x = 3$. La pendiente cambia allí de negativa a positiva, por lo que es mínima, con valor $f(3) = 9 - 18 + 11 = 2$.`,
            },
            {
              type: 'multi',
              title: "Puntos críticos de una cúbica.",
              prompt: r`¿Dónde tiene $f(x) = \tfrac13 x^3 - x$ puntos críticos? Selecciona todo lo que corresponda.`,
              choices: [
                { t: r`$x = -1$`, ok: true },
                { t: r`$x = 1$`, ok: true },
                { t: r`$x = 0$`, why: r`$f'(0) = 0 - 1 = -1 \ne 0$.` },
                { t: r`$x = \sqrt3$`, why: r`Ahí es donde $f(x) = 0$ (una raíz de $f$), no donde $f' = 0$.` },
              ],
              explain: r`$f'(x) = x^2 - 1 = 0$ da $x = \pm 1$. En $x = -1$ la pendiente se vuelve $+ \to -$ (un máximo local). En $x = 1$ pasa a $- \to +$ (un mínimo local). Puedes ver ambos en el gráfico de derivadas de la lección anterior, La derivada.`,
            },
            { /*ix:derivatives.reading-graphs*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Más empinado en el camino hacia abajo",
              body: r`Aquí está $f(x) = x^3 - 3x^2 + 1$. Es {coral:coral} donde se dobla como una gorra y {blue:blue} donde se dobla como una copa. Arrastra el punto a lo largo de la curva y observa la tangente. Encuentra dónde cae la curva **más pronunciadamente**.`,
              widget: {
                kind: 'graph', xmin: -1.2, xmax: 3.4, ymin: -3.8, ymax: 3.4, grid: 1, height: 320, axes: { ...XY, yticks: 2 },
                params: { a: { min: -1, max: 3.2, step: 0.05, value: 2.6, slider: false } },
                curves: [
                  { f: (x, p) => hill(p.a) + dhill(p.a) * (x - p.a), color: 'amber', width: 2, from: (p) => p.a - 1.1, to: (p) => p.a + 1.1 },
                  { f: hill, color: 'coral', width: 3, from: () => -1.2, to: () => 1 },
                  { f: hill, color: 'blue', width: 3, from: () => 1, to: () => 3.4 },
                ],
                points: [{ x: (p) => p.a, y: (p) => hill(p.a), drag: { x: 'a' }, color: 'ink' }],
                readout: (p) => r`pendiente $f'(${fix(p.a, 2)}) = ${fix(dhill(p.a), 2)}$ · ${Math.abs(p.a - 1) < 1e-6 ? "la curva cambia aquí" : p.a < 1 ? "Doblándose como una gorra" : "Doblándose como una taza"}`,
                goal: (p) => Math.abs(p.a - 1) < 1e-6,
                hint: "Al ir cuesta abajo desde el pico en x = 0, la tangente se inclina cada vez más pronunciadamente y luego comienza a aplanarse nuevamente. Encuentra el punto de inflexión.",
                solution: { a: 1 },
              },
              explain: r`La bajada más pronunciada se produce en $x = 1$, con pendiente $f'(1) = -3$, exactamente donde la curva pasa de capuchón a copa. Eso no es un accidente. Más empinado significa que $f'$ está en su punto más bajo, por lo que $f'$ tiene un punto crítico allí: $f''(1) = 6 \times 1 - 6 = 0$. Un punto donde la flexión cambia de dirección se llama **punto de inflexión**. Ante él la pendiente sigue cayendo; tras él la pendiente vuelve a subir.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La segunda derivada",
              body: r`La derivada de $f'$ es la **segunda derivada**, $f''$. Mide cómo cambia la pendiente misma: si la curva se dobla hacia arriba (como una taza) o hacia abajo (como una gorra).`,
              prompt: r`En un punto crítico, $f''(a) < 0$. ¿Qué clase de punto es?`,
              choices: [
                { t: "Un máximo local", ok: true },
                { t: "Un mínimo local", why: r`$f'' < 0$ significa que la pendiente está disminuyendo: va de positivo a 0 y a negativo. Eso es un pico.` },
                { t: "no puedo decir", why: r`Cuando $f'' \ne 0$ se nota: $f'' < 0$ significa que la curva se dobla hacia abajo, como una gorra.` },
              ],
              explain: r`Un $f''$ negativo significa que la pendiente disminuye a medida que pasa por $a$: positivo, luego cero y luego negativo. Eso es un pico. (Cuando $f''(a) = 0$, esta prueba no puede decidir).`,
            },
          ],
          recap: [
            r`$f' > 0$: subiendo. $\;f' < 0$: cayendo. $\;f' = 0$: un punto crítico.`,
            r`Si el signo de $f'$ pasa a $+ \to -$ es un máximo. Si va $- \to +$ es mínimo.`,
            r`Prueba de la segunda derivada: $f'' < 0$ en un punto crítico significa un máximo, $f'' > 0$ un mínimo.`,
          ],
        },
      ],
    },
    {
      title: "Usando derivados",
      summary: "Mejores respuestas y la física del movimiento.",
      lessons: [
        {
          id: 'optimization',
          title: "Optimización",
          summary: "Encontrar lo mejor",
          icon: 'trophy',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "La caja abierta",
              body: r`Comienza con una hoja de cartulina de 12 × 12 cm. Corta un cuadrado del lado $x$ de cada esquina y dobla los lados para hacer una caja abierta. Su volumen es
$$V(x) = x(12 - 2x)^2.$$
Arrastra para encontrar el corte que proporcione el volumen **más grande**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6.2, ymin: 0, ymax: 150, grid: 1, gridY: 25, height: 320, axes: { xlabel: "x(cm)", ylabel: 'V (cm³)' },
                params: { x: { min: 0.5, max: 5.5, step: 0.25, value: 0.75, slider: false } },
                curves: [{ f: (x) => x * (12 - 2 * x) ** 2, color: 'blue', from: () => 0, to: () => 6 }],
                points: [{ x: (p) => p.x, y: (p) => p.x * (12 - 2 * p.x) ** 2, drag: { x: 'x' }, color: 'coral' }],
                readout: (p) => r`$x = ${f3(p.x, 2)}$ cm: $\;V = ${f3(p.x * (12 - 2 * p.x) ** 2)}$ cm³`,
                goal: (p) => p.x === 2,
                hint: "Encuentra el punto más alto de la curva.",
                solution: { x: 2 },
              },
              explain: r`El volumen alcanza su punto máximo en $x = 2$ cm, lo que da una caja $8 \times 8 \times 2$ con un volumen de 128 cm³. A continuación, encontremos eso sin adivinar.`,
            },
            {
              type: 'explain',
              title: "La receta",
              body: r`Para encontrar el mejor valor de una cantidad:

1. Escribe la cantidad en función de una variable.
2. Toma la derivada e igualala a cero.
3. Resuelve, luego verifica que realmente sea un máximo (o mínimo).

Para la caja: $V = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x$, entonces
$$V'(x) = 12x^2 - 96x + 144 = 12(x - 2)(x - 6).$$
$V' = 0$ en $x = 2$ o $x = 6$. En $x = 6$ no queda nada de la tarjeta (el volumen es 0), por lo que el máximo está en $x = 2$.`,
            },
            {
              type: 'numeric',
              title: "Valla, revisada",
              body: r`Dispones de 40 m de valla para un corral rectangular. Si el ancho es $w$, el largo es $20 - w$ y el área es $A = w(20 - w)$.`,
              prompt: "¿Qué ancho da el área más grande?",
              unit: 'm',
              answer: 10,
              wrong: [
                { v: 20, why: r`Con $w = 20$ la longitud es 0. Configura $A'(w) = 20 - 2w = 0$.` },
                { v: 100, why: "Esa es la superficie máxima (en m²), no el ancho." },
              ],
              explain: r`$A = 20w - w^2$, entonces $A' = 20 - 2w = 0$ da $w = 10$. El mejor rectángulo es un cuadrado de 10 × 10 con un área de 100 m².`,
            },
            {
              type: 'numeric',
              title: "Precios",
              body: r`Una tienda vende $q = 100 - 2p$ camisetas por semana a un precio de $p$ dólares. Sus ingresos son $R = pq = p(100 - 2p)$.`,
              prompt: "¿Qué precio maximiza los ingresos?",
              unit: "dolares",
              answer: 25,
              wrong: [
                { v: 50, why: r`En \$50 no venden camisetas. Configura $R'(p) = 100 - 4p = 0$.` },
                { v: 1250, why: "Ese es el ingreso máximo. La pregunta es por el precio." },
              ],
              explain: r`$R = 100p - 2p^2$, entonces $R' = 100 - 4p = 0$ da $p = 25$. Venden 50 camisetas, por \$1250 de ingresos.`,
            },
            {
              type: 'numeric',
              title: "Menor suma de cuadrados",
              prompt: r`Dos números suman 10. ¿Cuál es el menor valor posible de la suma de sus cuadrados?`,
              hint: r`Llame a los números $x$ y $10 - x$. Minimizar $S = x^2 + (10 - x)^2$: configurar $S' = 2x - 2(10 - x) = 0$.`,
              answer: 50,
              explain: r`Con $x$ y $10 - x$: $f(x) = x^2 + (10 - x)^2$ tiene $f'(x) = 4x - 20 = 0$ en $x = 5$, dando $25 + 25 = 50$. Dividir uniformemente minimiza la suma de cuadrados.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La lata más barata",
              body: r`Una lata cilíndrica debe contener $V$ cm³. Usar la menor cantidad de metal (la superficie más pequeña) conduce a $\frac{d}{dr}\left(2\pi r^2 + \frac{2V}{r}\right) = 0$, lo que da $V = 2\pi r^3$. Desde $V = \pi r^2 h$, esto significa $\pi r^2 h = 2\pi r^3$.`,
              prompt: "Para la lata más económica, ¿cuál es la relación entre altura y radio, h/r?",
              answer: 2,
              wrong: [{ v: 1, why: r`Divide $\pi r^2 h = 2\pi r^3$ por $\pi r^2$: $h = 2r$.` }],
              explain: r`$\pi r^2 h = 2\pi r^3$ da $h = 2r$: la altura es igual al **diámetro**. La lata ideal parece cuadrada desde un lado. Las latas reales suelen ser más altas por motivos como las etiquetas, el apilamiento y la sensación en la mano.`,
            },
          ],
          recap: [
            r`Para optimizar: escribe la cantidad como una función, establece su derivada en 0, resuelve y verifica.`,
            "Comprueba los puntos finales y lo que tiene sentido físicamente, no solo donde f′ = 0.",
            "El cálculo explica por qué los cuadrados maximizan el área cercada y cuál es la mejor forma para una lata.",
          ],
        },
        {
          id: 'motion-calculus',
          title: "Cálculo de movimiento",
          summary: "Velocidad y aceleración como derivadas.",
          icon: 'play',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Conecta las ideas",
              prompt: "Si x(t) es posición, ¿cuál es su derivada x′(t)?",
              cols: 2,
              choices: [
                { t: "velocidad", ok: true },
                { t: "aceleración", why: "La aceleración es la tasa de cambio de la velocidad, una derivada más." },
                { t: "Distancia recorrida", why: "La distancia está (relacionada con) la posición misma. Su tasa de cambio es la velocidad." },
              ],
              explain: r`La velocidad es la tasa de cambio de posición, $v = x'(t)$. Y la aceleración es la tasa de cambio de velocidad, $a = v'(t) = x''(t)$.`,
            },
            {
              type: 'explain',
              title: "Posición, velocidad, aceleración.",
              body: r`Una pelota lanzada hacia arriba tiene una altura $h(t) = 20t - 5t^2$ metros (tomando $g \approx 10$ m/s²). entonces
$$v(t) = h'(t) = 20 - 10t, \qquad a(t) = v'(t) = -10.$$
Arrastra el tiempo y compara los tres gráficos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4.2, ymin: -22, ymax: 22, grid: 0.5, gridY: 5, height: 360, axes: { xlabel: 't (s)', ylabel: '' },
                params: { t: { min: 0, max: 4, step: 0.05, value: 1, label: '$t$', color: 'ink', format: (v) => `${v.toFixed(2)} s` } },
                curves: [
                  { f: (t) => 20 * t - 5 * t * t, color: 'blue', from: () => 0, to: () => 4 },
                  { f: (t) => 20 - 10 * t, color: 'coral', from: () => 0, to: () => 4 },
                  { f: () => -10, color: 'violet', from: () => 0, to: () => 4 },
                ],
                points: [
                  { x: (p) => p.t, y: (p) => 20 * p.t - 5 * p.t * p.t, color: 'blue' },
                  { x: (p) => p.t, y: (p) => 20 - 10 * p.t, color: 'coral' },
                  { x: (p) => p.t, y: () => -10, color: 'violet' },
                ],
                readout: (p) => r`$\blue{h = ${f3(20 * p.t - 5 * p.t * p.t)}}$ m $\quad \coral{v = ${f3(20 - 10 * p.t)}}$ m/s $\quad \violet{a = -10}$ m/s²`,
              },
              after: r`En la parte superior ($t = 2$), $v = 0$: la tangente de la altura es plana. La aceleración permanece $-10$ todo el tiempo, como descubriste en el curso Motion.`,
            },
            {
              type: 'numeric',
              title: "Velocidad en un momento",
              prompt: r`La posición de un coche es $x(t) = 3t^2 + 2t$ metros. ¿Cuál es su velocidad en $t = 4$ s?`,
              unit: 'm/s',
              answer: 26,
              wrong: [
                { v: 56, why: r`Esa es la posición $x(4)$. La velocidad es $x'(t) = 6t + 2$.` },
                { v: 24, why: r`No olvides el derivado de $2t$, que es $+2$.` },
              ],
              explain: r`$v(t) = x'(t) = 6t + 2$, entonces $v(4) = 26$ m/s.`,
            },
            {
              type: 'numeric',
              title: "Aceleración",
              prompt: r`Para el mismo auto, $x(t) = 3t^2 + 2t$, ¿cuál es su aceleración?`,
              unit: 'm/s²',
              answer: 6,
              wrong: [{ v: 3, why: r`$a = v'(t) = (6t + 2)' = 6$.` }],
              explain: r`$a = v'(t) = 6$ m/s², constante. Compara con $x = v_0 t + \tfrac12 a t^2$: aquí $v_0 = 2$ y $\tfrac12 a = 3$, entonces $a = 6$. ✓`,
            },
            {
              type: 'explain',
              title: "De donde vienen las ecuaciones de movimiento",
              body: r`Con aceleración constante $a$, la posición es $x(t) = x_0 + v_0 t + \tfrac12 a t^2$. Diferenciar:
$$x'(t) = v_0 + a t = v(t), \qquad v'(t) = a.$$
Las ecuaciones del curso Motion son cálculos disfrazados. Newton inventó el cálculo en gran medida para hacer física de este tipo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuándo se detiene?",
              prompt: r`Una partícula se mueve a lo largo de una línea con $x(t) = t^3 - 6t^2 + 9t$. ¿En qué momento $t > 1$ está momentáneamente en reposo?`,
              hint: r`En reposo significa velocidad cero: $x'(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$.`,
              unit: 's',
              answer: 3,
              wrong: [
                { v: 1, why: r`Esa es la otra vez que está en reposo. La pregunta es para $t > 1$.` },
                { v: 0, why: r`$x(0) = 0$ es su posición, pero su velocidad en $t = 0$ es $9 \ne 0$.` },
              ],
              explain: r`$v(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$. Entonces $v = 0$ en $t = 1$ y en $t = 3$. Avanza, se detiene en $t = 1$, retrocede, luego se detiene nuevamente en $t = 3$ y avanza una vez más.`,
            },
          ],
          recap: [
            r`La velocidad es la derivada de la posición y la aceleración es la derivada de la velocidad.`,
            r`En la parte superior de un lanzamiento, $v = h'(t) = 0$.`,
            "Las ecuaciones de aceleración constante se derivan directamente de la diferenciación.",
          ],
        },
      ],
    },
    {
      title: "Más reglas",
      summary: "Senos, exponenciales, productos y cadenas.",
      lessons: [
        {
          id: 'trig-exp',
          title: "Senos y exponenciales",
          summary: "De donde viene",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Pendiente del seno en 0",
              prompt: r`Para ángulos pequeños (en radianes), $\sin x \approx x$. ¿Cuál es la pendiente de $y = \sin x$ en $x = 0$?`,
              cols: 2,
              choices: [
                { t: '1', ok: true },
                { t: '0', why: r`Cerca de 0, el gráfico se parece a $y = x$, que tiene pendiente 1, no una línea plana.` },
                { t: r`$\pi$`, why: r`Cerca de 0, $\sin x \approx x$: el gráfico se parece a la línea $y = x$.` },
                { t: "Indefinido", why: "La curva seno es suave, por lo que tiene pendiente en todas partes." },
              ],
              explain: r`Cerca de 0, la curva sinusoidal es casi la línea $y = x$, por lo que su pendiente allí es 1. (Este es el famoso límite $\frac{\sin x}{x} \to 1$ disfrazado).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Trazando la pendiente",
              body: r`Arrastra el punto a lo largo de $y = \sin x$. La línea tangente muestra la pendiente y la curva de coral registra la pendiente en cada punto por el que has pasado. ¿Qué curva familiar aparece?`,
              widget: {
                kind: 'graph', xmin: -0.3, xmax: 6.6, ymin: -1.4, ymax: 1.4, grid: false, height: 300, axes: { ...XY, xticks: 1, yticks: 1 },
                params: { a: { min: 0, max: 6.28, step: 0.01, value: 2, slider: false } },
                curves: [
                  { f: (x) => Math.sin(x), color: 'blue', width: 3 },
                  { f: (x) => Math.cos(x), from: 0, to: (p) => p.a, color: 'coral', width: 2.5 },
                  { f: (x, p) => Math.sin(p.a) + Math.cos(p.a) * (x - p.a), from: (p) => p.a - 0.9, to: (p) => p.a + 0.9, color: 'ink', width: 1.5 },
                ],
                points: [
                  { x: (p) => p.a, y: (p) => Math.sin(p.a), drag: { x: 'a' }, color: 'blue' },
                  { x: (p) => p.a, y: (p) => Math.cos(p.a), color: 'coral' },
                ],
                readout: (p) => r`En $x = ${p.a.toFixed(2)}$: pendiente $= ${f3(Math.cos(p.a))}$`,
              },
              after: r`La pendiente de $\sin x$ traza a $\cos x$:
$$\frac{d}{dx}\sin x = \cos x, \qquad \frac{d}{dx}\cos x = -\sin x.$$
(¡Solo en **radianes**! En grados aparece un factor incómodo de $\frac{\pi}{180}$, una de las razones por las que a los matemáticos les encantan los radianes).`,
            },
            {
              type: 'numeric',
              title: "Una pendiente en la onda sinusoidal",
              prompt: r`¿Cuál es la pendiente de $y = \sin x$ en $x = \frac{\pi}{3}$?`,
              answer: 0.5,
              tol: 0.002,
              wrong: [{ v: Math.sqrt(3) / 2, tol: 0.002, why: r`Esa es $\sin\frac\pi3$, la altura. La pendiente es $\cos\frac\pi3$.` }],
              explain: r`La pendiente es $\cos\frac\pi3 = \frac12$: en ese punto la curva sube media unidad por cada unidad de ancho.`,
            },
            {
              type: 'interactive',
              title: "La base perfecta",
              body: r`Todas las curvas exponenciales $y = b^x$ pasan por $(0, 1)$. Su pendiente allí depende del $b$ básico: alrededor de 0,69 para el $b = 2$ y 1,10 para el $b = 3$. Encuentra la base cuya pendiente en $x = 0$ es exactamente **1**.`,
              widget: {
                kind: 'graph', xmin: -2, xmax: 2, ymin: -0.5, ymax: 5, grid: 1, height: 300, axes: XY,
                params: { b: { min: 1.5, max: 4, step: 0.001, value: 2, label: '$b$', color: 'violet', format: (v) => v.toFixed(3) } },
                curves: [
                  { f: (x, p) => p.b ** x, color: 'violet', width: 3 },
                  { f: (x, p) => 1 + slopeAt0(p.b) * x, color: 'ink', width: 1.5 },
                  { f: (x) => 1 + x, color: 'muted', dash: true },
                ],
                points: [{ x: () => 0, y: () => 1, color: 'violet' }],
                readout: (p) => r`Pendiente de $${p.b.toFixed(3)}^x$ en $x = 0$: $${slopeAt0(p.b).toFixed(4)}$`,
                goal: (p) => Math.abs(slopeAt0(p.b) - 1) < 0.002,
                hint: "Está entre 2 y 3, un poco más cerca de 3. La línea discontinua tiene pendiente 1.",
                solution: { b: 2.718 },
              },
              explain: r`La base especial es $e = 2.71828\ldots$, el mismo número que aparece en el interés compuesto. Su pendiente en 0 es exactamente 1, y eso hace que $e^x$ sea el exponencial más limpio para diferenciar.`,
            },
            {
              type: 'explain',
              title: "Su propio derivado",
              body: r`Cada exponencial crece a un ritmo proporcional a su propio tamaño: hacer zoom de $x$ a $x + h$ multiplica $b^x$ por $b^h$, por lo que
$$\frac{d}{dx} b^x = b^x \times (\text{pendiente de } b^x \text{ at } 0).$$
Para $b = e$ esa pendiente es 1, entonces

::: key
$$\frac{d}{dx} e^x = e^x.$$
:::

La altura de la curva **es** su pendiente, en todas partes. Es por eso que $e^x$ describe cualquier cosa que crece (o decae) ​​en proporción a sí mismo: poblaciones, saldos bancarios, átomos radiactivos y tazas de té refrescantes.`,
            },
            {
              type: 'numeric',
              title: "Pendiente de e^x",
              prompt: r`¿Cuál es la pendiente de $y = e^x$ en $x = 2$? (2 decimales.)`,
              answer: Math.exp(2),
              tol: 0.01,
              wrong: [{ v: 2 * Math.E, tol: 0.01, why: r`Ese es $2 \times e$. Pero la pendiente de $e^x$ es la propia $e^x$, por lo que en $x = 2$ es $e^2$.` }, { v: 1, why: "Esa es la pendiente en x = 0." }],
              explain: r`La pendiente es igual a la altura: $e^2 \approx 7.39$. En $x = 10$ la pendiente supera los 22.000.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pendiente del coseno",
              prompt: r`¿Cuál es la pendiente de $y = \cos x$ en $x = \frac{\pi}{2}$?`,
              answer: -1,
              wrong: [{ v: 0, why: r`Esa es la altura, $\cos\frac\pi2 = 0$. La pendiente es $-\sin\frac\pi2$.` }, { v: 1, why: r`La curva del coseno **hacia abajo** en $\frac\pi2$: la derivada de $\cos x$ es $-\sin x$.` }],
              explain: r`$\frac{d}{dx}\cos x = -\sin x$ y $-\sin\frac\pi2 = -1$. La curva del coseno cruza cero en $\frac\pi2$ y desciende con la mayor pendiente posible. Observa el ciclo: $\sin \to \cos \to -\sin \to -\cos \to \sin$; cuatro derivados te traen de vuelta. Es por eso que los senos describen vibraciones (consulte el curso de Ecuaciones diferenciales).`,
            },
          ],
          recap: [
            r`$\frac{d}{dx}\sin x = \cos x$ y $\frac{d}{dx}\cos x = -\sin x$ (en radianes).`,
            r`$e \approx 2.718$ es la base cuyo exponencial tiene pendiente 1 en 0.`,
            r`$\frac{d}{dx}e^x = e^x$: la pendiente es igual a la altura.`,
          ],
        },
        {
          id: 'chain',
          title: "Reglas del producto y de la cadena",
          summary: "Combinando tasas de cambio",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Un error tentador",
              prompt: r`¿La derivada de un producto $f(x)\,g(x)$ es igual a $f'(x)\,g'(x)$? Pruébalo con $f(x) = g(x) = x$.`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: r`Con $f = g = x$, el producto es $x^2$, cuya derivada es $2x$. Pero $f' g' = 1 \times 1 = 1$.` },
              ],
              explain: r`$x \cdot x = x^2$ tiene derivado $2x$, pero $f'g' = 1$. Entonces los productos necesitan una regla diferente. Una imagen de un rectángulo en crecimiento muestra lo que es.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un rectángulo en crecimiento",
              body: r`Un rectángulo tiene lados $f$ y $g$, y ambos crecen. En poco tiempo, $f$ crece en $\Delta f$ y $g$ en $\Delta g$. Reduzca el paso de tiempo y observe qué partes del área nueva importan.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 5.3, ymin: -0.3, ymax: 4.3, grid: false, axes: false, maxWidth: 440,
                params: { h: { min: 0.02, max: 1, step: 0.01, value: 0.7, label: "paso de tiempo", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const f = 3, g = 2.5, df = 1.4 * p.h, dg = 1.2 * p.h;
                  const R = (x, y, w, hh, cls) => s('rect', { x: plot.X(x), y: plot.Y(y + hh), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(hh), class: cls, stroke: 'var(--ink)', 'stroke-width': 1.5 });
                  return [
                    R(0, 0, f, g, 'fl-surface'), R(f, 0, df, g, 'fl-blue-soft'), R(0, g, f, dg, 'fl-coral-soft'), R(f, g, df, dg, 'fl-amber'),
                    s('text', { x: plot.X(f / 2), y: plot.Y(g / 2) + 5, class: 'lbl', 'text-anchor': 'middle', text: 'f · g' }),
                  ];
                },
                readout: (p) => { const df = 1.4 * p.h, dg = 1.2 * p.h; return r`Nueva área: $\blue{g\,\Delta f} = ${(2.5 * df).toFixed(3)}$, $\;\coral{f\,\Delta g} = ${(3 * dg).toFixed(3)}$, $\;\amber{\Delta f\,\Delta g} = ${(df * dg).toFixed(4)}$`; },
              },
              after: r`La nueva área es $g\,\Delta f + f\,\Delta g + \Delta f\,\Delta g$. A medida que el paso de tiempo se reduce, la pieza de esquina $\Delta f\,\Delta g$ se contrae mucho más rápido que las tiras (es producto de dos cosas pequeñas). Dividiendo por el tiempo y tomando el límite se obtiene la **regla del producto**:
$$(fg)' = f'g + fg'.$$`,
            },
            {
              type: 'numeric',
              title: "Usa la regla del producto",
              prompt: r`Encuentra la derivada de $(x^2 + 1)\,x^3$ en $x = 1$.`,
              answer: 8,
              wrong: [{ v: 6, why: r`Eso es simplemente $f'g'$ = $2x \cdot 3x^2$. Utilice $f'g + fg'$.` }, { v: 2, why: r`No olvide el segundo término, $f g' = (x^2 + 1) \cdot 3x^2 = 6$ en $x = 1$.` }],
              hint: r`$f = x^2 + 1$, $f' = 2x$; $g = x^3$, $g' = 3x^2$.`,
              explain: r`$f'g + fg' = 2x \cdot x^3 + (x^2 + 1) \cdot 3x^2 = 2 + 6 = 8$ en $x = 1$. Comprobar ampliando: $x^5 + x^3$ tiene derivada $5x^4 + 3x^2 = 8$ ✓.`,
            },
            {
              type: 'explain',
              title: "La regla de la cadena",
              body: r`Ahora introduzca una función en otra: $y = f(u)$ donde $u = g(x)$. Si $u$ cambia 2 veces más rápido que $x$ y $y$ cambia 3 veces más rápido que $u$, entonces $y$ cambia $3 \times 2 = 6$ veces más rápido que $x$. Tasas de cambio **multiplicadas**, como engranajes en una cadena:

::: key
$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}, \qquad \text{or} \qquad \big(f(g(x))\big)' = f'(g(x))\, g'(x).$$
:::

La regla de la cadena es el motor detrás del entrenamiento de redes neuronales, donde la "propagación hacia atrás" multiplica las tasas a través de miles de capas.`,
            },
            {
              type: 'numeric',
              title: "Un poder de un soporte",
              prompt: r`Encuentra la derivada de $(3x + 1)^5$ en $x = 0$.`,
              answer: 15,
              wrong: [{ v: 5, why: r`Esa es sólo la derivada exterior, $5(3x+1)^4 = 5$. Multiplicar por la derivada interna, 3.` }, { v: 3, why: r`Multiplica también por la derivada exterior: $5(3x + 1)^4 \times 3$.` }],
              hint: r`Exterior: $5u^4$ con $u = 3x + 1$. Interior: $u' = 3$.`,
              explain: r`$5(3x + 1)^4 \times 3 = 5 \times 1 \times 3 = 15$. Expandir $(3x + 1)^5$ daría la misma respuesta con mucho más trabajo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La escalera corredera",
              body: r`Una escalera de 5 m está apoyada contra una pared. Su pie se aleja de la pared a una velocidad constante de 1 m/s. ¿Qué tan rápido se desliza la parte superior hacia abajo? Dado que $x^2 + y^2 = 25$ en todo momento, al diferenciar con la regla de la cadena se obtiene $2x\,\dot x + 2y\,\dot y = 0$, por lo que $\dot y = -\dfrac{x}{y}\dot x$. Mueve el pie.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.6, xmax: 5.6, ymin: -0.4, ymax: 5.4, grid: false, axes: false, maxWidth: 400,
                params: { x: { min: 0.3, max: 4.9, step: 0.05, value: 1.5, label: "distancia del pie", color: 'blue', format: (v) => `${v.toFixed(2)} m` } },
                extra: ({ plot, p, s }) => {
                  const y = Math.sqrt(25 - p.x * p.x);
                  return [
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(5.3), stroke: 'var(--ink)', 'stroke-width': 4 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(5.5), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 4 }),
                    s('line', { x1: plot.X(p.x), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(y), stroke: 'var(--amber)', 'stroke-width': 7, 'stroke-linecap': 'round' }),
                    s('circle', { cx: plot.X(p.x), cy: plot.Y(0), r: 7, class: 'fl-blue' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(y), r: 7, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => { const y = Math.sqrt(25 - p.x * p.x); return r`Arriba a una altura $${y.toFixed(2)}$ m, deslizándose hacia abajo a $\frac{${p.x.toFixed(2)}}{${y.toFixed(2)}} = ${(p.x / y).toFixed(2)}$ m/s`; },
              },
              after: r`Al principio la peonza apenas se mueve, pero a medida que la escalera se acerca al suelo la peonza cae cada vez más rápido: en este modelo idealizado su velocidad crece sin límite como $y \to 0$. (En realidad, la parte superior abandona la pared antes que eso). Problemas como este, en los que cantidades vinculadas cambian juntas, se denominan **tasas relacionadas**.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Velocidad de escalera",
              prompt: r`Cuando el pie de la escalera de 5 m está a 3 m de la pared (y se aleja a 1 m/s), ¿con qué rapidez se desliza hacia abajo la parte superior?`,
              unit: 'm/s',
              answer: 0.75,
              tol: 0.005,
              wrong: [{ v: 1, why: r`La parte superior y el pie no se mueven a la misma velocidad: $\dot y = -\frac{x}{y}\dot x$.` }, { v: 4 / 3, tol: 0.005, why: r`Al revés: la velocidad de la parte superior es $\frac{x}{y} = \frac34$ veces la del pie.` }],
              hint: r`Primero encuentre la altura: $y = \sqrt{25 - 9}$.`,
              explain: r`$y = \sqrt{25 - 9} = 4$, entonces $\dot y = -\frac34 \times 1 = -0.75$ m/s: la parte superior se desliza hacia abajo a $0.75$ m/s. Observa que nunca necesitábamos una fórmula para $x$ o $y$ en términos de tiempo; la regla de la cadena vinculó sus tarifas directamente.`,
            },
          ],
          recap: [
            r`Regla del producto: $(fg)' = f'g + fg'$ (la pieza de esquina desaparece en el límite).`,
            r`Regla de la cadena: $(f(g(x)))' = f'(g(x))\,g'(x)$: las tarifas se multiplican.`,
            "Tasas relacionadas: diferenciar una ecuación vinculando cantidades para vincular sus tasas.",
          ],
        },
      ],
    },
  ],
};
