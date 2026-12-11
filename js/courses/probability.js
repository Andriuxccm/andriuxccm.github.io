import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;
const die = () => Math.floor(Math.random() * 6);
const coin = () => Math.random() < 0.5;
// draw two without replacement from 3 red, 2 blue: 0 = both red, 1 = one each, 2 = both blue
const drawTwo = () => {
  const bag = ['R', 'R', 'R', 'B', 'B'];
  const a = bag.splice(Math.floor(Math.random() * 5), 1)[0], b = bag[Math.floor(Math.random() * 4)];
  return a === 'R' && b === 'R' ? 0 : a === 'B' && b === 'B' ? 2 : 1;
};
const bothRed = (r, b) => (r * (r - 1)) / ((r + b) * (r + b - 1));
// birthday problem
const pMatch = (n) => {
  let q = 1;
  for (let i = 0; i < n; i++) q *= (365 - i) / 365;
  return 1 - q;
};
// longest run (of either face) in n coin flips
const longestRun = (n) => {
  let best = 1, cur = 1, prev = coin();
  for (let i = 1; i < n; i++) {
    const c = coin();
    cur = c === prev ? cur + 1 : 1;
    best = Math.max(best, cur);
    prev = c;
  }
  return best;
};

// 1000 people for the screening test: 20 sick (2%), the rest healthy; counts are whole people
// false-alarm rates (%) the slider steps through: fine steps where they matter, near zero
const FALSE_ALARMS = [0.1, 0.2, 0.3, 0.5, 0.7, 1, 1.5, 2, 3, 5, 7, 10];
const screen = (sens, fpr) => {
  const tp = Math.round(20 * sens / 100), fp = Math.round(980 * fpr / 100);
  return { tp, fn: 20 - tp, fp, tn: 980 - fp };
};

