import { fix } from '../lib/svg.js';
import { label, poly, seg, sideLabel, dot } from '../lib/draw.js';

const r = String.raw;
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;

// ---------- algebra tiles ----------
// groups: [['x', 3], ['1', 2], ['-x', 1], ['-1', 4], ['x2', 1]] drawn left to right from (x0, y0) (bottom-left)
const XLEN = 2.4, UNIT = 0.62;
function tiles({ plot, s }, groups, x0, y0, { plus = true } = {}) {
  const els = [];
  let x = x0;
  groups.forEach(([kind, n], gi) => {
    if (gi > 0 && plus) {
      els.push(s('text', { x: plot.X(x + 0.25), y: plot.Y(y0 + 0.9), 'text-anchor': 'middle', class: 'lbl halo-text', style: FS(22), text: '+' }));
      x += 0.6;
    }
    const neg = kind.startsWith('-');
    const base = kind.replace('-', '');
    const cls = neg ? 'fl-coral' : base === 'x' ? 'fl-blue' : base === 'x2' ? 'fl-violet' : 'fl-amber';
    for (let k = 0; k < n; k++) {
      const w = base === 'x2' ? XLEN : UNIT, hgt = base === '1' ? UNIT : XLEN;
      els.push(s('rect', { x: plot.X(x), y: plot.Y(y0 + hgt), width: plot.X(x + w) - plot.X(x), height: plot.Y(y0) - plot.Y(y0 + hgt), rx: 4, class: cls, stroke: 'var(--card)', 'stroke-width': 2 }));
      x += w + 0.12;
    }
    x += 0.1;
  });
  return { els, x };
}

