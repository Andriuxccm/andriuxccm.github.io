import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed d decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v, d = 2) => fix(v, d);
const cstr = (a, b, d = 2) => (b === 0 ? f2(a, d) : a === 0 ? `${f2(b, d)}i` : `${f2(a, d)} ${b < 0 ? '-' : '+'} ${f2(Math.abs(b), d)}i`);
const argDeg = (a, b) => { let t = (Math.atan2(b, a) * 180) / Math.PI; if (t < 0) t += 360; return t; };
const PLANE = { kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3.4, ymax: 3.4, grid: 1, axes: { xlabel: 'Re', ylabel: 'Im' }, maxWidth: 560 };
const vec = (plot, arrow, a, b, color, w = 3.5) => arrow(plot.X(0), plot.Y(0), plot.X(a), plot.Y(b), { color: `var(--${color})`, width: w, head: 12 });

// p(z) = z³ − 2z + 2 on the circle |z| = R: image points and winding number around 0
const cubicImage = (R, n = 720) => Array.from({ length: n + 1 }, (_, k) => { const t = (2 * Math.PI * k) / n, x = R * Math.cos(t), y = R * Math.sin(t); const x3 = x * x * x - 3 * x * y * y, y3 = 3 * x * x * y - y * y * y; return [x3 - 2 * x + 2, y3 - 2 * y]; });
const winding = (R) => { const P = cubicImage(R); let tot = 0; for (let k = 1; k < P.length; k++) { let d = Math.atan2(P[k][1], P[k][0]) - Math.atan2(P[k - 1][1], P[k - 1][0]); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; tot += d; } return Math.round(tot / (2 * Math.PI)); };
// Joukowski map w = z + 1/z applied to the circle through z = 1 with centre (cx, cy)
const joukowski = (cx, cy, n = 240) => { const R = Math.hypot(1 - cx, cy); return Array.from({ length: n + 1 }, (_, k) => { const t = (2 * Math.PI * k) / n, x = cx + R * Math.cos(t), y = cy + R * Math.sin(t), d = x * x + y * y; return [x + x / d, y - y / d]; }); };

const confS = (t) => { const u = (1 - Math.cos((Math.PI * t) / 5)) / 2; return u; }; // 0 → 1 → 0 every 10 s