export default {
  id: 'probability',
  subject: 'math',
  title: "Probabilidad",
  level: "Intermedio",
  cover: 'probability',
  tagline: "Dados, monedas, árboles, cumpleaños, rachas, concursos y pruebas médicas: razonamientos sobre el azar.",
  description: r`Realiza miles de experimentos en segundos para desarrollar la intuición del azar. Cuenta resultados, combine probabilidades, calcule valores esperados y resuelva acertijos famosos: el problema de Monty Hall, la paradoja de los falsos positivos, el problema del cumpleaños y las rayas de secuencias aleatorias.`,
  chapters: [
    {
      title: "Oportunidad",
      summary: "Contando los resultados y lo que sucede en el largo plazo.",
      lessons: [
        {
          id: 'counting',
          title: "Contando resultados",
          summary: "Favorable sobre el total",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Compruébalo mediante experimento",
              body: r`Lanza dos monedas miles de veces. Las líneas discontinuas muestran las probabilidades previstas: $\tfrac14$, $\tfrac12$, $\tfrac14$.`,
              widget: {
                kind: 'sampler', outcomes: ["dos caras", "uno de cada", "dos cruces"], probs: [0.25, 0.5, 0.25],
                trial: () => { const a = coin(), b = coin(); return a && b ? 0 : !a && !b ? 2 : 1; },
                batches: [1, 10, 100, 1000], oneLabel: "Voltear",
              },
              after: r`"Uno de cada" ocurre aproximadamente con el doble de frecuencia, porque hay dos formas de conseguirlo.

::: key
Cuando todos los resultados son igualmente probables, $P(\text{suceso}) = \dfrac{\text{resultados favorables}}{\text{resultados posibles}}$.
:::`,
            },
            {
              type: 'mcq',
              title: "Dos monedas",
              prompt: "Lanzas dos monedas justas. ¿Cuál es la probabilidad de que ambos aterricen caras?",
              cols: 2,
              choices: [
                { t: r`$\tfrac14$`, ok: true },
                { t: r`$\tfrac13$`, why: r`Es tentador enumerar tres resultados: dos caras, dos cruces, uno de cada. Pero "uno de cada uno" puede ocurrir de dos maneras (HT y TH), por lo que los resultados no son igualmente probables.` },
                { t: r`$\tfrac12$`, why: r`Esa es la posibilidad de que **una** moneda obtenga caras. Ambos tienen que hacerlo.` },
              ],
              explain: r`Los cuatro resultados igualmente probables son HH, HT, TH, TT. Sólo uno de ellos son dos caras: $\tfrac14$.`,
            },
            {
              type: 'numeric',
              title: "Tirar un dado",
              prompt: "Tiras un dado justo de seis caras. ¿Cuál es la probabilidad de que salga un número mayor que 4? (Una fracción como 1/2 está bien).",
              answer: 1 / 3,
              tol: 0.005,
              wrong: [
                { v: 1 / 2, tol: 0.005, why: "Mayor que 4 significa 5 o 6. Son 2 números de 6." },
                { v: 1 / 6, tol: 0.005, why: "Tanto 5 como 6 son mayores que 4." },
              ],
              explain: r`Los resultados favorables son 5 y 6: 2 de 6, por lo que $\tfrac26 = \tfrac13$.`,
            },
            {
              type: 'explain',
              title: "Dos dados",
              body: r`Tira dos dados y agrégalos. Hay pares $6 \times 6 = 36$ igualmente probables. Un total de 7 se pueden hacer de 6 maneras (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), pero 2 solo de una manera (1+1). Rueda y mira:`,
              widget: {
                kind: 'sampler', outcomes: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
                probs: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((k) => k / 36),
                trial: () => die() + die(), batches: [1, 10, 100, 1000], oneLabel: "rodar", color: 'coral', ymax: 0.25,
              },
            },
            {
              type: 'numeric',
              title: "Siete afortunados",
              prompt: "¿Cuál es la probabilidad de que dos dados sumen 7?",
              answer: 1 / 6,
              tol: 0.003,
              wrong: [
                { v: 1 / 11, tol: 0.003, why: "Hay 11 totales posibles (2 a 12), pero no son igualmente probables. Cuenta los 36 pares." },
                { v: 1 / 36, tol: 0.003, why: "Esa es la posibilidad de un par específico. Siete se pueden hacer de 6 maneras diferentes." },
              ],
              explain: r`6 pares favorables de 36: $\tfrac{6}{36} = \tfrac16$. Siete es el total más probable.`,
            },
            {
              type: 'mcq',
              title: "¿Seis u ocho?",
              prompt: "¿Qué es más probable con dos dados: un total de 6 o un total de 8?",
              choices: [
                { t: "Son igualmente probables", ok: true },
                { t: "un total de 6", why: r`6 se puede formar de 5 maneras (1+5, 2+4, 3+3, 4+2, 5+1), y también 8 (2+6, 3+5, 4+4, 5+3, 6+2).` },
                { t: "Un total de 8", why: "Cuenta las formas: ambos totales se pueden hacer de 5 maneras." },
              ],
              explain: r`Ambos tienen 5 salidas de 36. La distribución es simétrica alrededor de 7.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Gran apostador",
              prompt: "¿Cuál es la probabilidad de que dos dados sumen 10 o más?",
              answer: 1 / 6,
              tol: 0.003,
              wrong: [{ v: 1 / 12, tol: 0.003, why: r`Cuenta en todos los sentidos: un total de 10 tiene 3 vías, 11 tiene 2 y 12 tiene 1.` }],
              explain: r`Diez: 3 vías (4+6, 5+5, 6+4). Once: 2 vías. Doce: 1 vía. Eso es $3 + 2 + 1 = 6$ de 36, que es $\tfrac16$.`,
            },
          ],
          recap: [
            r`Para resultados igualmente probables, $P = \frac{\text{favorables}}{\text{total}}$.`,
            "Asegúrese de que los resultados que cuente realmente sean igualmente probables (HT y TH son resultados diferentes).",
            "Con dos dados, 7 es el total más probable (6 formas de 36).",
          ],
        },
        {
          id: 'large-numbers',
          title: "El largo plazo",
          summary: "La ley de los grandes números.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Míralo asentarse",
              body: r`Cada lanzamiento de moneda es **independiente**: la moneda no puede recordar lanzamientos anteriores, por lo que cada lanzamiento tiene una nueva probabilidad de 50 a 50, independientemente de lo que haya ocurrido antes.

Lanza una moneda muchas veces. El gráfico inferior sigue la **proporción** de caras hasta el momento. Observa cómo se comporta a medida que aumenta el número de lanzamientos.`,
              widget: {
                kind: 'sampler', outcomes: ["caras", "cruces"], probs: [0.5, 0.5], trial: () => (coin() ? 0 : 1),
                batches: [1, 10, 100, 1000], running: 0, runningLabel: "caras", oneLabel: "Voltear", ymax: 1, height: 180,
              },
              after: r`Al principio la proporción oscila enormemente. Después de miles de vueltas, se estabiliza cerca del 50%. Ésa es la **ley de los grandes números**: la proporción a largo plazo se acerca a la probabilidad.`,
            },
            {
              type: 'mcq',
              title: "¿Debido a cruces?",
              body: r`Una moneda justa acaba de aterrizar en caras 5 veces seguidas.`,
              prompt: "¿Cuál es la probabilidad de que el próximo lanzamiento sea caras?",
              cols: 2,
              choices: [
                { t: '50%', ok: true },
                { t: "Menos del 50%: cruces está “vencido”", why: "La moneda no tiene memoria. Cada lanzamiento es independiente de los anteriores." },
                { t: "Más del 50%: caras está en racha", why: "Una moneda justa no tiene rachas para seguir el ritmo. Cada lanzamiento es un nuevo 50-50." },
              ],
              explain: r`Cada giro es independiente. La moneda no sabe lo que pasó antes. Creer que cruces es "debido" es la famosa **falacia del jugador**.`,
            },
            {
              type: 'mcq',
              title: "Pequeñas muestras",
              prompt: "¿Qué es más probable con una moneda justa: al menos 7 caras en 10 lanzamientos, o al menos 70 caras en 100 lanzamientos?",
              choices: [
                { t: "Al menos 7 caras en 10 lanzamientos", ok: true },
                { t: "Al menos 70 caras en 100 lanzamientos", why: "Las muestras grandes se mantienen mucho más cerca del 50%. Obtener un 70% de caras en 100 lanzamientos es extremadamente improbable." },
                { t: "Son igualmente probables: ambos son 70%", why: "La proporción es la misma, pero las muestras pequeñas deambulan mucho más que las grandes." },
              ],
              explain: r`Al menos 7 caras en 10 lanzamientos ocurren aproximadamente el 17% del tiempo. Al menos 70 de cada 100 ocurren aproximadamente el 0,004% del tiempo. Las muestras pequeñas son ruidosas y las muestras grandes promedian el ruido.`,
            },
            {
              type: 'numeric',
              title: "Recuento esperado",
              prompt: "Tiras un dado justo 600 veces. ¿Aproximadamente cuántos seises deberías esperar?",
              answer: 100,
              wrong: [{ v: 6, why: r`Multiplica el número de tiradas por la probabilidad: $600 \times \tfrac16$.` }],
              explain: r`$600 \times \tfrac16 = 100$. No obtendrás exactamente 100 cada vez: los resultados típicos oscilan entre 85 y 115.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánta oscilación?",
              prompt: r`En 100 lanzamientos de moneda justos, la proporción de caras tiene una desviación estándar $\sqrt{\frac{0.5 \times 0.5}{100}}$. ¿Qué es eso? (Decimal.)`,
              answer: 0.05,
              tol: 0.0001,
              explain: r`$\sqrt{0.0025} = 0.05$: normalmente la proporción se sitúa dentro de unos 5 puntos porcentuales de la mitad. Con 10.000 lanzamientos se reduce a 0,005: la ley de los grandes números en acción.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dos hospitales",
              body: r`Un hospital grande tiene alrededor de 45 nacimientos por día. Uno pequeño tiene alrededor de 15. En promedio, alrededor del 50% de los bebés son niños, pero la proporción exacta varía de un día a otro.`,
              prompt: "¿Qué hospital registra a lo largo de un año más días en los que más del 60% de los bebés nacidos son niños?",
              choices: [
                { t: "el pequeño hospital", ok: true },
                { t: "El gran hospital", why: "Más nacimientos por día significa que la proporción diaria se mantiene cerca del 50%." },
                { t: "Casi lo mismo", why: "Las muestras pequeñas varían más, por lo que los días extremos son más comunes en el hospital pequeño." },
              ],
              explain: r`Las muestras más pequeñas se alejan más del promedio, por lo que el hospital pequeño tiene muchos más días extremos. Cuando los psicólogos Daniel Kahneman y Amos Tversky plantearon esta pregunta, la mayoría de la gente respondió "más o menos lo mismo", sin tener en cuenta el efecto del tamaño de la muestra.`,
            },
          ],
          recap: [
            "Los eventos independientes no tienen memoria. Creer lo contrario es la falacia del jugador.",
            "Ley de los grandes números: tras muchas pruebas, las proporciones se acercan a la probabilidad real.",
            "Las muestras pequeñas varían mucho más que las grandes.",
          ],
        },
      ],
    },
    {
      title: "Combinando probabilidades",
      summary: "Y, o no, y valor esperado.",
      lessons: [
        {
          id: 'and-or-not',
          title: "Y o no",
          summary: "Multiplicar, sumar, restar de 1",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Tres reglas",
              body: r`- **Y (eventos independientes): multiplicar.** $P(A \text{ y } B) = P(A) \times P(B)$.
- **No: restar de 1.** $P(\text{no } A) = 1 - P(A)$.
- **O (eventos que no pueden ocurrir ambos): agregar.** $P(A \text{ or } B) = P(A) + P(B)$.

Las preguntas de "al menos una" suelen ser más fáciles usando **no**: calcule la probabilidad de *ninguno* y luego réstela de 1.`,
            },
            {
              type: 'numeric',
              title: "Doble seis",
              prompt: "Tiras dos dados. ¿Cuál es la probabilidad de que ambos muestren un seis?",
              answer: 1 / 36,
              tol: 0.001,
              wrong: [
                { v: 1 / 3, tol: 0.005, why: r`$\tfrac16 + \tfrac16 = \tfrac13$, pero "ambos" significa multiplicar, no sumar.` },
                { v: 1 / 12, tol: 0.001, why: r`Multiplica las dos posibilidades: $\tfrac16 \times \tfrac16$.` },
              ],
              explain: r`Los dados son independientes: $\tfrac16 \times \tfrac16 = \tfrac{1}{36}$.`,
            },
            {
              type: 'numeric',
              title: "La pregunta del jugador",
              body: r`En la década de 1650, el jugador Chevalier de Méré preguntó a Blaise Pascal sobre sus apuestas. Una de ellas: ¿es buena apuesta que al menos aparezca un seis en cuatro tiradas de un dado?`,
              prompt: "¿Cuál es la probabilidad de obtener al menos un seis en cuatro lanzamientos? (Dé un decimal).",
              answer: 1 - (5 / 6) ** 4,
              tol: 0.005,
              wrong: [
                { v: 4 / 6, tol: 0.005, why: r`Sumar $\tfrac16$ cuatro veces sobrecuenta los casos con más de un seis. (Seis tiradas darían $\tfrac66 = 1$, ¡lo cual no puede ser correcto!)` },
                { v: (5 / 6) ** 4, tol: 0.005, why: r`Ésa es la posibilidad de que **no** haya seis. Réstalo de 1.` },
              ],
              hint: r`Primero encuentre la posibilidad de que no haya ningún seis: $(\tfrac56)^4$.`,
              explain: r`$P(\text{ningún seis en 4 tiradas}) = \left(\tfrac56\right)^4 = \tfrac{625}{1296} \approx 0.482$. Entonces $P(\text{al menos uno}) = 1 - 0.482 \approx 0.518$, un poco mejor que incluso. Las cartas de Pascal a Pierre de Fermat sobre cuestiones como ésta ayudaron a fundar la teoría de la probabilidad.`,
            },
            {
              type: 'explain',
              title: "Pruébalo",
              body: r`Tira cuatro dados a la vez y registra si apareció al menos un seis.`,
              widget: {
                kind: 'sampler', outcomes: ["no seis", "al menos uno seis"], probs: [(5 / 6) ** 4, 1 - (5 / 6) ** 4],
                trial: () => ([0, 1, 2, 3].some(() => die() === 5) ? 1 : 0), batches: [1, 10, 100, 1000], oneLabel: "Tira 4 dados", color: 'teal', ymax: 0.8,
              },
            },
            {
              type: 'numeric',
              title: "Corazones o reyes",
              body: r`Cuando dos eventos **pueden** ocurrir juntos, la suma cuenta la superposición dos veces, así que réstela una vez: $P(A \text{ or } B) = P(A) + P(B) - P(A \text{ y } B)$.`,
              prompt: "Sacas una carta de una baraja estándar de 52 cartas. ¿Cuál es la probabilidad de que sea corazón o rey? (Dé un decimal o una fracción).",
              answer: 16 / 52,
              tol: 0.003,
              wrong: [{ v: 17 / 52, tol: 0.003, why: r`El rey de corazones era contado dos veces: una vez como corazón y otra como rey.` }],
              explain: r`$\tfrac{13}{52} + \tfrac{4}{52} - \tfrac{1}{52} = \tfrac{16}{52} = \tfrac{4}{13} \approx 0.31$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Sorpresa de cumpleaños",
              prompt: "¿Cuántas personas deben estar en una habitación para que haya más del 50% de probabilidad de que dos de ellas coincidan en su cumpleaños? (Ignore los años bisiestos).",
              cols: 2,
              choices: [
                { t: '23', ok: true },
                { t: '183', why: "Eso es aproximadamente la mitad de 365, pero cada par de personas tiene una oportunidad de coincidir y el número de parejas crece rápidamente." },
                { t: '365', why: "Con 366 personas, la coincidencia es segura. Un 50% de posibilidades necesita mucho menos." },
                { t: '50', why: "Con 50 personas la probabilidad ya es de alrededor del 97%." },
              ],
              explain: r`Utiliza **no**: la posibilidad de que todos los cumpleaños de $n$ sean diferentes es $\frac{365}{365} \cdot \frac{364}{365} \cdot \frac{363}{365} \cdots$. En $n = 23$, eso cae por debajo de $\tfrac12$ (a aproximadamente 0,493), por lo que una coincidencia tiene aproximadamente un 50,7% de probabilidad. Con 23 personas hay 253 parejas diferentes, lo que supone muchas posibilidades.`,
            },
          ],
          recap: [
            "Y (eventos independientes): multiplicar. No: 1 menos.",
            "O: sume y luego reste cualquier superposición.",
            "“Al menos uno” = 1 − P(ninguno).",
          ],
        },
        {
          id: 'trees',
          title: "Árboles y dependencia",
          summary: "Cuando un sorteo cambia el siguiente",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Diagramas de árbol",
              body: r`En una bolsa hay 3 canicas rojas y 2 azules. Dibuja uno, mantenlo fuera y luego dibuja otro. Un **diagrama de árbol** describe cada camino:
- Primer sorteo: rojo con probabilidad $\frac35$, azul con $\frac25$.
- Si el primero era rojo, la bolsa ahora contiene 2 rojos y 2 azules, por lo que el segundo es rojo con probabilidad $\frac24$.

**Multiplica a lo largo de una rama** para obtener la probabilidad de todo ese camino. **Añade entre ramas** cuando varios caminos conduzcan al resultado que desea.`,
              widget: {
                kind: 'figure', h: 280, label: "Diagrama de árbol para dibujar dos canicas de 3 rojas y 2 azules.",
                draw: () => {
                  const root = [70, 148], R1 = [250, 88], B1 = [250, 212], leaf = (P, dy) => [470, P[1] + dy];
                  const branch = (a, b, t, col) => [Dw.seg(a, b, { color: col, width: 3 }), Dw.label((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 8, t, { size: 15 })];
                  const end = (P, t, col) => [Dw.circle(P, 15, { fill: col, stroke: col }), Dw.label(P[0] + 24, P[1] + 5, t, { size: 15, anchor: 'start' })];
                  return [...Dw.point(root, 'start', { dx: -10, dy: 5, anchor: 'end' }),
                    ...branch(root, R1, '3/5', 'coral'), ...branch(root, B1, '2/5', 'blue'), ...end(R1, '', 'coral'), ...end(B1, '', 'blue'),
                    ...branch(R1, leaf(R1, -40), '2/4', 'coral'), ...branch(R1, leaf(R1, 30), '2/4', 'blue'), ...branch(B1, leaf(B1, -30), '3/4', 'coral'), ...branch(B1, leaf(B1, 40), '1/4', 'blue'),
                    ...end(leaf(R1, -40), "rojo, rojo", 'coral'), ...end(leaf(R1, 30), "rojo, azul", 'blue'), ...end(leaf(B1, -30), "azul, rojo", 'coral'), ...end(leaf(B1, 40), "azul, azul", 'blue'),
                    Dw.label(250, 20, "1er sorteo", { size: 13, color: 'ink-2' }), Dw.label(470, 20, "2do sorteo", { size: 13, color: 'ink-2' })];
                },
              },
            },
            {
              type: 'numeric',
              title: "Ambos rojos",
              prompt: r`Al extraer dos canicas sin reemplazo de 3 rojas y 2 azules, ¿cuál es la probabilidad de que ambas sean rojas?`,
              answer: 0.3,
              wrong: [{ v: 0.36, why: r`Eso es con reemplazo, $\left(\frac35\right)^2$. Después de eliminar un rojo, solo 2 de los 4 que quedan son rojos.` }],
              explain: r`$\frac35 \times \frac24 = \frac{6}{20} = 0.3$.`,
            },
            {
              type: 'numeric',
              title: "Uno de cada",
              prompt: r`¿Cuál es la probabilidad de obtener uno rojo y otro azul (en cualquier orden)?`,
              answer: 0.6,
              wrong: [{ v: 0.3, why: r`Rojo y luego azul es $\frac35 \cdot \frac24 = 0.3$, pero azul y luego rojo es otro camino.` }],
              explain: r`Rojo y luego azul: $\frac35 \cdot \frac24 = 0.3$. Azul y luego rojo: $\frac25 \cdot \frac34 = 0.3$. Añade las dos ramas: $0.6$. Con ambos azules en $\frac25 \cdot \frac14 = 0.1$, los tres resultados suman 1. ✓`,
            },
            {
              type: 'explain',
              kicker: "Experimento",
              title: "Dibujar y comprobar",
              body: r`Dibuja dos canicas a la vez, muchas veces, y compáralas con el árbol.`,
              widget: {
                kind: 'sampler', outcomes: ["ambos rojos", "uno de cada", "ambos azules"], probs: [0.3, 0.6, 0.1], trial: drawTwo,
                batches: [1, 10, 100, 1000], oneLabel: "dibuja dos", color: 'coral', ymax: 0.8,
              },
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El cajón de los calcetines",
              prompt: r`Un cajón contiene calcetines rojos y negros. Sacas dos al azar. Elige cuántos de cada uno para que la probabilidad de que ambos sean rojos sea **exactamente** $\frac12$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: false, axes: false, height: 120,
                params: {
                  r: { min: 1, max: 20, step: 1, value: 2, label: "rojo", color: 'coral' },
                  b: { min: 1, max: 20, step: 1, value: 2, label: "negro", color: 'ink' },
                },
                extra: ({ plot, p, s }) => {
                  const n = p.r + p.b, w = Math.min(28, (plot.X(1) - plot.X(0) - 20) / n);
                  const els = [];
                  for (let i = 0; i < n; i++) els.push(s('rect', { x: plot.X(0.5) - (n * w) / 2 + i * w + 2, y: plot.Y(0.75), width: w - 4, height: plot.Y(0.25) - plot.Y(0.75), rx: 4, class: i < p.r ? 'fl-coral' : 'fl-ink' }));
                  return els;
                },
                readout: (p) => r`$P(\text{ambas rojas}) = \dfrac{${p.r}}{${p.r + p.b}} \times \dfrac{${p.r - 1}}{${p.r + p.b - 1}} = ${bothRed(p.r, p.b).toFixed(4)}$`,
                goal: (p) => Math.abs(bothRed(p.r, p.b) - 0.5) < 1e-9,
                hint: "Prueba con un cajón pequeño: con un solo calcetín negro, ¿cuántos rojos necesitas?",
                solution: { r: 3, b: 1 },
              },
              explain: r`3 rojos y 1 negro: $\frac34 \times \frac23 = \frac12$. La siguiente solución son 15 rojos y 6 negros: $\frac{15}{21} \times \frac{14}{20} = \frac{210}{420} = \frac12$. Encontrar todas las soluciones conduce a una famosa ecuación de la teoría de números (una ecuación de Pell).`,
            },
            {
              type: 'mcq',
              title: "¿Independiente?",
              prompt: r`Se reparten dos cartas de una baraja barajada. ¿Son independientes los eventos "la primera carta es un as" y "la segunda carta es un as"?`,
              choices: [
                { t: "No: saber que el primero es un as reduce la probabilidad de que el segundo lo sea (3/51 en lugar de 4/51)", ok: true },
                { t: "Sí: cada carta es aleatoria.", why: "Cada carta es aleatoria, pero se reparten del mismo mazo. El primero cambia lo que queda." },
                { t: "Sí, porque ambos tienen probabilidad 1/13.", why: "Cada uno tiene una probabilidad de 1/13 por sí solo, pero la independencia depende de cómo se comportan juntos." },
              ],
              explain: r`Los eventos son **independientes** cuando conocer uno no cambia la probabilidad del otro: $P(A \text{ y } B) = P(A)P(B)$. Aquí $P(\text{dos ases}) = \frac{4}{52} \cdot \frac{3}{51} = \frac{1}{221}$, no $\frac{1}{169}$. Dibujar **con** reemplazo los haría independientes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Al menos un as",
              prompt: r`Se reparten dos cartas de una baraja de 52 cartas barajada. ¿Cuál es la probabilidad de que al menos uno sea un as? (4 decimales.)`,
              answer: 1 - (48 / 52) * (47 / 51),
              tol: 0.0003,
              wrong: [{ v: 8 / 52, tol: 0.0005, why: r`Sumar manos $\frac{4}{52} + \frac{4}{52}$ cuenta doble con dos ases. Utilice el complemento: $1 - P(\text{ningún as})$.` }, { v: 1 - (48 / 52) ** 2, tol: 0.0005, why: "Eso trata las cartas como independientes. Después de un sin as, 47 de los 51 restantes son sin as." }],
              explain: r`$P(\text{ningún as}) = \frac{48}{52} \times \frac{47}{51} \approx 0.8507$, entonces $P(\text{al menos uno}) \approx 0.1493$. El truco del complemento más una rama de árbol: dos herramientas que manejan la mayoría de los problemas de probabilidad.`,
            },
          ],
          recap: [
            "Multiplicar a lo largo de las ramas de un árbol; agregar entre ramas.",
            "Sin reemplazo, cada sorteo cambia las siguientes probabilidades.",
            r`Los eventos independientes satisfacen $P(A \text{ y } B) = P(A)\,P(B)$.`,
          ],
        },
        {
          id: 'expected-value',
          title: "Valor esperado",
          summary: "El promedio de largo plazo",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "Valor esperado",
              body: r`El **valor esperado** de una cantidad aleatoria es el promedio que obtendrías tras muchas repeticiones. Multiplica cada valor posible por su probabilidad, luego suma:
$$E = \sum (\text{valor}) \times (\text{probabilidad})$$
Por un dado: $1 \cdot \tfrac16 + 2 \cdot \tfrac16 + \cdots + 6 \cdot \tfrac16 = 3.5$.`,
            },
            {
              type: 'numeric',
              title: "Rollo promedio",
              prompt: "Si lanzas un dado justo muchas veces, ¿cuál será el promedio de los resultados?",
              answer: 3.5,
              wrong: [
                { v: 3, why: r`Suma del 1 al 6 (21) y divide entre 6.` },
                { v: 4, why: r`$\frac{1+2+3+4+5+6}{6} = 3.5$.` },
              ],
              explain: r`$\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \frac{21}{6} = 3.5$. En realidad, nunca se puede sacar 3,5, pero es el promedio a largo plazo.`,
            },
            {
              type: 'numeric',
              title: "¿Un juego limpio?",
              body: r`Pagas \$1 para jugar. Tiras un dado: si es un seis, recuperas \$5 (por lo que estás por delante \$4). De lo contrario perderás tu \$1.`,
              prompt: "¿Cuál es su ganancia esperada por juego, en dólares? (Puede ser negativo).",
              answer: -1 / 6,
              tol: 0.01,
              wrong: [
                { v: 4 / 6, tol: 0.01, why: "No olvides que 5 de cada 6 veces pierdes tu dólar." },
                { v: 0, why: r`$\tfrac16 \times 4 - \tfrac56 \times 1 \ne 0$.` },
              ],
              explain: r`$E = \tfrac16 (+4) + \tfrac56 (-1) = \tfrac46 - \tfrac56 = -\tfrac16 \approx -\$0.17$. De media, se pierden unos 17 céntimos por partido.`,
            },
            {
              type: 'mcq',
              title: "¿Jugar toda la noche?",
              prompt: "¿Deberías jugar este juego 1000 veces?",
              choices: [
                { t: r`No: esperas perder sobre \$167`, ok: true },
                { t: "Sí: ganarás unas 167 veces", why: r`Ganarás unas 167 veces (+\$668) pero perderás unas 833 veces (−\$833).` },
                { t: "No importa, todo es suerte.", why: "Más de 1000 juegos, la ley de los grandes números hace que el promedio sea muy predecible." },
              ],
              explain: r`$1000 \times (-\tfrac16) \approx -\$167$. Los juegos de casino están diseñados con un valor esperado negativo para el jugador. En muchas jugadas, la casa gana de manera confiable.`,
            },
            {
              type: 'numeric',
              title: "Lotería",
              body: r`Un billete de lotería \$2 da una probabilidad de 1 entre 10.000.000 de ganar \$10.000.000, y nada más.`,
              prompt: "¿Cuáles son las ganancias esperadas por boleto, en dólares (antes de restar el precio del boleto)?",
              answer: 1,
              wrong: [
                { v: -1, why: r`Esa es la *ganancia* esperada, después del precio del \$2. La pregunta se refiere únicamente a las ganancias.` },
                { v: 10000000, why: r`Multiplica el premio por su pequeña probabilidad: $10{,}000{,}000 \times \frac{1}{10{,}000{,}000}$.` },
              ],
              explain: r`$\$10{,}000{,}000 \times \frac{1}{10{,}000{,}000} = \$1$. Usted paga \$2 por un \$1 esperado, una pérdida esperada de \$1 por boleto.`,
            },
            {
              type: 'explain',
              title: "Más allá del promedio",
              body: r`El valor esperado no lo es todo. El seguro tiene un valor esperado negativo para el cliente (la aseguradora tiene que obtener ganancias), pero comprarlo puede ser una buena idea. Intercambia un costo pequeño y seguro por protección contra una pérdida rara y ruinosa.

Las buenas decisiones pesan tanto el promedio ** como ** el riesgo.`,
            },
            {
              type: 'interactive',
              title: "Un precio justo",
              body: r`Pagas para tirar un dado y ganar (en libras) el número que se muestra. Establezca el precio de entrada que haga que el juego sea **justo** (beneficio esperado cero).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 7, ymin: -3, ymax: 3, grid: false, height: 240, axes: { xlabel: "cara", ylabel: "beneficio (£)", xticks: 1, yticks: 1 },
                params: { c: { min: 1, max: 6, step: 0.5, value: 3, label: "precio de entrada", color: 'coral', format: (v) => `£${v.toFixed(2)}` } },
                extra: ({ plot, p, s }) => [1, 2, 3, 4, 5, 6].map((f) => { const v = f - p.c; return s('rect', { x: plot.X(f - 0.35), y: plot.Y(Math.max(0, v)), width: plot.X(0.7) - plot.X(0), height: Math.abs(plot.Y(0) - plot.Y(v)), class: v >= 0 ? 'fl-teal' : 'fl-coral' }); }),
                readout: (p) => `beneficio esperado por juego: **£${(3.5 - p.c).toFixed(2)}**`,
                goal: (p) => Math.abs(p.c - 3.5) < 1e-9,
                hint: "El valor nominal promedio es (1 + 2 +… + 6) ÷ 6.",
                solution: { c: 3.5 },
              },
              explain: r`El precio justo es **£3,50**, las ganancias esperadas. Cualquier juego de casino tiene un precio superior al pago esperado, por lo que, aunque los jugadores individuales ganan, la casa cobra la diferencia en promedio, y los promedios son lo que ofrecen miles de juegos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Esperando un seis",
              prompt: "En promedio, ¿cuántas tiradas de dado se necesitan para obtener los primeros seis?",
              answer: 6,
              wrong: [{ v: 3.5, why: r`Ese es el valor promedio de un rollo. Aquí estás contando tiradas hasta los primeros seis.` }],
              explain: r`Si algo tiene una probabilidad $p$ por intento, el número esperado de intentos hasta que suceda por primera vez es $\frac{1}{p}$. Aquí están los rollos $\frac{1}{1/6} = 6$.`,
            },
          ],
          recap: [
            "Valor esperado = suma de (valor × probabilidad): el promedio de largo plazo.",
            "Los juegos de casino y las loterías tienen un valor esperado negativo para los jugadores.",
            "El valor esperado ignora el riesgo, lo cual también importa (por eso el seguro tiene sentido).",
          ],
        },
      ],
    },
    {
      title: "Rompecabezas famosos",
      summary: "Donde falla la intuición.",
      lessons: [
        {
          id: 'monty-hall',
          title: 'Monty Hall',
          summary: "¿Deberías cambiar?",
          icon: 'question',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Hagamos un trato",
              body: r`Un programa de juegos tiene tres puertas. Detrás de uno hay un coche y detrás de los otros dos hay cabras. Eliges la puerta 1. El anfitrión, **que sabe dónde está el auto**, abre la puerta 3 para revelar una cabra. Luego te ofrece la oportunidad de cambiar a la puerta 2.`,
              prompt: "¿Qué deberías hacer?",
              choices: [
                { t: "Switch: gana más a menudo", ok: true },
                { t: "No importa: ahora es 50-50", why: "Eso es lo que piensa casi todo el mundo, ¡incluidos muchos matemáticos! Juega el juego en la siguiente pantalla y mira qué sucede." },
                { t: "Quédate: tu primera elección tiene más suerte", why: "Tu primera elección no tiene mucha suerte. Juega el juego en la siguiente pantalla y mira qué sucede." },
              ],
              hint: "Tu primera elección es correcta sólo 1 de cada 3 veces. El anfitrión siempre abre una puerta de cabra, sea lo que sea que elijas, de modo que 1 de cada 3 nunca cambia. ¿Dónde debe estar el auto las otras 2 veces de 3?",
              explain: r`El cambio gana **2 de 3** veces. ¿Difícil de creer? Pruébalo.`,
            },
            {
              type: 'explain',
              kicker: "Experimento",
              title: "Juegalo",
              body: r`Juega algunas rondas manualmente y luego usa los botones de simulación para jugar cientos de juegos con cada estrategia. Juega al menos **10 juegos** para continuar.`,
              widget: { kind: 'monty', needGames: 10 },
              gate: true,
              after: r`Quedarse gana aproximadamente $\tfrac13$ del tiempo. El cambio gana sobre $\tfrac23$.`,
            },
            {
              type: 'explain',
              title: "Por qué funciona el cambio",
              body: r`Su primera elección es correcta sólo $\tfrac13$ de las veces. Eso nunca cambia, porque el anfitrión siempre puede abrir una puerta de cabra, sea lo que sea que elijas.

- Si tu primera elección fue el **coche** ($\tfrac13$ de la época), el cambio pierde.
- Si tu primera elección fue una **cabra** ($\tfrac23$ de la época), el anfitrión debe abrir la *otra* cabra, por lo que la puerta restante es el auto. El cambio gana.

La elección del anfitrión no es aleatoria: se ve obligado a evitar el coche. Su acción te entrega información.`,
            },
            {
              type: 'mcq',
              title: "100 puertas",
              body: r`Ahora imagina 100 puertas, con un coche. Eliges la puerta 1. El anfitrión, que sabe dónde está el auto, abre 98 de las otras puertas, todas cabras, dejando la puerta 1 y la puerta 57 cerradas.`,
              prompt: "¿Cuál es la probabilidad de que el auto esté detrás de la puerta 57?",
              cols: 2,
              choices: [
                { t: r`$\tfrac{99}{100}$`, ok: true },
                { t: r`$\tfrac12$`, why: r`Tu primera elección tuvo una oportunidad $\tfrac{1}{100}$ y todavía la tiene. El anfitrión evitó cuidadosamente el auto mientras abría 98 puertas.` },
                { t: r`$\tfrac{1}{100}$`, why: r`Esa es la oportunidad para tu puerta **original**.` },
              ],
              explain: r`Su puerta tenía una oportunidad $\tfrac{1}{100}$ al principio, y nada de lo que hizo el anfitrión cambió eso. El otro $\tfrac{99}{100}$ ahora está concentrado en la única puerta que dejó cerrada deliberadamente. Con 100 puertas, el cambio parece obvio.`,
            },
            {
              type: 'numeric',
              title: "Cuatro puertas",
              prompt: r`Con 4 puertas (un auto), eliges una y el anfitrión (que sabe dónde está el auto) abre una de las otras con una cabra. Si luego cambias al azar a una de las dos puertas cerradas restantes, ¿cuáles son tus posibilidades de ganar? (Decimal.)`,
              answer: 3 / 8,
              tol: 0.001,
              explain: r`Su primera elección es incorrecta con probabilidad $\frac34$; entonces el auto está detrás de una de las otras 2 puertas cerradas, por lo que cambiar gana con probabilidad $\frac34 \times \frac12 = \frac38 = 0.375$, mejor que quedarse ($\frac14$).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un anfitrión olvidadizo",
              body: r`Cambia la historia: el anfitrión **no sabe** dónde está el auto. Abre una de las otras dos puertas al azar y resulta que muestra una cabra.`,
              prompt: "¿Ahora deberías cambiar?",
              choices: [
                { t: "No importa: ahora realmente es 50-50", ok: true },
                { t: "Switch: todavía gana 2/3 de las veces", why: "Los 2/3 dependían de que el anfitrión evitara el coche deliberadamente. Una revelación aleatoria que muestra una cabra contiene información diferente." },
                { t: "Quedarse: gana 2/3 de las veces", why: "Ninguna puerta tiene ventaja en esta versión." },
              ],
              explain: r`Si el anfitrión elige al azar, un tercio de las veces revelaría el auto (arruinando el juego). En los juegos en los que revela una cabra, es igualmente probable que tu puerta y la otra puerta oculten el coche: $\tfrac12$ cada una. Lo que el anfitrión **sabe** cambia la respuesta.

Cuando Marilyn vos Savant explicó correctamente el rompecabezas original en la columna de su revista en 1990, recibió miles de cartas, muchas de ellas de personas con doctorados, insistiendo en que estaba equivocada.`,
            },
          ],
          recap: [
            "En el juego de Monty Hall, cambiar gana 2/3 de las veces y quedarse gana 1/3.",
            "El conocimiento del anfitrión importa: una revelación forzada contiene información, una revelación aleatoria no.",
            "Las simulaciones son un poderoso control cuando la intuición y el cálculo no están de acuerdo.",
          ],
        },
        {
          id: 'bayes',
          title: "Prueba positiva",
          summary: "Probabilidad condicional y Bayes",
          icon: 'eye',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Dado que…",
              prompt: "Sacas una carta y te dicen que es roja. ¿Cuál es la probabilidad de que sea un corazón?",
              answer: 0.5,
              wrong: [{ v: 0.25, why: "Saber que es roja descarta las cartas negras. De las 26 tarjetas rojas, 13 son de corazones." }],
              explain: r`Que te digan que es rojo reduce las posibilidades a 26 tarjetas rojas, y 13 de ellas son corazones: $\tfrac{13}{26} = \tfrac12$. Esta es una **probabilidad condicional**: $P(\text{corazón} \mid \text{rojo}) = \tfrac12$.`,
            },
            {
              type: 'mcq',
              title: "La prueba",
              body: r`Una enfermedad afecta al **2%** de las personas. Una prueba para ello:
- detecta correctamente el **90%** de las personas que padecen la enfermedad, y
- Da erróneamente un resultado positivo para el **10%** de las personas que no lo hacen.

das positivo.`,
              prompt: "¿Aproximadamente qué probabilidad hay de que usted tenga la enfermedad?",
              choices: [
                { t: "Alrededor del 16%", ok: true },
                { t: "Alrededor del 90%", why: r`Esa es la posibilidad de dar positivo **si** estás enfermo. La pregunta es al revés: la probabilidad de que estés enfermo **si** el resultado de tu prueba es positivo.` },
                { t: "Alrededor del 10%", why: "Tiene un tamaño similar, pero proviene de un cálculo diferente. Imagínese a 1000 personas y cuente los aspectos positivos." },
                { t: "Alrededor del 2%", why: "Dar positivo aumenta las posibilidades por encima del 2% inicial." },
              ],
              hint: "Imagen de 1000 personas. Alrededor de 20 están enfermos y 980 están sanos. ¿Aproximadamente cuántos de los 20 dan positivo? ¿Y cuántos de los 980? ¿Qué fracción de todos los positivos están enfermos?",
              explain: r`¡Sorprendentemente bajo! Imagínese 1000 personas en la siguiente pantalla.`,
            },
            {
              type: 'explain',
              title: "Contar personas reales",
              body: r`Imagínese que **1000** personas hacen la prueba:`,
              widget: {
                kind: 'figure', w: 600, h: 260, label: "Árbol de frecuencias naturales para un examen médico.",
                draw: ({ s }) => {
                  const box = (x, y, w, txt, cls) => [s('rect', { x: x - w / 2, y: y - 20, width: w, height: 40, rx: 10, class: cls }), s('text', { x, y: y + 6, 'text-anchor': 'middle', class: 'lbl', style: `font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))${/soft|surface/.test(cls) ? '' : ';fill:#1f2328'}`, text: txt })]; // dark text on the strong colours, in both themes
                  const line = (x1, y1, x2, y2) => s('line', { x1, y1, x2, y2, stroke: 'var(--ink-3)', 'stroke-width': 2 });
                  return [
                    line(300, 50, 150, 120), line(300, 50, 450, 120),
                    line(150, 140, 80, 210), line(150, 140, 220, 210), line(450, 140, 380, 210), line(450, 140, 520, 210),
                    ...box(300, 36, 150, "1000 personas", 'fl-surface'),
                    ...box(150, 130, 130, "20 enfermos", 'fl-coral-soft'),
                    ...box(450, 130, 140, "980 sanos", 'fl-teal-soft'),
                    ...box(80, 222, 120, "18 positivos", 'fl-coral'),
                    ...box(220, 222, 120, "2 negativos", 'fl-surface'),
                    ...box(380, 222, 120, "98 positivo", 'fl-amber'),
                    ...box(520, 222, 130, "882 negativo", 'fl-surface'),
                  ];
                },
              },
              after: r`Hay pruebas $18 + 98 = 116$ positivas, pero sólo 18 de ellas provienen de personas enfermas:
$$P(\text{enfermos} \mid \text{positivo}) = \frac{18}{116} \approx 15.5\%.$$
La enfermedad es rara, por lo que el 10% de falsos positivos entre muchas personas sanas superan en número a los verdaderos positivos.`,
            },
            {
              type: 'numeric',
              title: "Una enfermedad común",
              body: r`Misma prueba (90% de detección, 10% falsos positivos), pero ahora la enfermedad afecta al **10%** de las personas.`,
              prompt: "Si el resultado es positivo, ¿cuál es la probabilidad (en %) de que esté enfermo?",
              unit: '%',
              answer: 50,
              tol: 0.5,
              wrong: [
                { v: 90, tol: 0.5, why: r`Cuenta nuevamente con 1000 personas: 100 enfermos (90 positivos), 900 sanos (90 positivos).` },
                { v: 15.5, tol: 0.5, why: "Eso fue por la enfermedad rara. Rehacer el recuento con un 10% de enfermos." },
              ],
              explain: r`De 1000 personas: 100 enfermos, de los cuales 90 dan positivo. 900 sanos, de los cuales 90 dan positivo. Entonces $\frac{90}{90 + 90} = 50\%$. La misma prueba significa mucho más cuando la enfermedad es común. La tasa inicial (la **tasa base**) es muy importante.`,
            },
            {
              type: 'explain',
              title: "Teorema de Bayes",
              body: r`El método de conteo se refleja en el **teorema de Bayes**:
$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$$
Para la enfermedad rara: $\frac{0.9 \times 0.02}{0.116} \approx 0.155$, donde $P(B) = 0.9 \times 0.02 + 0.1 \times 0.98 = 0.116$ es la probabilidad general de dar positivo.

El teorema de Bayes te dice cómo **actualizar** una creencia cuando llega nueva evidencia. Se utiliza en todas partes, desde filtros de spam hasta diagnósticos médicos.`,
            },
            { /*ix:probability.bayes*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Menos falsas alarmas",
              body: r`Cada punto es una de las mismas 1000 personas, 20 de ellas enfermas. Los puntos {coral:Coral} son personas enfermas que dan positivo (un anillo de coral es una persona enferma que la prueba falla), y los puntos {amber:amber} son personas sanas que dan positivo. Mejore la prueba hasta obtener un resultado positivo al menos **90%** de las veces.`,
              widget: {
                kind: 'graph', stackSliders: true, xmin: -0.6, xmax: 39.6, ymin: -0.6, ymax: 24.6, grid: false, axes: false, height: 370,
                params: {
                  sens: { min: 50, max: 100, step: 1, value: 90, label: "detección", color: 'coral', format: (v) => `${v}%` },
                  fpr: { min: 0, max: FALSE_ALARMS.length - 1, step: 1, value: FALSE_ALARMS.length - 1, label: "falsas alarmas", color: 'amber', format: (v) => `${fix(FALSE_ALARMS[v], 1)}%` },
                },
                extra: ({ plot, p, s }) => {
                  // dot size from the tighter of the two spacings, so dots never touch on a squat or narrow plot
                  const { tp, fp } = screen(p.sens, FALSE_ALARMS[p.fpr]), rad = Math.min(plot.X(1) - plot.X(0), plot.Y(0) - plot.Y(1)) * 0.38, els = [];
                  for (let i = 0; i < 1000; i++) {
                    const at = { cx: plot.X(i % 40), cy: plot.Y(24 - Math.floor(i / 40)) };
                    // sick and caught: coral · sick but missed: coral ring · healthy false alarm: amber · healthy negative: faint grey
                    if (i < tp) els.push(s('circle', { ...at, r: rad, class: 'fl-coral' }));
                    else if (i < 20) els.push(s('circle', { ...at, r: rad - 0.75, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 1.5 }));
                    else if (i < 20 + fp) els.push(s('circle', { ...at, r: rad, class: 'fl-amber' }));
                    else els.push(s('circle', { ...at, r: rad * 0.8, fill: 'var(--line-2)' }));
                  }
                  return els;
                },
                readout: (p) => {
                  const { tp, fp } = screen(p.sens, FALSE_ALARMS[p.fpr]);
                  return r`Pruebas positivas: **${tp}** enfermo + **${fp}** sano · un positivo es correcto **${fix((100 * tp) / (tp + fp), 1)}%** de las veces`;
                },
                goal: (p) => { const { tp, fp } = screen(p.sens, FALSE_ALARMS[p.fpr]); return tp / (tp + fp) >= 0.9; },
                hint: "Empuje la detección hasta el 100% y vea lo poco que ayuda. La multitud ámbar es el problema.",
                solution: { sens: 90, fpr: 1 },
              },
              explain: r`Incluso una tasa de detección perfecta del 100% deja un resultado positivo sólo alrededor del 17% de las veces, mientras que el 10% de las personas sanas reciben falsas alarmas. Lo que importa para una enfermedad rara es la tasa de falsas alarmas: tiene que caer a aproximadamente **0,2%**, de modo que sólo 2 de las 980 personas sanas den positivo, antes de que 18 verdaderos positivos representen el 90% de los positivos. Esta es la razón por la que las pruebas de detección de enfermedades raras necesitan una **especificidad** muy alta, y por la que una prueba positiva suele ir seguida de una segunda prueba diferente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Prueba de nuevo",
              body: r`Volvamos a las enfermedades raras (2%). Después de su primera prueba positiva, su probabilidad de enfermarse es aproximadamente del 15,5%. Se realiza una segunda prueba independiente con la misma precisión y también es positiva.`,
              prompt: "¿Qué tan probable es ahora que esté enfermo?",
              choices: [
                { t: "Alrededor del 62%", ok: true },
                { t: "Alrededor del 31%", why: r`La duplicación no es la forma en que se combina la evidencia. Utilice el 15,5% como nueva tasa inicial y actualice nuevamente.` },
                { t: "Alrededor del 99%", why: "Dos resultados positivos son una prueba contundente, pero los falsos positivos siguen siendo tan comunes que están lejos de ser seguros." },
              ],
              explain: r`Empezar desde 15,5% y aplicar Bayes nuevamente: $\frac{0.9 \times 0.155}{0.9 \times 0.155 + 0.1 \times 0.845} = \frac{0.1395}{0.224} \approx 62\%$. Cada pieza de evidencia actualiza el último resultado. Por eso los médicos suelen confirmar un resultado positivo con una segunda prueba.`,
            },
          ],
          recap: [
            r`$P(A \mid B)$ es la probabilidad de $A$ cuando sabes que sucedió $B$. No es lo mismo que $P(B \mid A)$.`,
            "Para enfermedades raras, incluso las pruebas precisas dan muchos falsos positivos. Considera siempre la tarifa base.",
            "El teorema de Bayes actualiza las probabilidades a medida que llega la evidencia.",
          ],
        },
        {
          id: 'birthday',
          title: "El problema del cumpleaños",
          summary: "Por qué las coincidencias son comunes",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Cuenta los fallos",
              body: r`Es más fácil encontrar la posibilidad que **nadie** comparte (ignorando el 29 de febrero y asumiendo que los cumpleaños se distribuyen equitativamente). Alinee a las personas: el segundo debe evitar el cumpleaños del primero ($\frac{364}{365}$), el tercero debe evitar ambos ($\frac{363}{365}$), y así sucesivamente:
$$P(\text{todos distintos}) = \frac{365}{365} \times \frac{364}{365} \times \frac{363}{365} \times \cdots \times \frac{365 - n + 1}{365}$$
Entonces $P(\text{al menos un cumpleaños compartido}) = 1 - P(\text{todos distintos})$.`,
            },
            {
              type: 'mcq',
              title: "Una clase de 30",
              prompt: r`En una clase de 30 personas, ¿qué probabilidad hay aproximadamente de que al menos dos coincidan en su cumpleaños?`,
              cols: 2,
              choices: [
                { t: "Alrededor del 70%", ok: true },
                { t: "Alrededor del 8%", why: "Son 30 de 365, pero hay muchos pares de personas que podrían coincidir." },
                { t: "Alrededor del 50%", why: "Más cerca, pero es más alto: el punto del 50% se alcanza con sólo 23 personas." },
                { t: "Menos del 1%", why: "Demasiado bajo: los cumpleaños compartidos son sorprendentemente comunes." },
              ],
              hint: "Utiliza el método de la última diapositiva: multiplique las posibilidades de que cada nueva persona extrañe a todos los que le precedieron, luego reste eso de 1. Con 30 personas, la probabilidad de que no se comparta el cumpleaños es solo de aproximadamente 0,29.",
              explain: r`Alrededor del 71%: la probabilidad de que los 30 cumpleaños difieran es $\frac{365}{365} \cdot \frac{364}{365} \cdots \frac{336}{365} \approx 0.29$ y $1 - 0.29 = 0.71$. La mayoría de las personas hacen conjeturas mucho más bajas, porque piensan en coincidencias consigo mismas en lugar de en todas las parejas posibles.`,
            },
            {
              type: 'numeric',
              title: "Tres personas",
              prompt: r`¿Cuál es la probabilidad de que al menos dos de 3 personas coincidan en su cumpleaños? (4 decimales.)`,
              answer: pMatch(3),
              tol: 0.0002,
              wrong: [{ v: 1 - pMatch(3), tol: 0.0003, why: r`Esa es la posibilidad de que todos sean **diferentes**. Réstalo de 1.` }],
              explain: r`$1 - \frac{364 \times 363}{365^2} \approx 0.0082$. Menos del 1%, pero crece rápidamente a medida que el grupo crece.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El punto de inflexión",
              prompt: r`Arrastra a lo largo de la curva de coral para encontrar el grupo más pequeño para el cual es **más probable** tener un cumpleaños compartido.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 70, ymin: 0, ymax: 1, grid: 10, gridY: 0.1, height: 280, padL: 50, axes: { xlabel: "personas en el grupo", ylabel: "probabilidad", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { n: { min: 2, max: 70, step: 1, value: 10, slider: false } },
                curves: [
                  { f: (x) => pMatch(Math.round(x)), color: 'coral', width: 3 },
                  { f: (x) => 1 - (364 / 365) ** Math.round(x), color: 'blue', width: 2, dash: true },
                  { f: () => 0.5, color: 'ink', dash: true, width: 1 },
                ],
                points: [{ x: (p) => p.n, y: (p) => pMatch(p.n), drag: { x: 'n' }, color: 'coral' }],
                readout: (p) => r`Personas ${p.n}: $P(\text{algún par coincide}) = ${(pMatch(p.n) * 100).toFixed(1)}\%$; $\;$ $P(\text{alguien coincide }\textit{your}\text{ cumpleaños}) = ${((1 - (364 / 365) ** p.n) * 100).toFixed(1)}\%$`,
                goal: (p) => pMatch(p.n) > 0.5 && pMatch(p.n - 1) <= 0.5,
                hint: "Encuentra dónde la curva de coral se eleva por primera vez por encima de la línea del 50%.",
                solution: { n: 23 },
              },
              explain: r`**23 personas** dan un 50,7% de posibilidades. Para 57 personas es más del 99%. La curva discontinua azul, la posibilidad de que alguien comparta **tu** cumpleaños en particular, aumenta mucho más lentamente: esa es la pregunta que nuestra intuición suele responder.`,
            },
            {
              type: 'numeric',
              title: "Contar los pares",
              prompt: r`La clave es la cantidad de **pares** que podrían coincidir. ¿Cuántas parejas diferentes se pueden formar con 23 personas?`,
              answer: 253,
              wrong: [{ v: 22, why: "Esas son las parejas que involucran a una persona en particular." }, { v: 506, why: r`Cada par se cuenta dos veces de esa manera: dividir por 2. $\frac{23 \times 22}{2}$.` }],
              explain: r`Pares $\frac{23 \times 22}{2} = 253$, cada uno con una probabilidad $\frac{1}{365}$ de coincidir. Con tantas posibilidades, es probable que se produzca una coincidencia, aunque cualquier pareja en particular sea poco probable.`,
            },
            { /*anim:probability*/
              type: 'explain',
              kicker: "Explora",
              title: "Las parejas se acumulan",
              body: r`Las personas entran a una habitación de una en una. Cada línea une a dos personas que podrían compartir un cumpleaños. Observa cómo el número de líneas crece mucho más rápido que el número de personas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 1.2, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 380,
                animate: { param: 't', speed: 2.2, max: 46, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = Math.max(1, Math.min(40, Math.floor(p.t) + 1)), M = 40, pos = (i) => { const k = (i * 17) % M; return [Math.cos(Math.PI / 2 - (2 * Math.PI * k) / M), Math.sin(Math.PI / 2 - (2 * Math.PI * k) / M)]; }; // newcomers take seats spread around the table
                  let d = '';
                  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) { const [a, b] = pos(i), [c, e] = pos(j); d += `M${plot.X(a).toFixed(1)} ${plot.Y(b).toFixed(1)}L${plot.X(c).toFixed(1)} ${plot.Y(e).toFixed(1)}`; }
                  const els = [s('path', { d, stroke: n >= 23 ? 'var(--coral)' : 'var(--blue)', 'stroke-width': 0.8, opacity: 0.45, fill: 'none' })];
                  for (let i = 0; i < M; i++) { const [a, b] = pos(i); els.push(s('circle', { cx: plot.X(a), cy: plot.Y(b), r: 6, class: i < n ? 'fl-ink' : 'fl-surface', stroke: 'var(--line-2)', 'stroke-width': 1 })); }
                  return els;
                },
                readout: (p) => {
                  const n = Math.max(1, Math.min(40, Math.floor(p.t) + 1));
                  let q = 1; for (let k = 0; k < n; k++) q *= (365 - k) / 365;
                  return `${n} ${n === 1 ? "persona" : "gente"} · **${(n * (n - 1)) / 2} pares** · probabilidad de un cumpleaños compartido **${fix(100 * (1 - q), 1)}%**`;
                },
              },
              after: r`Cada nueva persona trae un par con **todos** ya allí, por lo que con las personas $n$ hay pares $\frac{n(n-1)}{2}$: el recuento crece como $n^2$. Para 23 personas (cuando las líneas se vuelven coralinas) hay 253 posibilidades de coincidencia, y la probabilidad supera el 50%. Para 40 personas hay 780 pares y la probabilidad es aproximadamente del 89%.`,
            },
            {
              type: 'mcq',
              title: "Cifras verdaderamente grandes",
              prompt: r`Un periódico informa sobre una mujer que ganó dos veces el premio mayor de la lotería y lo llama un milagro "uno entre 17 billones". ¿Qué hay de malo en ese encuadre?`,
              choices: [
                { t: "Es la oportunidad para una persona nombrada; con millones de jugadores habituales durante muchos años, es muy probable que alguien gane dos veces", ok: true },
                { t: "Nada: realmente fue un milagro", why: "La diminuta figura responde a la pregunta equivocada: no “esta persona”, sino “cualquiera, jamás”." },
                { t: "Las loterías están amañadas", why: "No se necesita manipulación: enormes cantidades de posibilidades hacen que ocurran eventos raros en alguna parte." },
              ],
              explain: r`Este es nuevamente el problema del cumpleaños: la pregunta es si **alguien** comparte una coincidencia, no una persona específica. Los estadísticos Persi Diaconis y Frederick Mosteller la llamaron la **ley de los números verdaderamente grandes**: con un número de oportunidades suficientemente grande, es probable que suceda cualquier cosa escandalosa.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tu cumpleaños",
              prompt: r`¿Cuántas otras personas debes reunir para tener más del 50 % de posibilidades de que al menos una comparta **tu** cumpleaños? (Resuelve $1 - \left(\frac{364}{365}\right)^n > \frac12$.)`,
              hint: r`Prueba algunos valores: $\left(\frac{364}{365}\right)^n$ primero cae por debajo de $\frac12$ en algún lugar por encima de $n = 250$. O tome registros de ambos lados: $n > \frac{\ln 2}{\ln(365/364)}$.`,
              answer: 253,
              wrong: [{ v: 183, why: r`Eso es la mitad de 365, pero las personas pueden compartir cumpleaños entre sí, desperdiciando oportunidades. Resuelve $\left(\frac{364}{365}\right)^n < \frac12$.` }, { v: 23, why: "Eso es para que cualquier par combine. Para coincidir con una fecha en particular se necesitan muchas más personas." }],
              explain: r`$n > \frac{\ln 2}{-\ln(364/365)} \approx 252.7$, es decir, 253 personas, el mismo número de parejas en un grupo de 23. Eso no es casualidad: de cualquier manera, necesitas alrededor de 253 "posibilidades" de que coincida $\frac{1}{365}$.`,
            },
          ],
          recap: [
            "Calcular coincidencias a través del complemento: la probabilidad de que no coincida.",
            "En 23 personas, lo más probable es que compartan un cumpleaños: hay 253 pares.",
            "Con suficientes oportunidades, es probable que se produzcan raras coincidencias.",
          ],
        },
        {
          id: 'streaks',
          title: "Rachas",
          summary: "La aleatoriedad es más grumosa de lo que piensas",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Encuentra lo falso",
              prompt: r`Una de estas secuencias de 20 lanzamientos de moneda fue compuesta por una persona; el otro provino de una moneda real. ¿Cuál es real?

**A:** H T H H T H T T H T H H T H T T H T H T

**B:** H T T T T H H T H H H H H T T H T H T T`,
              cols: 2,
              choices: [
                { t: 'B', ok: true },
                { t: 'A', why: "A nunca tiene más de dos seguidos. Las monedas reales producen rachas más largas con mucha más frecuencia que eso." },
              ],
              hint: "Las personas que inventan cambios “aleatorios” cambian entre H y T con demasiada frecuencia y evitan carreras largas. Una moneda real suele tener tiradas de 4 o 5. ¿Qué secuencia tiene tiradas más largas?",
              explain: r`B es real. Las personas que fingen aleatoriedad alternan con demasiada frecuencia y evitan carreras largas. Una moneda real lanzada 20 veces normalmente produce una tirada de 4 o más de la misma cara. Los profesores utilizan este truco para detectar a los estudiantes que falsificaron sus tareas.`,
            },
            {
              type: 'explain',
              kicker: "Experimento",
              title: "Carrera más larga en 20 lanzamientos",
              body: r`Lanza 20 monedas y registra la serie más larga de caras idénticas. Repita muchas veces.`,
              widget: {
                kind: 'sampler', outcomes: ["carrera más larga < 4", "carrera más larga ≥ 4"], probs: [0.2316, 0.7684], trial: () => (longestRun(20) >= 4 ? 1 : 0),
                batches: [1, 10, 100, 1000], oneLabel: "Voltear 20", color: 'violet', ymax: 1,
              },
              after: r`Aproximadamente el 77% de las veces hay una serie de al menos 4, y aproximadamente el 46% de las veces una serie de 5 o más. Las rayas son una parte normal de la aleatoriedad, no una prueba en contra de ella.`,
            },
            {
              type: 'numeric',
              title: "Cinco seguidos",
              prompt: r`¿Cuál es la probabilidad de que los próximos 5 lanzamientos de una moneda justa sean todos caras? (4 decimales.)`,
              answer: 1 / 32,
              tol: 0.0001,
              wrong: [{ v: 1 / 10, why: r`Multiplicar: $\left(\frac12\right)^5$.` }, { v: 1 / 16, tol: 0.0001, why: r`Son 4 vueltas. Cinco lanzamientos: $\frac{1}{32}$.` }],
              explain: r`$\left(\frac12\right)^5 = \frac{1}{32} \approx 0.0313$. Es raro que se produzcan 5 lanzamientos en particular, pero en una secuencia larga hay muchos lugares donde puede comenzar una racha, por lo que las rachas en algún lugar son comunes.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto dura una racha?",
              prompt: r`Una buena regla general: en los cambios de $n$, la ejecución más larga de caras suele ser alrededor de $\log_2 n$. ¿Aproximadamente cuánto dura la ejecución más larga de caras en 1.024 lanzamientos?`,
              answer: 10,
              tol: 0.5,
              wrong: [{ v: 512, why: r`Es $\log_2 1024$: la potencia de 2 que da 1024.` }, { v: 32, why: r`Ese es $\sqrt{1024}$. Utilice $\log_2$.` }],
              explain: r`$2^{10} = 1024$, es decir, unos 10 caras seguidos. La típica racha más larga crece muy lentamente: duplicar el número de lanzamientos sólo le suma aproximadamente 1.`,
            },
            {
              type: 'mcq',
              title: "La mano caliente",
              prompt: r`Un jugador de baloncesto ha realizado 4 tiros seguidos. Los fanáticos dicen que ella es "caliente". En 1985, los psicólogos estudiaron esto. ¿Qué pasó después en la investigación?`,
              choices: [
                { t: "El estudio de 1985 no encontró ninguna mano caliente, pero un nuevo análisis de 2018 encontró un sesgo sutil en su método y evidencia de una modesta mano caliente.", ok: true },
                { t: "Se demostró que la mano caliente tiene un efecto enorme.", why: "Cualquier efecto real es modesto: la mayoría de las rachas se explican únicamente por el azar." },
                { t: "Los científicos coinciden en que no hay nada que estudiar", why: "Sigue siendo un tema de investigación activo." },
              ],
              explain: r`Gilovich, Vallone y Tversky concluyeron que las rachas eran consistentes con el azar. En 2018, Joshua Miller y Adam Sanjurjo demostraron que mirar "el tiro después de una racha" en una secuencia finita está sutilmente sesgado hacia los fallos, y corregirlo reveló una pequeña mano caliente. ¡Incluso los expertos pueden dejarse engañar por las rayas, en ambas direcciones!`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contando carreras",
              prompt: r`Una "carrera" es un bloque máximo de caras idénticas (por lo que HHTHH tiene 3 carreras). ¿Cuál es el número esperado de tiradas en 20 lanzamientos de moneda justos? (Pista: comienza una nueva carrera en cada uno de los 19 espacios donde cambia la cara).`,
              answer: 10.5,
              wrong: [{ v: 10, why: "No olvides la primera carrera, que comienza en el giro 1." }, { v: 9.5, why: "Suma la primera carrera: 1 + 19 × ½." }],
              explain: r`Cada uno de los 19 espacios tiene una probabilidad $\frac12$ de ser un cambio, por lo que el número esperado de cambios es $9.5$, más la primera ejecución: $10.5$. La secuencia A anterior tiene 16 ejecuciones, sospechosamente muchas; B tiene 10, justo en el blanco.`,
            },
          ],
          recap: [
            "Las secuencias aleatorias contienen más rachas y más largas de lo que la gente espera.",
            r`La ejecución más larga en los cambios $n$ suele ser alrededor de $\log_2 n$.`,
            "Las rachas por sí solas son una débil evidencia de cualquier cosa que no sea casualidad.",
          ],
        },
      ],
    },
  ],
};