// ---------- matchstick squares ----------
function matchRow({ plot, s }, n, x0 = 0.5, y0 = 1) {
  const els = [];
  const stick = (xa, ya, xb, yb) => {
    els.push(s('line', { x1: plot.X(xa), y1: plot.Y(ya), x2: plot.X(xb), y2: plot.Y(yb), stroke: 'var(--amber)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
    els.push(s('circle', { cx: plot.X(xb), cy: plot.Y(yb), r: 4.5, class: 'fl-coral' }));
  };
  for (let i = 0; i <= n; i++) stick(x0 + i, y0 + 0.08, x0 + i, y0 + 0.92);
  for (let i = 0; i < n; i++) { stick(x0 + i + 0.08, y0, x0 + i + 0.92, y0); stick(x0 + i + 0.08, y0 + 1, x0 + i + 0.92, y0 + 1); }
  return els;
}

// ---------- (x + a)(x + b) area model ----------
function areaUnder({ plot, p, s }, X) {
  const R = (x0, y0, w, hh, cls) => s('rect', { x: plot.X(x0), y: plot.Y(y0 + hh), width: plot.X(x0 + w) - plot.X(x0), height: plot.Y(y0) - plot.Y(y0 + hh), class: cls, opacity: 0.4, stroke: 'var(--card)', 'stroke-width': 3 });
  return [R(0, p.a, X, X, 'fl-violet'), R(X, p.a, p.b, X, 'fl-coral'), R(0, 0, X, p.a, 'fl-blue'), R(X, 0, p.b, p.a, 'fl-amber')];
}
function areaLabels({ plot, p, s }, X) {
  const T = (x, y, t, col) => s('text', { x: plot.X(x), y: plot.Y(y) + 6, 'text-anchor': 'middle', class: 'lbl halo-text', style: `${col ? `fill:var(--${col});` : ''}${FS(17)}`, text: t });
  return [
    T(X / 2, p.a + X / 2, 'x²'), T(X + p.b / 2, p.a + X / 2, `${p.b}x`), T(X / 2, p.a / 2, `${p.a}x`), T(X + p.b / 2, p.a / 2, `${p.a * p.b}`),
    T(X / 2, -0.75, 'x', 'violet'), T(X + p.b / 2, -0.75, `${p.b}`, 'coral'),
    s('text', { x: plot.X(-0.35), y: plot.Y(p.a + X / 2) + 6, 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--violet);${FS(17)}`, text: 'x' }),
    s('text', { x: plot.X(-0.35), y: plot.Y(p.a / 2) + 6, 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--blue);${FS(17)}`, text: `${p.a}` }),
  ];
}

// ---------- think-of-a-number chains ----------
function chain({ plot, s }, steps, ops) {
  const els = [];
  const gap = 10 / steps.length;
  steps.forEach(([v, alg, good], i) => {
    const x = gap / 2 + i * gap;
    els.push(s('text', { x: plot.X(x), y: plot.Y(1.35), 'text-anchor': 'middle', class: 'lbl', style: `${good ? 'fill:var(--success);' : ''}${FS(22)}`, text: v }));
    els.push(s('text', { x: plot.X(x), y: plot.Y(0.45), 'text-anchor': 'middle', class: 'lbl-math', style: `fill:var(--violet);${FS(16)}`, text: alg }));
    if (i < ops.length) els.push(s('text', { x: plot.X(x + gap / 2), y: plot.Y(1.95), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-3);${FS(13)}`, text: ops[i] }));
  });
  return els;
}

// ---------- bracket placements for 3 + 5 × 6 − 2 ----------
const BRACKETS = [
  ['3 + 5 × 6 − 2', 31, '3 + 30 − 2'],
  ['(3 + 5) × 6 − 2', 46, '8 × 6 − 2 = 48 − 2'],
  ['3 + 5 × (6 − 2)', 23, '3 + 5 × 4 = 3 + 20'],
  ['(3 + 5) × (6 − 2)', 32, '8 × 4'],
  ['3 + (5 × 6 − 2)', 31, '3 + 28'],
  ['(3 + 5 × 6) − 2', 31, '33 − 2'],
];

// ---------- identities to test ----------
const CLAIMS = [
  { name: "(x + 1)² frente a x² + 1", L: (x) => (x + 1) ** 2, R: (x) => x * x + 1, id: false },
  { name: "2(x + 3) frente a 2x + 6", L: (x) => 2 * (x + 3), R: (x) => 2 * x + 6, id: true },
  { name: "(x + 2)(x − 2) frente a x² − 4", L: (x) => (x + 2) * (x - 2), R: (x) => x * x - 4, id: true },
  { name: "(2x)² frente a 2x²", L: (x) => (2 * x) ** 2, R: (x) => 2 * x * x, id: false },
];

export default {
  id: 'algebra',
  subject: 'math',
  title: "Fundamentos de álgebra",
  level: "Básico",
  cover: 'algebra',
  tagline: "Expresiones con letras, orden de las operaciones, términos semejantes, paréntesis, patrones y demostraciones.",
  description: r`El álgebra es aritmética con los números en blanco. Aprenda el orden de las operaciones, escriba expresiones con letras, recopile términos semejantes con fichas de álgebra, expanda los corchetes con imágenes de áreas, convierta patrones de cerillas en fórmulas y use el álgebra para explicar por qué los trucos numéricos siempre funcionan.`,
  prereq: "Razones y porcentajes",
  chapters: [
    {
      title: "El lenguaje del álgebra",
      summary: "Reglas para leer y escribir expresiones.",
      lessons: [
        {
          id: 'order',
          title: "Orden de operaciones",
          summary: "¿Qué suma viene primero?",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "El orden acordado",
              body: r`Para elaborar una expresión:
1. **Soportes** primero (el más interno primero).
2. **Poderes** (y raíces), como $3^2$.
3. **Multiplicación y división**, de izquierda a derecha.
4. **Suma y resta**, de izquierda a derecha.

Mucha gente recuerda esto como **BIDMAS** o **PEMDAS**. Cuidado con una trampa: la multiplicación **no** viene antes que la división. Tienen el mismo rango y se hacen en el orden en que aparecen, de izquierda a derecha. Lo mismo ocurre con la suma y la resta.

$$20 - 6 \div 2 \times 3 = 20 - 3 \times 3 = 20 - 9 = 11$$`,
            },
            {
              type: 'mcq',
              title: "¿Dos respuestas?",
              prompt: r`¿Qué es $2 + 3 \times 4$?`,
              choices: [
                { t: '14', ok: true },
                { t: '20', why: "Eso suma primero: (2 + 3) × 4. Por convención, la multiplicación se realiza antes de la suma." },
                { t: '24', why: "No hay forma de combinar estos números para obtener 24 con uno + y uno x." },
              ],
              explain: r`La multiplicación viene antes que la suma: $3 \times 4 = 12$, luego $2 + 12 = 14$. Leer estrictamente de izquierda a derecha daría 20. Ambas son razonables, por lo que los matemáticos acordaron una **convención** para que cada expresión tenga exactamente un significado.`,
            },
            {
              type: 'numeric',
              title: "De izquierda a derecha",
              prompt: r`¿Qué es $18 \div 3 \times 2$?`,
              answer: 12,
              wrong: [{ v: 3, why: "Eso hace la multiplicación primero: 18 ÷ (3 × 2). La multiplicación y la división tienen el mismo rango, así que ve de izquierda a derecha." }],
              explain: r`De izquierda a derecha: $18 \div 3 = 6$, luego $6 \times 2 = 12$. Si el autor se refería a $18 \div (3 \times 2) = 3$, deberían haber escrito los corchetes.`,
            },
            {
              type: 'interactive',
              title: "Hacer 32",
              prompt: r`Los corchetes anulan el orden habitual. Elige dónde colocar los corchetes en $3 + 5 \times 6 - 2$ para que sea igual a **32**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 3, grid: false, axes: false, height: 150,
                params: { b: { min: 0, max: 5, step: 1, value: 0, label: "paréntesis", color: 'violet', format: (v) => BRACKETS[v][0] } },
                extra: ({ plot, p, s }) => [
                  s('text', { x: plot.X(5), y: plot.Y(1.9), 'text-anchor': 'middle', class: 'lbl-math halo-text', style: FS(34), text: BRACKETS[p.b][0] }),
                  s('text', { x: plot.X(5), y: plot.Y(0.7), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(18)}`, text: `= ${BRACKETS[p.b][2]} = ${BRACKETS[p.b][1]}` }),
                ],
                readout: (p) => (BRACKETS[p.b][1] === 32 ? "Eso hace **32**." : `Eso hace **${BRACKETS[p.b][1]}**, no 32.`),
                goal: (p) => BRACKETS[p.b][1] === 32,
                solution: { b: 3 },
                hint: "32 = 8 × 4. ¿Qué partes de la expresión forman 8 y 4?",
              },
              explain: r`$(3 + 5) \times (6 - 2) = 8 \times 4 = 32$. Sin corchetes la expresión es $3 + 30 - 2 = 31$. Tenga en cuenta que varias ubicaciones no cambian nada: los paréntesis alrededor de un producto, como $3 + (5 \times 6 - 2)$, simplemente repiten lo que ya dicen las reglas.`,
            },
            {
              type: 'numeric',
              title: "Los poderes llegan temprano",
              prompt: r`¿Qué es $2 \times 3^2$?`,
              answer: 18,
              wrong: [{ v: 36, why: "Eso eleva al cuadrado 6 = 2 × 3. La potencia se aplica solo al 3, y las potencias vienen antes de la multiplicación." }, { v: 12, why: "La potencia significa 3 × 3, no 3 × 2." }],
              explain: r`Primero los poderes: $3^2 = 9$, luego $2 \times 9 = 18$. Para elevar al cuadrado todo el producto escribirías $(2 \times 3)^2 = 36$.`,
            },
            {
              type: 'mcq',
              title: "Un signo menos y un cuadrado.",
              prompt: r`¿Qué es $-3^2$?`,
              choices: [
                { t: r`$-9$`, ok: true },
                { t: r`$9$`, why: r`Ese es $(-3)^2$. Sin paréntesis, la potencia se aplica sólo al 3, y el signo menos se aplica después.` },
                { t: r`$-6$`, why: r`Elevar al cuadrado significa multiplicar por sí mismo, no duplicarlo.` },
              ],
              hint: r`Los poderes vienen antes que casi todo, incluido un signo menos escrito al frente. Así que primero eleva el 3 al cuadrado y luego aplica el menos.`,
              explain: r`El poder se une más estrechamente que el signo menos: $-3^2 = -(3^2) = -9$. No todas las calculadoras y hojas de cálculo coinciden en esto (¡algunas hojas de cálculo dan 9!), lo cual es una buena razón para escribir corchetes siempre que haya alguna duda.`,
            },
            {
              type: 'numeric',
              title: "La barra de fracción es un corchete.",
              prompt: r`¿Qué es $\dfrac{12 + 8}{2 \times 5}$?`,
              answer: 2,
              wrong: [{ v: 30, why: r`Ese es el $12 + 8 \div 2 \times 5$ sin los corchetes ocultos. La barra de fracciones agrupa toda la parte superior y toda la parte inferior.` }, { v: 50, why: r`Ese es $(12 + 8) \div 2 \times 5$. El $2 \times 5$ inferior es un grupo: divídalo por 10.` }],
              explain: r`Una barra de fracción actúa como corchetes alrededor de la parte superior e inferior: $(12 + 8) \div (2 \times 5) = 20 \div 10 = 2$. Al escribir esto en una calculadora en una línea, usted mismo debe agregar esos corchetes.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El rompecabezas viral",
              prompt: r`La expresión $8 \div 2(2 + 2)$ se vuelve viral regularmente y la gente se divide entre las respuestas 16 y 1. ¿Cuál es la mejor conclusión?`,
              choices: [
                { t: "Está escrito de manera ambigua: un escritor claro usaría corchetes para mostrar a qué se refiere.", ok: true },
                { t: "La respuesta es definitivamente 1, porque el soporte está unido al 2", why: "Algunas personas (y algunos libros de texto) tratan \"2(2 + 2)\" como un bloque, pero otras no. Ninguna lectura es universal." },
                { t: "La respuesta es definitivamente 16, y cualquiera que diga 1 no sabe hacer aritmética.", why: "Estrictamente de izquierda a derecha da 16, pero muchos matemáticos cuidadosos leen 2(2 + 2) como un solo término. El verdadero problema es la notación." },
              ],
              explain: r`Leer estrictamente según las reglas da $8 \div 2 \times 4 = 16$. Pero escribir un número justo al lado de un paréntesis a menudo indica un bloque, lo que da $8 \div 8 = 1$. Los verdaderos matemáticos evitan el problema: escriben $\frac{8}{2}(2 + 2)$ o $\frac{8}{2(2 + 2)}$. El orden de las operaciones es una convención para la comunicación y una buena comunicación no deja dudas.`,
            },
          ],
          recap: [
            "Paréntesis, luego potencias, luego × y ÷ (de izquierda a derecha), luego + y − (de izquierda a derecha).",
            "La multiplicación y la división tienen igual rango; también lo hacen la suma y la resta.",
            "Una barra de fracción agrupa su parte superior e inferior; en caso de duda, agregue corchetes.",
          ],
        },
        {
          id: 'letters',
          title: "Letras para números",
          summary: "Variables y expresiones",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Un número dejado en blanco",
              body: r`En álgebra, una letra representa un número que aún no conocemos o **cualquier** número. Una **expresión** combina letras y números con operaciones, como $3n + 2$.

El álgebra tiene algunas abreviaturas:
- $3n$ significa $3 \times n$ (el signo de multiplicación se omite).
- $n^2$ significa $n \times n$ y $\frac{n}{2}$ significa $n \div 2$.
- $ab$ significa $a \times b$.

Una expresión no tiene signo igual. $3n + 2$ es una receta para un número; $3n + 2 = 17$ es una **ecuación**, una afirmación que podría ser cierta para algunos valores de $n$.`,
            },
            {
              type: 'mcq',
              title: "Palabras a símbolos",
              prompt: r`¿Qué expresión significa "5 menos que el doble de un número $n$"?`,
              choices: [
                { t: r`$2n - 5$`, ok: true },
                { t: r`$5 - 2n$`, why: "\"5 menos que X\" significa X − 5: comienza con el doble del número y resta 5." },
                { t: r`$2(n - 5)$`, why: "Eso resta 5 primero y luego se duplica: dos veces (el número menos 5)." },
                { t: r`$2n + 5$`, why: "\"Menos que\" significa restar." },
              ],
              explain: r`"El doble de un número" es $2n$, y "5 menos que", es $2n - 5$. Observa el orden: "5 menos que 20" es $20 - 5$, por lo que el 5 es lo que se resta.`,
            },
            {
              type: 'interactive',
              title: "Un rectángulo, muchos tamaños",
              prompt: r`Un rectángulo tiene $w$ de ancho y 3 unidades más largo que su ancho. Su perímetro es $4w + 6$ y su área es $w(w + 3)$. Cambia $w$ hasta que el área sea **40**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.6, xmax: 13, ymin: -1, ymax: 9, grid: 1, axes: false, maxWidth: 520,
                params: { w: { min: 1, max: 8, step: 1, value: 2, label: '$w$', color: 'blue' } },
                under: ({ plot, p, s }) => [s('rect', { x: plot.X(0), y: plot.Y(p.w), width: plot.X(p.w + 3) - plot.X(0), height: plot.Y(0) - plot.Y(p.w), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3 })],
                extra: ({ plot, p, s }) => [
                  s('text', { x: plot.X((p.w + 3) / 2), y: plot.Y(0) + 24, 'text-anchor': 'middle', class: 'lbl halo-text', style: FS(16), text: `w + 3 = ${p.w + 3}` }),
                  s('text', { x: plot.X(p.w + 3) + 10, y: plot.Y(p.w / 2) + 5, class: 'lbl halo-text', style: FS(16), text: `w = ${p.w}` }),
                ],
                readout: (p) => r`perímetro $4w + 6 = ${4 * p.w + 6}$ · área $w(w + 3) = ${p.w * (p.w + 3)}$`,
                goal: (p) => p.w * (p.w + 3) === 40,
                solution: { w: 5 },
                hint: "Prueba con algunos anchos: el área crece rápidamente.",
              },
              explain: r`Con $w = 5$, el rectángulo es $5 \times 8$ y el área es $5(5 + 3) = 40$. Poner un número en lugar de una letra se llama **sustitución**. Las mismas dos expresiones describen cada rectángulo de esta forma, que es el poder de las letras.`,
            },
            {
              type: 'numeric',
              title: "Sustitución con negativos",
              prompt: r`Encuentra el valor de $a^2 - 2ab + b$ cuando $a = 3$ y $b = -2$.`,
              answer: 19,
              wrong: [{ v: -5, why: r`Consulta el término medio: $-2ab = -2 \times 3 \times (-2) = +12$. Dos negativos hacen un positivo.` }, { v: 23, why: r`El último término es $+b$, que aquí es $-2$.` }],
              hint: "Coloque corchetes alrededor de cada valor antes de sustituir: a² − 2(3)(−2) + (−2).",
              explain: r`$3^2 - 2(3)(-2) + (-2) = 9 + 12 - 2 = 19$. Escribir cada valor sustituido entre paréntesis es el hábito más seguro, especialmente para números negativos.`,
            },
            {
              type: 'mcq',
              title: "Taquigrafía",
              prompt: r`¿Qué expresión es igual a $n + n + n$?`,
              choices: [
                { t: r`$3n$`, ok: true },
                { t: r`$n^3$`, why: r`$n^3$ es $n \times n \times n$. Sumar tres copias es multiplicar por 3.` },
                { t: r`$n + 3$`, why: "Eso suma 3 an una vez. Tres copias de n son 3 veces n." },
              ],
              explain: r`Tres lotes de $n$ son $3n$. Para $n = 5$: $5 + 5 + 5 = 15 = 3 \times 5$, mientras que $n^3 = 125$. La suma repetida da como resultado la multiplicación; la multiplicación repetida da poderes.`,
            },
            {
              type: 'numeric',
              title: "Una membresía de gimnasio",
              prompt: r`Un gimnasio cobra una tarifa de inscripción de \$20 más \$15 por mes, por lo que el costo después de $m$ meses es $20 + 15m$ dólares. ¿Cuál es el costo total después de 8 meses?`,
              unit: "dolares",
              answer: 140,
              wrong: [{ v: 280, why: r`Ese es $(20 + 15) \times 8$. Sólo la cuota mensual se multiplica por los meses: $20 + 15 \times 8$.` }, { v: 120, why: "No olvide la tarifa única de inscripción de \\$20." }],
              explain: r`$20 + 15 \times 8 = 20 + 120 = 140$ dólares. El orden de las operaciones está integrado en la fórmula: la multiplicación ocurre primero, por lo que la tarifa de inscripción se paga solo una vez.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Horas y minutos",
              prompt: r`El número de segundos en horas $h$ y minutos $m$ es $3600h + 60m$. ¿Cuántos segundos hay en 2 horas y 15 minutos?`,
              unit: 's',
              answer: 8100,
              wrong: [{ v: 7215, why: "Convierte también los minutos a segundos: cada minuto son 60 segundos." }, { v: 4502, why: r`$3600h$ significa $3600 \times 2$, no $3600 + 2$.` }],
              explain: r`$3600 \times 2 + 60 \times 15 = 7200 + 900 = 8100$ s. Escribir primero la expresión general y luego sustituirla funciona para cualquier momento y es fácil de comprobar: 1 hora y 0 minutos da 3600 ✓.`,
            },
          ],
          recap: [
            "Una letra representa un número desconocido o cualquier número; 3n significa 3 × n.",
            "Una expresión es una receta; una ecuación es una afirmación con un signo igual.",
            "Sustituya los valores entre paréntesis y luego siga el orden de las operaciones.",
          ],
        },
      ],
    },
    {
      title: "Simplificando",
      summary: "Recaudación, ampliación y factorización.",
      lessons: [
        {
          id: 'terms',
          title: "Términos semejantes",
          summary: "Coleccionar con fichas de álgebra",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Fichas de álgebra",
              body: r`Imagina $x$ como una barra {blue:long} cuya longitud es $x$ (no lo sabemos), y $1$ como un pequeño cuadrado {amber:unit}. Aquí están $3x + 2$ y $x + 4$ uno al lado del otro. Cambia el valor oculto de $x$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 15, ymin: -0.4, ymax: 4.2, grid: false, axes: false, height: 230,
                params: { x: { min: 1, max: 3.5, step: 0.5, value: 2.4, label: "longitud de $x$", color: 'blue', format: (v) => fix(v, 1) } },
                extra: (ctx) => {
                  const XL = ctx.p.x;
                  const draw = (groups, x0) => {
                    const els = [];
                    let x = x0;
                    for (const [kind, n] of groups) {
                      for (let k = 0; k < n; k++) {
                        const hgt = kind === 'x' ? XL : UNIT;
                        els.push(ctx.s('rect', { x: ctx.plot.X(x), y: ctx.plot.Y(hgt), width: ctx.plot.X(x + UNIT) - ctx.plot.X(x), height: ctx.plot.Y(0) - ctx.plot.Y(hgt), rx: 4, class: kind === 'x' ? 'fl-blue' : 'fl-amber', stroke: 'var(--card)', 'stroke-width': 2 }));
                        x += UNIT + 0.12;
                      }
                      x += 0.3;
                    }
                    return { els, x };
                  };
                  const a = draw([['x', 3], ['1', 2]], 0.4), b = draw([['x', 1], ['1', 4]], a.x + 1.4);
                  return [...a.els, ctx.s('text', { x: ctx.plot.X(a.x + 0.5), y: ctx.plot.Y(0.5), 'text-anchor': 'middle', class: 'lbl', style: FS(24), text: '+' }), ...b.els];
                },
                readout: (p) => r`$3x + 2 = ${fix(3 * p.x + 2, 1)}$ · $x + 4 = ${fix(p.x + 4, 1)}$ · juntos $4x + 6 = ${fix(4 * p.x + 6, 1)}$`,
              },
              after: r`Las barras se combinan con barras y las unidades con unidades: juntas hay **4 barras y 6 unidades**, por lo que $3x + 2 + x + 4 = 4x + 6$ sea cual sea la longitud de $x$. Una barra y una unidad nunca pueden fusionarse en un mosaico, porque sus tamaños son diferentes (a menos que conozcas $x$).`,
            },
            {
              type: 'explain',
              title: "Términos semejantes",
              body: r`Un **término** es un número multiplicado por una parte de una letra, como $3x$, $-5y$, $7$ o $2x^2$. Los términos son **términos similares** cuando tienen exactamente la misma parte de letra:
- $3x$ y $-x$ son términos semejantes: se combinan para formar $2x$.
- $3x$ y $3y$ no son: letras diferentes.
- $x$ y $x^2$ no lo son: una barra y un cuadrado grande tienen formas diferentes.

**Simplificar** significa recolectar términos semejantes: suma los números al frente (los **coeficientes**) y mantén la parte de las letras igual.`,
            },
            {
              type: 'interactive',
              title: "Recoge las fichas",
              prompt: r`Simplifica $2x + 5 + 3x - 1$: elige cuántas {blue:$x$-bars} y {amber:units} necesitas. (La unidad {coral:coral} es $-1$: cancela una unidad positiva).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 15, ymin: -0.4, ymax: 6.8, grid: false, axes: false, height: 300,
                params: {
                  a: { min: 0, max: 8, step: 1, value: 1, label: "Barras $x$", color: 'blue' },
                  b: { min: 0, max: 8, step: 1, value: 1, label: "unidades", color: 'amber' },
                },
                extra: (ctx) => {
                  const top = tiles(ctx, [['x', 2], ['1', 5], ['x', 3], ['-1', 1]], 0.3, 3.6);
                  const bot = tiles(ctx, [['x', ctx.p.a], ['1', ctx.p.b]], 0.3, 0.2, { plus: ctx.p.a > 0 && ctx.p.b > 0 });
                  return [...top.els, ...bot.els,
                    ctx.s('text', { x: ctx.plot.X(14.8), y: ctx.plot.Y(4.4), 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(14)}`, text: "dado" }),
                    ctx.s('text', { x: ctx.plot.X(14.8), y: ctx.plot.Y(1), 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(14)}`, text: "tuyo" })];
                },
                readout: (p) => r`tuyo: $${p.a ? (p.a === 1 ? '' : p.a) + 'x' : ''}${p.a && p.b ? ' + ' : ''}${p.b || !p.a ? p.b : ''}$ · en $x = 10$: dado $= 54$, tuyo $= ${10 * p.a + p.b}$`,
                goal: (p) => p.a === 5 && p.b === 4,
                solution: { a: 5, b: 4 },
                hint: "Cuenta las barras: 2 + 3. Luego las unidades: 5 positivas y una negativa.",
              },
              explain: r`$2x + 3x = 5x$ y $5 - 1 = 4$, entonces $2x + 5 + 3x - 1 = 5x + 4$. La ficha negativa cancela una unidad positiva (un "par cero"). Comprobando con un valor, $x = 10$: $20 + 5 + 30 - 1 = 54 = 5(10) + 4$ ✓.`,
            },
            {
              type: 'mcq',
              title: "Dos letras",
              prompt: r`Simplifica $5a + 3b - 2a + b$.`,
              choices: [
                { t: r`$3a + 4b$`, ok: true },
                { t: r`$7a + 4b$`, why: r`Al $2a$ se le resta: $5a - 2a = 3a$.` },
                { t: r`$3a + 3b$`, why: r`Un $b$ solitario significa $1b$: $3b + b = 4b$.` },
                { t: r`$7ab$`, why: r`Los términos $a$ y $b$ son diferentes: no pueden fusionarse en un solo término.` },
              ],
              explain: r`Agrupe los términos similares: $(5a - 2a) + (3b + b) = 3a + 4b$. El signo de un término viaja con él, por lo que "$- 2a$" sigue siendo una resta cuando lo mueves al lado de $5a$.`,
            },
            {
              type: 'multi',
              title: "¿Se puede simplificar?",
              prompt: "¿Cuál de estos se puede simplificar (escribir con menos términos)?",
              choices: [
                { t: r`$4x + 2x$`, ok: true },
                { t: r`$7y - 7y$`, ok: true },
                { t: r`$3x + 2y$`, why: "Letras diferentes: son términos diferentes." },
                { t: r`$x^2 + x$`, why: r`$x^2$ y $x$ son partes de letras diferentes, como un mosaico cuadrado y una barra.` },
                { t: r`$5ab + 2ba$`, ok: true },
              ],
              explain: r`$4x + 2x = 6x$, $7y - 7y = 0$ y $5ab + 2ba = 7ab$, porque $ba = ab$ (el orden no importa en la multiplicación). Pero $3x + 2y$ y $x^2 + x$ ya son tan simples como parecen.`,
            },
            {
              type: 'mcq',
              title: "Plazas y bares",
              prompt: r`Simplifica $x^2 + 3x + 2x^2 - x$.`,
              choices: [
                { t: r`$3x^2 + 2x$`, ok: true },
                { t: r`$5x^2$`, why: r`Los términos $x^2$ y $x$ son diferentes: no se pueden sumar.` },
                { t: r`$3x^4 + 2x$`, why: r`Sumar $x^2 + 2x^2$ suma los coeficientes, no las potencias: $3x^2$.` },
                { t: r`$2x^2 + 4x$`, why: r`Los términos $x^2$: $1 + 2 = 3$. Los términos $x$: $3 - 1 = 2$.` },
              ],
              explain: r`$x^2 + 2x^2 = 3x^2$ (un mosaico cuadrado grande y dos más) y $3x - x = 2x$. Un error común es sumar potencias al sumar términos: las potencias se suman cuando **multiplicas**, como en $x^2 \cdot x^3 = x^5$, nunca cuando sumas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Alrededor de un triangulo",
              widget: {
                kind: 'figure', h: 250, label: "Triángulo con lados x + 3, 2x − 1 y 3x", maxWidth: 460,
                draw: () => {
                  const A = [130, 215], B = [470, 215], T = [250, 40];
                  return [poly([A, B, T], { fill: 'blue' }), sideLabel(A, B, '3x', { off: -24, size: 18, color: 'ink' }), sideLabel(B, T, '2x − 1', { off: -34, size: 18, color: 'ink' }), sideLabel(T, A, 'x + 3', { off: -34, size: 18, color: 'ink' })];
                },
              },
              prompt: r`Un triángulo tiene lados $x + 3$, $2x - 1$ y $3x$. Cuando su perímetro se simplifica a la forma $ax + b$, ¿cuál es $a + b$?`,
              hint: r`El perímetro son los tres lados sumados. Recopile los términos $x$ y luego los números simples.`,
              answer: 8,
              wrong: [{ v: 6, why: r`Eso es solo $a$. Los números $3 - 1$ también dan $b = 2$.` }, { v: 10, why: r`Al $-1$ se le resta: $b = 3 - 1 = 2$.` }],
              explain: r`$(x + 3) + (2x - 1) + 3x = 6x + 2$, entonces $a = 6$, $b = 2$ y $a + b = 8$. Buen control: cuando $x = 1$, el perímetro es $4 + 1 + 3 = 8 = a + b$. Sustituir 1 por $x$ siempre da la suma de los coeficientes.`,
            },
          ],
          recap: [
            "Los términos semejantes tienen la misma parte de letras; sumar sus coeficientes.",
            "A diferencia de los términos (x e y, x y x²), permanecen separados.",
            "El signo de un término viaja con él cuando lo reorganizas.",
          ],
        },
        {
          id: 'distributive',
          title: "La ley distributiva",
          summary: "Expandiendo y factorizando",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un rectángulo, dos partes",
              body: r`Un rectángulo $a$ de alto y $b + c$ de ancho se puede dividir en dos rectángulos. Cuenta los cuadrados en ambos sentidos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 12.5, ymin: -1.4, ymax: 6.5, grid: 1, axes: false, maxWidth: 540,
                params: {
                  a: { min: 1, max: 6, step: 1, value: 3, label: '$a$', color: 'violet' },
                  b: { min: 1, max: 6, step: 1, value: 4, label: '$b$', color: 'blue' },
                  c: { min: 1, max: 6, step: 1, value: 2, label: '$c$', color: 'coral' },
                },
                under: ({ plot, p, s }) => [
                  s('rect', { x: plot.X(0), y: plot.Y(p.a), width: plot.X(p.b) - plot.X(0), height: plot.Y(0) - plot.Y(p.a), class: 'fl-blue', opacity: 0.35 }),
                  s('rect', { x: plot.X(p.b), y: plot.Y(p.a), width: plot.X(p.b + p.c) - plot.X(p.b), height: plot.Y(0) - plot.Y(p.a), class: 'fl-coral', opacity: 0.35 }),
                ],
                extra: ({ plot, p, s }) => [
                  s('rect', { x: plot.X(0), y: plot.Y(p.a), width: plot.X(p.b + p.c) - plot.X(0), height: plot.Y(0) - plot.Y(p.a), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }),
                  s('line', { x1: plot.X(p.b), x2: plot.X(p.b), y1: plot.Y(0), y2: plot.Y(p.a), stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                  s('text', { x: plot.X(p.b / 2), y: plot.Y(0) + 22, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--blue);${FS(16)}`, text: `b = ${p.b}` }),
                  s('text', { x: plot.X(p.b + p.c / 2), y: plot.Y(0) + 22, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--coral);${FS(16)}`, text: `c = ${p.c}` }),
                  s('text', { x: plot.X(p.b + p.c) + 8, y: plot.Y(p.a / 2) + 5, class: 'lbl halo-text', style: `fill:var(--violet);${FS(16)}`, text: `a = ${p.a}` }),
                ],
                readout: (p) => r`$a(b + c) = ${p.a} \times ${p.b + p.c} = ${p.a * (p.b + p.c)}$ · $ab + ac = ${p.a * p.b} + ${p.a * p.c} = ${p.a * p.b + p.a * p.c}$`,
              },
              after: r`Siempre iguales: todo el rectángulo son las dos partes juntas. Esa es la **ley distributiva**:
$$a(b + c) = ab + ac$$
El multiplicador fuera del paréntesis multiplica **cada** término dentro. Usarlo para eliminar corchetes se llama **expandir**.`,
            },
            {
              type: 'numeric',
              title: "Aritmética mental",
              prompt: r`Usa $7 \times 98 = 7 \times (100 - 2)$ para calcular $7 \times 98$ en tu cabeza.`,
              answer: 686,
              wrong: [{ v: 698, why: r`El 7 también multiplica al 2: $7 \times 100 - 7 \times 2$.` }, { v: 700, why: r`Ese es $7 \times 100$. Ahora quítale $7 \times 2$.` }],
              explain: r`$700 - 14 = 686$. La ley distributiva es el secreto detrás de la mayoría de los trucos de aritmética mental: dividir un número incómodo en partes fáciles.`,
            },
            {
              type: 'interactive',
              title: "Expandirlo",
              prompt: r`Expanda $4(2x + 3)$ al formulario $px + q$. El rectángulo mide 4 de alto; su ancho es $2x + 3$.`,
              widget: {
                kind: 'graph', xmin: -0.3, xmax: 14, ymin: -1.2, ymax: 5, grid: false, axes: false, height: 300,
                params: {
                  p: { min: 0, max: 12, step: 1, value: 2, label: '$p$', color: 'blue' },
                  q: { min: 0, max: 15, step: 1, value: 3, label: '$q$', color: 'amber' },
                },
                under: ({ plot, s }) => {
                  const X = 3.2, els = [];
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(4), width: plot.X(2 * X) - plot.X(0), height: plot.Y(0) - plot.Y(4), class: 'fl-blue', opacity: 0.32 }));
                  els.push(s('rect', { x: plot.X(2 * X), y: plot.Y(4), width: plot.X(2 * X + 3) - plot.X(2 * X), height: plot.Y(0) - plot.Y(4), class: 'fl-amber', opacity: 0.4 }));
                  return els;
                },
                extra: ({ plot, p, s }) => {
                  const X = 3.2, els = [];
                  for (let k = 1; k < 4; k++) els.push(s('line', { x1: plot.X(0), x2: plot.X(2 * X + 3), y1: plot.Y(k), y2: plot.Y(k), stroke: 'var(--card)', 'stroke-width': 2 }));
                  for (const xx of [X, 2 * X, 2 * X + 1, 2 * X + 2]) els.push(s('line', { x1: plot.X(xx), x2: plot.X(xx), y1: plot.Y(0), y2: plot.Y(4), stroke: 'var(--card)', 'stroke-width': 2 }));
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(4), width: plot.X(2 * X + 3) - plot.X(0), height: plot.Y(0) - plot.Y(4), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  els.push(s('text', { x: plot.X(X), y: plot.Y(0) + 22, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--blue);${FS(16)}`, text: '2x' }));
                  els.push(s('text', { x: plot.X(2 * X + 1.5), y: plot.Y(0) + 22, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--warn);${FS(16)}`, text: '3' }));
                  els.push(s('text', { x: plot.X(2 * X + 3) + 10, y: plot.Y(2) + 5, class: 'lbl halo-text', style: FS(16), text: '4' }));
                  return els;
                },
                readout: (p) => r`$4(2x + 3) \overset{?}{=} ${p.p}x + ${p.q}$ · comprobar en $x = 5$: izquierda $= 52$, derecha $= ${5 * p.p + p.q}$`,
                goal: (p) => p.p === 8 && p.q === 12,
                solution: { p: 8, q: 12 },
                hint: "La parte azul son 4 filas de 2 barras de longitud x; la parte dorada son 4 filas de 3 cuadrados unitarios.",
              },
              explain: r`$4(2x + 3) = 4 \cdot 2x + 4 \cdot 3 = 8x + 12$. La imagen lo muestra: 4 filas de $2x$ son $8x$ y 4 filas de 3 son 12. Olvidarse de multiplicar el segundo término ($8x + 3$) es el desliz más común.`,
            },
            {
              type: 'mcq',
              title: "Un exterior negativo",
              prompt: r`Expanda $-2(x - 5)$.`,
              choices: [
                { t: r`$-2x + 10$`, ok: true },
                { t: r`$-2x - 10$`, why: r`El $-2$ también multiplica al $-5$ y al $-2 \times -5 = +10$.` },
                { t: r`$-2x - 5$`, why: r`El $-2$ debe multiplicar ambos términos entre paréntesis.` },
                { t: r`$2x + 10$`, why: r`$-2 \times x = -2x$: el primer término mantiene el signo menos.` },
              ],
              explain: r`$-2 \times x = -2x$ y $-2 \times (-5) = +10$. Consulte con $x = 1$: $-2(1 - 5) = -2 \times -4 = 8$ y $-2 + 10 = 8$ ✓. Sustituir un número simple es una comprobación rápida y fiable de cualquier expansión.`,
            },
            {
              type: 'explain',
              title: "Factoring: ejecutarlo al revés",
              body: r`Al leer la ley distributiva de derecha a izquierda, $ab + ac = a(b + c)$, se **elimina** un factor común de los términos. Esto es **factorización**:
$$6x + 9 = 3 \cdot 2x + 3 \cdot 3 = 3(2x + 3)$$
Para factorizar completamente, quita el **máximo factor común** de los términos. $6x + 9 = 1.5(4x + 6)$ también es cierto, pero nadie lo consideraría totalmente factorizado. La factorización es la forma en que el álgebra revela la estructura, como "esto siempre es un múltiplo de 3".`,
            },
            {
              type: 'numeric',
              title: "Saca el factor",
              prompt: r`Factorice completamente: $12x + 18 = k(2x + 3)$. ¿Qué es $k$?`,
              answer: 6,
              wrong: [{ v: 3, why: r`$3(4x + 6)$ tiene razón, pero no tiene la forma $k(2x + 3)$, y 4 y 6 aún comparten un factor 2.` }, { v: 2, why: r`$2(6x + 9)$ deja un factor común de 3 en su interior.` }],
              explain: r`El máximo común divisor de 12 y 18 es 6: $12x + 18 = 6(2x + 3)$. Ampliar para comprobar: $6 \times 2x + 6 \times 3 = 12x + 18$ ✓.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Factor a calcular",
              prompt: r`Calcula $13 \times 99 + 13$ sin calculadora.`,
              answer: 1300,
              wrong: [{ v: 1287, why: r`Eso es solo $13 \times 99$. Suma los últimos 13.` }, { v: 1314, why: r`$13 \times 99 + 13 = 13 \times (99 + 1)$.` }],
              hint: r`$13 = 13 \times 1$, así que saca el factor común 13.`,
              explain: r`Ambos términos contienen un factor 13: $13 \times 99 + 13 \times 1 = 13 \times (99 + 1) = 13 \times 100 = 1300$. El factoring convirtió una suma incómoda en un producto fácil.`,
            },
          ],
          recap: [
            "Ley distributiva: a(b + c) = ab + ac; el factor externo multiplica cada término.",
            "Observa las señales: −2 × −5 = +10.",
            "La factorización invierte la expansión: se elimina el máximo común divisor.",
          ],
        },
        {
          id: 'brackets',
          title: "Producto de dos paréntesis",
          summary: "Modelos de zona y productos especiales.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cuatro rectángulos",
              body: r`Para multiplicar $(x + a)(x + b)$, dibuja un rectángulo $x + a$ de alto y $x + b$ de ancho. Se divide en cuatro pedazos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 11, ymin: -1.5, ymax: 10, grid: false, axes: false, maxWidth: 480,
                params: {
                  x: { min: 2, max: 6, step: 0.5, value: 4, label: '$x$', color: 'violet', format: (v) => fix(v, 1) },
                  a: { min: 1, max: 4, step: 1, value: 2, label: '$a$', color: 'blue' },
                  b: { min: 1, max: 4, step: 1, value: 3, label: '$b$', color: 'coral' },
                },
                under: (ctx) => areaUnder(ctx, ctx.p.x),
                extra: (ctx) => areaLabels(ctx, ctx.p.x),
                readout: (p) => r`$(x + ${p.a})(x + ${p.b}) = x^2 + ${p.b}x + ${p.a}x + ${p.a * p.b} = x^2 + ${p.a + p.b}x + ${p.a * p.b}$`,
              },
              after: r`Las cuatro piezas son $x^2$, $bx$, $ax$ y $ab$. Las dos piezas intermedias son términos semejantes, por lo que
$$(x + a)(x + b) = x^2 + (a + b)x + ab$$
Cada término del primer paréntesis multiplica cada término del segundo: productos $2 \times 2 = 4$.`,
            },
            {
              type: 'numeric',
              title: "Expandir",
              prompt: r`Expanda $(x + 2)(x + 7)$. ¿Cuál es el coeficiente de $x$?`,
              answer: 9,
              wrong: [{ v: 14, why: r`14 es el término constante, $2 \times 7$. Los términos $x$ son $7x + 2x$.` }, { v: 5, why: r`Los términos $x$ añaden: $2x + 7x$.` }],
              explain: r`$(x + 2)(x + 7) = x^2 + 7x + 2x + 14 = x^2 + 9x + 14$. El coeficiente del medio es la **suma** $2 + 7$ y la constante es el **producto** $2 \times 7$.`,
            },
            {
              type: 'interactive',
              title: "Trabajar al revés",
              prompt: r`Elige los números enteros $a$ y $b$ para que $(x + a)(x + b) = x^2 + 9x + 20$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 14.5, ymin: -1.5, ymax: 14.2, grid: false, axes: false, maxWidth: 440,
                params: {
                  a: { min: 1, max: 10, step: 1, value: 2, label: '$a$', color: 'blue' },
                  b: { min: 1, max: 10, step: 1, value: 10, label: '$b$', color: 'coral' },
                },
                under: (ctx) => areaUnder(ctx, 4),
                extra: (ctx) => areaLabels(ctx, 4),
                readout: (p) => r`$(x + ${p.a})(x + ${p.b}) = x^2 + ${p.a + p.b}x + ${p.a * p.b}$ · objetivo $x^2 + 9x + 20$`,
                goal: (p) => p.a + p.b === 9 && p.a * p.b === 20,
                solution: { a: 4, b: 5 },
                hint: "Necesitas dos números que sumen 9 y multipliquen hasta 20.",
              },
              explain: r`$a + b = 9$ y $ab = 20$: los números son 4 y 5. Entonces $x^2 + 9x + 20 = (x + 4)(x + 5)$. Deshacer una expansión como esta se llama factorizar una cuadrática, y el curso Cuadráticas y Polinomios va mucho más allá.`,
            },
            {
              type: 'mcq',
              title: "Un corchete",
              prompt: r`¿Cuál es igual a $(a + b)^2$ para todos los valores?`,
              choices: [
                { t: r`$a^2 + 2ab + b^2$`, ok: true },
                { t: r`$a^2 + b^2$`, why: r`Prueba $a = b = 1$: $(1 + 1)^2 = 4$, pero $1 + 1 = 2$. El cuadrado tiene dos rectángulos adicionales de área $ab$.` },
                { t: r`$a^2 + ab + b^2$`, why: r`Hay dos rectángulos $ab$ en la imagen de $(a + b)^2$, no uno.` },
              ],
              explain: r`$(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. Dibuja un cuadrado de lado $a + b$: dentro hay un cuadrado $a^2$, un cuadrado $b^2$ y **dos** rectángulos $a \times b$. Olvidarlos es uno de los errores más comunes en álgebra.`,
            },
            {
              type: 'numeric',
              title: "Cuadrando tu cabeza",
              prompt: r`Utiliza $(30 + 1)^2 = 30^2 + 2 \times 30 \times 1 + 1^2$ para calcular $31^2$.`,
              answer: 961,
              wrong: [{ v: 901, why: r`No olvides el término medio $2 \times 30 \times 1 = 60$.` }, { v: 931, why: r`El término medio es $2 \times 30 \times 1 = 60$, no 30.` }],
              explain: r`$900 + 60 + 1 = 961$. El mismo truco da cualquier número cercano a un número redondo: $49^2 = (50 - 1)^2 = 2500 - 100 + 1 = 2401$.`,
            },
            {
              type: 'explain',
              title: "La diferencia de dos cuadrados.",
              body: r`Cuando los paréntesis difieren sólo en un signo, los términos intermedios se cancelan:
$$(a + b)(a - b) = a^2 - ab + ab - b^2 = a^2 - b^2$$
Esto proporciona un bonito atajo para multiplicar dos números equidistantes alrededor de un número redondo:
$$51 \times 49 = (50 + 1)(50 - 1) = 2500 - 1 = 2499$$`,
            },
            { /*anim:algebra*/
              type: 'explain',
              kicker: "Explora",
              title: "Cortar y girar",
              body: r`Toma un cuadrado {blue: de lado $a$} y corte un cuadrado pequeño de lado $b$ de su esquina. Lo que queda tiene el área $a^2 - b^2$. Ahora córtalo en dos y mueve una pieza. Mirar.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.8, xmax: 7.8, ymin: -0.9, ymax: 5.6, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 0.45, max: 4, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const A = 5, B = 2, u = Math.min(1, Math.max(0, (p.t - 1) / 1.6)), e = u * u * (3 - 2 * u);
                  const poly = (pts, o) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', 'stroke-linejoin': 'round', ...o });
                  const T = (x, y, text, fill) => s('text', { x: plot.X(x), y: plot.Y(y) + 6, 'text-anchor': 'middle', class: 'lbl-math halo-text', style: `font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px));fill:${fill}`, text });
                  const els = [];
                  // bottom piece: a wide, (a - b) tall
                  els.push(poly([[0, 0], [A, 0], [A, A - B], [0, A - B]], { class: 'fl-blue', opacity: 0.8, stroke: 'var(--card)', 'stroke-width': 2 }));
                  // top-left piece: (a - b) wide, b tall; turns a quarter and slides to the right
                  const c0 = [(A - B) / 2, A - B / 2], c1 = [A + B / 2, (A - B) / 2];
                  const cx = c0[0] + (c1[0] - c0[0]) * e, cy = c0[1] + (c1[1] - c0[1]) * e, th = (-Math.PI / 2) * e;
                  const corner = ([dx, dy]) => [cx + dx * Math.cos(th) - dy * Math.sin(th), cy + dx * Math.sin(th) + dy * Math.cos(th)];
                  els.push(poly([[-(A - B) / 2, -B / 2], [(A - B) / 2, -B / 2], [(A - B) / 2, B / 2], [-(A - B) / 2, B / 2]].map(corner), { class: 'fl-coral', opacity: 0.85, stroke: 'var(--card)', 'stroke-width': 2 }));
                  // the removed corner, shown faintly
                  if (e < 0.02) els.push(poly([[A - B, A - B], [A, A - B], [A, A], [A - B, A]], { fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  els.push(T(A / 2, -0.5, 'a', 'var(--blue)'));
                  els.push(T(-0.45, (A - B) / 2, 'a − b', 'var(--blue)'));
                  if (e > 0.98) {
                    els.push(T((A + B) / 2, A - B + 0.5, 'a + b', 'var(--ink)'));
                    els.push(T(A + B / 2, -0.5, 'b', 'var(--coral)'));
                  } else if (e < 0.02) {
                    els.push(T(A - B / 2, A - B / 2, 'b²', 'var(--ink-3)'));
                    els.push(T(A + 0.45, A - B / 2, 'b', 'var(--ink-3)'));
                  }
                  return els;
                },
                readout: (p) => (p.t < 2.6 ? r`área sobrante: $a^2 - b^2$` : r`misma área, ahora un rectángulo: $(a + b)(a - b)$`),
              },
              after: r`No se agregó ni se descartó nada, por lo que las áreas coinciden: $a^2 - b^2 = (a + b)(a - b)$. La imagen es el álgebra: la tira que gira y se desliza es exactamente la $-ab + ab$ que se cancela cuando expandes los corchetes.`,
            },
            {
              type: 'numeric',
              title: "Alrededor de cien",
              prompt: r`Calcula $103 \times 97$ usando la diferencia de dos cuadrados.`,
              answer: 9991,
              wrong: [{ v: 9999, why: r`$103 = 100 + 3$ y $97 = 100 - 3$, así que reste $3^2 = 9$, no 1.` }, { v: 9994, why: r`Resta $3^2 = 9$, no $3$.` }],
              explain: r`$(100 + 3)(100 - 3) = 100^2 - 3^2 = 10{,}000 - 9 = 9991$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Coeficientes que no son 1",
              prompt: r`Expanda $(2x + 1)(x - 3)$. ¿Cuál es el coeficiente de $x$?`,
              answer: -5,
              wrong: [{ v: -6, why: r`Eso es sólo $2x \times (-3)$. También está el $1 \times x = +x$.` }, { v: 7, why: r`$2x \times (-3) = -6x$ es negativo: los términos $x$ son $-6x + x$.` }, { v: -3, why: r`$-3$ es el término constante, $1 \times (-3)$.` }],
              explain: r`Cuatro productos: $2x \cdot x = 2x^2$, $2x \cdot (-3) = -6x$, $1 \cdot x = x$, $1 \cdot (-3) = -3$. Juntos $2x^2 - 5x - 3$, entonces el coeficiente es $-5$. Consultar en $x = 1$: $(3)(-2) = -6$ y $2 - 5 - 3 = -6$ ✓.`,
            },
          ],
          recap: [
            "(x + a)(x + b) = x² + (a + b)x + ab: cada término multiplicado por cada término.",
            "(a + b)² = a² + 2ab + b², nunca solo a² + b².",
            "(a + b)(a − b) = a² − b², la diferencia de dos cuadrados.",
          ],
        },
      ],
    },
    {
      title: "Álgebra en el trabajo",
      summary: "Patrones, pruebas y comprobaciones.",
      lessons: [
        {
          id: 'patterns',
          title: "De los patrones a las fórmulas",
          summary: "Cerillas y triángulos de puntos.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una fila de cuadrados",
              body: r`Cuadrados hechos de cerillas, en fila. Añade cuadrados y observa el conteo.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 11, ymin: 0, ymax: 3, grid: false, axes: false, maxWidth: 600,
                params: { n: { min: 1, max: 10, step: 1, value: 3, label: "cuadrados $n$", color: 'blue' } },
                extra: (ctx) => matchRow(ctx, ctx.p.n, 0.5, 1),
                readout: (p) => `${p.n} cuadrado${p.n > 1 ? 's' : ''}: **${3 * p.n + 1}** cerillas`,
              },
              after: r`Cada nuevo cuadrado necesita **3** coincidencias más (toma prestado un lado de su vecino), y el primer cuadrado necesita uno adicional: $4, 7, 10, 13, \dots$ Entonces, el patrón $n$th usa coincidencias $3n + 1$. El número que se suma cada vez (3) se convierte en el coeficiente de $n$.`,
            },
            {
              type: 'numeric',
              title: "Cincuenta cuadrados",
              prompt: r`¿Cuántas cerillas forman una fila de **50** cuadrados?`,
              answer: 151,
              wrong: [{ v: 200, why: "Los cuadrados vecinos comparten un lado: necesitas 3 por cuadrado, más 1." }, { v: 150, why: r`$3n + 1$: no olvides el $+1$ para el lado extra del primer cuadrado.` }],
              explain: r`$3 \times 50 + 1 = 151$. Una fórmula te permite saltar directamente al patrón número 50 sin dibujar el 49 antes.`,
            },
            {
              type: 'interactive',
              title: "Encuentra la regla",
              prompt: r`Un patrón va $5, 9, 13, 17, \dots$ (se muestra como puntos). Elige $a$ y $b$ para que la línea $an + b$ pase por cada punto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 26, grid: 1, gridY: 5, height: 300, axes: { xlabel: 'n', ylabel: "término", yticks: 5 },
                params: {
                  a: { min: 0, max: 6, step: 1, value: 2, label: '$a$', color: 'blue' },
                  b: { min: -3, max: 6, step: 1, value: 3, label: '$b$', color: 'coral' },
                },
                curves: [{ f: (x, p) => p.a * x + p.b, color: 'blue' }],
                under: ({ plot, s }) => [1, 2, 3, 4, 5].map((n) => s('circle', { cx: plot.X(n), cy: plot.Y(4 * n + 1), r: 7, class: 'fl-ink' })),
                readout: (p) => r`$${p.a}n ${p.b < 0 ? '-' : '+'} ${Math.abs(p.b)}$ da ${[1, 2, 3, 4].map((n) => p.a * n + p.b).join(', ')},…`,
                goal: (p) => p.a === 4 && p.b === 1,
                solution: { a: 4, b: 1 },
                hint: "Los términos aumentan en 4 cada vez: eso fija la pendiente a. Luego ajuste b para que el primer término sea 5.",
              },
              explain: r`Los términos aumentan en 4 cada vez, por lo que $a = 4$. Entonces $4 \times 1 + b = 5$ da $b = 1$: la regla es $4n + 1$. Un patrón que crece en la misma cantidad cada vez es **lineal**: sus términos se encuentran en una línea recta.`,
            },
            {
              type: 'mcq',
              title: "¿Qué fórmula?",
              prompt: r`¿Qué fórmula da la secuencia $7, 10, 13, 16, \dots$ (para $n = 1, 2, 3, \dots$)?`,
              choices: [
                { t: r`$3n + 4$`, ok: true },
                { t: r`$3n + 7$`, why: r`Para $n = 1$ eso da 10. El término inicial no es la constante: réstale un paso.` },
                { t: r`$n + 6$`, why: "Eso aumenta en 1 cada vez, pero la secuencia aumenta en 3." },
                { t: r`$7n$`, why: r`Eso da 7, 14, 21: aumenta en 7, no en 3.` },
              ],
              explain: r`Aumenta en 3, por lo que es $3n + b$. Para $n = 1$: $3 + b = 7$, entonces $b = 4$. Un atajo útil: la constante es el "término cero", un paso **antes** del primero: $7 - 3 = 4$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Triangulos de puntos",
              body: r`No todos los patrones crecen en una cantidad fija. Los triángulos de puntos crecen en $2, 3, 4, \dots$: $1, 3, 6, 10, 15, \dots$ Este es el truco para encontrar una fórmula: junta dos copias.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 11.5, ymin: -0.5, ymax: 9.5, grid: false, axes: false, maxWidth: 420,
                params: { n: { min: 1, max: 8, step: 1, value: 4, label: '$n$', color: 'blue' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let row = 0; row < p.n; row++) for (let col = 0; col <= p.n; col++) {
                    const mine = col <= row;
                    els.push(s('circle', { cx: plot.X(col), cy: plot.Y(p.n - 1 - row), r: 9, class: mine ? 'fl-blue' : 'fl-coral', opacity: mine ? 1 : 0.6 }));
                  }
                  return els;
                },
                readout: (p) => r`dos triángulos forman un rectángulo $${p.n} \times ${p.n + 1}$ de puntos $${p.n * (p.n + 1)}$, por lo que un triángulo tiene $${(p.n * (p.n + 1)) / 2}$`,
              },
              after: r`Dos copias del triángulo $n$th (azul y coral) encajan en un rectángulo $n$ por $n + 1$. Entonces el $n$th **número triangular** es
$$T_n = \frac{n(n + 1)}{2}$$
La fórmula contiene $n^2$ una vez expandida: los patrones cuyas diferencias crecen de manera constante son **cuadráticas**, no lineales.`,
            },
            {
              type: 'numeric',
              title: "El triangulo 20",
              prompt: r`¿Cuántos puntos hay en el vigésimo número triangular?`,
              answer: 210,
              wrong: [{ v: 420, why: r`Ese es el rectángulo de dos triángulos, $20 \times 21$. Reducirlo a la mitad.` }, { v: 200, why: r`$\frac{n(n + 1)}{2}$ con $n = 20$ es $\frac{20 \times 21}{2}$.` }],
              explain: r`$\frac{20 \times 21}{2} = 210$. Eso también es $1 + 2 + 3 + \dots + 20$, la suma que se dice que Gauss encontró cuando era colegial al emparejar $1 + 20$, $2 + 19$, etc.: diez pares de 21.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un zigzag de triángulos",
              widget: {
                kind: 'figure', h: 210, label: "Filas de 1, 2 y 3 triángulos de cerillas",
                draw: () => {
                  const w = 64, Y0 = 140, Y1 = 140 - 55;
                  const group = (x0, n) => {
                    const v = [...Array(n + 2)].map((_, i) => [x0 + (i * w) / 2, i % 2 ? Y1 : Y0]);
                    const sticks = [];
                    for (let i = 0; i < n + 1; i++) sticks.push([v[i], v[i + 1]]);
                    for (let i = 0; i < n; i++) sticks.push([v[i], v[i + 2]]);
                    return [...sticks.map(([a, b]) => seg(a, b, { color: 'amber', width: 6 })), ...sticks.map(([a]) => dot(a[0], a[1], 'coral', 5)),
                      label(x0 + ((n + 1) * w) / 4, 180, `Triángulo ${n}${n > 1 ? 's' : ''}: palos ${2 * n + 1}`, { size: 14 })];
                  };
                  return [...group(40, 1), ...group(200, 2), ...group(390, 3), label(570, 120, '…', { size: 22 })];
                },
              },
              prompt: r`Los triángulos en una fila, cada uno de los cuales comparte un lado con el siguiente, necesitan cerillas $3, 5, 7, 9, \dots$. ¿Cuántos triángulos puedes hacer con **101** cerillas?`,
              unit: "triangulos",
              answer: 50,
              wrong: [{ v: 33, why: "Los triángulos vecinos comparten un lado, por lo que cada nuevo necesita sólo 2 coincidencias más." }, { v: 51, why: r`La regla es $2n + 1$. Resuelve $2n + 1 = 101$.` }],
              explain: r`El patrón aumenta en 2 y comienza en 3, por lo que es $2n + 1$. Resolver $2n + 1 = 101$ da triángulos $n = 50$. Encontrar la regla convierte un rompecabezas de contar en una ecuación de una línea.`,
            },
          ],
          recap: [
            "Un patrón que crece d en cada paso tiene la regla dn + (primer término − d).",
            "Los patrones lineales se encuentran en una línea recta.",
            "Números triangulares: n(n + 1)/2, encontrados emparejando dos copias.",
          ],
        },
        {
          id: 'tricks',
          title: "Por qué funcionan los trucos",
          summary: "Álgebra como prueba",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un truco para leer la mente",
              body: r`*Piensa en un número. Duplícalo. Suma 10. Reduce a la mitad el resultado. Quita el número que pensaste por primera vez.* Prueba con cualquier número inicial.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2.2, grid: false, axes: false, height: 150,
                params: { n: { min: 1, max: 99, step: 1, value: 7, label: "tu numero", color: 'blue' } },
                extra: (ctx) => chain(ctx, [[`${ctx.p.n}`, 'n'], [`${2 * ctx.p.n}`, '2n'], [`${2 * ctx.p.n + 10}`, '2n + 10'], [`${ctx.p.n + 5}`, 'n + 5'], ['5', '5', true]], ['×2', '+10', '÷2', '−n']),
                readout: () => "La respuesta es siempre **5**.",
              },
              after: r`La línea violeta sigue a una letra $n$ a través del truco: $n \to 2n \to 2n + 10 \to n + 5 \to 5$. El $n$ desaparece en el último paso, por lo que la respuesta no puede depender de él. Verificar algunos números sugiere que el truco funciona; el álgebra **prueba** que funciona para todos los números.`,
            },
            {
              type: 'interactive',
              title: "Diseña tu propio truco",
              prompt: r`*Piense en un número $n$. Multiplica por 3. Suma $k$. Divide entre 3. Resta $n$.* Elige $k$ para que la respuesta sea siempre **4**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2.2, grid: false, axes: false, height: 150,
                params: {
                  k: { min: 0, max: 20, step: 1, value: 5, label: '$k$', color: 'coral' },
                  n: { min: 1, max: 50, step: 1, value: 10, label: "número de prueba", color: 'blue' },
                },
                extra: (ctx) => {
                  const { n, k } = ctx.p;
                  return chain(ctx, [[`${n}`, 'n'], [`${3 * n}`, '3n'], [`${3 * n + k}`, `3n + ${k}`], [fix((3 * n + k) / 3, 2), `n + ${k}/3`], [fix(k / 3, 2), `${k}/3`, k === 12]], ['×3', `+${k}`, '÷3', '−n']);
                },
                readout: (p) => (p.k === 12 ? "La respuesta es **4,00** sea cual sea el número con el que empieces." : `La respuesta es **${fix(p.k / 3, 2)}** para cada número inicial: todavía no es 4.`),
                goal: (p) => p.k === 12,
                solution: { k: 12 },
                hint: r`Siga $n$: $3n$, luego $3n + k$, luego $n + \frac{k}{3}$, luego $\frac{k}{3}$.`,
              },
              explain: r`$n \to 3n \to 3n + k \to n + \frac{k}{3} \to \frac{k}{3}$. Para que la respuesta sea 4 necesitas $\frac{k}{3} = 4$, entonces $k = 12$. Álgebra te permite **diseñar** trucos, no sólo comprobarlos.`,
            },
            {
              type: 'numeric',
              title: "Cinco seguidos",
              prompt: r`¿La suma de cinco números enteros consecutivos, $n + (n + 1) + (n + 2) + (n + 3) + (n + 4)$, es siempre múltiplo de qué número? (Indique el número más grande que funcione para cada $n$).`,
              answer: 5,
              wrong: [{ v: 10, why: r`La suma es $5n + 10 = 5(n + 2)$. Para $n = 1$ eso es 15, que no es múltiplo de 10.` }, { v: 2, why: r`$1 + 2 + 3 + 4 + 5 = 15$ es impar, por lo que no siempre es par.` }],
              explain: r`Recopilar términos semejantes: $5n + 10 = 5(n + 2)$. La factorización revela un factor de 5 y más: la suma es 5 veces el número **del medio**, $n + 2$. Por ejemplo, $11 + 12 + 13 + 14 + 15 = 5 \times 13 = 65$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Números impares entre cuadrados",
              body: r`Para convertir un cuadrado de mosaicos $n \times n$ en un cuadrado $(n + 1) \times (n + 1)$, agregue una capa en forma de L.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 9.5, ymin: -0.5, ymax: 9.5, grid: false, axes: false, maxWidth: 360,
                params: { n: { min: 1, max: 8, step: 1, value: 4, label: '$n$', color: 'blue' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let i = 0; i <= p.n; i++) for (let j = 0; j <= p.n; j++) {
                    const layer = i === p.n || j === p.n;
                    els.push(s('rect', { x: plot.X(i) + 1.5, y: plot.Y(j + 1) + 1.5, width: plot.X(1) - plot.X(0) - 3, height: plot.Y(0) - plot.Y(1) - 3, rx: 3, class: layer ? 'fl-coral' : 'fl-blue', opacity: layer ? 0.9 : 0.45 }));
                  }
                  return els;
                },
                readout: (p) => r`$${p.n + 1}^2 - ${p.n}^2 = ${(p.n + 1) ** 2} - ${p.n * p.n} = ${2 * p.n + 1}$ azulejos coralinos $= 2 \times ${p.n} + 1$`,
              },
              after: r`La capa en forma de L tiene mosaicos $n$ en un lado, $n$ en el otro y 1 en la esquina: $2n + 1$, un número impar. En álgebra, $(n + 1)^2 - n^2 = n^2 + 2n + 1 - n^2 = 2n + 1$. Entonces los números cuadrados son sumas de números impares: $1 + 3 + 5 + \dots + (2n - 1) = n^2$.`,
            },
            {
              type: 'numeric',
              title: "Sin cuadrar",
              prompt: r`¿Qué es $50^2 - 49^2$? (No es necesario cuadrar nada).`,
              answer: 99,
              wrong: [{ v: 1, why: r`Los cuadrados difieren mucho más que los números: $(n + 1)^2 - n^2 = 2n + 1$.` }, { v: 101, why: r`Aquí $n = 49$, entonces $2n + 1 = 99$.` }],
              explain: r`Con $n = 49$: $2 \times 49 + 1 = 99$. O usa la diferencia de dos cuadrados: $(50 + 49)(50 - 49) = 99 \times 1 = 99$.`,
            },
            {
              type: 'mcq',
              title: "Vecinos de al lado",
              prompt: r`¿Por qué el producto de dos números enteros consecutivos, $n(n + 1)$, es siempre par?`,
              choices: [
                { t: "Uno de dos números consecutivos es par, y un número par multiplicado por cualquier cosa es par.", ok: true },
                { t: r`Porque $n(n + 1) = n^2 + n$, y un cuadrado siempre es par`, why: r`Los cuadrados no siempre son iguales: $3^2 = 9$. (Pero $n^2 + n$ es: $n^2$ y $n$ son pares o impares).` },
                { t: "Porque es cierto para 1 × 2, 2 × 3 y 3 × 4", why: "Verificar ejemplos sugiere un patrón, pero no lo prueba para cada n." },
              ],
              explain: r`De dos vecinos, uno es par: si $n$ es impar, entonces $n + 1$ es par. Un factor uniforme hace que todo el producto sea uniforme. (Esta es también la razón por la que todo número triangular $\frac{n(n + 1)}{2}$ es un número entero).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dígitos invertidos",
              prompt: r`Toma un número de dos dígitos $10a + b$ (dígitos $a$ y $b$, con $a > b$), inviértalo para obtener $10b + a$ y reste. La diferencia es $9(a - b)$. Si la diferencia es **63**, ¿qué es $a - b$?`,
              answer: 7,
              wrong: [{ v: 9, why: r`63 es $9 \times 7$: divide la diferencia entre 9.` }, { v: 63, why: r`La diferencia es $9(a - b)$, entonces $a - b = 63 \div 9$.` }],
              explain: r`$(10a + b) - (10b + a) = 9a - 9b = 9(a - b)$, entonces $a - b = 63 \div 9 = 7$: por ejemplo $81 - 18 = 63$ o $92 - 29 = 63$. Por eso la diferencia es siempre múltiplo de 9, un clásico truco de "magia" explicado en una línea.`,
            },
          ],
          recap: [
            "Seguir una letra a través de un truco demuestra que funciona para todos los números.",
            "La factorización revela una estructura oculta, como \"siempre un múltiplo de 5\".",
            "(n + 1)² − n² = 2n + 1: los cuadrados consecutivos se diferencian por números impares.",
          ],
        },
        {
          id: 'identities',
          title: "¿Es siempre cierto?",
          summary: "Identidades y contraejemplos",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "Identidades y ecuaciones",
              body: r`Una **identidad** es verdadera para **cada** valor de las letras, como $2(x + 3) = 2x + 6$. Una ecuación como $2x + 6 = 10$ es verdadera sólo para algunos valores (aquí $x = 2$).

Dos formas de comprobar una identidad reclamada:
- **Valores de prueba.** Un valor único en el que los dos lados difieren (un **contraejemplo**) demuestra que la afirmación es falsa. Los valores que funcionan sólo lo hacen *plausible*.
- **Álgebra.** Expandir y simplificar un lado al otro demuestra que es cierto para cada valor.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Gráficos de ambos lados.",
              body: r`Cada afirmación compara dos expresiones. La curva {blue:blue} es el lado izquierdo, la curva {coral:coral discontinua} el lado derecho. Las dos curvas de una identidad se encuentran exactamente una encima de la otra.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 4, ymin: -6, ymax: 16, grid: 1, gridY: 2, height: 330, axes: { xlabel: 'x', yticks: 4, xAt: -4, xticksBelow: true, xlabelBelow: 'edge' },
                params: { k: { min: 0, max: 3, step: 1, value: 0, label: "reclamar", color: 'violet', format: (v) => CLAIMS[v].name } },
                curves: [{ f: (x, p) => CLAIMS[p.k].L(x), color: 'blue', width: 4 }, { f: (x, p) => CLAIMS[p.k].R(x), color: 'coral', dash: true }],
                readout: (p) => (CLAIMS[p.k].id ? "Las curvas coinciden en todas partes: una **identidad**." : `Las curvas difieren, p.e. en $x = 1$: ${CLAIMS[p.k].L(1)} frente a ${CLAIMS[p.k].R(1)}. **No** una identidad.`),
              },
              after: r`$(x + 1)^2$ y $x^2 + 1$ coinciden sólo en $x = 0$: el término faltante $2x$ los separa. $(2x)^2 = 4x^2$, no $2x^2$: el poder también se aplica al 2.`,
            },
            {
              type: 'multi',
              title: "Encuentra las identidades",
              prompt: "¿Cuáles de estas son ciertas para cada valor de las letras?",
              choices: [
                { t: r`$3(x - 2) = 3x - 6$`, ok: true },
                { t: r`$x^2 \cdot x^3 = x^5$`, ok: true },
                { t: r`$(x + y)^2 = x^2 + y^2$`, why: r`Contraejemplo: $x = y = 1$ da $4 \ne 2$. Falta el término $2xy$.` },
                { t: r`$\frac{x + 4}{2} = x + 2$`, why: r`Sólo la mitad de $x$: $\frac{x + 4}{2} = \frac{x}{2} + 2$. Prueba $x = 2$: $3 \ne 4$.` },
                { t: r`$(x - 1)(x + 1) = x^2 - 1$`, ok: true },
              ],
              explain: r`Los verdaderos se derivan de la ley distributiva, la regla para multiplicar potencias y la diferencia de dos cuadrados. Cada uno de los falsos falla en un valor de prueba simple. Dividir una suma por 2 mitades **cada** término, tal como lo hace la multiplicación.`,
            },
            {
              type: 'numeric',
              title: "Las raíces no se parten",
              prompt: r`¿Es $\sqrt{a^2 + b^2} = a + b$? Pruébelo: calcule $\sqrt{9 + 16}$.`,
              answer: 5,
              wrong: [{ v: 7, why: r`Ese es $\sqrt 9 + \sqrt{16} = 3 + 4$. La raíz de una suma no es la suma de las raíces: primero suma y luego saca la raíz.` }],
              explain: r`$\sqrt{25} = 5$, pero $3 + 4 = 7$. Entonces $\sqrt{a^2 + b^2} \ne a + b$ en general. Geométricamente, es Pitágoras: la hipotenusa (5) es más corta que los dos catetos sumados (7).`,
            },
            {
              type: 'interactive',
              title: "Reparar el reclamo",
              prompt: r`La afirmación $(x + 3)^2 = x^2 + kx + 9$ es cierta para cada $x$ para un solo valor de $k$. Encuéntrelo: las dos curvas deben estar una encima de la otra.`,
              widget: {
                kind: 'graph', xmin: -8, xmax: 3, ymin: -6, ymax: 30, grid: 1, gridY: 5, height: 320, axes: { xlabel: 'x', yticks: 5, xAt: -8, xticksBelow: true, xlabelBelow: 'edge' },
                params: { k: { min: 0, max: 12, step: 1, value: 3, label: '$k$', color: 'coral' } },
                curves: [{ f: (x) => (x + 3) ** 2, color: 'blue', width: 4 }, { f: (x, p) => x * x + p.k * x + 9, color: 'coral', dash: true }],
                readout: (p) => r`en $x = 1$: $(1 + 3)^2 = 16$, $1 + ${p.k} + 9 = ${10 + p.k}$`,
                goal: (p) => p.k === 6,
                solution: { k: 6 },
                hint: r`$(x + 3)^2 = (x + 3)(x + 3)$ tiene dos términos $3x$.`,
              },
              explain: r`$(x + 3)^2 = x^2 + 3x + 3x + 9 = x^2 + 6x + 9$, entonces $k = 6$. Un único valor de prueba también puede encontrar $k$: en $x = 1$ el lado izquierdo es 16, por lo tanto $10 + k = 16$. Pero solo el álgebra muestra que funciona para **todos** $x$.`,
            },
            {
              type: 'mcq',
              title: "¿Cuándo funciona la fórmula incorrecta?",
              prompt: r`¿Para qué números $(a + b)^2 = a^2 + b^2$ es realmente cierto?`,
              choices: [
                { t: r`Exactamente cuando $a = 0$ o $b = 0$`, ok: true },
                { t: "nunca", why: r`Prueba $a = 0$: $(0 + b)^2 = b^2 = 0^2 + b^2$ ✓.` },
                { t: "Siempre que a y b sean iguales", why: r`$a = b = 1$: $(1 + 1)^2 = 4$ pero $1 + 1 = 2$.` },
                { t: "Para todos los números positivos", why: r`$a = b = 1$ es un contraejemplo positivo.` },
              ],
              explain: r`$(a + b)^2 = a^2 + 2ab + b^2$, que es igual a $a^2 + b^2$ exactamente cuando $2ab = 0$, es decir, cuando $a = 0$ o $b = 0$. Una ecuación entre expresiones que no es una identidad aún puede ser cierta para valores especiales: resolverla significa encontrarlos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una identidad disfrazada",
              prompt: r`Simplifique $(n + 2)^2 - (n - 2)^2$ para cada $n$. Es igual a $cn$ para algún número $c$. ¿Qué es $c$?`,
              answer: 8,
              wrong: [{ v: 0, why: r`Los términos $n^2$ se cancelan, pero los términos medios no: $+4n - (-4n) = 8n$.` }, { v: 4, why: r`Restar $-4n$ suma $4n$: $4n + 4n = 8n$.` }, { v: 16, why: r`Las constantes se cancelan: $4 - 4 = 0$. Los términos $n$ dan $8n$.` }],
              explain: r`$(n^2 + 4n + 4) - (n^2 - 4n + 4) = 8n$. Verificar: $n = 5$ da $49 - 9 = 40 = 8 \times 5$ ✓. O use la diferencia de dos cuadrados directamente: $\big((n + 2) + (n - 2)\big)\big((n + 2) - (n - 2)\big) = 2n \times 4 = 8n$.`,
            },
          ],
          recap: [
            "Una identidad vale para cada valor; un contraejemplo refuta una afirmación.",
            "Los valores de prueba pueden refutar; sólo el álgebra prueba para todos los valores.",
            "Falsos amigos clásicos: (a + b)² ≠ a² + b², √(a² + b²) ≠ a + b.",
          ],
        },
      ],
    },
  ],
};
