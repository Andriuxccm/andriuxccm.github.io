import * as Dw from '../lib/draw.js';
const r = String.raw;

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// necklaces of 6 beads, two colours: pattern p is a 6-bit number; its rotations
const rot6 = (p, k) => ((p << k) | (p >> (6 - k))) & 63;
const orbit6 = (p) => [...new Set([0, 1, 2, 3, 4, 5].map((k) => rot6(p, k)))];

// the eight symmetries of a square: rotations by 0, 90, 180, 270 degrees, then flips in four mirror lines (given by their angle)
const SQ_MOVES = [["no hacer nada", 'rot', 0], ["cuarto de vuelta", 'rot', 90], ["media vuelta", 'rot', 180], ["tres cuartos de vuelta", 'rot', 270], ["voltear en la línea vertical", "voltear", 90], ["voltear en la línea horizontal", "voltear", 0], ["voltear en diagonal", "voltear", 45], ["voltear en la otra diagonal", "voltear", 135]];
const sqPhase = (t) => { const k = Math.floor(t / 4) % 8, u = Math.min(1, Math.max(0, ((t % 4) - 0.5) / 1.8)); return { k, e: u * u * (3 - 2 * u) }; };

export default {
  id: 'groups',
  subject: 'math',
  title: "Simetría y grupos",
  level: "Avanzado",
  cover: 'groups',
  tagline: "Las matemáticas de la simetría: de los triángulos a los relojes, los collares, los cubos de Rubik y la física.",
  description: r`¿Qué tienen en común un copo de nieve, un cubo de Rubik, la aritmética del reloj y la conservación de la energía? Simetría. Voltee y rote formas para descubrir cómo se combinan las simetrías, aprenda las cuatro reglas simples que definen un **grupo**, vea por qué la simetría es una de las ideas más profundas de la física y use grupos para contar collares y moléculas.`,
  prereq: "Lógica y demostración",
  chapters: [
    {
      title: "Simetrías",
      summary: "Movimientos que no cambian nada.",
      lessons: [
        {
          id: 'symmetries',
          title: "Simetrías de formas",
          summary: "Rotaciones y volteretas",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "¿Qué es una simetría?",
              body: r`Una **simetría** de una forma es un movimiento que la deja exactamente igual: encaja perfectamente en su propio contorno. Imagínese la forma recortada de una tabla. Si alguien lo movió mientras no mirabas, una simetría es un movimiento que no pudiste detectar.

Para realizar un seguimiento, **numeraremos las esquinas**. Los números nos permiten ver qué simetría se aplicó, aunque el contorno parece idéntico.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Coincidir con el objetivo",
              prompt: r`Usa los botones para hacer que tu cuadrado coincida con el objetivo.`,
              widget: { kind: 'symmetry', n: 4, target: { k: 2, f: 0 }, hint: "Mira hacia dónde debe ir la esquina 1." },
              explain: r`Dos cuartos de vuelta, una **rotación de 180°**, colocan la esquina 1 en la parte inferior derecha, coincidiendo con el objetivo.`,
            },
            {
              type: 'numeric',
              title: "Cuéntalos",
              prompt: r`¿Cuántas simetrías diferentes tiene un cuadrado? (Cuenta "no hacer nada" como uno).`,
              hint: r`Cuenta las vueltas (sin hacer nada, un cuarto de vuelta, media vuelta, tres cuartos), luego los giros: ¿cuántas líneas especulares tiene un cuadrado?`,
              answer: 8,
              wrong: [{ v: 4, why: "Eso cuenta las rotaciones (0°, 90°, 180°, 270°). No te olvides de las volteretas." }, { v: 7, why: "Incluir la identidad, “no hacer nada”: siempre cuenta." }, { v: 6, why: "Hay cuatro líneas especulares: dos que pasan por esquinas opuestas y dos que pasan por puntos medios de lados opuestos." }],
              explain: r`**4 rotaciones** (0°, 90°, 180°, 270°) y **4 reflejos** (dos líneas de espejo diagonales, más las horizontales y verticales): 8 en total. Otra forma de verlo: la esquina 1 puede ir a cualquiera de los 4 lugares, y luego la forma se invierte o no: $4 \times 2 = 8$.`,
            },
            { /*anim:groups*/
              type: 'explain',
              kicker: "Explora",
              title: "Los ocho movimientos",
              body: r`Aquí están todas las simetrías de un cuadrado, una tras otra. El contorno tenue es la ranura del cuadrado, que nunca se mueve; los números muestran dónde termina cada esquina.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.7, xmax: 1.7, ymin: -1.7, ymax: 1.7, grid: false, axes: false, maxWidth: 300,
                animate: { param: 't', speed: 1, max: 32, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { k, e } = sqPhase(p.t), [, kind, ang] = SQ_MOVES[k], els = [], A = (ang * Math.PI) / 180;
                  // corners 1 to 4, anticlockwise from the top right
                  const C = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
                  const move = ([x, y]) => {
                    if (kind === 'rot') { const a = A * e, c = Math.cos(a), sn = Math.sin(a); return [c * x - sn * y, sn * x + c * y]; }
                    // flip in the line at angle A: the component across the line shrinks to zero and comes out the other side
                    const ux = Math.cos(A), uy = Math.sin(A), along = x * ux + y * uy, across = -x * uy + y * ux, f = Math.cos(Math.PI * e);
                    return [along * ux - f * across * uy, along * uy + f * across * ux];
                  };
                  els.push(s('rect', { x: plot.X(-1), y: plot.Y(1), width: plot.X(1) - plot.X(-1), height: plot.Y(-1) - plot.Y(1), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
                  if (kind === 'flip') { const ux = Math.cos(A), uy = Math.sin(A); els.push(s('line', { x1: plot.X(-1.6 * ux), y1: plot.Y(-1.6 * uy), x2: plot.X(1.6 * ux), y2: plot.Y(1.6 * uy), stroke: 'var(--ink-2)', 'stroke-width': 1.5, 'stroke-dasharray': '7 5' })); }
                  if (kind === 'rot' && ang > 0) els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-ink' }));
                  const M = C.map(move);
                  els.push(s('path', { d: M.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
                  // a coloured corner flag makes flips visible even mid-move
                  const [fx, fy] = move([0.55, 0.55]);
                  els.push(s('circle', { cx: plot.X(fx), cy: plot.Y(fy), r: 7, class: 'fl-coral' }));
                  M.forEach(([x, y], i) => els.push(s('text', { x: plot.X(x * 1.22), y: plot.Y(y * 1.22) + 5, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--ink)', text: String(i + 1) })));
                  return els;
                },
                readout: (p) => { const { k } = sqPhase(p.t); return `mover ${k + 1} de 8: **${SQ_MOVES[k][0]}**`; },
              },
              after: r`Cuatro vueltas y cuatro vueltas: ocho simetrías en total, y ninguna más. Cualquier simetría debe enviar la esquina 1 a una de las 4 esquinas, y luego la esquina 2 solo puede ir a uno de los 2 vecinos de esa esquina, por lo que hay como máximo $4 \times 2 = 8$. Observa que cada giro invierte el orden de los números alrededor del cuadrado (en el sentido contrario a las agujas del reloj se convierte en el sentido de las agujas del reloj), mientras que cada giro lo mantiene.`,
            },
            {
              type: 'numeric',
              title: "Hexágonos",
              prompt: r`¿Cuántas simetrías tiene un hexágono regular (como un copo de nieve)?`,
              hint: r`Como el cuadrado: cuenta las vueltas (6, incluido no hacer nada), luego las líneas especulares (6).`,
              answer: 12,
              wrong: [{ v: 6, why: "Eso cuenta sólo las rotaciones. También hay 6 líneas de espejos." }, { v: 720, why: r`Así es $6!$, cada reordenamiento posible de las esquinas. La mayoría de los reordenamientos desgarran el hexágono: los vecinos deben seguir siendo vecinos.` }],
              explain: r`La esquina 1 puede ir a cualquiera de las 6 posiciones y la forma se puede voltear o no: $6 \times 2 = 12$. En general, un $n$-gon normal tiene simetrías $2n$: rotaciones $n$ y reflexiones $n$. Esta colección se llama **grupo diédrico** $D_n$.`,
            },
            {
              type: 'numeric',
              title: "Girando un cubo",
              prompt: r`¿Cuántas rotaciones (incluido no hacer nada) hacen que un cubo esté sobre sí mismo?`,
              hint: r`Cualquiera de las 6 caras puede acabar en lo más alto. Con esa cara arriba, ¿cuántos cuartos de vuelta aún son posibles?`,
              answer: 24,
              explain: r`Cualquiera de las 6 caras puede estar en la parte superior y luego el cubo se puede girar en 4 direcciones alrededor del eje vertical: $6 \times 4 = 24$. Incluyendo reflejos se duplica a 48.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Un objetivo más complicado",
              prompt: r`Coincide con este objetivo. Observa que los números ahora están al revés: necesitará darle la vuelta.`,
              widget: { kind: 'symmetry', n: 4, target: { k: 1, f: 1 }, hint: "Voltee primero, luego vea qué rotación se necesita." },
              explain: r`Unidireccional: **girar y luego rotar 90°**. Cada simetría del cuadrado se puede construir solo a partir de estos dos movimientos, R y F, por lo que decimos que **generan** el grupo.`,
            },
          ],
          recap: [
            "Una simetría es un movimiento que deja una forma con el mismo aspecto.",
            r`Un $n$-gon normal tiene simetrías $2n$: rotaciones $n$ y reflexiones $n$.`,
            "Cada simetría de un cuadrado se puede construir con una rotación y un giro.",
          ],
        },
        {
          id: 'combining',
          title: "Composición de simetrías",
          summary: "El orden importa",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Se mueve en secuencia",
              body: r`Hacer una simetría y luego otra siempre da **otra simetría**: la forma todavía se ajusta a su contorno. Prueba secuencias de movimientos en el triángulo. La lectura nombra la simetría única a la que suma cada secuencia.`,
              widget: { kind: 'symmetry', n: 3 },
              after: r`Prueba **R, luego R, luego R**: tres giros de 120° te devuelven al inicio, la **identidad**. Prueba **F y luego F**: voltear dos veces también se deshace.`,
            },
            {
              type: 'mcq',
              title: "¿Importa el orden?",
              widget: {
                kind: 'figure', h: 240, label: "Un triángulo equilátero con esquinas numeradas 1 en la parte superior, 2 y 3 en el sentido de las agujas del reloj.", maxWidth: 460,
                draw: () => {
                  const O = [220, 135], P = [90, -30, 210].map((d) => Dw.onCircle(O, 95, d));
                  return [Dw.poly(P, { fill: 'blue' }), ...P.map((p, i) => Dw.label(p[0] + (i === 0 ? 0 : i === 1 ? 18 : -18), p[1] + (i === 0 ? -12 : 20), String(i + 1), { size: 18 })),
                    Dw.seg([O[0], 20], [O[0], 230], { color: 'coral', width: 2, dash: '6 5' }), Dw.label(O[0] + 8, 228, "F cruza esta línea", { size: 13, anchor: 'start', color: 'coral' }),
                    Dw.curve([...Array(21)].map((_, i) => Dw.onCircle(O, 40, 10 + i * 6)), { color: 'teal', width: 2.5 }), Dw.label(430, 90, "R: girar 120°", { size: 14, color: 'teal' }), Dw.label(430, 112, "en sentido antihorario", { size: 14, color: 'teal' })];
                },
              },
              prompt: r`Comience con la esquina 1 en la parte superior del triángulo (esquinas numeradas 1, 2, 3 en el sentido de las agujas del reloj). Haz **R y luego F**. ¿Qué esquina termina arriba? (R es una rotación de 120° en sentido antihorario, F es un giro a lo largo del eje vertical).`,
              cols: 3,
              choices: [
                { t: "Esquina 2", ok: true },
                { t: "Esquina 3", why: "Eso es lo que da F y luego R. Pruébalo en el widget: ¡el orden importa!" },
                { t: "Esquina 1", why: "La rotación mueve la esquina 1 hacia la parte inferior izquierda y el giro la mantiene en la parte inferior." },
              ],
              explain: r`R gira en la esquina 2 (abajo a la derecha) hasta arriba. F gira hacia la izquierda y hacia la derecha, lo que deja la esquina superior en su lugar. Entonces la esquina 2 está arriba. Pero **F y luego R** pone la esquina 3 arriba. Los dos resultados difieren: la combinación de simetrías **no es conmutativa**.`,
            },
            {
              type: 'numeric',
              title: "De vuelta al comienzo",
              prompt: r`En el cuadrado, ¿cuántas veces debes aplicar R (una rotación de 90°) para volver a la posición inicial por primera vez?`,
              answer: 4,
              wrong: [{ v: 2, why: "Dos cuartos de vuelta hacen media vuelta: la esquina 1 está en el lado opuesto." }, { v: 90, why: "Cuenta la cantidad de veces que aplica R, no los grados." }],
              explain: r`$4 \times 90° = 360°$. Decimos que R tiene **orden 4**. Un giro F tiene orden 2, porque girar dos veces vuelve al inicio.`,
            },
            {
              type: 'mcq',
              title: "Deshacer un movimiento",
              prompt: r`En el triángulo, ¿qué movimiento **deshace** R (una rotación de 120° en sentido antihorario)?`,
              choices: [
                { t: r`R luego R (240° en sentido antihorario)`, ok: true },
                { t: 'F', why: "Un giro invierte el orden de las esquinas, pero una rotación no, por lo que no se puede deshacer." },
                { t: "R otra vez", why: "R y luego R nuevamente forman 240°, no 360° completos. Necesitas dos R más después de la primera." },
              ],
              explain: r`R seguido de R R da tres giros de 120°: 360°, de vuelta al inicio. Entonces $R^{-1} = R^2$, que es lo mismo que girar 120° en el sentido de las agujas del reloj. Cada simetría tiene una **inversa** que la deshace.`,
            },
            {
              type: 'numeric',
              title: "Contando volteretas",
              prompt: r`Un triángulo equilátero tiene 6 simetrías. ¿Cuántos de ellos son reflejos?`,
              answer: 3,
              explain: r`Tres: uno en cada línea desde una esquina hasta el centro del lado opuesto. Los otros tres son rotaciones de 0°, 120° y 240°.`,
            },
            {
              type: 'explain',
              kicker: "Reto",
              title: "Un patrón familiar",
              body: r`Mira solo las rotaciones del triángulo: $e$ (no hacer nada), $R$ y $R^2$. Esto es lo que obtienes combinándolos:

| entonces → | $e$ | $R$ | $R^2$ |
|---|---|---|---|
| $e$ | $e$ | $R$ | $R^2$ |
| $R$ | $R$ | $R^2$ | $e$ |
| $R^2$ | $R^2$ | $e$ | $R$ |

Reemplace $e, R, R^2$ con $0, 1, 2$ y esto es exactamente **mod adicional 3**: $2 + 2 = 4 \equiv 1$. La rotación de un triángulo y la aritmética del reloj son la misma estructura disfrazada. Detectar semejante similitud oculta es para lo que sirve la teoría de grupos.`,
            },
          ],
          recap: [
            "Hacer una simetría tras otra da como resultado otra simetría.",
            "El orden importa: R luego F difiere de F luego R.",
            "Toda simetría tiene una inversa y la identidad no hace nada.",
          ],
        },
      ],
    },
    {
      title: "Grupos",
      summary: "La estructura detrás de la simetría.",
      lessons: [
        {
          id: 'what-is-a-group',
          title: "¿Qué es un grupo?",
          summary: "Cuatro reglas simples",
          icon: 'book',
          steps: [
            {
              type: 'explain',
              title: "Las reglas",
              body: r`Un **grupo** es un conjunto con una forma de combinar dos elementos (escríbelo $a \ast b$) que obedece a cuatro reglas:

1. **Cierre:** combinando dos elementos se obtiene otro elemento del conjunto.
2. **Asociatividad:** $(a \ast b) \ast c = a \ast (b \ast c)$.
3. **Identidad:** hay un elemento $e$ con $e \ast a = a \ast e = a$.
4. **Inversas:** cada $a$ tiene un $a^{-1}$ con $a \ast a^{-1} = a^{-1} \ast a = e$.

Las simetrías de cualquier forma forman un grupo. Pero también lo hacen muchas cosas que no tienen nada que ver con las formas.`,
            },
            {
              type: 'mcq',
              title: "Enteros y suma",
              prompt: r`Los números enteros $\dots, -2, -1, 0, 1, 2, \dots$ con suma. ¿Cuáles son la identidad y el inverso de 5?`,
              cols: 2,
              choices: [
                { t: r`Identidad 0, inversa $-5$`, ok: true },
                { t: r`Identidad 1, inversa $\tfrac15$`, why: r`Esas son la identidad y la inversa de **multiplicación**. Además, $5 + 0 = 5$ y $5 + (-5) = 0$.` },
                { t: r`Identidad 0, inversa $\tfrac15$`, why: r`El inverso debe combinarse con 5 para dar la identidad, 0: $5 + (-5) = 0$.` },
              ],
              explain: r`$a + 0 = a$, entonces 0 es la identidad, y $5 + (-5) = 0$, entonces $-5$ es la inversa. Los números enteros bajo la suma forman un grupo.`,
            },
            {
              type: 'multi',
              title: "¿Grupo o no?",
              prompt: r`¿Cuáles de estos son grupos? Selecciona todo lo que corresponda.`,
              choices: [
                { t: "Horas en un reloj de 12 horas, con suma", ok: true },
                { t: r`$\{1, -1\}$ con multiplicación`, ok: true },
                { t: "Números enteros pares con suma", ok: true },
                { t: "Enteros con multiplicación", why: r`2 no tiene inversa: no hay ningún número entero $x$ con $2x = 1$.` },
                { t: r`Enteros impares con suma`, why: r`No cerrado: $1 + 3 = 4$ está par. (Tampoco hay identidad: 0 no es impar).` },
                { t: r`Números enteros $0, 1, 2, \dots$ con suma`, why: r`Sin inversas: nada en el conjunto suma 3 para dar 0.` },
              ],
              explain: r`La aritmética del reloj funciona (la inversa de las 5 en punto es 7, desde $5 + 7 \equiv 0$). $\{1, -1\}$ funciona ($-1$ es su propio inverso). Los números enteros pares son cerrados, contienen 0 e incluyen negativos. Cada uno de los fracasos rompe una regla: inversas, cierre o inversas nuevamente.`,
            },
            {
              type: 'numeric',
              title: "Un inverso multiplicativo",
              prompt: r`Los números $1, 2, 3, 4, 5, 6$ con multiplicación mod 7 forman un grupo, con identidad 1. ¿Cuál es el inverso de 3?`,
              hint: r`Encuentra el número que multiplicado por 3 deja el resto 1 cuando se divide por 7. Prueba $3 \times 5 = 15$.`,
              answer: 5,
              wrong: [{ v: 4, why: r`Eso es lo contrario para **adición** mod 7 ($3 + 4 \equiv 0$). Aquí necesitas $3 \times ? \equiv 1$.` }],
              explain: r`$3 \times 5 = 15 = 2 \times 7 + 1 \equiv 1 \pmod 7$, entonces $3^{-1} = 5$. Cada número distinto de cero mod un primo tiene un inverso como este, razón por la cual la "división" funciona en aritmética modular con un módulo primo, y por qué los primos están en todas partes en criptografía.`,
            },
            {
              type: 'interactive',
              title: "Deshacer un giro",
              body: r`Cada elemento de un grupo tiene un **inverso** que lo deshace. $R$ gira el triángulo 120° en sentido antihorario. Usando solo estos botones, construye la simetría $R^{-1}$, de modo que al hacer $R$ y luego $R^{-1}$ regreses al principio.`,
              widget: {
                kind: 'symmetry', n: 3, target: { k: 2, f: 0 }, hint: "Girando únicamente en el sentido contrario a las agujas del reloj, ¿cuántas vueltas más hacen que un giro de 120° regrese al inicio?",
              },
              explain: r`$R^{-1} = R^2$: después de un giro de 120°, dos más completan los 360°. Los flips son sus propios inversos ($F^{-1} = F$). En cualquier grupo, cada elemento debe tener una inversa: esa es una de las cuatro reglas del grupo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Conmutativo o no",
              prompt: r`Un grupo donde $a \ast b = b \ast a$ siempre se llama **abelian**. ¿Cuál de estos **no** es abeliano?`,
              choices: [
                { t: "Las 6 simetrías de un triángulo.", ok: true },
                { t: "Los números enteros con suma.", why: r`$a + b = b + a$ siempre. La suma es conmutativa.` },
                { t: "Las 3 rotaciones de un triángulo.", why: "Rotaciones sobre el mismo centro: 120° y luego 240° es lo mismo que 240° y luego 120°." },
              ],
              explain: r`Vimos que R luego F difiere de F luego R, por lo que el grupo de simetría total del triángulo (con 6 elementos) no es abeliano. De hecho, es el grupo no abeliano **más pequeño**: todo grupo con menos de 6 elementos es conmutativo.`,
            },
          ],
          recap: [
            "Un grupo: cierre, asociatividad, identidad e inversas.",
            "Las simetrías, la aritmética del reloj y la suma de números enteros son todos grupos.",
            "Los grupos abelianos son conmutativos. Las 6 simetrías del triángulo son el grupo no abeliano más pequeño.",
          ],
        },
        {
          id: 'lagrange',
          title: "Orden y Lagrange",
          summary: "Contando dentro de grupos",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Teorema de Lagrange",
              body: r`El **orden** de un grupo es cuántos elementos tiene. El **orden de un elemento** es cuántas veces lo aplicas para volver a la identidad.

Un hecho notable, **teorema de Lagrange**: si un grupo más pequeño se encuentra dentro de uno más grande (un **subgrupo**), su orden divide el orden del grupo más grande. Una consecuencia:

::: key
En un grupo finito, el orden de cada elemento divide el orden del grupo.
:::

Por ejemplo, el grupo del cuadrado tiene 8 elementos y sus elementos tienen órdenes 1, 2 o 4, todos divisores de 8.`,
            },
            {
              type: 'mcq',
              title: "Un elemento imposible",
              prompt: r`Un grupo tiene 10 elementos. ¿Podría uno de ellos tener el pedido 3?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: r`3 no divide a 10, por lo que el teorema de Lagrange lo descarta.` },
                { t: "Depende del grupo", why: "El teorema de Lagrange se aplica a todo grupo finito." },
              ],
              explain: r`El orden de los elementos debe dividir a 10, por lo que las únicas posibilidades son 1, 2, 5 y 10. El orden 3 es imposible, sea cual sea el grupo.`,
            },
            {
              type: 'numeric',
              title: "De esquina a esquina",
              prompt: r`Las 24 rotaciones del cubo forman un grupo. Sostenga un cubo por dos esquinas opuestas y gírelo alrededor de la diagonal larga que las une, por el giro más pequeño que lo mapee sobre sí mismo. ¿Cuál es el orden de esa rotación?`,
              hint: r`Tres caras se encuentran en la esquina que sostienes. El giro más pequeño mueve cada una de esas caras a la siguiente. ¿Cuántos giros así los hacen regresar a todos?`,
              answer: 3,
              wrong: [{ v: 4, why: "Eso es un giro alrededor de un eje que pasa por los centros de dos caras. Al doblar una esquina, tres caras se encuentran." }, { v: 2, why: "Eso es media vuelta alrededor de un eje que pasa por los puntos medios de dos bordes opuestos." }],
              explain: r`Tres caras se encuentran en cada esquina, y un giro $120°$ alrededor de la diagonal las cicla, por lo que la rotación tiene orden **3**. Las rotaciones del cubo tienen órdenes 1, 2, 3 y 4, y todas dividen a 24, como exige el teorema de Lagrange.`,
            },
            {
              type: 'numeric',
              title: "Posibles tamaños de subgrupos",
              prompt: r`Un grupo tiene 12 elementos. Según el teorema de Lagrange, el tamaño de cualquier subgrupo divide a 12. ¿Cuántos tamaños diferentes son posibles?`,
              hint: r`Enumera los números que dividen a 12 exactamente.`,
              answer: 6,
              wrong: [{ v: 12, why: r`Sólo los **divisores** de 12 son tamaños posibles.` }],
              explain: r`Los divisores de 12 son 1, 2, 3, 4, 6 y 12: **6** tamaños posibles. (Una sorpresa: lo contrario falla. El grupo de permutaciones pares de 4 objetos tiene 12 elementos pero ningún subgrupo de tamaño 6.)`,
            },
            {
              type: 'interactive',
              title: "Subgrupos del reloj",
              body: r`Los números $0$ a $11$ bajo el mod de suma 12 forman un grupo. Elige un elemento $g$ y sigue sumándolo: los números que alcances forman el **subgrupo generado por $g$**. Encuentra un elemento cuyo subgrupo tenga exactamente **4** elementos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.35, xmax: 1.35, ymin: -1.35, ymax: 1.35, grid: false, axes: false, maxWidth: 320,
                params: { g: { min: 0, max: 11, step: 1, value: 2, label: "elemento g", color: 'violet' } },
                extra: ({ plot, p, s }) => { const pos = (k) => { const a = Math.PI / 2 - (2 * Math.PI * k) / 12; return [Math.cos(a), Math.sin(a)]; }; const orb = []; let k = 0; do { orb.push(k); k = (k + p.g) % 12; } while (k !== 0); const out = [s('path', { d: orb.map((k, i) => { const [x, y] = pos(k); return `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; }).join('') + 'Z', class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 2.5 })]; for (let k = 0; k < 12; k++) { const [x, y] = pos(k), on = orb.includes(k); out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 15, class: on ? 'fl-violet' : 'fl-card', stroke: 'var(--line-2)' }), s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: on ? 'var(--card)' : 'var(--ink-2)', text: String(k) })); } return out; },
                readout: (p) => { const orb = []; let k = 0; do { orb.push(k); k = (k + p.g) % 12; } while (k !== 0); return `subgrupo {${orb.join(', ')}} · **${orb.length} elemento${orb.length > 1 ? 's' : ''}** · 12 ÷ ${orb.length} = ${12 / orb.length}`; },
                goal: (p) => p.g === 3 || p.g === 9,
                hint: "Debes volver a 0 después de exactamente 4 pasos, por lo que 4g debe ser múltiplo de 12.",
                solution: { g: 3 },
              },
              explain: r`$g = 3$ da $\{0, 3, 6, 9\}$ (y $g = 9$ el mismo conjunto, al revés). Prueba cada $g$: los tamaños de los subgrupos son siempre 1, 2, 3, 4, 6 o 12, los divisores de 12, exactamente como exige el teorema de Lagrange. Ningún elemento genera un subgrupo de tamaño 5.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Grupos de primer tamaño",
              prompt: r`Un grupo tiene un número **primo** de elementos, digamos 7. ¿Qué debe ser cierto?`,
              choices: [
                { t: "Cada elemento excepto la identidad tiene orden 7, por lo que un elemento genera todo el grupo", ok: true },
                { t: "Cada elemento tiene orden 1.", why: "Sólo la identidad tiene orden 1." },
                { t: "Debe haber un elemento de orden 2.", why: "2 no divide a 7, entonces eso es imposible." },
              ],
              explain: r`Los órdenes de los elementos deben dividir a 7, por lo que cada uno es 1 o 7. Solo la identidad tiene orden 1, por lo que cualquier otro elemento $g$ tiene orden 7: sus potencias $g, g^2, \dots, g^7 = e$ son los 7 elementos. Tal grupo es **cíclico**: son solo rotaciones de un 7-gon, o un mod 7 adicional, disfrazado.`,
            },
          ],
          recap: [
            "El orden de un elemento es cuántas aplicaciones regresan a la identidad.",
            "Lagrange: los órdenes de los subgrupos, y por tanto los órdenes de los elementos, dividen el orden del grupo.",
            "Todo grupo de orden primo es cíclico.",
          ],
        },
        {
          id: 'nature',
          title: "Simetría en la naturaleza",
          summary: "Cristales, cubos y leyes de conservación.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Grupos en todas partes",
              body: r`- **Cristales:** cada patrón repetitivo posible de átomos en 3D pertenece a uno de exactamente **230** grupos de simetría (grupos espaciales). Los patrones de papel tapiz plano se dividen exactamente en **17** grupos.
- **Copos de nieve:** el hielo de agua forma un cristal hexagonal, por lo que los copos de nieve tienen simetría séxtuple.
- **Cubo de Rubik:** sus movimientos forman un grupo con elementos $43{,}252{,}003{,}274{,}489{,}856{,}000$ (posiciones). En 2010, una búsqueda por computadora demostró que cada posición se puede resolver con un máximo de **20** movimientos.`,
            },
            {
              type: 'explain',
              title: "Teorema de noether",
              body: r`En 1918, Emmy Noether demostró uno de los resultados más bellos de la física: **toda simetría continua de las leyes de la naturaleza da una ley de conservación**.

| Si las leyes son las mismas... | entonces esto se conserva |
|---|---|
| en cada **tiempo** | energía |
| en cada **lugar** | impulso |
| en cada **dirección** | momento angular |

La conservación de energía no es una regla adicional. Se deduce del hecho de que la física funciona igual hoy que ayer.`,
            },
            {
              type: 'mcq',
              title: "Coincidir con la simetría",
              prompt: r`Un experimento da el mismo resultado en cualquier dirección que se gire el laboratorio. Según el teorema de Noether, ¿qué se conserva?`,
              choices: [
                { t: "Momento angular", ok: true },
                { t: "Energía", why: "La energía proviene de la simetría en el tiempo (las mismas leyes hoy y mañana)." },
                { t: "Impulso", why: "El impulso proviene de la simetría en el espacio (las mismas leyes aquí y allá)." },
              ],
              explain: r`La simetría rotacional proporciona la conservación del **momento angular**. Es por eso que un patinador sobre hielo que gira acelera cuando tira de sus brazos hacia adentro, y por qué los planetas barren áreas iguales en tiempos iguales.`,
            },
            {
              type: 'numeric',
              title: "Cada posición",
              prompt: r`El grupo del cubo de Rubik tiene alrededor de $4.33 \times 10^{19}$ elementos. Una computadora que verifica mil millones de posiciones por segundo ¿cuántos años tardaría en visitarlas todas? (Un año es aproximadamente $3.16 \times 10^7$ s; los diez años más cercanos).`,
              hint: r`Segundos necesarios: $\frac{4.33 \times 10^{19}}{10^9}$. Divide por $3.16 \times 10^7$ segundos por año.`,
              unit: "años",
              answer: 4.3252e19 / 1e9 / 3.156e7,
              tol: 15,
              wrong: [{ v: 4.33e10, relTol: 0.02, why: "Ese es el tiempo en segundos. Dividir por los segundos en un año." }],
              explain: r`$\frac{4.33 \times 10^{19}}{10^9} \approx 4.3 \times 10^{10}$ s, aproximadamente **1.370 años**. La prueba de 2010 de que cada posición necesita como máximo 20 movimientos no verificó las posiciones una por una: utilizó las simetrías del grupo para dividir el problema en aproximadamente 56 millones de casos, cada uno resuelto rápidamente, y aún así tomó 35 años de CPU donados por Google.`,
            },
            {
              type: 'interactive',
              title: "Las vueltas de un copo de nieve",
              body: r`Un copo de nieve crece de la misma manera a lo largo de seis brazos debido a la disposición hexagonal de las moléculas de agua en el hielo. Gire el copo de nieve (color) sobre su contorno original (gris) y encuentre el giro **más pequeño**, distinto de 0°, que lo mapee exactamente sobre sí mismo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 1.2, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 320,
                params: { a: { min: 0, max: 180, step: 5, value: 25, label: "rotación", color: 'teal', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => { const flake = (rot, stroke, w) => { let d = ''; for (let i = 0; i < 6; i++) { const t = rot + (i * Math.PI) / 3, P = (r, dt) => `${plot.X(r * Math.cos(t + dt)).toFixed(1)} ${plot.Y(r * Math.sin(t + dt)).toFixed(1)}`; d += `M${P(0, 0)} L${P(1, 0)}`; for (const [r, l] of [[0.45, 0.3], [0.72, 0.2]]) { const bx = r * Math.cos(t), by = r * Math.sin(t); for (const sg of [1, -1]) { const ex = bx + l * Math.cos(t + sg * 1.05), ey = by + l * Math.sin(t + sg * 1.05); d += `M${plot.X(bx).toFixed(1)} ${plot.Y(by).toFixed(1)} L${plot.X(ex).toFixed(1)} ${plot.Y(ey).toFixed(1)}`; } } d += `M${P(0.25, 0)} L${P(0.25 / Math.cos(Math.PI / 6), Math.PI / 6)}`; } return s('path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round' }); }; return [flake(0, 'var(--line-2)', 9), flake((p.a * Math.PI) / 180, 'var(--teal)', 3.5)]; },
                readout: (p) => (p.a % 60 === 0 ? (p.a === 0 ? "ningún giro en absoluto: trivialmente lo mismo" : `**${p.a}°: una combinación perfecta**`) : `${p.a}°: los brazos no están alineados`),
                goal: (p) => p.a === 60,
                hint: "Seis brazos idénticos comparten 360° entre ellos.",
                solution: { a: 60 },
              },
              explain: r`**60°**, un sexto de vuelta. Las rotaciones 0°, 60°, 120°,…, 300° forman un grupo de seis; Con las seis líneas de espejo y el grupo de simetría completa del copo de nieve tiene 12 elementos, lo mismo que el de un hexágono regular.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Partículas de simetría",
              prompt: r`En la década de 1960, Murray Gell-Mann dispuso partículas conocidas utilizando un grupo de simetría (SU(3)). Un espacio en su patrón estaba vacío. ¿Qué pasó después?`,
              choices: [
                { t: "Predijo una nueva partícula, la Ω⁻, que fue descubierta en 1964.", ok: true },
                { t: "Concluyó que la teoría estaba equivocada.", why: "La brecha resultó ser una predicción, no un defecto." },
                { t: "El hueco fue llenado por el electrón.", why: "Los electrones no están hechos de quarks. La ranura que faltaba era para una partícula extraña y pesada." },
              ],
              explain: r`El patrón de simetría predijo la carga, la extrañeza y la masa aproximada de la partícula faltante. El **omega-menos** se encontró en Brookhaven en 1964, un triunfo para la simetría y un primer paso hacia el modelo de quarks.`,
            },
          ],
          recap: [
            "Los cristales se dividen en 230 grupos espaciales y los patrones de papel tapiz en 17.",
            "Noether: simetría temporal → energía, espacio → momento, rotación → momento angular.",
            "Los grupos de simetría han predicho nuevas partículas.",
          ],
        },
      ],
    },
    {
      title: "Grupos en acción",
      summary: "Aritmética del reloj y conteo con simetría.",
      lessons: [
        {
          id: 'cyclic',
          title: "Grupos cíclicos",
          summary: "Generadores y polígonos de estrellas.",
          icon: 'clock',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Aritmética del reloj",
              prompt: r`En un reloj de 12 horas, son las 9 en punto. ¿Qué hora será dentro de 7 horas?`,
              answer: 4,
              wrong: [{ v: 16, why: "El reloj gira alrededor de las 12:16 − 12." }],
              explain: r`$9 + 7 = 16 \equiv 4 \pmod{12}$. Las horas con suma "wrapping round" forman un grupo llamado $\mathbb Z_{12}$: la suma es la operación, 0 (las 12) es la identidad, y cada hora tiene una inversa (el tiempo vuelve a las 12).`,
            },
            {
              type: 'interactive',
              title: "Paso todo el día",
              body: r`Comience en 0 y siga saltando hacia adelante $k$ horas en un reloj con $n$ horas, dibujando una línea para cada salto. Algunos tamaños de paso visitan cada hora; otros quedan atrapados en un círculo más pequeño. En el reloj de 12 horas, busque un tamaño de paso **distinto de 1 u 11** que visite las 12 horas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 360,
                params: {
                  n: { min: 5, max: 16, step: 1, value: 12, label: "horas en el reloj", color: 'blue' },
                  k: { min: 1, max: 15, step: 1, value: 4, label: "tamaño del paso", color: 'coral' },
                },
                extra: ({ plot, p, s }) => {
                  const pt = (i) => [Math.sin((2 * Math.PI * i) / p.n), Math.cos((2 * Math.PI * i) / p.n)], els = [];
                  let cur = 0, d = '';
                  const steps = p.n / gcd(p.n, p.k % p.n || p.n);
                  for (let j = 0; j <= steps; j++) { const [x, y] = pt(cur); d += `${j ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; cur = (cur + p.k) % p.n; }
                  els.push(s('path', { d, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }));
                  for (let i = 0; i < p.n; i++) { const [x, y] = pt(i); els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 9, class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 1.5 })); els.push(s('text', { x: plot.X(x * 1.17), y: plot.Y(y * 1.17) + 4, class: 'tick', 'text-anchor': 'middle', text: String(i) })); }
                  return els;
                },
                readout: (p) => { const g = gcd(p.n, p.k % p.n || p.n), c = p.n / g; return c === p.n ? `El paso ${p.k} visita **todas las horas ${p.n}**: **genera** todo el grupo.` : `El paso ${p.k} vuelve a 0 después de visitar solo **${c}** de las horas ${p.n}.`; },
                goal: (p) => p.n === 12 && p.k % 12 !== 1 && p.k % 12 !== 11 && gcd(12, p.k % 12) === 1,
                hint: "Prueba pasos que no compartan ningún factor con 12.",
                solution: { n: 12, k: 5 },
              },
              explain: r`Los pasos 5 y 7 (así como 1 y 11) se visitan cada hora, dibujando una estrella de 12 puntas. Un paso $k$ visita todas las horas $n$ exactamente cuando $k$ y $n$ no comparten ningún factor común: entonces $k$ **genera** el grupo. De lo contrario, los saltos permanecen en un bucle más pequeño de horas $\frac{n}{\gcd(n, k)}$, un **subgrupo**.`,
            },
            {
              type: 'numeric',
              title: "El orden de un elemento.",
              prompt: r`En $\mathbb Z_{12}$, el **orden** de un elemento es cuántos pasos te llevan de regreso a 0. ¿Cuál es el orden de 8?`,
              hint: r`Sigue sumando 8 en un reloj de 12 horas: $8, 16 \to 4, 12 \to 0$. Cuenta los pasos.`,
              answer: 3,
              wrong: [{ v: 8, why: "Cuenta los saltos: 8, 16 ≡ 4, 12 ≡ 0. Son 3 saltos." }, { v: 4, why: r`$8 + 8 + 8 = 24 \equiv 0$: tres saltos.` }],
              explain: r`$8 \to 16 \equiv 4 \to 24 \equiv 0$: orden 3, igual a $\frac{12}{\gcd(12, 8)} = \frac{12}{4}$. Como exige el teorema de Lagrange, divide 12.`,
            },
            {
              type: 'mcq',
              title: "Relojes principales",
              prompt: r`En un reloj con un número de horas **primo**, digamos 7, ¿qué tamaños de paso (aparte de 0) visitan cada hora?`,
              choices: [
                { t: "todos ellos", ok: true },
                { t: "solo 1 y 6", why: "Prueba 3 en un reloj de 7 horas: 0, 3, 6, 2, 5, 1, 4. ¡Cada hora!" },
                { t: "Ninguno excepto 1", why: "Con un número primo de horas, cada paso distinto de cero no comparte ningún factor con él." },
              ],
              hint: "En el reloj de 12 horas, los tamaños de paso que se quedaron atrapados en un bucle más pequeño (como 2, 3, 4 o 6) comparten un factor con 12. ¿Cuál de los tamaños de paso del 1 al 6 comparte un factor con 7?",
              explain: r`Un $p$ primo no comparte ningún factor con ninguno de $1, 2, \ldots, p - 1$, por lo que cada paso distinto de cero genera el grupo completo. Esa es también la razón por la que un grupo de tamaño primo no tiene subgrupos excepto él mismo y el trivial, y por eso los módulos primos son populares en criptografía.`,
            },
            {
              type: 'explain',
              title: "Cada grupo cíclico es un reloj.",
              body: r`Un grupo generado por un solo elemento se llama **cíclico**. Cada grupo cíclico finito es lo mismo que un grupo de reloj $\mathbb Z_n$ disfrazado: las rotaciones de un gón $n$ regular, las raíces unitarias $n$th bajo multiplicación, las horas en un reloj. Los matemáticos dicen que todos son **isomorfos**: la misma estructura con diferentes etiquetas.

Reconocer que sistemas de apariencia muy diferente comparten una estructura es el gran poder de la teoría de grupos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuántos generadores?",
              prompt: r`¿Cuántos elementos de $\mathbb Z_{12}$ generan todo el grupo?`,
              hint: r`Un tamaño de paso visita cada hora exactamente cuando no comparte ningún factor con 12 (aparte de 1). Marca del 1 al 11.`,
              answer: 4,
              wrong: [{ v: 12, why: "Los pasos que comparten un factor con 12 (como 2, 3, 4, 6, 8, 9, 10) se atascan en bucles más pequeños." }, { v: 2, why: "Además del 1 y 11, los pasos 5 y 7 también funcionan." }],
              explain: r`Los generadores son 1, 5, 7 y 11, y los números inferiores a 12 no comparten ningún factor con él. Su recuento es **totiente de Euler** $\varphi(12) = 4$, la misma función que impulsa el cifrado RSA (consulte el curso Criptografía).`,
            },
          ],
          recap: [
            "La aritmética del reloj forma el grupo cíclico ℤₙ.",
            "Un paso k genera ℤₙ exactamente cuando mcd(k, n) = 1; de lo contrario, forma un subgrupo más pequeño.",
            "Todo grupo cíclico es un reloj disfrazado; ℤₙ tiene generadores φ(n).",
          ],
        },
        {
          id: 'burnside',
          title: "Recuentos con simetría",
          summary: "Collares y el lema de Burnside",
          icon: 'grip',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿El mismo collar?",
              prompt: r`Un collar tiene 6 cuentas alrededor de un círculo, cada una de ellas negra o blanca. Si dos collares se diferencian sólo por una rotación, cuentan como iguales. ¿El número de collares diferentes es igual a $2^6 = 64$?`,
              cols: 2,
              choices: [
                { t: "No, menos", ok: true },
                { t: "si", why: "Al girar un collar se obtiene el mismo collar, por lo que muchos de los 64 patrones están duplicados." },
              ],
              explain: r`Las rotaciones identifican patrones: "negro, luego cinco blancos" se ve igual dondequiera que se encuentre la cuenta negra, por lo que 6 patrones se colapsan en un collar. Pero no todos los collares tienen 6 versiones: un collar completamente blanco tiene solo 1. Para contar hay que tener cuidado.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Órbitas",
              body: r`Elige un patrón (como un número del 0 al 63, leído en binario alrededor del collar). La fila muestra todas sus rotaciones y la lectura cuenta cuántos patrones **diferentes** producen: el tamaño de su **órbita**.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 6.3, ymin: 0, ymax: 1.25, grid: false, axes: false, maxWidth: 600,
                params: { pat: { min: 0, max: 63, step: 1, value: 5, label: "patrón", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let k = 0; k < 6; k++) {
                    const q = rot6(p.pat, k), cx = 0.55 + k * 1.04;
                    els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(0.62), r: plot.X(0.38) - plot.X(0), fill: 'none', stroke: 'var(--line-2)' }));
                    for (let b = 0; b < 6; b++) { const a = (2 * Math.PI * b) / 6; els.push(s('circle', { cx: plot.X(cx + 0.38 * Math.sin(a)), cy: plot.Y(0.62 + 0.38 * Math.cos(a)), r: 7, class: (q >> b) & 1 ? 'fl-ink' : 'fl-card', stroke: 'var(--ink)', 'stroke-width': 1.5 })); }
                  }
                  return els;
                },
                readout: (p) => { const o = orbit6(p.pat).length; return `La rotación proporciona **${o}** patrón diferente ${o > 1 ? 's' : ''} (tamaño de órbita ${o}), y la rotación ${6 / o}${6 / o > 1 ? 's' : ''} lo deja sin cambios.`; },
              },
              after: r`Los tamaños de las órbitas pueden ser 1, 2, 3 o 6, siempre dividiendo 6, y (tamaño de la órbita) × (número de rotaciones que fijan el patrón) siempre es 6. Esa relación es la clave para contar.`,
            },
            {
              type: 'explain',
              title: "El lema de Burnside",
              body: r`En lugar de enumerar órbitas, cuente **puntos fijos**: para cada simetría, ¿cuántos patrones deja sin cambios? entonces

::: key
número de objetos distintos $=$ el número **promedio** de patrones fijados por cada simetría.
:::

Para collares de 6 cuentas y las 6 rotaciones:
- rotando por 0: corrige todos los patrones $2^6 = 64$;
- por 1 o 5 lugares: sólo los 2 collares monocolor;
- por 2 o 4 lugares: patrones que se repiten cada 2 cuentas: $2^2 = 4$ cada uno;
- por 3 lugares: patrones que se repiten cada 3 cuentas: $2^3 = 8$.`,
            },
            {
              type: 'numeric',
              title: "Cuenta los collares",
              prompt: r`Promediar los recuentos de patrones fijos: $\dfrac{64 + 2 + 2 + 4 + 4 + 8}{6}$. ¿Cuántos collares diferentes hay?`,
              answer: 14,
              wrong: [{ v: 64, why: "Eso cuenta las versiones rotadas por separado." }, { v: 84, why: "Ese es el total de puntos fijos. Dividir por las 6 rotaciones." }, { v: 11, why: r`$64 + 2 + 2 + 4 + 4 + 8 = 84$ y $84 / 6 = 14$.` }],
              explain: r`Collares $\frac{84}{6} = 14$. (Si darle la vuelta al collar también cuenta como lo mismo, se fusionan algunos pares más, dejando 13). El lema, generalmente atribuido a Burnside pero conocido antes por Cauchy y Frobenius, convierte un complicado problema de conteo en aritmética simple.`,
            },
            {
              type: 'numeric',
              title: "Colorear un cuadrado",
              prompt: r`Cada esquina de un cuadrado está coloreada de rojo o azul. Las rotaciones del cuadrado cuentan como el mismo color. Usando Burnside: la rotación por 0 corrige todos los $2^4 = 16$; por $90°$ o $270°$, 2 cada uno; por $180°$, 4. ¿Cuántos colores distintos hay?`,
              answer: 6,
              wrong: [{ v: 16, why: "Las rotaciones identifican muchos de los 16 patrones." }, { v: 24, why: "Ese es el total de puntos fijos. Dividir por 4 rotaciones." }],
              explain: r`$\frac{16 + 2 + 4 + 2}{4} = 6$: todo rojo, todo azul, uno azul, uno rojo, dos azules adyacentes, dos azules opuestos. Enumerarlos confirma el recuento.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Química por simetría",
              prompt: r`Los químicos quieren saber cuántas moléculas diferentes se pueden formar uniendo átomos de hidrógeno o cloro a las seis esquinas de un anillo de benceno (que tiene la simetría de un hexágono, incluidas las vueltas). ¿Qué herramienta encaja?`,
              choices: [
                { t: "Al estilo Burnside contando con las 12 simetrías del hexágono, lo que da 13", ok: true },
                { t: "Sólo 2⁶ = 64", why: "Las versiones rotadas y volteadas son la misma molécula, por lo que 64 conteos excesivos." },
                { t: "Sólo se puede hacer construyendo cada molécula.", why: "El conteo de simetría da la respuesta sin construir nada." },
              ],
              explain: r`Con rotaciones y reflexiones (12 simetrías en total), el lema de Burnside proporciona 13 patrones distintos, que coinciden con los 13 clorobencenos que los químicos conocen (contando el propio benceno). George Pólya amplió el lema de Burnside en 1937 hasta convertirlo en un método general que cuenta isómeros químicos, gráficos y colorantes de todo tipo.`,
            },
          ],
          recap: [
            "Las simetrías agrupan patrones en órbitas; tamaño de la órbita × fijación de simetrías = tamaño del grupo.",
            "Lema de Burnside: número de objetos distintos = número promedio de patrones que corrige cada simetría.",
            "Cuenta collares (14), colorantes cuadrados (6) e isómeros químicos (13 clorobencenos).",
          ],
        },
      ],
    },
  ],
};
