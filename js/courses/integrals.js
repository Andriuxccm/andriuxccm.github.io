import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed 3 decimals, so they never change length (DESIGN.md, Live numbers)
const f3 = (v) => fix(v, 3);
const XY = { xlabel: 'x', ylabel: 'y' };

function riemannSum(f, a, b, n, method = 'left') {
  const dx = (b - a) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const x0 = a + i * dx;
    sum += f(method === 'left' ? x0 : method === 'right' ? x0 + dx : x0 + dx / 2) * dx;
  }
  return sum;
}

// rectangles for a Riemann sum of f on [a, b] with n pieces; method: 'left' | 'right' | 'mid'
function riemann(plot, s, f, a, b, n, method = 'left', cls = 'fl-blue') {
  const dx = (b - a) / n;
  const els = [];
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const x0 = a + i * dx;
    const xs = method === 'left' ? x0 : method === 'right' ? x0 + dx : x0 + dx / 2;
    const hgt = f(xs);
    sum += hgt * dx;
    const top = Math.max(0, hgt), bot = Math.min(0, hgt);
    els.push(s('rect', { x: plot.X(x0), y: plot.Y(top), width: Math.max(0, plot.X(x0 + dx) - plot.X(x0) - (n > 40 ? 0 : 1)), height: plot.Y(bot) - plot.Y(top), class: hgt >= 0 ? cls : 'fl-coral', opacity: 0.35, stroke: n > 40 ? 'none' : 'var(--card)', 'stroke-width': 1 }));
  }
  return { els, sum };
}

const diskSum = (n) => { const dx = 4 / n; let V = 0; for (let i = 1; i <= n; i++) V += Math.PI * (i * dx) * dx; return V; };

// sin x on [0, π] against a level h: area of the hump above h, and of the hollows below it
const levelAreas = (h) => {
  let up = 0, down = 0;
  const n = 600, dx = Math.PI / n;
  for (let i = 0; i < n; i++) { const y = Math.sin((i + 0.5) * dx) - h; if (y > 0) up += y * dx; else down -= y * dx; }
  return { up, down };
};