export default {
  id: 'complex',
  subject: 'math',
  title: "Números complejos",
  level: "Avanzado",
  cover: 'complex',
  tagline: "La raíz cuadrada de −1, por qué multiplicar significa rotar, por qué todo polinomio tiene una raíz y cómo diseñar un ala.",
  description: r`Los matemáticos alguna vez los llamaron "imaginarios", pero resultó que los números complejos describen maravillosamente la rotación, las ondas y los circuitos eléctricos. Aprenda a imaginarlos como puntos, descubra que la multiplicación gira, llegue al famoso $e^{i\pi} + 1 = 0$ de Euler, vea por qué cada polinomio tiene una raíz y use mapas complejos para diseñar un perfil aerodinámico.`,
  prereq: "Trigonometría, y Vectores y matrices",
  chapters: [
    {
      title: "Un nuevo tipo de número",
      summary: "i, y el plano complejo.",
      lessons: [
        {
          id: 'imaginary',
          title: "Números imaginarios y la raíz cuadrada de −1",
          summary: "Descubre la unidad imaginaria i, por qué su cuadrado vale −1 y cómo calcular raíces cuadradas de números negativos.",
          icon: 'question',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿Sin solución?",
              prompt: r`¿Qué número real $x$ resuelve $x^2 = -1$?`,
              choices: [
                { t: "Ninguno: todo número real al cuadrado es cero o positivo", ok: true },
                { t: '−1', why: r`$(-1)^2 = +1$. Al elevar al cuadrado un negativo se obtiene un positivo.` },
                { t: '1', why: r`$1^2 = 1$, no $-1$.` },
              ],
              explain: r`Ningún número real funciona. Entonces los matemáticos inventaron un nuevo número, $i$, definido por $i^2 = -1$. Esto suena a trampa, pero conduce a un sistema numérico completamente consistente y enormemente útil.`,
            },
            {
              type: 'explain',
              title: "Números imaginarios y complejos.",
              body: r`Defina $i$ por $i^2 = -1$. Entonces $\sqrt{-9} = 3i$, porque $(3i)^2 = 9i^2 = -9$.

Un **número complejo** combina una parte real y una parte imaginaria:
$$z = a + bi$$
Súmelos y multiplícalos como álgebra ordinaria, reemplazando $i^2$ por $-1$ cada vez que aparezca.

Históricamente, los números complejos aparecieron por primera vez en el siglo XVI, en fórmulas para resolver ecuaciones **cúbicas**: aparecieron en medio de cálculos cuyas respuestas finales eran perfectamente reales.`,
            },
            {
              type: 'numeric',
              title: "Potencias de i",
              prompt: r`¿Qué es $i^4$?`,
              answer: 1,
              wrong: [{ v: -1, why: r`$i^4 = (i^2)^2 = (-1)^2$.` }, { v: 4, why: r`$i^4 = i \cdot i \cdot i \cdot i = (i^2)(i^2)$.` }],
              explain: r`$i^4 = (i^2)^2 = (-1)^2 = 1$. El ciclo de potencias: $i, -1, -i, 1, i, -1, \ldots$ con periodo 4.`,
            },
            {
              type: 'mcq',
              title: "Multiplicar",
              prompt: r`¿Qué es $(2 + 3i)(1 - i)$?`,
              cols: 2,
              choices: [
                { t: r`$5 + i$`, ok: true },
                { t: r`$2 - 3i$`, why: r`Multiplica cada término por cada término: $2 - 2i + 3i - 3i^2$.` },
                { t: r`$-1 + i$`, why: r`$-3i^2 = -3(-1) = +3$, entonces la parte real es $2 + 3 = 5$.` },
                { t: r`$2 + i - 3i^2$`, why: r`¡Ya casi llegamos! Ahora reemplace $i^2$ con $-1$.` },
              ],
              explain: r`$(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i$.`,
            },
            {
              type: 'interactive',
              title: "Potencias de 1 + i",
              body: r`Multiplicar por $1 + i$ gira un punto 45° y lo estira $\sqrt2$. Los puntos son $(1+i)^0, (1+i)^1, (1+i)^2, \dots$. Encuentra la potencia que recae sobre el **número real −4**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -9, xmax: 9, ymin: -9, ymax: 9, grid: false, maxWidth: 360, axes: { xticks: 2, yticks: 2 },
                params: { k: { min: 0, max: 6, step: 1, value: 1, label: "poder k", color: 'coral' } },
                extra: ({ plot, p, s }) => { const out = []; let x = 1, y = 0, d = `M${plot.X(1)} ${plot.Y(0)}`; for (let j = 1; j <= p.k; j++) { [x, y] = [x - y, x + y]; d += `L${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; } out.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '5 4' })); x = 1; y = 0; for (let j = 0; j <= p.k; j++) { out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: j === p.k ? 8 : 5, class: j === p.k ? 'fl-coral' : 'fl-violet' })); [x, y] = [x - y, x + y]; } return out; },
                readout: (p) => { let x = 1, y = 0; for (let j = 0; j < p.k; j++) [x, y] = [x - y, x + y]; return `(1 + i)^${p.k} = **${x}${y >= 0 ? ' + ' : ' − '}${Math.abs(y)}i** · longitud ${Math.hypot(x, y).toFixed(2)} · ángulo ${45 * p.k}°`; },
                goal: (p) => p.k === 4,
                hint: "Debes girar 180° en pasos de 45°.",
                solution: { k: 4 },
              },
              explain: r`Cuatro pasos de 45° forman 180° (apuntando a lo largo del eje real negativo), y la longitud es $(\sqrt2)^4 = 4$: $(1+i)^4 = -4$. Verificar: $(1+i)^2 = 2i$ y $(2i)^2 = -4$. La multiplicación de números complejos suma sus ángulos y multiplica sus longitudes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una potencia de exponente grande",
              prompt: r`Simplifica $i^{2026}$. (Ingrese el número real al que equivale.)`,
              hint: r`Los poderes de $i$ se repiten cada 4: $i, -1, -i, 1$. Divide 2026 entre 4 y mira el resto.`,
              answer: -1,
              wrong: [{ v: 1, why: r`$2026 = 4 \times 506 + 2$, entonces $i^{2026} = i^2$.` }],
              explain: r`Las potencias de $i$ se repiten cada 4. $2026 \bmod 4 = 2$, por lo tanto $i^{2026} = i^2 = -1$.`,
            },
          ],
          recap: [
            r`$i^2 = -1$. Los números complejos tienen la forma $a + bi$.`,
            r`Haz aritmética como de costumbre, reemplazando $i^2$ por $-1$.`,
            r`Las potencias del ciclo $i$ con periodo 4: $i, -1, -i, 1$.`,
          ],
        },
        {
          id: 'complex-plane',
          title: "El plano complejo",
          summary: "Números como puntos",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una recta numérica 2D",
              body: r`Los números reales viven en una línea. Los números complejos viven en un **plano**: la parte real es la coordenada horizontal y la parte imaginaria es la vertical. Arrastra $z$.`,
              widget: {
                ...PLANE,
                params: { a: { min: -3.5, max: 3.5, step: 0.5, value: 3, slider: false }, b: { min: -3, max: 3, step: 0.5, value: 2, slider: false } },
                points: [{ x: (p) => p.a, y: (p) => p.b, drag: { x: 'a', y: 'b' }, color: 'blue', r: 8 }],
                extra: ({ plot, p, arrow }) => [vec(plot, arrow, p.a, p.b, 'blue')],
                readout: (p) => r`$z = ${cstr(p.a, p.b, 1)}$, $\quad |z| = \sqrt{${f2(p.a, 1)}^2 + ${f2(p.b, 1)}^2} = ${f2(Math.hypot(p.a, p.b))}$`,
              },
              after: r`La distancia desde 0 es el **módulo** $|z| = \sqrt{a^2 + b^2}$. Sumar números complejos es simplemente sumar vectores, de punta a cola.`,
            },
            {
              type: 'numeric',
              title: "Módulo",
              prompt: r`¿Qué es $|{-5} + 12i|$?`,
              answer: 13,
              wrong: [{ v: 7, why: r`Utiliza Pitágoras: $\sqrt{25 + 144}$.` }, { v: 17, why: r`$\sqrt{(-5)^2 + 12^2} = \sqrt{169}$.` }],
              explain: r`$\sqrt{25 + 144} = \sqrt{169} = 13$.`,
            },
            {
              type: 'mcq',
              title: "Conjugado",
              body: r`El **conjugado** de $z = a + bi$ es $\bar z = a - bi$: su imagen especular a través del eje real.`,
              prompt: r`¿Qué es $z \cdot \bar z$ para $z = 3 + 4i$?`,
              cols: 2,
              choices: [
                { t: '25', ok: true },
                { t: r`$9 - 16i^2$`, why: r`Eso lo simplifica aún más: $-16i^2 = +16$.` },
                { t: '−7', why: r`$(3 + 4i)(3 - 4i) = 9 - 16i^2 = 9 + 16$.` },
                { t: r`$9 + 16i$`, why: "Las partes imaginarias se cancelan por completo." },
              ],
              explain: r`$(3 + 4i)(3 - 4i) = 9 - 16i^2 = 9 + 16 = 25 = |z|^2$. Multiplicar un número por su conjugado siempre da el módulo al cuadrado, un número real. Ese es el truco para dividir números complejos.`,
            },
            {
              type: 'numeric',
              title: "Multiplicando",
              prompt: r`Multiplica $(1 + 2i)(3 - i)$. ¿Cuál es la parte **real** de la respuesta?`,
              answer: 5,
              wrong: [{ v: 1, why: r`Recuerda $i^2 = -1$, entonces $-2i^2 = +2$.` }],
              explain: r`$(1 + 2i)(3 - i) = 3 - i + 6i - 2i^2 = 3 + 5i + 2 = 5 + 5i$. Parte real **5**. Observa que los módulos también se multiplican: $\sqrt5 \times \sqrt{10} = \sqrt{50} = |5 + 5i|$.`,
            },
            {
              type: 'numeric',
              title: "Agregar es fácil",
              prompt: r`¿Cuál es la parte imaginaria de $(2 + 3i) + (1 - 5i)$?`,
              answer: -2,
              explain: r`Añade partes reales e imaginarias por separado: $(2 + 1) + (3 - 5)i = 3 - 2i$. En el plano, sumar números complejos es simplemente sumar flechas de punta a cola.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Distancia",
              prompt: r`¿A qué distancia están $1 + 2i$ y $4 + 6i$ en el plano complejo?`,
              hint: r`Resta: $(4 + 6i) - (1 + 2i) = 3 + 4i$. Su longitud es $\sqrt{3^2 + 4^2}$.`,
              answer: 5,
              wrong: [{ v: 7, why: r`La diferencia es $3 + 4i$. Su módulo es $\sqrt{9 + 16}$.` }],
              explain: r`La distancia es $|(4 + 6i) - (1 + 2i)| = |3 + 4i| = 5$.`,
            },
          ],
          recap: [
            r`$a + bi$ es el punto $(a, b)$ en el plano complejo.`,
            r`Módulo $|z| = \sqrt{a^2 + b^2}$. La suma de números complejos suma vectores.`,
            r`$z\bar z = |z|^2$.`,
          ],
        },
      ],
    },
    {
      title: "La multiplicación es rotación",
      summary: "Forma polar y fórmula de Euler.",
      lessons: [
        {
          id: 'rotation',
          title: "Rotaciones multiplicadas",
          summary: "Las longitudes se multiplican, los ángulos se suman.",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Multiplicar por i",
              prompt: r`Multiplica $3 + 1i$ por $i$. ¿Hacia dónde se mueve el punto?`,
              choices: [
                { t: r`A $-1 + 3i$: girado 90° en sentido antihorario`, ok: true },
                { t: r`A $3i + 1$: recién cambiado`, why: r`$i(3 + i) = 3i + i^2 = -1 + 3i$. El $i^2$ se convierte en $-1$.` },
                { t: r`A $3 - i$: reflejado`, why: r`$i(3 + i) = 3i + i^2 = -1 + 3i$.` },
              ],
              explain: r`$i(3 + i) = 3i + i^2 = -1 + 3i$. El punto $(3, 1)$ se mueve a $(-1, 3)$: un cuarto de vuelta en sentido antihorario. **Multiplicar por $i$ gira 90°.** Por eso $i^2 = -1$: dos cuartos de vuelta hacen media vuelta, que apunta en la dirección opuesta.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Multiplicar dos numeros",
              body: r`Arrastra $\blue{z}$ y $\coral{w}$. Mira su producto $\violet{zw}$. Compara los ángulos y las longitudes.`,
              widget: {
                ...PLANE,
                params: {
                  a: { min: -3.5, max: 3.5, step: 0.25, value: 1.5, slider: false }, b: { min: -3, max: 3, step: 0.25, value: 0.5, slider: false },
                  c: { min: -3.5, max: 3.5, step: 0.25, value: 1, slider: false }, d: { min: -3, max: 3, step: 0.25, value: 1, slider: false },
                },
                points: [
                  { x: (p) => p.a, y: (p) => p.b, drag: { x: 'a', y: 'b' }, color: 'blue', r: 7 },
                  { x: (p) => p.c, y: (p) => p.d, drag: { x: 'c', y: 'd' }, color: 'coral', r: 7 },
                ],
                extra: ({ plot, p, arrow }) => {
                  const re = p.a * p.c - p.b * p.d, im = p.a * p.d + p.b * p.c;
                  return [vec(plot, arrow, re, im, 'violet', 4.5), vec(plot, arrow, p.a, p.b, 'blue'), vec(plot, arrow, p.c, p.d, 'coral')];
                },
                readout: (p) => {
                  const re = p.a * p.c - p.b * p.d, im = p.a * p.d + p.b * p.c;
                  return r`Ángulos $|z| \cdot |w| = ${f2(Math.hypot(p.a, p.b))} \times ${f2(Math.hypot(p.c, p.d))} = ${f2(Math.hypot(re, im))} = |zw|$ $\quad$: $${Math.round(argDeg(p.a, p.b))}° + ${Math.round(argDeg(p.c, p.d))}° \equiv ${Math.round(argDeg(re, im))}°$`;
                },
              },
              after: r`::: key
Cuando multiplicas números complejos, sus **longitudes se multiplican** y sus **ángulos se suman**.
:::`,
            },
            {
              type: 'explain',
              title: "Forma polar",
              body: r`Cualquier número complejo se puede escribir usando su longitud $r = |z|$ y su ángulo $\theta$ (llamado **argumento**):
$$z = r(\cos\theta + i\sin\theta)$$
Al multiplicar dos números en esta forma, las fórmulas de suma de ángulos de la trigonometría dan
$$r_1 r_2\big(\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\big)$$
que es exactamente "las longitudes se multiplican, los ángulos se suman".`,
            },
            {
              type: 'numeric',
              title: "Ángulo de un producto",
              prompt: r`$z$ tiene un argumento de 30° y $w$ tiene un argumento de 50°. ¿Cuál es el argumento de $zw$?`,
              unit: '°',
              answer: 80,
              wrong: [{ v: 1500, why: "Los ángulos se suman al multiplicar. No se multiplican." }, { v: 20, why: "Suma los ángulos, no los restes." }],
              explain: r`Los ángulos suman: $30° + 50° = 80°$.`,
            },
            {
              type: 'numeric',
              title: "De vuelta al comienzo",
              prompt: r`Multiplicar por $\frac{1 + i}{\sqrt2}$ gira por $45°$ y no cambia las longitudes. ¿Cuántas veces debes multiplicar 1 por para volver a 1?`,
              answer: 8,
              explain: r`$8 \times 45° = 360°$. Entonces $\left(\frac{1 + i}{\sqrt2}\right)^8 = 1$: es una raíz octava de la unidad.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Multiplicación repetida",
              body: r`Sea $z = 2(\cos 30° + i\sin 30°)$, que tiene una longitud de 2 y un ángulo de 30°.`,
              prompt: r`¿Qué número real es $z^6$?`,
              hint: r`Las longitudes se multiplican y los ángulos se suman: $z^6$ tiene longitud $2^6$ y ángulo $6 \times 30° = 180°$. ¿Qué número real tiene ese ángulo?`,
              answer: -64,
              wrong: [{ v: 64, why: r`Los ángulos suman: $6 \times 30° = 180°$, que apunta a lo largo del eje real **negativo**.` }, { v: -12, why: r`Las longitudes se multiplican, no se suman: $2^6 = 64$.` }, { v: -1, why: r`El ángulo es recto, pero la longitud es $2^6 = 64$, no 1.` }],
              explain: r`Las longitudes se multiplican: $2^6 = 64$. Los ángulos suman: $6 \times 30° = 180°$, apuntando directamente a la izquierda. Entonces $z^6 = -64$. Expandir $(\sqrt3 + i)^6$ por fuerza bruta requeriría una página de álgebra; La forma polar lo hace en una línea.`,
            },
          ],
          recap: [
            r`Multiplicar por $i$ gira 90°.`,
            "En general: las longitudes se multiplican y los ángulos se suman.",
            r`Forma polar: $z = r(\cos\theta + i\sin\theta)$.`,
          ],
        },
        {
          id: 'euler',
          title: "Fórmula de Euler",
          summary: 'e^(iπ) + 1 = 0',
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Exponenciales que giran",
              body: r`Dado que multiplicar suma ángulos y multiplicar exponenciales suma exponentes ($e^a e^b = e^{a + b}$), es natural escribir un número complejo de longitud unitaria con ángulo $\theta$ (en radianes) como exponencial:
$$e^{i\theta} = \cos\theta + i\sin\theta$$
Esta es la **fórmula de Euler** (1748). Se puede demostrar a partir de la serie infinita para $e^x$, $\sin x$ y $\cos x$. A medida que $\theta$ crece, $e^{i\theta}$ viaja alrededor del círculo unitario.`,
              widget: {
                ...PLANE, xmin: -1.6, xmax: 1.6, ymin: -1.4, ymax: 1.4, grid: 0.5, maxWidth: 420,
                params: { t: { min: 0, max: 6.28, step: 0.01, value: 1, label: r`$\theta$`, color: 'violet', format: (v) => `${v.toFixed(2)} rad` } },
                extra: ({ plot, p, s, arrow }) => [
                  s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                  vec(plot, arrow, Math.cos(p.t), Math.sin(p.t), 'violet', 4),
                ],
                readout: (p) => r`$e^{i \cdot ${p.t.toFixed(2)}} = ${cstr(Math.cos(p.t), Math.sin(p.t))}$`,
              },
            },
            {
              type: 'mcq',
              title: "Media vuelta",
              prompt: r`Usando la fórmula de Euler, ¿qué es $e^{i\pi}$?`,
              cols: 2,
              choices: [
                { t: '−1', ok: true },
                { t: '1', why: r`$\pi$ radianes es media vuelta (180°), no una vuelta completa.` },
                { t: r`$i$`, why: r`$i$ es un cuarto de vuelta, $e^{i\pi/2}$.` },
                { t: r`$e^\pi$`, why: r`El $i$ lo hace girar alrededor del círculo en lugar de crecer.` },
              ],
              explain: r`$e^{i\pi} = \cos\pi + i\sin\pi = -1 + 0i = -1$. Reordenado, esto da
$$e^{i\pi} + 1 = 0,$$
A menudo se la llama la ecuación más bella de las matemáticas. Vincula cinco constantes fundamentales ($e$, $i$, $\pi$, 1 y 0) mediante suma, multiplicación y exponenciación, cada una exactamente una vez.`,
            },
            {
              type: 'numeric',
              title: "Cuarto de vuelta",
              prompt: r`$e^{i\pi/2} = a + bi$. ¿Qué es $b$?`,
              lhs: r`$b =$`,
              answer: 1,
              wrong: [{ v: 0, why: r`$\pi/2$ es 90°: recto hacia arriba del eje imaginario. Ese punto es $i$.` }],
              explain: r`$e^{i\pi/2} = \cos 90° + i\sin 90° = i$, entonces $a = 0$ y $b = 1$.`,
            },
            {
              type: 'numeric',
              title: "Un sexto de vuelta",
              prompt: r`$e^{i\pi/3}$ es un punto en el círculo unitario formando un ángulo de $60°$. ¿Cuál es su parte real?`,
              answer: Math.cos(Math.PI / 3),
              tol: 0.001,
              explain: r`$\cos 60° = 0.5$, entonces $e^{i\pi/3} = \frac12 + \frac{\sqrt3}{2}i$. Elevándolo a la sexta potencia se convierte en $6 \times 60° = 360°$: $\left(e^{i\pi/3}\right)^6 = 1$, por lo que es una sexta raíz de la unidad.`,
            },
            {
              type: 'numeric',
              title: "Longitud de una exponencial",
              prompt: r`¿Cuál es $|3e^{2i}|$, la distancia de $3e^{2i}$ desde el origen?`,
              answer: 3,
              explain: r`$|e^{i\theta}| = 1$ para cualquier $\theta$ real (es un punto en el círculo unitario), entonces $|3e^{2i}| = 3$. El exponente establece el ángulo (aquí 2 radianes), el factor al frente establece la longitud.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La potencia i elevada a i",
              prompt: r`Usando $i = e^{i\pi/2}$, ¿qué tipo de número es $i^i$?`,
              choices: [
                { t: r`Un número real: $e^{-\pi/2} \approx 0.208$`, ok: true },
                { t: "Un número puramente imaginario", why: r`$i^i = (e^{i\pi/2})^i = e^{i^2 \pi/2} = e^{-\pi/2}$, que es real.` },
                { t: "no esta definido", why: "Está definido (con una elección estándar de ángulo) y el valor es sorprendentemente real." },
              ],
              explain: r`$i^i = \left(e^{i\pi/2}\right)^i = e^{i \cdot i \cdot \pi/2} = e^{-\pi/2} \approx 0.208$. ¡Un número "imaginario" elevado a una potencia imaginaria da un número real! (Estrictamente, también puedes usar los ángulos $\pi/2 + 2\pi k$, que dan otros valores reales. $e^{-\pi/2}$ es la opción estándar).`,
            },
          ],
          recap: [
            r`Fórmula de Euler: $e^{i\theta} = \cos\theta + i\sin\theta$.`,
            r`$e^{i\pi} + 1 = 0$.`,
            r`Cualquier número complejo es $re^{i\theta}$: una longitud multiplicada por una rotación.`,
          ],
        },
        {
          id: 'roots-unity',
          title: "Raíces de la unidad",
          summary: "Polígonos de ecuaciones",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Las raíces enésimas de 1",
              body: r`Las soluciones de $z^n = 1$ están espaciadas uniformemente alrededor del círculo unitario: ángulos $\frac{360°k}{n}$ para $k = 0, 1, \ldots, n - 1$. Forman un polígono regular.`,
              widget: {
                ...PLANE, xmin: -1.6, xmax: 1.6, ymin: -1.4, ymax: 1.4, grid: 0.5, maxWidth: 420,
                params: { n: { min: 2, max: 12, step: 1, value: 5, label: '$n$', color: 'teal', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const pts = Array.from({ length: p.n }, (_, k) => [Math.cos((2 * Math.PI * k) / p.n), Math.sin((2 * Math.PI * k) / p.n)]);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }),
                    s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: 'fl-teal', opacity: 0.2, stroke: 'var(--teal)', 'stroke-width': 2 }),
                    ...pts.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 7, class: 'fl-teal', stroke: 'var(--card)', 'stroke-width': 2 })),
                  ];
                },
                readout: (p) => r`$z^{${p.n}} = 1$ tiene soluciones ${p.n}, en múltiplos de $${f2(360 / p.n)}°$`,
              },
            },
            {
              type: 'numeric',
              title: "¿Cuántas raíces cúbicas?",
              prompt: r`¿Cuántos números complejos $z$ satisfacen $z^3 = 1$?`,
              answer: 3,
              wrong: [{ v: 1, why: r`$z = 1$ es uno. Piensa en las rotaciones: ¿qué ángulos, triplicados, forman un número entero de vueltas completas?` }],
              explain: r`Tres: los ángulos $0°$, $120°$ y $240°$ en el círculo unitario, porque triplicando cada uno de ellos se obtienen $0°$, $360°$ o $720°$, todos giros completos.`,
            },
            {
              type: 'mcq',
              title: "Cuartas raíces",
              prompt: r`¿Cuáles son las soluciones de $z^4 = 1$?`,
              cols: 2,
              choices: [
                { t: r`$1, i, -1, -i$`, ok: true },
                { t: r`Sólo $1, -1$`, why: r`Esos son los verdaderos. $i^4 = 1$ y $(-i)^4 = 1$ también.` },
                { t: r`$1, 2, 3, 4$`, why: r`$2^4 = 16$, no 1.` },
              ],
              explain: r`Los ángulos son $0°, 90°, 180°, 270°$: los puntos $1, i, -1, -i$, formando un cuadrado.`,
            },
            {
              type: 'numeric',
              title: "Espaciados uniformemente",
              prompt: r`Las cinco raíces quintas de la unidad están espaciadas uniformemente alrededor del círculo unitario. ¿Cuál es el ángulo entre raíces vecinas?`,
              unit: '°',
              answer: 72,
              explain: r`$\frac{360°}{5} = 72°$: forman un pentágono regular, comenzando en 1. En general, las raíces de la unidad $n$th son las esquinas de un góno $n$ regular.`,
            },
            {
              type: 'numeric',
              title: "Raíces compartidas",
              prompt: r`¿Cuántas de las doce raíces duodécimas de la unidad son también raíces cuartas de la unidad?`,
              hint: r`Las raíces número 12 se encuentran cada $30°$; las cuartas raíces se encuentran cada $90°$. ¿Cuántos de los pasos de $30°$ llegan a un múltiplo de $90°$?`,
              answer: 4,
              wrong: [{ v: 3, why: r`Cuenta 1 también: las cuartas raíces están en $0°, 90°, 180°, 270°$.` }, { v: 12, why: r`Sólo cuentan aquellos cuya cuarta potencia es 1: ángulos que son múltiplos de $90°$.` }],
              explain: r`Las raíces número 12 se encuentran en múltiplos de $30°$; las cuartas raíces, $1, i, -1, -i$, están en múltiplos de $90°$, que se encuentran entre ellas. Entonces **4** son compartidos. En general, las raíces de la unidad $d$th están dentro de las raíces $n$th exactamente cuando $d$ divide a $n$: el cuadrado se encuentra dentro del gónodo 12, al igual que el triángulo y el hexágono.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ellos cancelan",
              prompt: r`¿Cuál es la suma de las cinco soluciones de $z^5 = 1$?`,
              hint: r`Imagina las cinco raíces como flechas desde 0, distribuidas uniformemente alrededor del círculo. Agregados de la nariz a la cola, se equilibran.`,
              answer: 0,
              wrong: [{ v: 5, why: "Imagínese cinco flechas iguales apuntando uniformemente alrededor del círculo. ¿A qué suman?" }, { v: 1, why: "Las raíces están distribuidas uniformemente alrededor del círculo, por lo que por simetría se equilibran." }],
              explain: r`Cinco flechas iguales, espaciadas uniformemente alrededor de un círculo, se equilibran perfectamente: su suma es **0**. Girar todo el conjunto 72° lo deja sin cambios, por lo que la suma tampoco cambia con esa rotación. El único número que permanece igual cuando se gira es 0. Esto es válido para todos los $n \ge 2$.`,
            },
          ],
          recap: [
            r`$z^n = 1$ tiene soluciones $n$, espaciadas uniformemente alrededor del círculo unitario.`,
            "Forman un n-gon regular. Su suma es 0 (para n ≥ 2).",
            "Las ecuaciones en números complejos tienen imágenes: el álgebra y la geometría se fusionan.",
          ],
        },
      ],
    },
    {
      title: "Números complejos en acción",
      summary: "Por qué los polinomios tienen raíces y funcionan como mapas.",
      lessons: [
        {
          id: 'winding',
          title: "Por qué todo polinomio tiene una raíz",
          summary: "Contar raíces enrollando",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿Cuántas raíces?",
              prompt: r`Contando raíces complejas (y raíces repetidas), ¿cuántas soluciones tiene una ecuación polinómica de grado 3, como $z^3 - 2z + 2 = 0$?`,
              cols: 2,
              choices: [
                { t: "exactamente 3", ok: true },
                { t: "Depende de los coeficientes: 1 o 3.", why: "Esto es cierto para las raíces reales. Contando raíces complejas, siempre hay exactamente 3." },
                { t: "infinitamente muchos", why: "Un polinomio distinto de cero de grado 3 puede ser cero sólo en 3 puntos." },
                { t: "Ninguno, a veces", why: "En los números complejos, todo polinomio de grado 1 o más tiene al menos una raíz." },
              ],
              hint: r`En los números reales, un cúbico puede tener tan solo 1 raíz. Permita números complejos y cada polinomio de grado $n$ se divida completamente en corchetes $n$ como $(z - r)$, uno por raíz.`,
              explain: r`En los números complejos, cada polinomio de grado $n$ tiene exactamente raíces $n$ (contando repeticiones). Este **teorema fundamental del álgebra**, demostrado convincentemente por primera vez por Gauss en 1799, es la razón por la que los números complejos son "suficientes": nunca es necesario inventar nuevos números para resolver ecuaciones polinómicas. Aquí tienes una hermosa manera de ver por qué es verdad.`,
            },
            {
              type: 'explain',
              title: "Siguiendo la imagen",
              body: r`Toma un círculo $|z| = R$ en el plano complejo y observe hacia dónde va $p(z)$ mientras $z$ lo rodea. La imagen es un bucle cerrado en el plano $w$. Cuenta cuántas veces da vueltas alrededor de $0$: su **número de bobinado**.

- Para un círculo pequeño, $p(z)$ permanece cerca de $p(0)$, por lo que (si es $p(0) \ne 0$) el bucle no gira alrededor de 0 en absoluto.
- Para un círculo enorme, $p(z) \approx z^n$, que gira $n$ veces alrededor de 0.

El número de devanado solo puede cambiar cuando el bucle pasa **por** 0, es decir, cuando el círculo pasa por una raíz.`,
            },
            {
              type: 'interactive',
              title: "Observa cuántas vueltas da",
              body: r`La curva de coral es la imagen del círculo $|z| = R$ debajo de $p(z) = z^3 - 2z + 2$, escalada para ajustarse; el punto negro es $0$. Haga crecer el círculo y observe cómo salta el número sinuoso. Encuentra un radio donde la curva gira alrededor de 0 **exactamente dos veces**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 400,
                params: { R: { min: 0.2, max: 2.5, step: 0.01, value: 0.6, label: "radio del círculo R", color: 'violet', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => {
                  const P = cubicImage(p.R), sc = Math.max(3, ...P.map(([x, y]) => Math.hypot(x, y))) * 1.05;
                  return [
                    s('line', { x1: plot.X(-1.25), x2: plot.X(1.25), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--line-2)' }),
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.25), y2: plot.Y(1.25), stroke: 'var(--line-2)' }),
                    s('path', { d: P.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x / sc).toFixed(1)} ${plot.Y(y / sc).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-ink' }),
                  ];
                },
                readout: (p) => `Número de bobinado alrededor de 0: **${winding(p.R)}** · entonces ${winding(p.R)} root${winding(p.R) === 1 ? '' : 's'} dentro de $|z| < ${p.R.toFixed(2)}$`,
                goal: (p) => winding(p.R) === 2,
                hint: "Empiece poco a poco y haga crecer el círculo lentamente; observe el momento en que el bucle rodea por primera vez el punto.",
                solution: { R: 1.4 },
              },
              explain: r`El número de devanado salta de 0 a 2 en $R \approx 1.06$ (donde el círculo cruza dos raíces complejas, $0.88 \pm 0.59i$) y de 2 a 3 en $R \approx 1.77$ (la raíz real $-1.77$). El número de bobinado cuenta las raíces dentro del círculo. Dado que un círculo enorme gira $n$ veces pero uno pequeño 0 veces, el círculo debe cruzar raíces en el camino: tiene que haber $n$ de ellas.`,
            },
            {
              type: 'numeric',
              title: "Grandes círculos",
              prompt: r`En un círculo muy grande, $p(z) = z^5 + 3z^2 - 7$ se comporta como $z^5$. ¿Cuántas veces su imagen gira alrededor de 0?`,
              answer: 5,
              wrong: [{ v: 1, why: r`Cuando $z$ da una vuelta, su ángulo aumenta en $360°$, por lo que el ángulo de $z^5$ aumenta en $5 \times 360°$.` }, { v: 3, why: "Para |z| grandes domina el poder supremo." }],
              explain: r`A medida que $z$ da una vuelta, su ángulo crece en $360°$, por lo que el ángulo de $z^5$ crece en $5 \times 360°$: cinco vueltas. Entonces este polinomio tiene exactamente 5 raíces, todas dentro de un círculo lo suficientemente grande.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no sólo los reales?",
              prompt: r`$x^2 + 1 = 0$ no tiene soluciones reales. ¿Por qué el sinuoso argumento no contradice eso?`,
              choices: [
                { t: "El argumento encuentra las raíces en el plano complejo: aquí están ±i, fuera de la recta real", ok: true },
                { t: "El argumento sinuoso sólo funciona para grados impares", why: "Funciona para todos los grados. Las raíces que encuentre pueden ser simplemente complejas." },
                { t: "x² + 1 no es un polinomio", why: "Es un polinomio de grado 2 y el teorema le da 2 raíces: ±i." },
              ],
              explain: r`Las raíces de $z^2 + 1$ son $\pm i$, a una distancia 1 de 0. Un círculo de radio $R < 1$ gira 0 veces; $R > 1$ da cuerda dos veces. Los números reales por sí solos no están "cerrados" al resolver polinomios; son los números complejos, que es el contenido del teorema fundamental del álgebra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Raíces dentro de un círculo.",
              prompt: r`¿Cuántas raíces de $z^3 - 2z + 2$ se encuentran dentro del círculo $|z| < 1.5$?`,
              hint: r`Utiliza la idea de antes en esta lección: el número de devanado de la imagen del círculo $|z| = 1.5$ cuenta las raíces dentro de él.`,
              answer: 2,
              wrong: [{ v: 3, why: "La raíz real, cerca de −1,77, se encuentra fuera del radio 1,5." }, { v: 1, why: r`Las dos raíces complejas $0.88 \pm 0.59i$ tienen $|z| \approx 1.06$, ambas en su interior.` }],
              explain: r`Las dos raíces complejas tienen $|z| \approx 1.06$, en su interior; la verdadera raíz $-1.77$ se encuentra afuera. Los números de devanado cuentan las raíces sin encontrarlas, una herramienta que los ingenieros utilizan para comprobar si los sistemas de control son estables (el **criterio de estabilidad de Nyquist**).`,
            },
          ],
          recap: [
            "Teorema fundamental del álgebra: un polinomio de grado n tiene exactamente n raíces complejas.",
            "El número de enrollamiento de p(círculo) alrededor de 0 cuenta las raíces dentro del círculo.",
            "Los círculos pequeños se enrollan 0 veces, los grandes n veces, por lo que deben haber n raíces en el medio.",
          ],
        },
        {
          id: 'maps',
          title: "Funciones complejas como mapas",
          summary: "Cuadrar, invertir y diseñar alas.",
          icon: 'pencil',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Multiplica todo por i",
              prompt: "Si multiplicas cada punto del plano complejo por i, ¿qué pasa con todo el plano?",
              choices: [
                { t: "Gira 90° en sentido antihorario aproximadamente 0", ok: true },
                { t: "Duplica su tamaño", why: r`$|i| = 1$, por lo que las longitudes no cambian: multiplicar por $i$ solo gira.` },
                { t: "Se voltea al revés", why: "Multiplicar por i gira 90°; hacerlo dos veces (multiplicar por −1) lo pondría patas arriba." },
              ],
              explain: r`Multiplicar por $i$ gira cada punto por $90°$. Las funciones más complicadas también mueven puntos, pero de maneras más interesantes: piense en una función compleja $f(z)$ como un **mapa** que toma el plano y le da nueva forma.`,
            },
            {
              type: 'explain',
              title: "Cuadrar e invertir",
              body: r`En forma polar, $z = re^{i\theta}$:

- $z^2 = r^2 e^{2i\theta}$: las longitudes se elevan al cuadrado y **los ángulos se duplican**. La mitad superior del avión se estira para cubrir todo el avión.
- $\frac1z = \frac1r e^{-i\theta}$: los puntos dentro del círculo unitario se intercambian con puntos fuera y se voltean a lo largo del eje real.

Estos mapas distorsionan los tamaños, pero (salvo algunos puntos especiales) preservan los **ángulos** entre las curvas: pequeños cuadrados se asignan a pequeños cuadrados, simplemente inclinados y escalados. Mapas como este se llaman **conformales**.`,
            },
            { /*anim:complex*/
              type: 'explain',
              kicker: "Explora",
              title: "Los cuadrados permanecen cuadrados",
              body: r`Una cuadrícula de pequeños cuadrados en el primer cuadrante, empujada a través de $w = z^a$ mientras el poder $a$ se desliza de 1 (no hacer nada) a 2 (cuadrado). Observa las celdas sombreadas {amber:} y los cruces de las líneas de cuadrícula {blue:vertical} y {coral:horizontal}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.1, xmax: 3.1, ymin: -0.35, ymax: 3.1, grid: false, axes: false, maxWidth: 520, clipExtra: true,
                animate: { param: 't', speed: 1, max: 10, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const a = 1 + confS(p.t), els = [], N = 6, h = 0.2;
                  const f = (x, y) => { const r = Math.hypot(x, y) ** a, th = a * Math.atan2(y, x); return [r * Math.cos(th), r * Math.sin(th)]; };
                  const P = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('');
                  els.push(s('line', { x1: plot.X(-3.1), x2: plot.X(3.1), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-0.35), y2: plot.Y(3.1), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  // shaded cells
                  for (const [i, j] of [[4, 1], [2, 3], [5, 4], [1, 1]]) {
                    const pts = [];
                    for (let k = 0; k <= 8; k++) pts.push(f((i + k / 8) * h, j * h));
                    for (let k = 0; k <= 8; k++) pts.push(f((i + 1) * h, (j + k / 8) * h));
                    for (let k = 8; k >= 0; k--) pts.push(f((i + k / 8) * h, (j + 1) * h));
                    for (let k = 8; k >= 0; k--) pts.push(f(i * h, (j + k / 8) * h));
                    els.push(s('path', { d: P(pts) + 'Z', class: 'fl-amber', opacity: 0.6 }));
                  }
                  for (let i = 1; i <= N; i++) {
                    const c = i * h, v = [], hz = [];
                    for (let k = 0; k <= 40; k++) { v.push(f(c, (N * h * k) / 40)); hz.push(f((N * h * k) / 40, c)); }
                    els.push(s('path', { d: P(v), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2 }));
                    els.push(s('path', { d: P(hz), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2 }));
                  }
                  return els;
                },
                readout: (p) => `$w = z^{${fix(1 + confS(p.t), 2)}}$ · la cuadrícula se dobla, pero cada cruce permanece en ángulo recto`,
              },
              after: r`La cuadrícula se curva y se estira, y el cuarto de plano se abre en un medio plano (los ángulos se duplican). Pero cada **pequeño** cuadrado sigue siendo un cuadrado: puede crecer y girar, pero sus esquinas siguen siendo ángulos rectos. Los mapas con esta propiedad se llaman **conformes** y toda función compleja con una derivada (que no sea cero) la tiene. Es por eso que los ingenieros pueden usarlos para desviar el flujo simple alrededor de un círculo hacia el flujo alrededor de un ala.`,
            },
            {
              type: 'numeric',
              title: "Cuadrarlo",
              prompt: r`¿Qué es $|z^2|$ para $z = 1 + i$? (Pista: $|1 + i| = \sqrt2$.)`,
              answer: 2,
              wrong: [{ v: Math.SQRT2, tol: 0.01, why: "Elevar al cuadrado la longitud: (√2)²." }, { v: 4, why: r`$|z|^2 = (\sqrt2)^2 = 2$.` }],
              explain: r`$|z^2| = |z|^2 = 2$, y el ángulo se duplica de $45°$ a $90°$, entonces $(1 + i)^2 = 2i$. Verificar: $(1 + i)^2 = 1 + 2i + i^2 = 2i$ ✓.`,
            },
            {
              type: 'interactive',
              title: "Diseñar un ala",
              body: r`El **mapa de Joukowski** $w = z + \frac1z$ convierte círculos en otras formas. El círculo aquí siempre pasa por $z = 1$; mueves su centro. Mueve el centro ligeramente **izquierda** y ligeramente **hacia arriba** para convertir la imagen en un perfil de ala curva y de punta redondeada (un **perfil aerodinámico**).`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.6, xmax: 2.6, ymin: -1.2, ymax: 1.4, grid: false, axes: false, maxWidth: 520,
                params: { cx: { min: -0.3, max: 0.1, step: 0.01, value: 0, slider: false }, cy: { min: -0.3, max: 0.4, step: 0.01, value: 0, slider: false } },
                extra: ({ plot, p, s }) => {
                  const W = joukowski(p.cx, p.cy), R = Math.hypot(1 - p.cx, p.cy);
                  return [
                    s('circle', { cx: plot.X(p.cx), cy: plot.Y(p.cy), r: plot.X(R) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                    s('path', { d: W.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2.5 }),
                  ];
                },
                points: [{ x: (p) => p.cx, y: (p) => p.cy, drag: { x: 'cx', y: 'cy' }, color: 'coral' }],
                readout: (p) => (Math.abs(p.cx) < 0.005 && Math.abs(p.cy) < 0.005 ? "Centro en 0: el círculo unitario se asigna a un segmento plano de −2 a 2." : p.cx < -0.01 && p.cy > 0.02 ? "**Un perfil aerodinámico curvado**: nariz redondeada, cola afilada, curvada hacia arriba." : "Siga ajustando: la izquierda da espesor, arriba da curvatura."),
                goal: (p) => p.cx <= -0.03 && p.cx >= -0.25 && p.cy >= 0.04 && p.cy <= 0.25,
                hint: "Arrastra el punto de coral un poco hacia la izquierda (para una nariz gruesa y redondeada) y un poco hacia arriba (para una forma arqueada).",
                solution: { cx: -0.1, cy: 0.1 },
              },
              explain: r`Mover el centro a la izquierda espesa la forma hasta convertirla en una nariz redondeada; moverlo hacia arriba lo dobla hasta formar un ala arqueada y **combada**; y como el círculo pasa por $z = 1$, la cola es afilada. En 1910, Nikolai Joukowski utilizó este mapa para calcular la sustentación en dichas alas, ya que el flujo de aire alrededor de un círculo es fácil de calcular y el mapa conforme lo traslada al ala.`,
            },
            {
              type: 'mcq',
              title: "Por qué son importantes los ángulos",
              prompt: r`¿Por qué es útil para los ingenieros que funciones complejas como $z + \frac1z$ conserven los ángulos?`,
              choices: [
                { t: "Llevan soluciones de problemas de flujo y campo desde formas simples (como círculos) hasta formas complicadas, manteniéndolas válidas.", ok: true },
                { t: "Hacen que los dibujos se vean más bonitos.", why: "El valor es matemático: las ecuaciones para el flujo de fluido ideal, el calor y los campos eléctricos quedan resueltas después de un mapa conforme." },
                { t: "Son las únicas funciones que las computadoras pueden dibujar", why: "Las computadoras pueden dibujar cualquier función. Los mapas conformes son especiales porque preservan las ecuaciones de la física." },
              ],
              explain: r`El flujo de fluido ideal, el flujo de calor estable y los campos electrostáticos obedecen a la ecuación de Laplace, que permanece cierta bajo mapas conformes. Entonces, los ingenieros resuelven un problema alrededor de un círculo o en una franja, luego asignan la respuesta a un ala, una aleta de enfriamiento o el borde de un capacitor. Antes de las computadoras, ésta era una de las herramientas más poderosas de las matemáticas aplicadas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Al revés",
              prompt: r`Bajo el mapa $w = \frac1z$, ¿qué es $|w|$ para $z = 2i$?`,
              answer: 0.5,
              wrong: [{ v: 2, why: r`$\left|\frac1z\right| = \frac{1}{|z|}$: swaps de inversión grandes y pequeños.` }],
              explain: r`$\frac{1}{2i} = -\frac{i}{2}$, con $|w| = \frac12$: un punto fuera del círculo unitario aterriza dentro, a la distancia recíproca y con su ángulo negado (de $90°$ a $-90°$). La inversión asigna círculos a círculos (o líneas), y es un ingrediente clave en la geometría hiperbólica de las impresiones *Circle Limit* de Escher.`,
            },
          ],
          recap: [
            "Las funciones complejas son mapas del plano: z² cuadrados de longitudes y ángulos dobles; 1/z da la vuelta al avión.",
            "Estos mapas preservan los ángulos (conformes), llevando soluciones físicas a nuevas formas.",
            "El mapa de Joukowski convierte los círculos en perfiles aerodinámicos.",
          ],
        },
      ],
    },
  ],
};