export default {
  id: 'integrals',
  subject: 'math',
  title: "Cálculo: integrales",
  level: "Avanzado",
  cover: 'integrals',
  tagline: "Suma infinitas piezas pequeñas: áreas, volúmenes, distancias y el Teorema Fundamental.",
  description: r`Corte áreas en rectángulos cada vez más delgados, descubra que la integración deshace la diferenciación, use integrales para encontrar distancias, promedios, volúmenes y el trabajo realizado por una fuerza, y domine regiones que se extienden hasta el infinito.`,
  prereq: "Cálculo: derivadas",
  chapters: [
    {
      title: "Área bajo una curva",
      summary: "Aproxima con rectángulos, luego toma el límite.",
      lessons: [
        {
          id: 'riemann',
          title: "Rectángulos",
          summary: "Sumas de riemann",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Distancia desde un gráfico de velocidad",
              body: r`Un automóvil circula a una velocidad constante de 20 m/s durante 5 segundos.`,
              prompt: "¿Hasta dónde llega?",
              unit: 'm',
              answer: 100,
              wrong: [{ v: 4, why: r`La distancia es velocidad **veces** tiempo.` }, { v: 25, why: r`Multiplicar: $20 \times 5$.` }],
              explain: r`$20 \times 5 = 100$m. En una gráfica de velocidad-tiempo, esa es el área de un rectángulo $5 \times 20$. El área bajo un gráfico de velocidad significa distancia, como viste en el curso de Movimiento.`,
            },
            {
              type: 'mcq',
              title: "Tapas curvas",
              body: r`Cuando la velocidad cambia suavemente, el área debajo del gráfico tiene una parte superior curva. Ninguna fórmula sencilla lo consigue de inmediato.`,
              prompt: "¿Cuál es una forma sensata de estimar el área bajo una curva?",
              choices: [
                { t: "Córtelo en rectángulos finos y agregue sus áreas.", ok: true },
                { t: "Multiplica el valor más alto por el ancho.", why: "Esto sólo da un límite superior, a menudo demasiado grande." },
                { t: "Toma el área del triángulo bajo la curva.", why: "Eso sólo funciona si la curva es una línea recta." },
              ],
              explain: r`Las áreas rectangulares son fáciles de calcular. Con unos suficientemente finos, se ajustan estrechamente a la curva. Ésa es la idea detrás de la integración.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Más rectángulos",
              body: r`Estima el área bajo $y = x^2$ desde $x = 0$ hasta $x = 3$ usando rectángulos cuyas alturas provienen del borde **izquierdo** de cada tira. Aumenta el número de rectángulos $n$.`,
              widget: {
                kind: 'graph', xmin: -0.3, xmax: 3.4, ymin: -0.6, ymax: 10, grid: 1, gridY: 1, height: 360, axes: XY,
                params: { n: { min: 1, max: 100, step: 1, value: 4, label: '$n$', color: 'blue', format: (v) => `${v}` } },
                curves: [{ f: (x) => x * x, color: 'blue' }],
                extra: ({ plot, p, s }) => riemann(plot, s, (x) => x * x, 0, 3, p.n, 'left').els,
                readout: (p) => r`suma de rectángulos $= ${f3(riemannSum((x) => x * x, 0, 3, p.n, 'left'))}$`,
              },
              after: r`Con más rectángulos y más delgados, el total aumenta lentamente hacia **9**. Los rectángulos del borde izquierdo siempre se encuentran un poco por debajo de esta curva ascendente, por lo que subestiman, pero la brecha se reduce a cero.`,
            },
            {
              type: 'explain',
              title: "El límite es el área exacta.",
              body: r`Con rectángulos $n$ de ancho $\Delta x$, la estimación es $\sum f(x_i)\,\Delta x$, lo que se denomina **suma de Riemann**. Como $n \to \infty$, la suma se aproxima al área exacta, llamada **integral definida**:
$$\int_0^3 x^2 \, dx = \lim_{n \to \infty} \sum_{i} f(x_i)\,\Delta x = 9$$
El $\int$ es una S alargada, de "suma". El $dx$ es el ancho infinitamente delgado que reemplaza al $\Delta x$.`,
            },
            {
              type: 'numeric',
              title: "Estimar a mano",
              widget: {
                kind: 'figure', h: 260, label: "La línea y = x de 0 a 4 con cuatro rectángulos de ancho 1, cada uno tan alto como la línea en su borde derecho", maxWidth: 520,
                draw: () => {
                  const X = (x) => 120 + x * 90, Y = (y) => 225 - y * 45;
                  return [...[1, 2, 3, 4].flatMap((i) => [Dw.box(X(i - 1), Y(i), 90, 45 * i, 'violet', { rx: 0, soft: true, stroke: 'violet' }), Dw.label(X(i - 0.5), Y(i) - 8, String(i), { size: 15, color: 'violet', weight: 700 })]),
                    Dw.seg([X(0), Y(0)], [X(4.3), Y(0)], { width: 2 }), Dw.seg([X(0), Y(0)], [X(0), Y(4.5)], { width: 2 }), Dw.curve([[X(0), Y(0)], [X(4.2), Y(4.2)]], { color: 'ink', width: 3 }),
                    Dw.label(X(4.2) - 10, Y(4.2) - 4, 'y = x', { size: 14, anchor: 'end', weight: 700 }), ...[0, 1, 2, 3, 4].map((x) => Dw.label(X(x), Y(0) + 22, String(x), { size: 13, color: 'ink-2' }))];
                },
              },
              prompt: r`Calcula $\int_0^4 x\,dx$ usando 4 rectángulos de ancho 1, tomando las alturas en el borde **derecho** de cada tira.`,
              answer: 10,
              wrong: [
                { v: 6, why: r`Eso usa los bordes izquierdos (0 + 1 + 2 + 3). Los bordes derechos están en $x = 1, 2, 3, 4$.` },
                { v: 8, why: "Esa es el área exacta del triángulo. La pregunta solicita la estimación del rectángulo." },
              ],
              explain: r`Alturas en $x = 1, 2, 3, 4$: $1 + 2 + 3 + 4 = 10$ (cada vez por ancho 1). El área exacta es el triángulo $\tfrac12 \times 4 \times 4 = 8$. Los rectángulos del borde derecho sobreestiman una línea ascendente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por encima o por debajo?",
              prompt: r`Para una función **decreciente**, ¿cómo se comparan los rectángulos del borde izquierdo con el área real?`,
              choices: [
                { t: "lo sobreestiman", ok: true },
                { t: "lo subestiman", why: "Para una función decreciente, el borde izquierdo de cada franja es su punto más alto." },
                { t: "son exactos", why: "Sólo si la función es constante." },
              ],
              explain: r`En una curva decreciente, el borde izquierdo de cada tira es su punto más alto, por lo que cada rectángulo sobresale por encima de la curva. Las sumas de la izquierda sobreestiman y las de la derecha subestiman.`,
            },
          ],
          recap: [
            "El área bajo una curva se puede aproximar mediante rectángulos delgados: una suma de Riemann.",
            "A medida que los rectángulos se vuelven más delgados, la suma se acerca al área exacta, la integral definida.",
            r`$\int_a^b f(x)\,dx$ es el límite de $\sum f(x_i)\,\Delta x$.`,
          ],
        },
        {
          id: 'definite-integral',
          title: "Área con signo",
          summary: "Arriba cuenta más, abajo cuenta menos",
          icon: 'sigma',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Yendo hacia atrás",
              body: r`Un ciclista avanza a 4 m/s durante 3 s y luego retrocede a 2 m/s durante 2 s.`,
              prompt: "¿Cuál es su desplazamiento total?",
              cols: 2,
              choices: [
                { t: "8 m adelante", ok: true },
                { t: '16 m', why: r`Esa es la distancia total. Retroceder cancela parte del movimiento hacia adelante: $12 - 4$.` },
                { t: "12 m adelante", why: "Eso ignora la parte trasera." },
                { t: "4 m hacia atrás", why: r`Delantero: $4 \times 3 = 12$ m. Atrás: $2 \times 2 = 4$ m. Neto: 8 m hacia adelante.` },
              ],
              explain: r`En el gráfico de velocidad, la parte delantera es un área **arriba** del eje (+12) y la parte trasera es un área **debajo** de él (−4). La integral los suma con signos: $12 - 4 = 8$ m.`,
            },
            {
              type: 'explain',
              title: "Área con signo",
              body: r`La integral definida cuenta el área **sobre** el eje $x$ como positiva y el área **debajo** de él como negativa. Mueve el punto final $b$ para $f(x) = \sin x$:`,
              widget: {
                kind: 'graph', xmin: -0.2, xmax: 2 * Math.PI + 0.3, ymin: -1.4, ymax: 1.4, grid: Math.PI / 2, gridY: 0.5, height: 300,
                axes: { xlabel: 'x', ylabel: 'y', xfmt: (v) => ({ 0: '0', 1: 'π/2', 2: 'π', 3: '3π/2', 4: '2π' })[Math.round(v / (Math.PI / 2))] || '' },
                params: { b: { min: 0.1, max: 2 * Math.PI, step: 0.05, value: 4, label: '$b$', color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: Math.sin, color: 'ink', width: 2.5 }],
                extra: ({ plot, p, s }) => {
                  const els = [];
                  const n = 160;
                  const pts = [];
                  for (let i = 0; i <= n; i++) { const x = (p.b * i) / n; pts.push([x, Math.sin(x)]); }
                  // positive part
                  els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(0)} ` + pts.map(([x, y]) => `L${plot.X(x)} ${plot.Y(Math.max(0, y))}`).join(' ') + ` L${plot.X(p.b)} ${plot.Y(0)} Z`, class: 'fl-blue', opacity: 0.35 }));
                  els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(0)} ` + pts.map(([x, y]) => `L${plot.X(x)} ${plot.Y(Math.min(0, y))}`).join(' ') + ` L${plot.X(p.b)} ${plot.Y(0)} Z`, class: 'fl-coral', opacity: 0.35 }));
                  return els;
                },
                readout: (p) => r`$\displaystyle\int_0^{${p.b.toFixed(2)}} \sin x\,dx = ${f3(1 - Math.cos(p.b))}$`,
              },
              after: r`De $0$ a $\pi$ el área es $+2$. De $\pi$ a $2\pi$ es $-2$. Entonces, en una onda completa, $\int_0^{2\pi}\sin x\,dx = 0$: las dos áreas se cancelan.`,
            },
            {
              type: 'numeric',
              title: "Triangulos",
              widget: {
                kind: 'figure', h: 270, label: "La recta y = x de −2 a 4: un triángulo debajo del eje de −2 a 0, y un triángulo más grande encima de él de 0 a 4", maxWidth: 520,
                draw: () => {
                  const A = -2, B = 4;
                  const X = (x) => 300 + x * 52, Y = (y) => 150 - y * 26, P = (x) => [X(x), Y(x)];
                  return [Dw.poly([P(A), [X(A), Y(0)], [X(0), Y(0)]], { fill: 'coral', stroke: 'coral', width: 2 }), Dw.poly([[X(0), Y(0)], [X(B), Y(0)], P(B)], { fill: 'teal', stroke: 'teal', width: 2 }),
                    Dw.seg([X(-3), Y(0)], [X(5), Y(0)], { width: 2 }), Dw.seg([X(0), Y(-3)], [X(0), Y(4.6)], { width: 2 }), Dw.curve([P(-3), P(4.6)], { color: 'ink', width: 3 }), Dw.label(X(4.6) + 6, Y(4.6) + 16, 'y = x', { size: 14, anchor: 'start', weight: 700 }),
                    ...[-2, -1, 1, 2, 3, 4].map((x) => Dw.label(X(x), Y(0) + (x < 0 ? -8 : 22), String(x), { size: 14, color: 'ink-2' })),
                    Dw.label((X(0) + X(B)) / 2 + 22, Y(B / 3) + 5, "arriba: +", { size: 14, color: 'teal', weight: 700 }), Dw.label(X(0) + 10, Y(0) + 46, "← a continuación: −", { size: 14, color: 'coral', weight: 700, anchor: 'start' })];
                },
              },
              prompt: r`Usando áreas de formas, encuentra $\int_{-2}^{4} x\,dx$.`,
              hint: r`Cada pieza es un triángulo: área $= \frac12 \times$ base $\times$ altura. El que está debajo del eje cuenta como negativo.`,
              answer: 6,
              wrong: [
                { v: 10, why: r`La pieza de $-2$ a $0$ está **debajo** del eje, por lo que cuenta como $-2$, no como $+2$.` },
                { v: 8, why: r`Esa es sólo la parte del 0 al 4. Incluye el triángulo negativo de $-2$ a $0$.` },
              ],
              explain: r`De 0 a 4: un triángulo encima del eje, área $\tfrac12 \times 4 \times 4 = 8$. De $-2$ a 0: un triángulo debajo del eje, área $-\tfrac12 \times 2 \times 2 = -2$. Total: $8 - 2 = 6$.`,
            },
            {
              type: 'numeric',
              title: "Medio circulo",
              prompt: r`Usando geometría, encuentre $\int_{-2}^{2} \sqrt{4 - x^2}\,dx$. (La gráfica es la mitad superior de un círculo de radio 2.) Da un decimal.`,
              answer: 2 * Math.PI,
              tol: 0.02,
              wrong: [
                { v: 4 * Math.PI, tol: 0.02, why: "Ese es todo el círculo. El gráfico es sólo la mitad superior." },
                { v: Math.PI, tol: 0.02, why: r`Un círculo de radio 2 tiene un área $\pi \cdot 2^2 = 4\pi$ y la mitad de ella es $2\pi$.` },
              ],
              explain: r`El área de un círculo completo de radio 2 es $4\pi$, por lo que la mitad es $2\pi \approx 6.28$.`,
            },
            {
              type: 'numeric',
              title: "Área que cancela",
              widget: {
                kind: 'figure', h: 270, label: "La recta y = x de −1 a 2: un pequeño triángulo debajo del eje y uno más grande encima", maxWidth: 520,
                draw: () => {
                  const A = -1, B = 2;
                  const X = (x) => 300 + x * 52, Y = (y) => 150 - y * 26, P = (x) => [X(x), Y(x)];
                  return [Dw.poly([P(A), [X(A), Y(0)], [X(0), Y(0)]], { fill: 'coral', stroke: 'coral', width: 2 }), Dw.poly([[X(0), Y(0)], [X(B), Y(0)], P(B)], { fill: 'teal', stroke: 'teal', width: 2 }),
                    Dw.seg([X(-3), Y(0)], [X(5), Y(0)], { width: 2 }), Dw.seg([X(0), Y(-3)], [X(0), Y(4.6)], { width: 2 }), Dw.curve([P(-3), P(4.6)], { color: 'ink', width: 3 }), Dw.label(X(4.6) + 6, Y(4.6) + 16, 'y = x', { size: 14, anchor: 'start', weight: 700 }),
                    ...[-2, -1, 1, 2, 3, 4].map((x) => Dw.label(X(x), Y(0) + (x < 0 ? -8 : 22), String(x), { size: 14, color: 'ink-2' })),
                    Dw.label((X(0) + X(B)) / 2 + 22, Y(B / 3) + 5, "arriba: +", { size: 14, color: 'teal', weight: 700 }), Dw.label(X(0) + 10, Y(0) + 46, "← a continuación: −", { size: 14, color: 'coral', weight: 700, anchor: 'start' })];
                },
              },
              prompt: r`Calcula $\int_{-1}^{2} x\,dx$, contando el área debajo del eje como negativa.`,
              answer: 1.5,
              tol: 0.001,
              explain: r`$\left[\frac{x^2}{2}\right]_{-1}^{2} = 2 - \frac12 = 1.5$: el triángulo encima del eje (área 2) menos el de abajo (área 0,5).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Distancia versus desplazamiento",
              body: r`La velocidad de una partícula es $v(t) = \sin t$, para $t$ de 0 a $2\pi$.`,
              prompt: r`$\int_0^{2\pi} \sin t\,dt = 0$. ¿Qué te dice eso?`,
              choices: [
                { t: "Termina donde empezó", ok: true },
                { t: "nunca se movió", why: "Avanzó y luego retrocedió. La integral de velocidad da el desplazamiento *neto*." },
                { t: "Recorrió una distancia total de 0", why: r`La distancia total es $\int |v|\,dt = 4$. La integral con signo da el desplazamiento.` },
              ],
              explain: r`La integral de la velocidad es el **desplazamiento** (con signo). La partícula avanza 2 unidades y luego retrocede 2 unidades, por lo que su desplazamiento es 0 y su distancia total es 4.`,
            },
          ],
          recap: [
            "La integral definida tiene un área con signo: arriba del eje es positivo, abajo es negativo.",
            "La integral de la velocidad da el desplazamiento. La integral de la velocidad da la distancia.",
            "Algunas integrales se pueden encontrar a partir de formas simples: triángulos, rectángulos, círculos.",
          ],
        },
      ],
    },
    {
      title: "El teorema fundamental",
      summary: "La integración deshace la diferenciación.",
      lessons: [
        {
          id: 'antiderivatives',
          title: "Antiderivadas",
          summary: "Ejecución de derivados al revés",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Invertirlo",
              prompt: r`¿Qué función tiene derivada $2x$?`,
              cols: 2,
              choices: [
                { t: r`$x^2$`, ok: true },
                { t: r`$2x^2$`, why: r`$(2x^2)' = 4x$.` },
                { t: r`$2$`, why: r`Esa es la derivada **de** $2x$, no una función cuya derivada es $2x$.` },
                { t: r`$x^2/2$`, why: r`$(x^2/2)' = x$.` },
              ],
              explain: r`$(x^2)' = 2x$. Entonces $x^2$ es una **antiderivada** de $2x$: una función cuya derivada es con la que comenzaste.`,
            },
            {
              type: 'mcq',
              title: "¿Sólo uno?",
              prompt: r`¿Es $x^2$ la única función cuya derivada es $2x$?`,
              choices: [
                { t: r`No: $x^2 + C$ funciona para cualquier constante $C$`, ok: true },
                { t: "si", why: r`$(x^2 + 5)' = 2x$ también: las constantes tienen derivada cero.` },
              ],
              explain: r`Agregar una constante desplaza el gráfico hacia arriba o hacia abajo sin cambiar ninguna pendiente. Entonces las antiderivadas de $2x$ son $x^2 + C$. Ese $+C$ aparece siempre que te integras sin límites.`,
            },
            {
              type: 'explain',
              title: "Regla de integración de las potencias",
              body: r`Ejecute la regla de potencia al revés: aumente la potencia en 1, luego divida por la nueva potencia.
$$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \qquad (n \ne -1)$$
Comprobar diferenciando: $\left(\frac{x^{n+1}}{n+1}\right)' = x^n$. ✓

Al igual que con las derivadas, las constantes se multiplican y las sumas se dividen término por término.`,
            },
            {
              type: 'mcq',
              title: "Practica",
              prompt: r`¿Qué es $\int (3x^2 + 4x)\,dx$?`,
              choices: [
                { t: r`$x^3 + 2x^2 + C$`, ok: true },
                { t: r`$6x + 4 + C$`, why: r`Esa es la **derivada**. La integración eleva los poderes.` },
                { t: r`$3x^3 + 4x^2 + C$`, why: r`Dividir por la nueva potencia: $\frac{3x^3}{3} = x^3$ y $\frac{4x^2}{2} = 2x^2$.` },
                { t: r`$x^3 + 2x^2$`, why: r`¡Cerca de! No te olvides del $+C$.` },
              ],
              explain: r`$3 \cdot \frac{x^3}{3} + 4 \cdot \frac{x^2}{2} + C = x^3 + 2x^2 + C$. Verificar: $(x^3 + 2x^2)' = 3x^2 + 4x$. ✓`,
            },
            {
              type: 'numeric',
              title: "Encuentra C",
              body: r`La velocidad de una pelota es $v(t) = 10 - 9.8t$ m/s y su altura en $t = 0$ es 2 m.`,
              prompt: r`Su altura es $h(t) = 10t - 4.9t^2 + C$. ¿Qué es $C$?`,
              lhs: r`$C =$`,
              answer: 2,
              wrong: [{ v: 0, why: r`En $t = 0$ la altura es de 2 m: $h(0) = C = 2$.` }, { v: 10, why: r`$C$ es la altura en $t = 0$, que es 2.` }],
              explain: r`$h(0) = 0 - 0 + C = 2$, entonces $C = 2$. La condición inicial selecciona una función de toda la familia $+C$.`,
            },
            {
              type: 'interactive',
              title: "Elige la curva correcta",
              body: r`Las líneas cortas muestran la pendiente $3x^2$ en cada punto: cualquier antiderivada $x^3 + C$ debe seguirlas. Al ajustar $C$, la curva se desliza hacia arriba y hacia abajo. Encuentra el que pasa por el punto **(2, 3)**.`,
              widget: {
                kind: 'graph', xmin: -2.5, xmax: 2.5, ymin: -10, ymax: 10, grid: false, height: 300, axes: { xticks: 1, yticks: 2 },
                params: { C: { min: -8, max: 8, step: 0.5, value: 0, label: 'C', color: 'violet', format: (v) => v.toFixed(1) } },
                curves: [{ f: (x, p) => x ** 3 + p.C, color: 'violet', width: 3 }],
                points: [{ x: () => 2, y: () => 3, color: 'coral' }],
                extra: ({ plot, s }) => { const out = []; for (let x = -2.25; x <= 2.3; x += 0.5) for (let y = -9; y <= 9.1; y += 2) { const m = 3 * x * x, dx = 0.12 / Math.sqrt(1 + (m * 0.25) ** 2); out.push(s('line', { x1: plot.X(x - dx), y1: plot.Y(y - m * dx), x2: plot.X(x + dx), y2: plot.Y(y + m * dx), stroke: 'var(--ink-3)', 'stroke-width': 1.5 })); } return out; },
                readout: (p) => `F(x) = x³ ${p.C >= 0 ? '+' : '−'} ${Math.abs(p.C).toFixed(1)} · F(2) = **${(8 + p.C).toFixed(1)}**`,
                goal: (p) => p.C === -5,
                hint: "Necesitas 2³ + C = 3.",
                solution: { C: -5 },
              },
              explain: r`$8 + C = 3$ da $C = -5$. Todas las curvas $x^3 + C$ tienen las mismas pendientes en todas partes, por lo que la derivada por sí sola no puede distinguirlas; un punto conocido selecciona exactamente uno.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Poderes negativos",
              prompt: r`Encuentra una primitiva de $\frac{1}{x^2} = x^{-2}$ y evalúela en $x = 2$. (Toma $C = 0$.)`,
              answer: -0.5,
              wrong: [
                { v: 0.5, why: r`$\int x^{-2}dx = \frac{x^{-1}}{-1} = -\frac1x$. Mira la señal.` },
                { v: -0.125, tol: 0.001, why: r`Aumente la potencia: $-2 + 1 = -1$, no $-3$.` },
              ],
              explain: r`$\int x^{-2}\,dx = \frac{x^{-1}}{-1} = -\frac{1}{x}$. En $x = 2$: $-\frac12$. Verificar: $\left(-\frac1x\right)' = \frac{1}{x^2}$. ✓ (La única excepción a la regla de la potencia inversa es $n = -1$: $\int \frac1x\,dx = \ln|x| + C$).`,
            },
          ],
          recap: [
            r`Una antiderivada $F$ de $f$ satisface $F' = f$. Todas las antiderivadas se diferencian por una constante $C$.`,
            r`$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ para $n \ne -1$.`,
            r`Un valor inicial (como $h(0)$) corrige $C$.`,
          ],
        },
        {
          id: 'ftc',
          title: "El teorema fundamental",
          summary: "Áreas de antiderivadas",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Área que crece",
              body: r`Sea $A(x)$ el área bajo $f(t) = t$ desde $0$ hasta $x$. Arrastra $x$ y observe cómo crece el área.`,
              widget: {
                kind: 'graph', xmin: -0.3, xmax: 4.4, ymin: -0.5, ymax: 8.5, grid: 1, height: 340, axes: { xlabel: 't', ylabel: '' },
                params: { x: { min: 0.2, max: 4, step: 0.05, value: 2, label: '$x$', color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (t) => t, color: 'blue' }, { f: (t) => (t * t) / 2, color: 'violet', to: (p) => p.x, width: 3 }, { f: (t) => (t * t) / 2, color: 'violet', dash: true, width: 1.5 }],
                extra: ({ plot, p, s }) => [s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(p.x)} ${plot.Y(0)} L${plot.X(p.x)} ${plot.Y(p.x)} Z`, class: 'fl-blue', opacity: 0.25 })],
                points: [{ x: (p) => p.x, y: (p) => (p.x * p.x) / 2, color: 'violet' }],
                readout: (p) => r`$\blue{f(t) = t}$, $\quad \violet{A(x) = \tfrac12 x^2 = ${f3((p.x * p.x) / 2)}}$`,
              },
              after: r`La función de área es $A(x) = \tfrac12 x^2$ y su derivada es $A'(x) = x = f(x)$. **La velocidad a la que crece el área es igual a la altura de la curva.**`,
            },
            {
              type: 'mcq',
              title: "¿Por qué?",
              prompt: r`Empuje al $x$ hacia adelante con un pequeño $\Delta x$. ¿Aproximadamente cuánta área extra se agrega?`,
              choices: [
                { t: r`Acerca de $f(x)\,\Delta x$: una delgada franja de altura $f(x)$`, ok: true },
                { t: r`Acerca de $x\,\Delta x$, sea lo que sea $f$`, why: r`La altura de la franja es la altura de la curva, $f(x)$. Aquí es igual a $x$ solo porque $f(t) = t$.` },
                { t: r`Acerca de $\Delta x$`, why: r`La tira tiene un ancho $\Delta x$, pero su altura es $f(x)$.` },
              ],
              explain: r`La nueva franja es casi un rectángulo: ancho $\Delta x$, alto $f(x)$. Entonces $\Delta A \approx f(x)\Delta x$, que significa $\frac{\Delta A}{\Delta x} \approx f(x)$. En el límite, $A'(x) = f(x)$. La función de área es una **antiderivada** de $f$.`,
            },
            {
              type: 'explain',
              title: "El teorema fundamental del cálculo",
              body: r`::: key
Si $F$ es cualquier antiderivada de $f$, entonces
$$\int_a^b f(x)\,dx = F(b) - F(a)$$
:::

Para encontrar un área, no necesitas infinitos rectángulos. Encuentra una primitiva y resta sus valores en los dos extremos. A menudo escribimos esto como $\Big[F(x)\Big]_a^b$.

Este teorema, elaborado por Newton y Leibniz en el siglo XVII, vincula las dos mitades del cálculo: las pendientes y las áreas son operaciones inversas.`,
            },
            {
              type: 'numeric',
              title: "El área x², exactamente",
              prompt: r`Utiliza el teorema para calcular $\int_0^3 x^2\,dx$.`,
              answer: 9,
              wrong: [
                { v: 27, why: r`Dividir entre 3: la antiderivada es $\frac{x^3}{3}$.` },
                { v: 6, why: r`Esa es la derivada $2x$ en 3. Usa la antiderivada $\frac{x^3}{3}$.` },
              ],
              explain: r`$\left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0 = 9$, exactamente a qué se acercaban los rectángulos.`,
            },
            {
              type: 'numeric',
              title: "Entre dos límites",
              prompt: r`Calcula $\int_1^2 (3x^2 + 1)\,dx$.`,
              hint: r`Una antiderivada de $3x^2 + 1$ es $F(x) = x^3 + x$. Calcula $F(2) - F(1)$.`,
              answer: 8,
              wrong: [
                { v: 7, why: r`No olvides la antiderivada del $+1$, que es $x$: $F(x) = x^3 + x$.` },
                { v: 10, why: r`Ese es $F(2)$. Resta $F(1) = 2$.` },
              ],
              explain: r`$F(x) = x^3 + x$. $\;F(2) - F(1) = (8 + 2) - (1 + 1) = 10 - 2 = 8$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Área bajo un arco sinusoidal",
              prompt: r`La antiderivada de $\sin x$ es $-\cos x$. Encuentra el área debajo de un arco, $\int_0^{\pi} \sin x\,dx$.`,
              answer: 2,
              wrong: [
                { v: 0, why: r`$-\cos\pi - (-\cos 0) = 1 - (-1) = 2$. Observa las señales.` },
                { v: -2, why: r`$F(\pi) - F(0) = -\cos\pi + \cos 0 = 1 + 1 = 2$.` },
              ],
              explain: r`$\Big[-\cos x\Big]_0^{\pi} = -\cos\pi - (-\cos 0) = -(-1) + 1 = 2$. El área bajo un arco de la curva sinusoidal es exactamente 2, un número sorprendentemente claro.`,
            },
          ],
          recap: [
            r`La función de área $A(x) = \int_a^x f$ satisface $A'(x) = f(x)$.`,
            r`FTC: $\int_a^b f(x)\,dx = F(b) - F(a)$ para cualquier antiderivada $F$.`,
            "Las derivadas y las integrales se deshacen entre sí.",
          ],
        },
      ],
    },
    {
      title: "Usando integrales",
      summary: "Promedios, áreas y física.",
      lessons: [
        {
          id: 'integral-applications',
          title: "Integrales en acción",
          summary: "Promedios, áreas entre curvas, trabajo.",
          icon: 'trophy',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Promedio de una función",
              body: r`El **valor promedio** de $f$ en $[a, b]$ es la altura del rectángulo con la misma área:
$$\bar f = \frac{1}{b - a}\int_a^b f(x)\,dx$$`,
              prompt: r`¿Cuál es el valor promedio de $f(x) = x^2$ en $[0, 3]$?`,
              answer: 3,
              wrong: [
                { v: 9, why: r`Esa es la integral. Dividir por el ancho, $3 - 0$.` },
                { v: 4.5, why: r`$\frac{f(0) + f(3)}{2} = 4.5$ sólo funciona para líneas rectas. Usa la integral.` },
              ],
              explain: r`$\frac{1}{3}\int_0^3 x^2\,dx = \frac{9}{3} = 3$. Un rectángulo $3 \times 3$ tiene la misma área que la región bajo la curva.`,
            },
            { /*ix:integrals.integral-applications*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Nivelarlo",
              body: r`Piensa en el área debajo de $y = \sin x$, desde $0$ hasta $\pi$, como un montón de arena. El valor promedio es la altura de la pila una vez que está rastrillada. Mueve el nivel hasta que la arena encima ({coral:coral}) llene exactamente los huecos debajo ({blue:blue}).`,
              widget: {
                kind: 'graph', xmin: -0.2, xmax: 3.4, ymin: -0.15, ymax: 1.2, grid: false, height: 260, axes: { xticks: 1, yticks: 0.5, ...XY },
                params: { h: { min: 0.3, max: 0.9, step: 0.005, value: 0.4, label: "nivel", color: 'amber', format: (v) => fix(v, 3) } },
                curves: [{ f: (x) => Math.sin(x), color: 'ink', width: 3, from: () => 0, to: () => Math.PI }, { f: (x, p) => p.h, color: 'amber', width: 2.5, dash: true, from: () => 0, to: () => Math.PI }],
                under: ({ plot, p, s }) => {
                  // the region between the curve and the level: coral where the curve is above it, blue where below
                  const n = 200, xs = Array.from({ length: n + 1 }, (_, i) => (Math.PI * i) / n);
                  const region = (pick) => xs.map((x, i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(pick(Math.sin(x), p.h)).toFixed(1)}`).join('') + `L${plot.X(Math.PI).toFixed(1)} ${plot.Y(p.h).toFixed(1)}L${plot.X(0).toFixed(1)} ${plot.Y(p.h).toFixed(1)}Z`;
                  return [s('path', { d: region(Math.max), class: 'fl-coral-soft' }), s('path', { d: region(Math.min), class: 'fl-blue-soft' })];
                },
                readout: (p) => { const { up, down } = levelAreas(p.h); return `{coral:y sobre el nivel} ${f3(up)} · {blue:huecos debajo de él} ${f3(down)}`; },
                goal: (p) => { const { up, down } = levelAreas(p.h); return Math.abs(up - down) < 0.012; },
                hint: "El área total bajo el arco es 2 y se extiende sobre un ancho de π.",
                solution: { h: 0.635 },
              },
              explain: r`Los dos coinciden en $h \approx 0.637$, que es $\frac{2}{\pi}$: el área bajo el arco es $\int_0^\pi \sin x\,dx = 2$, repartida en un ancho de $\pi$. Ese es el valor promedio. El rastrillado plano mueve la arena hacia los lados sin cambiar el total, por lo que el nivel plano es siempre el área dividida por el ancho. Observa que el promedio está muy por debajo del pico de 1 y muy por encima de la mitad: el arco es más grueso que un triángulo.`,
            },
            {
              type: 'explain',
              title: "Área entre dos curvas",
              body: r`El área entre una curva superior $f$ y una curva inferior $g$ es
$$\int_a^b \big(f(x) - g(x)\big)\,dx$$
Cada tira delgada tiene altura (arriba - abajo).`,
              widget: {
                kind: 'graph', xmin: -0.4, xmax: 1.4, ymin: -0.2, ymax: 1.3, grid: 0.25, gridY: 0.25, height: 320, axes: XY, equal: true, maxWidth: 480,
                curves: [{ f: (x) => Math.sqrt(Math.max(0, x)), color: 'blue', from: () => 0 }, { f: (x) => x * x, color: 'coral' }],
                extra: ({ plot, s }) => {
                  const pts = [];
                  for (let i = 0; i <= 60; i++) pts.push([i / 60, Math.sqrt(i / 60)]);
                  for (let i = 60; i >= 0; i--) pts.push([i / 60, (i / 60) ** 2]);
                  return [s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: 'fl-violet', opacity: 0.3 })];
                },
                readout: () => r`$\blue{y = \sqrt x}$ (arriba) y $\coral{y = x^2}$ (abajo) se encuentran en $x = 0$ y $x = 1$`,
              },
            },
            {
              type: 'numeric',
              title: "Calcularlo",
              prompt: r`Encuentra el área entre $y = \sqrt{x}$ y $y = x^2$ de 0 a 1. ($\int x^{1/2} dx = \tfrac23 x^{3/2}$) Da una fracción o un decimal.`,
              answer: 1 / 3,
              tol: 0.003,
              wrong: [
                { v: 1, why: r`$\tfrac23 - \tfrac13 = \tfrac13$, no 1.` },
                { v: 2 / 3, tol: 0.003, why: r`Esa es sólo el área bajo $\sqrt x$. Resta el área debajo de $x^2$, que es $\tfrac13$.` },
              ],
              explain: r`$\int_0^1 (\sqrt x - x^2)\,dx = \left[\tfrac23 x^{3/2} - \tfrac13 x^3\right]_0^1 = \tfrac23 - \tfrac13 = \tfrac13$.`,
            },
            {
              type: 'explain',
              title: "Trabajo realizado por una fuerza cambiante.",
              body: r`Cuando una fuerza es constante, el trabajo es $W = Fd$. Cuando la fuerza cambia con la posición, suma $F\,dx$ en pequeños pasos:
$$W = \int_a^b F(x)\,dx$$
Para un resorte, $F = kx$, por lo que estirarlo en $x$ toma $\int_0^x kx'\,dx' = \tfrac12 kx^2$. Esa es la fórmula de energía primaveral del curso Energía.`,
            },
            {
              type: 'numeric',
              title: "Estirar un resorte",
              prompt: "¿Cuánto trabajo se necesita para estirar un resorte (k = 400 N/m) desde 0,1 ma 0,3 m de extensión?",
              hint: r`$W = \int_{0.1}^{0.3} 400x\,dx = \left[200x^2\right]_{0.1}^{0.3}$.`,
              unit: 'J',
              answer: 16,
              wrong: [
                { v: 18, why: r`Ese es el trabajo de 0 a 0,3 m. Resta el trabajo de 0 a 0,1 m (2 J).` },
                { v: 8, why: r`Primero eleva el cuadrado y luego resta: $0.3^2 - 0.1^2 = 0.08$, no $0.2^2$.` },
              ],
              explain: r`$W = \int_{0.1}^{0.3} 400x\,dx = \left[200x^2\right]_{0.1}^{0.3} = 200(0.09 - 0.01) = 16$ J.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Distancia recorrida",
              prompt: r`La velocidad de un automóvil es $v(t) = 3t^2$ m/s. ¿Qué distancia recorre entre $t = 1$ s y $t = 3$ s?`,
              hint: r`La distancia es la integral de la velocidad: una primitiva de $3t^2$ es $t^3$. Calcula $3^3 - 1^3$.`,
              unit: 'm',
              answer: 26,
              wrong: [
                { v: 27, why: r`Eso es de $t = 0$ a $3$. Resta la distancia hasta $t = 1$, que es 1 m.` },
                { v: 24, why: r`$\left[t^3\right]_1^3 = 27 - 1 = 26$.` },
              ],
              explain: r`$\int_1^3 3t^2\,dt = \left[t^3\right]_1^3 = 27 - 1 = 26$ m.`,
            },
          ],
          recap: [
            r`Valor medio: $\frac{1}{b - a}\int_a^b f$.`,
            r`Área entre curvas: $\int (\text{parte superior} - \text{parte inferior})\,dx$.`,
            r`Trabajo realizado por una fuerza cambiante: $\int F\,dx$. Distancia: $\int v\,dt$.`,
          ],
        },
      ],
    },
    {
      title: "Más allá del área",
      summary: "Volúmenes y regiones que continúan para siempre.",
      lessons: [
        {
          id: 'volumes',
          title: "Volúmenes por corte",
          summary: "Pilas de discos delgados",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Un pan rebanado",
              prompt: "Una barra de pan se corta en rebanadas muy finas. ¿Cómo podrías encontrar el volumen del pan a partir de las rebanadas?",
              choices: [
                { t: "Suma (área de cada rebanada) × (grosor)", ok: true },
                { t: "Multiplica el área del corte más grande por la longitud.", why: "Eso es demasiado: la mayoría de las porciones son más pequeñas que la más grande." },
                { t: "Suma las áreas de las rebanadas.", why: "El área por sí sola no tiene espesor. Cada rebanada aporta área × espesor." },
              ],
              explain: r`Cada rebanada delgada es casi un prisma plano con volumen (área) × (espesor). Sumarlos y dejar que el espesor se reduzca da una integral: $V = \int A(x)\,dx$, donde $A(x)$ es el área del corte en la posición $x$.`,
            },
            {
              type: 'interactive',
              title: "Discos",
              body: r`Gire la curva $y = \sqrt{x}$ (de $x = 0$ a $4$) alrededor del eje $x$ para formar un sólido con forma de cuenco. Aproximarlo con discos delgados $n$, cada uno con el radio de la curva en su borde derecho. Utilice suficientes discos para estar dentro del **2%** del volumen real.`,
              widget: {
                kind: 'graph', xmin: -0.3, xmax: 4.6, ymin: -2.5, ymax: 2.5, grid: false, height: 300, axes: { ...XY, xticks: 1, yticks: 1 },
                params: { n: { min: 2, max: 80, step: 1, value: 6, label: "discos", color: 'blue' } },
                extra: ({ plot, p, s }) => {
                  const dx = 4 / p.n, els = [];
                  for (let i = 1; i <= p.n; i++) {
                    const r0 = Math.sqrt(i * dx), x0 = (i - 1) * dx;
                    els.push(s('rect', { x: plot.X(x0), y: plot.Y(r0), width: plot.X(dx) - plot.X(0), height: plot.Y(-r0) - plot.Y(r0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': p.n > 40 ? 0.5 : 1 }));
                    els.push(s('ellipse', { cx: plot.X(i * dx), cy: plot.Y(0), rx: Math.min(6, (plot.X(dx) - plot.X(0)) / 2), ry: plot.Y(-r0) - plot.Y(0), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 1 }));
                  }
                  for (const sg of [1, -1]) els.push(s('path', { d: Array.from({ length: 101 }, (_, k) => `${k ? 'L' : 'M'}${plot.X(k * 0.04).toFixed(1)} ${plot.Y(sg * Math.sqrt(k * 0.04)).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  return els;
                },
                readout: (p) => { const V = diskSum(p.n), ex = 8 * Math.PI; return r`Discos $${p.n}$: $V \approx ${V.toFixed(3)}$ · exacto $8\pi = ${ex.toFixed(3)}$ · error $${(100 * (V - ex) / ex).toFixed(1)}\%$`; },
                goal: (p) => (diskSum(p.n) - 8 * Math.PI) / (8 * Math.PI) < 0.02 + 1e-9,
                hint: "El error aquí es exactamente 1/n del volumen real.",
                solution: { n: 50 },
              },
              explain: r`Cada disco tiene un volumen $\pi r^2 \Delta x$ con $r = \sqrt{x}$, por lo que los discos suman aproximadamente $\sum \pi x\,\Delta x$. En el límite, $V = \int_0^4 \pi x\,dx = \pi \left[\tfrac{x^2}{2}\right]_0^4 = 8\pi \approx 25.13$. Con radios en el borde derecho, esta suma sobrepasa exactamente $\frac1n$, por lo que 50 discos dan el 2%.`,
            },
            {
              type: 'numeric',
              title: "El cono, por fin",
              body: r`Gira la línea $y = \frac{3}{4}x$ de $x = 0$ a $x = 4$ alrededor del eje $x$: obtienes un cono de altura 4 y radio de base 3.`,
              prompt: r`Su volumen es $\int_0^4 \pi \left(\tfrac34 x\right)^2 dx$. ¿Qué es, como múltiplo de $\pi$?`,
              unit: r`$\times\,\pi$`,
              answer: 12,
              wrong: [{ v: 36, why: r`Ese es el cilindro $\pi r^2 h = 36\pi$. El cono es un tercio de él.` }, { v: 3, why: r`$\int_0^4 \frac{9}{16}x^2\,dx = \frac{9}{16} \cdot \frac{64}{3}$.` }],
              hint: r`$\int_0^4 \frac{9}{16} x^2\,dx = \frac{9}{16} \cdot \frac{x^3}{3}\Big|_0^4$.`,
              explain: r`$\pi \cdot \frac{9}{16} \cdot \frac{64}{3} = 12\pi$, exactamente un tercio del cilindro $\pi \cdot 3^2 \cdot 4 = 36\pi$. El misterioso $\frac13$ en $V = \frac13 \pi r^2 h$ proviene de la integración de $x^2$ para obtener $\frac{x^3}{3}$.`,
            },
            {
              type: 'explain',
              title: "Arandelas, conchas y más",
              body: r`La misma idea maneja muchas formas:

- **Arandelas**: si el sólido tiene un agujero en el medio, cada rebanada es un anillo: $A = \pi(R^2 - r^2)$.
- **Conchas**: gira una región alrededor del eje $y$ y córtala en finas capas cilíndricas: $V = \int 2\pi x\,h(x)\,dx$.
- **Cualquier sección transversal**: un sólido cuyos cortes sean cuadrados, triángulos o cualquier otra cosa todavía tiene $V = \int A(x)\,dx$.

Arquímedes utilizó argumentos de corte 2000 años antes del cálculo. La integración los convirtió en rutinarios.`,
            },
            {
              type: 'numeric',
              title: "Una antena parabólica",
              body: r`Gira $y = \sqrt{x}$ de $0$ a $h$ alrededor del eje $x$: un paraboloide, la forma de una antena parabólica. Su volumen es $\int_0^h \pi x\,dx = \frac{\pi h^2}{2}$. El cilindro que lo rodea tiene radio $\sqrt h$ y longitud $h$.`,
              prompt: "¿Qué fracción del cilindro circundante llena el paraboloide?",
              answer: 0.5,
              tol: 0.001,
              wrong: [{ v: 1 / 3, tol: 0.005, why: "Eso es un cono. Un paraboloide sobresale hacia afuera, por lo que tiene más capacidad." }, { v: 2 / 3, tol: 0.005, why: "Esa es una esfera en su cilindro. Calcula πh²/2 dividido por π(√h)²·h." }],
              explain: r`El volumen del cilindro es $\pi (\sqrt h)^2 h = \pi h^2$, por lo que el paraboloide llena exactamente $\frac12$. Arquímedes también lo sabía. Entonces cono: paraboloide: cilindro $= \frac13 : \frac12 : 1$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El servilletero",
              body: r`Taladre un agujero cilíndrico que atraviese el centro de una bola, dejando un anillo de 6 cm de altura. ¡Sorprendentemente, el volumen que queda no depende del tamaño de la pelota! Cortando a la altura $y$, cada rebanada es una arandela con $R^2 = r_\text{bola}^2 - y^2$ y $r^2 = r_\text{bola}^2 - 3^2$, por lo que su área es $\pi(9 - y^2)$.`,
              prompt: r`¿Cuál es el volumen del anillo, $\int_{-3}^{3} \pi (9 - y^2)\,dy$, como múltiplo de $\pi$?`,
              unit: r`$\times\,\pi$`,
              answer: 36,
              wrong: [{ v: 18, why: "Integrar en toda la altura, de −3 a 3." }, { v: 54, why: r`$\int_{-3}^{3}(9 - y^2)\,dy = 54 - 18$.` }],
              hint: r`$\int_{-3}^{3} (9 - y^2)\,dy = \left[9y - \tfrac{y^3}{3}\right]_{-3}^{3}$.`,
              explain: r`$\left[9y - \frac{y^3}{3}\right]_{-3}^{3} = (27 - 9) - (-27 + 9) = 36$, entonces $V = 36\pi \approx 113$ cm³, ya sea que la bola sea una cuenta del tamaño de una canica o del tamaño de la Tierra. El radio de la bola se anula: una bola más grande necesita un agujero más ancho para dejar un anillo de 6 cm, y el anillo se vuelve más delgado a medida que se ensancha. También es el volumen de una bola sólida de 6 cm de diámetro, el caso límite sin ningún agujero.`,
            },
            { /*anim:integrals*/
              type: 'explain',
              kicker: "Explora",
              title: "Anillos de cualquier bola.",
              body: r`A la izquierda, una altura de 6 cm. {amber:anillo de servilleta} cortado de una bola cuyo tamaño cambia constantemente (visto de lado). En el medio, el {amber:rebanada de anillo} en altura $y$, visto desde arriba. A la derecha, el {blue:rebanada de una bola sólida de 6 cm de ancho} a la misma altura.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.0, xmax: 9.0, ymin: -2.45, ymax: 2.1, grid: false, axes: false,
                animate: { param: 't', speed: 1, max: 20 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const R = 3.02 + 2.5 * (1 - Math.cos(p.t / 5)), y = 2.85 * Math.sin(p.t), r = Math.sqrt(R * R - 9), k = 0.25, k2 = 0.24, els = [];
                  const cx = -0.3, X = (x) => plot.X(cx + k * x), Y = (yy) => plot.Y(k * yy), rad = (q) => plot.X(q) - plot.X(0);
                  const T = (x, yy, text) => s('text', { x: plot.X(x), y: plot.Y(yy), 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-2)', text });
                  // side view: the ball outline, then the two halves of the band
                  els.push(s('circle', { cx: X(0), cy: Y(0), r: rad(k * R), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  for (const sg of [1, -1]) {
                    const pts = [`M${X(sg * r).toFixed(1)} ${Y(-3).toFixed(1)}`];
                    for (let i = 0; i <= 40; i++) { const yy = -3 + (6 * i) / 40; pts.push(`L${X(sg * Math.sqrt(R * R - yy * yy)).toFixed(1)} ${Y(yy).toFixed(1)}`); }
                    els.push(s('path', { d: pts.join('') + 'Z', class: 'fl-amber', opacity: 0.6, stroke: 'var(--amber)', 'stroke-width': 2 }));
                  }
                  els.push(s('line', { x1: X(-R - 0.4), x2: X(R + 0.4), y1: Y(y), y2: Y(y), stroke: 'var(--ink)', 'stroke-width': 2 }));
                  // the ring's slice: an annulus
                  const c2 = 4.75, ro = Math.sqrt(R * R - y * y), C = (cxx, q) => `M${plot.X(cxx + k2 * q)} ${plot.Y(0)}a${rad(k2 * q)} ${rad(k2 * q)} 0 1 0 ${-2 * rad(k2 * q)} 0a${rad(k2 * q)} ${rad(k2 * q)} 0 1 0 ${2 * rad(k2 * q)} 0Z`;
                  els.push(s('path', { d: C(c2, ro) + C(c2, r), 'fill-rule': 'evenodd', class: 'fl-amber', opacity: 0.6, stroke: 'var(--amber)', 'stroke-width': 1.5 }));
                  // the ball's slice
                  const c3 = 8.0;
                  els.push(s('circle', { cx: plot.X(c3), cy: plot.Y(0), r: rad(k2 * Math.sqrt(9 - y * y)), class: 'fl-blue', opacity: 0.6, stroke: 'var(--blue)', 'stroke-width': 1.5 }));
                  els.push(T(cx, -2.25, "anillo"), T(c2, -2.25, "rebanada de anillo"), T(c3, -2.25, "rebanada de bola"));
                  return els;
                },
                readout: (p) => { const R = 3.02 + 2.5 * (1 - Math.cos(p.t / 5)), y = 2.85 * Math.sin(p.t); return `radio de la bola ${fix(R, 2)} cm · en $y = ${fix(y, 2)}$ ambos cortes tienen área $\\pi(9 - y^2) = ${fix(Math.PI * (9 - y * y), 2)}$`; },
              },
              after: r`A medida que la bola crece, el corte del anillo se hace más ancho pero más delgado, y los dos efectos se cancelan exactamente: su área es $\pi\big((R^2 - y^2) - (R^2 - 9)\big) = \pi(9 - y^2)$, sin que quede $R$. Cada rebanada coincide con la rebanada de una bola sólida de radio 3, por lo que (según el **principio de Cavalieri**: rebanadas iguales, volúmenes iguales) cada anillo de 6 cm contiene $\frac43\pi \cdot 3^3 = 36\pi$ cm³.`,
            },
          ],
          recap: [
            r`Volumen por corte: $V = \int A(x)\,dx$.`,
            r`Discos: $V = \int \pi\,r(x)^2\,dx$. El $\frac13$ del cono proviene de la integración de $x^2$.`,
            "El volumen del servilletero depende únicamente de su altura.",
          ],
        },
        {
          id: 'improper',
          title: "Áreas infinitas",
          summary: "Cuando el infinito suma algo finito",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿Infinito pero finito?",
              prompt: "¿Puede una región que se extiende eternamente tener un área finita?",
              cols: 2,
              choices: [
                { t: "si", ok: true },
                { t: 'No', why: r`Piensa en $\frac12 + \frac14 + \frac18 + \cdots$: infinitas piezas, en total 1. Una región puede adelgazarse lo suficientemente rápido de la misma manera.` },
              ],
              explain: r`Si la región se adelgaza lo suficientemente rápido, el área adicional sigue reduciéndose y el total se estabiliza, al igual que $\frac12 + \frac14 + \frac18 + \cdots = 1$. Si lo hace depende exactamente de qué tan rápido se adelgaza.`,
            },
            {
              type: 'interactive',
              title: "Dos colas",
              body: r`Compara las áreas bajo $y = \frac{1}{x^2}$ (azul) y $y = \frac1x$ (coral) desde $x = 1$ hasta $x = b$. Las curvas parecen similares, pero sus áreas se comportan de manera muy diferente. Empuje $b$ hasta que el área de coral supere **10**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8, ymin: 0, ymax: 1.25, grid: false, height: 260, axes: { ...XY, xticks: 1, yticks: 0.5 },
                params: { lb: { min: 0, max: 5, step: 0.01, value: 1, label: 'b', color: 'violet', format: (v) => Math.round(10 ** v).toLocaleString() } },
                curves: [{ f: (x) => 1 / (x * x), from: 0.85, color: 'blue', width: 2.5 }, { f: (x) => 1 / x, from: 0.85, color: 'coral', width: 2.5 }],
                extra: ({ plot, p, s }) => {
                  const b = Math.min(8, 10 ** p.lb);
                  let d1 = `M${plot.X(1)} ${plot.Y(0)}`, d2 = d1;
                  for (let i = 0; i <= 80; i++) { const x = 1 + ((b - 1) * i) / 80; d1 += `L${plot.X(x)} ${plot.Y(1 / (x * x))}`; d2 += `L${plot.X(x)} ${plot.Y(1 / x)}`; }
                  d1 += `L${plot.X(b)} ${plot.Y(0)}Z`; d2 += `L${plot.X(b)} ${plot.Y(0)}Z`;
                  return [s('path', { d: d2, class: 'fl-coral', opacity: 0.18 }), s('path', { d: d1, class: 'fl-blue', opacity: 0.3 })];
                },
                readout: (p) => { const b = 10 ** p.lb; return r`Hasta $b = ${Math.round(b).toLocaleString()}$: $\;\blue{\int_1^b \frac{dx}{x^2} = ${(1 - 1 / b).toFixed(4)}}$, $\;\coral{\int_1^b \frac{dx}{x} = ${Math.log(b).toFixed(2)}}$`; },
                goal: (p) => Math.log(10 ** p.lb) > 10,
                hint: r`$\int_1^b \frac{dx}{x} = \ln b$. Necesitas $\ln b > 10$.`,
                solution: { lb: 4.35 },
              },
              explain: r`$\int_1^b \frac{dx}{x^2} = 1 - \frac1b \to 1$: finito, por muy lejos que llegues. Pero $\int_1^b \frac{dx}{x} = \ln b$ crece sin límite, aunque muy lentamente: necesitas que $b > e^{10} \approx 22{,}000$ llegue a 10, y $b \approx 2.7 \times 10^{43}$ para llegar a 100.`,
            },
            {
              type: 'numeric',
              title: "Una integral infinita",
              prompt: r`Encuentra $\displaystyle\int_1^\infty \frac{dx}{x^3}$, es decir, el límite de $\int_1^b \frac{dx}{x^3}$ como $b \to \infty$.`,
              answer: 0.5,
              tol: 0.001,
              wrong: [{ v: 1, why: r`Una antiderivada de $x^{-3}$ es $-\frac{1}{2x^2}$, no $-\frac{1}{x^2}$.` }, { v: 1 / 3, tol: 0.005, why: r`Antiderivada: $\frac{x^{-2}}{-2}$. Evalúe de 1 a ∞.` }],
              hint: r`Utiliza la regla de la potencia inversa: una primitiva de $x^{-3}$ es $-\frac{1}{2x^2}$. Calcula $\int_1^b$ y luego observa qué sucede a medida que $b$ se hace cada vez más grande.`,
              explain: r`$\int_1^b x^{-3}\,dx = \left[-\frac{1}{2x^2}\right]_1^b = \frac12 - \frac{1}{2b^2} \to \frac12$. Las integrales en rangos infinitos, definidas como límites como este, se denominan **integrales impropias**.`,
            },
            {
              type: 'explain',
              title: "La línea divisoria",
              body: r`Para la familia $\frac{1}{x^p}$:

::: key
$\displaystyle\int_1^\infty \frac{dx}{x^p}$ es finito (igual a $\frac{1}{p - 1}$) cuando $p > 1$ e infinito cuando $p \le 1$.
:::

$p = 1$ es el filo de la navaja y coincide con la **serie armónica** $1 + \frac12 + \frac13 + \cdots$, que también diverge. Comparar una suma con una integral como esta es la **prueba integral**, una de las principales herramientas para decidir si series infinitas convergen.`,
            },
            {
              type: 'mcq',
              title: "El cuerno de gabriel",
              body: r`Gire la curva $y = \frac1x$ para $x \ge 1$ alrededor del eje $x$. Obtienes una trompeta infinitamente larga: **el cuerno de Gabriel**. Su volumen es $\pi \int_1^\infty \frac{dx}{x^2} = \pi$, pero su superficie resulta ser infinita.`,
              prompt: "Entonces, ¿podrías llenar la bocina con pintura, pero nunca pintar su superficie interior?",
              choices: [
                { t: "Matemáticamente sí: un volumen finito puede estar encerrado por un área infinita", ok: true },
                { t: "No: eso es una contradicción, entonces los cálculos deben estar equivocados.", why: "Ambos cálculos son correctos. La paradoja surge al imaginar pintura con un espesor fijo." },
                { t: "No: cualquier objeto infinitamente largo tiene un volumen infinito.", why: r`Su volumen es $\pi \int_1^\infty \frac{dx}{x^2} = \pi$, perfectamente finito.` },
              ],
              explain: r`La pintura real tiene un espesor, por lo que necesitarías una cantidad infinita para cubrir la superficie. Pero en la parte inferior del cuerno, el tubo es más delgado que cualquier capa de pintura, por lo que "rellenarlo" no cubre las paredes con una capa de espesor fijo. Matemáticamente no hay contradicción: el volumen y el área son medidas diferentes. Evangelista Torricelli descubrió esto en 1643, y sus contemporáneos lo encontraron profundamente inquietante.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Área finita, infinitamente alta",
              prompt: r`La curva $y = \frac{1}{\sqrt x}$ se dispara hasta el infinito como $x \to 0$. Encuentra el área debajo de $0$ a $1$: $\displaystyle\int_0^1 \frac{dx}{\sqrt x}$.`,
              answer: 2,
              wrong: [{ v: 0.5, why: r`Una antiderivada de $x^{-1/2}$ es $2\sqrt{x}$, no $\frac12\sqrt x$.` }, { v: 1, why: r`Antiderivada: $\frac{x^{1/2}}{1/2} = 2\sqrt x$. Valorar de 0 a 1.` }],
              hint: r`Una antiderivada de $x^{-1/2}$ es $2x^{1/2}$.`,
              explain: r`$\int_a^1 x^{-1/2}\,dx = \left[2\sqrt x\right]_a^1 = 2 - 2\sqrt a \to 2$ como $a \to 0$. La región es infinitamente alta pero lo suficientemente delgada cerca de la pared como para tener un área 2. Las integrales impropias pueden ser infinitas en cualquier dirección: una cola larga o una punta alta.`,
            },
          ],
          recap: [
            "Las integrales impropias son límites: del límite superior que va a ∞, o de un límite que se acerca a un pico.",
            r`$\int_1^\infty x^{-p}\,dx$ es finito exactamente cuando $p > 1$.`,
            "El cuerno de Gabriel: volumen finito, superficie infinita.",
          ],
        },
      ],
    },
  ],
};
