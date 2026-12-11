import { fix } from '../lib/svg.js';
import { label, box, seg, dot, pointer, circle } from '../lib/draw.js';
const r = String.raw;

// chords between n points on a circle (irregular spacing, so no three chords meet at one point)
const ANG = [90, 152, 207, 268, 333, 25];
const regions = (n) => {
  const c = (a, b) => { let x = 1; for (let i = 1; i <= b; i++) x = (x * (a - b + i)) / i; return b > a ? 0 : x; };
  return c(n, 4) + c(n, 2) + 1;
};

// the fly between the trains: legs shrink by 1/5 each time; returns its position at time t (hours)
const flyAt = (t) => {
  let t0 = 0, x = 0, dur = 0.8, dir = 1;
  while (t > t0 + dur && dur > 1e-9) { x += dir * 75 * dur; t0 += dur; dur *= 0.2; dir = -dir; }
  return x + dir * 75 * Math.min(dur, Math.max(0, t - t0));
};

export default {
  id: 'puzzles',
  subject: 'math',
  title: "Resolución de problemas",
  level: "Básico",
  cover: 'puzzles',
  tagline: "Trabaje al revés, detecte invariantes, desconfíe de patrones, haga dibujos, cruce ríos y pese monedas.",
  description: r`Los grandes solucionadores de problemas no son magos: utilizan un puñado de estrategias poderosas. Practica trabajar al revés, encontrar cantidades que nunca cambian, probar patrones antes de confiar en ellos y convertir palabras en imágenes en acertijos que parecen difíciles hasta que descubres el truco. Luego, aborda los clásicos cruces de ríos y los acertijos de pesaje de monedas.`,
  chapters: [
    {
      title: "Estrategias",
      summary: "Herramientas para cualquier rompecabezas.",
      lessons: [
        {
          id: 'backwards',
          title: "Trabajar al revés",
          summary: "Empezar desde el final",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Empezar por el final",
              body: r`Algunos acertijos te dicen cómo **terminan** las cosas y te preguntan cómo **comenzaron**. Pensar hacia el futuro significa adivinar. Pensar **hacia atrás**, paso a paso, a menudo los hace más fáciles.

Ejemplo: *Un panadero vende la mitad de sus panes, luego vende 3 más y le quedan 5. ¿Con cuántos empezó?*

Comience desde el final y deshaga cada paso en orden inverso:
1. Le quedan 5. Antes de vender los últimos 3, tenía $5 + 3 = 8$.
2. Esos 8 fueron la mitad que se quedó. Antes de vender la mitad, tenía $8 \times 2 = 16$.

Entonces empezó con **16** panes. Comprueba hacia adelante: la mitad de 16 es 8, menos 3 sale 5. ✓

Cada rompecabezas de esta lección te da el final. Pregunte: *¿Cómo debieron ser las cosas un paso antes?*`,
            },
            {
              type: 'numeric',
              title: "Hojas de lirio",
              prompt: r`Una mancha de nenúfares duplica su tamaño cada día. Después de 30 días cubre todo el estanque. ¿En qué día cubrió **la mitad** del estanque?`,
              unit: "dia",
              answer: 29,
              wrong: [{ v: 15, why: "La mitad del tiempo no es la mitad del tamaño. Duplicar cada día significa que el último día es el que crece más." }, { v: 28, why: "El día 28 cubre una cuarta parte. Una duplicación más da la mitad." }],
              explain: r`Trabaje hacia atrás desde el final: completo el día 30 significa la mitad el día **29**, una cuarta parte el día 28, y así sucesivamente. Pensar en el futuro ("¿cuándo será la mitad?") es difícil. Pensar hacia atrás ("¿qué fue el día anterior?") es fácil.`,
            },
            {
              type: 'numeric',
              title: "La rana en el pozo",
              widget: {
                kind: 'figure', h: 290, label: "Una rana en el fondo de un pozo de 10 m.", maxWidth: 440,
                draw: () => {
                  const Y = (m) => 260 - m * 23, els = [box(160, Y(10.4), 26, Y(0) - Y(10.4) + 8, 'ink-3', { rx: 2 }), box(294, Y(10.4), 26, Y(0) - Y(10.4) + 8, 'ink-3', { rx: 2 }), box(186, Y(0), 108, 8, 'blue', { soft: true })];
                  for (let m = 0; m <= 10; m += 2) els.push(seg([186, Y(m)], [196, Y(m)], { color: 'ink-2', width: 2 }), label(150, Y(m) + 5, `${m} m`, { size: 14, anchor: 'end', color: 'ink-2' }));
                  els.push(seg([140, Y(10)], [340, Y(10)], { color: 'amber', width: 2, dash: '6 5' }), label(350, Y(10) + 5, "la cima: ¡fuera!", { size: 13, anchor: 'start' }));
                  els.push(dot(240, Y(0) - 10, 'teal', 11), pointer(225, Y(0) - 28, 225, Y(3) - 4, 'coral', 3), label(338, Y(4) + 5, "+3 m por día", { size: 13, anchor: 'start', color: 'coral' }));
                  els.push(pointer(262, Y(3) + 4, 262, Y(1) - 2, 'blue', 3), label(338, Y(1.5) + 5, "−2 m por la noche", { size: 13, anchor: 'start', color: 'blue' }));
                  return els;
                },
              },
              prompt: r`Una rana en el fondo de un pozo de 10 m sube 3 m cada día pero retrocede 2 m cada noche. ¿Qué día sale?`,
              hint: "Cuidado con el último día: una vez que la rana llega a la cima durante el día, sale y nunca vuelve a deslizarse.",
              unit: "dia",
              answer: 8,
              wrong: [{ v: 10, why: r`El progreso neto es de 1 m por día, pero el último día la rana sale antes de que pueda retroceder.` }, { v: 7, why: r`Al inicio del día 7 la rana está a 6 m; subiendo 3 m llega a 9 m, no a 10. Vuelve a deslizarse a 7 m.` }],
              explain: r`Trabaja hacia atrás desde el escape: en su último día la rana sube 3 m y sale, por lo que debe comenzar ese día a 7 m o más. Gana 1 m por día y noche completos, por lo que alcanza los 7 m al final del día 7. El **día 8** sube de 7 ma 10 m y se escapa.`,
            },
            {
              type: 'order',
              title: "Dos jarras",
              body: r`Tienes una jarra de 3 litros y otra de 5 litros, un grifo y un fregadero, y necesitas **exactamente 4 litros**. Trabajando al revés: 4 litros en la jarra grande significa verter 1 litro de una jarra llena de 5 litros, que primero necesita que la jarra pequeña contenga exactamente 2 litros...`,
              prompt: "Pon los pasos en orden.",
              items: [
                "Llena la jarra de 5 litros.",
                "Vierte de la jarra de 5 litros a la de 3 litros hasta llenar (en la jarra grande quedan 2 litros).",
                "Vacía la jarra de 3 litros y luego vierte en ella los 2 litros.",
                "Vuelve a llenar la jarra de 5 litros.",
                "Rellenar la jarra de 3 litros de la jarra grande (sólo cabe 1 litro), dejando exactamente 4 litros.",
              ],
              explain: r`Trabajando hacia atrás desde "4 = 5 − 1" nos dijo que necesitábamos una jarra de 3 litros con capacidad para 2 litros, y "2 = 5 − 3" mostró cómo conseguirla. (Bruce Willis resuelve este mismo rompecabezas en la película *Duro de matar con venganza*.)`,
            },
            {
              type: 'numeric',
              title: "El frasco medio lleno",
              prompt: r`Una colonia de bacterias se duplica cada minuto. Un frasco está lleno después de 60 minutos. ¿Cuándo estuvo medio lleno?`,
              unit: "minutos",
              answer: 59,
              wrong: [{ v: 30, why: r`La mitad del tiempo no es la mitad: se duplica cada minuto.` }],
              explain: r`Trabaja hacia atrás: una duplicación antes del máximo, a los **59 minutos**. A los 55 minutos, el frasco estaba lleno sólo en un 3%: el crecimiento exponencial parece inofensivo hasta el final.`,
            },
            {
              type: 'interactive',
              title: "Fuera del pozo",
              body: r`Una rana en el fondo de un pozo de 10 m sube 3 m cada día y retrocede 2 m cada noche. Revise los días para saber cuándo sale.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 11, grid: false, height: 280, axes: { xlabel: "dia", ylabel: "altura (m)", xticks: 1, yticks: 2 },
                params: { d: { min: 1, max: 10, step: 1, value: 3, label: "dia", color: 'coral' } },
                extra: ({ plot, p, s }) => { let h = 0, d = `M${plot.X(0)} ${plot.Y(0)}`; let out = 0; for (let k = 1; k <= p.d; k++) { h += 3; d += `L${plot.X(k - 0.5)} ${plot.Y(Math.min(h, 10.5))}`; if (h >= 10) { out = k; break; } h -= 2; d += `L${plot.X(k)} ${plot.Y(h)}`; } return [s('line', { x1: plot.X(0), x2: plot.X(10), y1: plot.Y(10), y2: plot.Y(10), stroke: 'var(--teal)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }), s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 })]; },
                readout: (p) => { let h = 0; for (let k = 1; k <= p.d; k++) { h += 3; if (h >= 10) return `día ${k}: alcanza ${h} m durante el día: **¡fuera!**`; h -= 2; } return `final del día ${p.d}: ${h} m arriba`; },
                goal: (p) => p.d === 8,
                hint: "Trabaje hacia atrás: en su último día, la rana debe comenzar a 3 m de la cima.",
                solution: { d: 8 },
              },
              explain: r`Gana 1 m por día completo, por lo que al cabo de 7 días empieza en 7 m, y el día 8 sube a 10 m y se escapa antes de resbalar. La tentadora respuesta, 10 días, olvida que la última subida no retrocede.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La última moneda gana",
              prompt: r`Hay 21 monedas. Dos jugadores se turnan para sacar 1, 2 o 3 monedas. Quien se lleve la **última** moneda, gana. ¿Cuántas monedas debe tomar el primer jugador para garantizar una victoria?`,
              unit: "monedas",
              answer: 1,
              wrong: [{ v: 3, why: "Tomar 3 deja 18. Tu oponente puede tomar 2 y dejarte 16, un múltiplo de 4. Trabaja hacia atrás desde el final." }, { v: 2, why: "Al tomar 2 queda 19. Tu oponente toma 3 y deja 16, un múltiplo de 4. Quieres dejar el múltiplo de 4." }],
              explain: r`Trabaja al revés. Si te enfrentas a 4 monedas, pierdes: lo que tomes, tu oponente se queda con el resto. Entonces quieres **dejar** a tu oponente 4, y antes de eso 8, 12, 16, 20: cualquier múltiplo de 4. De 21, toma **1** para dejar 20. Después de cada uno de sus movimientos, toma lo suficiente para hacer el total para la ronda 4.`,
            },
          ],
          recap: [
            "Cuando se conozca el estado final, trabaje hacia atrás a partir de él.",
            "Procesos de duplicación: el día anterior al lleno está medio lleno.",
            "En los juegos para llevar, encuentra las posiciones perdedoras y dirige a tu oponente hacia ellas.",
          ],
        },
        {
          id: 'invariants',
          title: "Invariantes y paridad",
          summary: "¿Qué nunca cambia?",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "El tablero de ajedrez mutilado",
              body: r`Quita dos esquinas **opuestas** de un tablero de ajedrez, dejando 62 cuadrados. ¿Puedes cubrir el resto exactamente con 31 fichas de dominó, cada una cubriendo 2 cuadrados vecinos?`,
              widget: {
                kind: 'figure', w: 360, h: 360, maxWidth: 340, label: "Tablero de ajedrez sin dos esquinas opuestas",
                draw: ({ s }) => {
                  const els = [];
                  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
                    const gone = (i === 0 && j === 0) || (i === 7 && j === 7);
                    els.push(s('rect', { x: 20 + 40 * j, y: 20 + 40 * i, width: 40, height: 40, class: gone ? 'fl-card' : (i + j) % 2 ? 'fl-blue-soft' : 'fl-ink', stroke: gone ? 'var(--line-2)' : 'none', 'stroke-dasharray': gone ? '4 4' : null, opacity: gone ? 1 : (i + j) % 2 ? 1 : 0.8 }));
                    if (gone) els.push(s('path', { d: `M${28 + 40 * j} ${28 + 40 * i} l24 24 M${52 + 40 * j} ${28 + 40 * i} l-24 24`, stroke: 'var(--coral)', 'stroke-width': 3 }));
                  }
                  els.push(s('rect', { x: 60, y: 20, width: 80, height: 40, rx: 8, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 }));
                  return els;
                },
              },
              after: r`La gente puede intentarlo durante horas. El truco consiste en encontrar algo que una ficha de dominó **no pueda cambiar**.`,
            },
            {
              type: 'mcq',
              title: "Contar los colores",
              prompt: r`Cada ficha de dominó cubre un cuadrado oscuro y un cuadrado claro. Las dos esquinas eliminadas son del **mismo color**. ¿Qué sigue?`,
              choices: [
                { t: "Es imposible: hay 32 cuadrados de un color pero sólo 30 del otro", ok: true },
                { t: "Es posible, pero difícil de encontrar.", why: "Cada ficha de dominó cubre uno de cada color, por lo que 31 fichas de dominó cubren 31 de cada color. El tablero tiene 30 y 32." },
                { t: "Depende de cómo coloques las fichas de dominó.", why: "Cada ubicación cubre números iguales de cada color, por lo que ningún arreglo puede funcionar." },
              ],
              explain: r`31 fichas de dominó siempre cubren exactamente 31 casillas oscuras y 31 claras. Pero el tablero ahora tiene 30 de un color y 32 del otro, por lo que una cobertura perfecta es **imposible**. El equilibrio de colores es **invariante**: algo que se preserva en cada movimiento. Una idea resuelve una cuestión que la fuerza bruta nunca podría resolver.`,
            },
            {
              type: 'mcq',
              title: "Apretones de manos",
              prompt: r`En una fiesta, algunos invitados se dan la mano. ¿Es posible que **exactamente 5** personas estrecharan un número **impar** de manos?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: "Suma el número de apretones de manos de todos. Cada apretón de manos aporta 2, por lo que el total es par y un total par no puede tener un número impar de términos impares." },
              ],
              hint: "Suma el número de apretones de manos de todos. Cada apretón de manos suma 2 a ese total (uno por cada persona), por lo que el total siempre es par. ¿Pueden cinco números impares más algunos números pares sumar un total par?",
              explain: r`Cada apretón de manos involucra a dos personas, por lo que la suma de los conteos de todos es **par** (el doble del número de apretones de manos). Una suma de números es par sólo si contiene un número **par** de términos impares. Entonces, el número de personas con un recuento impar siempre es par: nunca 5. Este es el **lema del apretón de manos** de la teoría de grafos.`,
            },
            {
              type: 'mcq',
              title: "El juego de pizarra",
              prompt: r`Los números 1, 2, 3,…, 10 están escritos en una pizarra. Un movimiento borra dos números cualesquiera $a$ y $b$ y escribe $a + b$ en su lugar. Después de nueve movimientos queda un número. ¿Qué podría ser?`,
              choices: [
                { t: "Siempre 55, cualquier movimiento que hagas", ok: true },
                { t: "Depende del orden de los movimientos.", why: "Cada movimiento reemplaza a y b por a + b, por lo que el total en el tablero nunca cambia." },
                { t: "siempre 10", why: "Suma los números iniciales: el total se conserva en cada movimiento." },
              ],
              explain: r`La **suma** de los números es una invariante: reemplazar $a$ y $b$ con $a + b$ la deja sin cambios. Comienza en $1 + 2 + \dots + 10 = 55$, por lo que 55 es el único número final posible. Cambia el movimiento a $|a - b|$ y la **paridad** de la suma se convertirá en la invariante.`,
            },
            {
              type: 'mcq',
              title: "El rompecabezas de Sam Loyd",
              prompt: r`En el rompecabezas 15, las fichas 14 y 15 comienzan intercambiadas y todo lo demás está en orden. ¿Puedes deslizar las fichas hasta la posición resuelta?`,
              choices: [
                { t: r`No: cada movimiento conserva una invariante de paridad y un solo intercambio la cambia`, ok: true },
                { t: r`Si, con suficientes movimientos`, why: r`Loyd ofreció un premio de 1.000 \$ porque sabía que era imposible.` },
                { t: r`Sólo si empiezas desde la fila inferior.`, why: r`El argumento de la paridad lo descarta de cualquier enfoque.` },
              ],
              explain: r`Cada diapositiva intercambia el espacio en blanco con un mosaico; combinado con la posición del blanco, esto mantiene fija una cierta paridad. Un solo intercambio de dos fichas lo voltea, por lo que se puede acceder exactamente a la mitad de todos los arreglos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Volteando tazas",
              prompt: r`Siete tazas están en posición vertical. Un movimiento voltea exactamente **dos** tazas. ¿Puedes poner los siete al revés?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: "Realiza un seguimiento del número de vasos invertidos. Cada movimiento lo cambia en −2, 0 o +2, por lo que siempre permanece igual. 7 es impar." },
              ],
              explain: r`Cada movimiento cambia el número de copas invertidas en $+2$, $0$ o $-2$. Comienza en 0 (par), por lo que permanece **par** para siempre y nunca puede llegar a 7. La paridad (par versus impar) es una de las invariantes más útiles de todas.`,
            },
          ],
          recap: [
            "Una invariante es una cantidad que ningún movimiento puede cambiar.",
            "Si el inicio y la meta difieren en una invariante, la meta es imposible.",
            "La paridad y las coloraciones son las invariantes clásicas.",
          ],
        },
      ],
    },
    {
      title: "Ver claramente",
      summary: "Patrones e imágenes.",
      lessons: [
        {
          id: 'patterns',
          title: "Los patrones pueden mentir",
          summary: "Prueba antes de confiar",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Puntos en un círculo",
              body: r`Coloca puntos en un círculo y une cada par con una línea recta. Cuenta las regiones dentro del círculo. Suma puntos uno a la vez.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 380,
                params: { n: { min: 1, max: 5, step: 1, value: 3, label: "puntos", color: 'blue', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const pts = ANG.slice(0, p.n).map((a) => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]);
                  const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--ink)', 'stroke-width': 3 })];
                  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) els.push(s('line', { x1: plot.X(pts[i][0]), y1: plot.Y(pts[i][1]), x2: plot.X(pts[j][0]), y2: plot.Y(pts[j][1]), stroke: 'var(--violet)', 'stroke-width': 2.5 }));
                  for (const [x, y] of pts) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 8, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2.5 }));
                  return els;
                },
                readout: (p) => `${p.n} punto${p.n > 1 ? 's' : ''} → **${regions(p.n)}** región${regions(p.n) > 1 ? 's' : ''}`,
              },
              after: r`1, 2, 4, 8, 16… Las regiones parecen duplicarse cada vez.`,
            },
            {
              type: 'mcq',
              title: "Seis puntos",
              prompt: r`Siguiendo el patrón 1, 2, 4, 8, 16, ¿cuántas regiones predecirías con 6 puntos?`,
              cols: 2,
              choices: [
                { t: '32', ok: true },
                { t: '31', why: "Esa es la verdadera respuesta, como estamos a punto de ver. ¡Pero la pregunta era qué predice el patrón!" },
                { t: '24', why: "El patrón hasta ahora se duplica cada vez: 16 × 2." },
              ],
              explain: r`El patrón predice 32. Ahora vamos a contar.`,
            },
            {
              type: 'explain',
              title: "La sorpresa",
              body: r`Con 6 puntos (colocados de manera que no se crucen tres líneas en un punto), solo hay **31** regiones, no 32. Con 7 puntos hay 57, ni cerca de 64. La verdadera fórmula es
$$\binom{n}{4} + \binom{n}{2} + 1$$
lo que coincide con $2^{n-1}$ para $n = 1$ con $5$, y luego se rompe.

::: key
Un patrón que se ajuste a los primeros casos es una **suposición**, no una prueba. Sin duda, necesita una razón por la que debe continuar.
:::`,
            },
            {
              type: 'numeric',
              title: "Apretones de manos",
              prompt: r`En una reunión de 10 personas, todos se dan la mano exactamente una vez. ¿Cuántos apretones de manos hay?`,
              answer: 45,
              wrong: [{ v: 90, why: r`Cada persona da la mano a 9 personas: $10 \times 9 = 90$, pero eso cuenta cada apretón de manos dos veces.` }, { v: 100, why: "Nadie se da la mano y en cada apretón de manos participan dos personas." }, { v: 55, why: r`$1 + 2 + \dots + 10 = 55$ cuenta demasiado: la última persona ya les ha dado la mano a todos.` }],
              hint: "Cada una de las 10 personas le da la mano a las otras 9. Pero un apretón de manos entre Ann y Bob se cuenta una vez para Ann y una vez para Bob.",
              explain: r`Cada una de las 10 personas estrecha 9 manos, dando $10 \times 9 = 90$. Cada apretón de manos se cuenta dos veces (una vez por cada persona), por lo que hay $90 / 2 = 45$. En general $\dfrac{n(n - 1)}{2}$. A diferencia del patrón circular, aquí tenemos una **razón**, por lo que la fórmula está garantizada.`,
            },
            {
              type: 'numeric',
              title: "El próximo trimestre",
              body: r`$\binom{n}{k}$, lee "$n$ elige $k$", cuenta las formas de elegir cosas $k$ de $n$. Multiplica los números $k$ contando desde $n$, luego divida por los números $k$ contando desde $k$. Por ejemplo $\binom{6}{2} = \dfrac{6 \times 5}{2 \times 1} = 15$ y $\binom{6}{4} = \dfrac{6 \times 5 \times 4 \times 3}{4 \times 3 \times 2 \times 1} = 15$.`,
              prompt: r`La secuencia de círculos y cuerdas va $1, 2, 4, 8, 16, 31$ de 1 a 6 puntos. La fórmula es $\binom{n}{4} + \binom{n}{2} + 1$. ¿Cuántas regiones hay para 7 puntos?`,
              answer: 57,
              explain: r`$\binom74 + \binom72 + 1 = 35 + 21 + 1 = 57$. Ni cerca de 64: el patrón de duplicación fue una coincidencia de números pequeños.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un famoso cuasi accidente",
              prompt: r`$n^2 + n + 41$ es excelente para $n = 0, 1, 2, \dots, 39$ (Euler notó esto). ¿Es primo para **todos** los números enteros $n$?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: r`Prueba $n = 40$: $1600 + 40 + 41 = 1681 = 41^2$.` },
              ],
              explain: r`En $n = 40$: $40^2 + 40 + 41 = 1681 = 41 \times 41$. Cuarenta éxitos seguidos y luego fracaso. (De hecho, ningún polinomio no constante produce sólo números primos.) Los patrones, por impresionantes que sean, necesitan pruebas.`,
            },
          ],
          recap: [
            "Puntos en un círculo: 1, 2, 4, 8, 16, luego 31. Los patrones pueden romperse.",
            r`Apretones de manos entre personas $n$: $\frac{n(n-1)}{2}$, respaldados por una razón.`,
            "Un patrón es una conjetura hasta que se demuestra.",
          ],
        },
        {
          id: 'pictures',
          title: "Hacer un dibujo",
          summary: "Convierte palabras en diagramas",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Hazlo concreto",
              body: r`Cuando un rompecabezas parezca resbaladizo, hágalo concreto. Dos trucos ayudan:

- **Elige números convenientes.** Si no se proporciona una distancia, elija uno que facilite las sumas. La respuesta no dependerá de tu elección.
- **Haz un dibujo** de lo que sucede, o un gráfico de dónde está todo a lo largo del tiempo.

Ejemplo: *un ciclista sube una colina a 10 km/h y baja a 30 km/h. ¿Cuál es la velocidad promedio?* No se proporciona la longitud de la colina, así que elija 30 km. Subir tarda 3 horas y bajar 1 hora. Son 60 km en 4 horas: **15 km/h**.

Observa que **no** es el promedio de 10 y 30, que es 20. La velocidad promedio siempre es **distancia total ÷ tiempo total**, y la parte lenta del viaje dura más.`,
            },
            {
              type: 'numeric',
              title: "Velocidad media",
              prompt: r`Conduces hasta un pueblo a 30 km/h y regresas recto por la misma carretera a 60 km/h. ¿Cuál es tu velocidad promedio durante todo el viaje?`,
              unit: "kilómetros por hora",
              answer: 40,
              wrong: [{ v: 45, why: r`Pasas **el doble de tiempo** a 30 km/h que a 60 km/h, por lo que la parte lenta cuenta más. Elige una distancia y resuélvela.` }],
              explain: r`Elige una distancia conveniente, digamos 60 km en cada sentido. La ida dura 2 h; el regreso demora 1 h. Total: 120 km en 3 h $= 40$ km/h. Promediar las velocidades (45) es incorrecto porque pasas más **tiempo** a velocidad lenta.`,
            },
            {
              type: 'numeric',
              title: "La mosca y los trenes.",
              prompt: r`Dos trenes separados por 100 km se dirigen uno hacia el otro, cada uno a 50 km/h. Una mosca parte de un tren y zigzaguea entre ellos a 75 km/h hasta que los trenes se encuentran. ¿Qué distancia recorre la mosca en total?`,
              unit: 'km',
              answer: 75,
              wrong: [{ v: 100, why: "La mosca vuela durante el tiempo que tardan los trenes en encontrarse, a 75 km/h." }, { v: 150, why: "Los trenes se encuentran después de 1 hora, por lo que la mosca vuela durante 1 hora." }],
              explain: r`¡No sumes los infinitos zigzags! Los trenes cierran la brecha a $50 + 50 = 100$ km/h, por lo que se encuentran después de **1 hora**. La mosca vuela todo el tiempo a 75 km/h: **75 km**. (La leyenda dice que John von Neumann respondió instantáneamente, y cuando se le preguntó si conocía el truco, dijo que había sumado la serie infinita).`,
            },
            { /*anim:puzzles*/
              type: 'explain',
              kicker: "Explora",
              title: "El zigzag, dibujado",
              body: r`Aquí está el viaje de la mosca. Arriba: los trenes y la mosca. Abajo: un gráfico de tiempo, con el tiempo corriendo **hacia abajo**. Las vías de los trenes se cierran como una V y la mosca zigzaguea en su interior.`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 106, ymin: -1.12, ymax: 0.34, grid: false, axes: false, height: 380,
                animate: { param: 't', speed: 0.09, max: 1.3, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const t = Math.min(1, p.t), L = 50 * t, R = 100 - 50 * t;
                  const els = [];
                  const T = (x, y, text, o = {}) => s('text', { x, y, 'text-anchor': o.a || 'middle', class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));${o.fill ? 'fill:' + o.fill : 'fill:var(--ink-3)'}`, text });
                  // track with trains
                  els.push(s('line', { x1: plot.X(-5), x2: plot.X(105), y1: plot.Y(0.15), y2: plot.Y(0.15), stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  const tw = plot.X(9) - plot.X(0);
                  els.push(s('rect', { x: plot.X(L) - tw, y: plot.Y(0.15) - 22, width: tw, height: 20, rx: 5, class: 'fl-blue' }));
                  els.push(s('rect', { x: plot.X(R), y: plot.Y(0.15) - 22, width: tw, height: 20, rx: 5, class: 'fl-coral' }));
                  els.push(s('circle', { cx: plot.X(flyAt(t)), cy: plot.Y(0.15) - 34, r: 5, class: 'fl-ink' }));
                  // time chart: x across, time down (0 at the top)
                  const Y = (tt) => plot.Y(-tt);
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(0), y1: Y(0), y2: Y(1.04), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(T(plot.X(0) - 8, Y(0) + 4, '0 h', { a: 'end' }), T(plot.X(0) - 8, Y(1) + 4, '1 h', { a: 'end' }));
                  els.push(s('line', { x1: plot.X(0), y1: Y(0), x2: plot.X(L), y2: Y(t), stroke: 'var(--blue)', 'stroke-width': 3 }));
                  els.push(s('line', { x1: plot.X(100), y1: Y(0), x2: plot.X(R), y2: Y(t), stroke: 'var(--coral)', 'stroke-width': 3 }));
                  const pts = [];
                  for (let i = 0; i <= 400; i++) { const tt = (t * i) / 400; pts.push([plot.X(flyAt(tt)), Y(tt)]); }
                  // add the exact corners of the zigzag so they stay sharp
                  let t0 = 0, dur = 0.8;
                  while (t0 + dur < t && dur > 1e-6) { t0 += dur; dur *= 0.2; pts.push([plot.X(flyAt(t0)), Y(t0)]); }
                  pts.sort((a, b) => a[1] - b[1]);
                  els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
                  return els;
                },
                readout: (p) => { const t = Math.min(1, p.t); return `tiempo ${fix(t, 3)} h · hueco ${fix(100 - 100 * t, 1)} km · la mosca ha volado **${fix(75 * t, 1)} km**`; },
              },
              after: r`Los tramos duran $0.8$ h, luego $0.16$ h, luego $0.032$ h: cada uno una quinta parte del último. Hay infinitos, pero sus tiempos suman $0.8 \times (1 + \tfrac15 + \tfrac1{25} + \cdots) = 0.8 \times \tfrac54 = 1$ hora, y las distancias $75$ km. El gráfico también muestra el atajo: la mosca siempre está en algún lugar dentro de la V, y la V se cierra después de exactamente 1 hora.`,
            },
            {
              type: 'numeric',
              title: "Una cuerda alrededor del mundo",
              prompt: r`Una cuerda está atada cómodamente alrededor del ecuador (40.000 km). Quiere elevarlo 1 m por encima del suelo en todo su perímetro. ¿Cuántos **metros** de cuerda extra necesitas? (2 decimales.)`,
              unit: 'm',
              answer: 2 * Math.PI,
              tol: 0.006,
              wrong: [{ v: 1, why: r`El radio crece 1 m, por lo que la circunferencia crece $2\pi \times 1$.` }, { v: 40000, why: "Mucho menos de lo que piensas: dibuja los dos círculos y compara sus circunferencias." }],
              explain: r`Circunferencia $= 2\pi r$. Levantar la cuerda añade 1 m al radio, por lo que la longitud crece $2\pi \times 1 \approx 6.28$ m, sea cual sea el tamaño del planeta: lo mismo para una pelota de tenis que para la Tierra. Aquí una imagen más una fórmula superan a la intuición.`,
            },
            {
              type: 'numeric',
              title: "Manos superpuestas",
              widget: {
                kind: 'figure', h: 240, label: "Las manecillas del reloj están a punto de superponerse justo después de la 1 en punto", maxWidth: 300,
                draw: () => {
                  const O = [150, 120], R = 100, hand = (deg, len, w, col) => seg(O, [O[0] + len * Math.sin((deg * Math.PI) / 180), O[1] - len * Math.cos((deg * Math.PI) / 180)], { width: w, color: col });
                  const els = [circle(O, R, { fill: 'amber', stroke: 'ink', width: 3 })];
                  for (let h = 1; h <= 12; h++) els.push(label(O[0] + 80 * Math.sin((h * Math.PI) / 6), O[1] - 80 * Math.cos((h * Math.PI) / 6) + 6, String(h), { size: 15, halo: false }));
                  els.push(hand(32.7, 52, 7, 'blue'), hand(32.7 + 14, 78, 4, 'coral'), dot(O[0], O[1], 'ink', 6));
                  return els;
                },
              },
              prompt: r`A partir de las 12:00, ¿cuántas veces se superponen las manecillas de las horas y los minutos de un reloj en las siguientes 12 horas (contando las 12:00 una vez)?`,
              hint: "En 12 horas el minutero da 12 vueltas y el horario una vez. Cada vez que la mano más rápida rodea a la más lenta, se superponen una vez.",
              unit: "veces",
              answer: 11,
              wrong: [{ v: 12, why: r`Entre las 11:00 y las 12:00 las manecillas se encuentran sólo a las 12:00, con lo que comienza el siguiente ciclo.` }],
              explain: r`El minutero gana una vuelta completa en el horario cada $\frac{12}{11}$ horas, por lo que se encuentran **11** veces en 12 horas (aproximadamente cada 65,5 minutos), no en 12: no hay superposición entre las 11 y las 12 excepto a las 12.`,
            },
            {
              type: 'interactive',
              title: "Mismo lugar, misma hora",
              body: r`Un monje sube un sendero de montaña de 6 am a 6 pm un día y desciende por el mismo sendero de 6 am a 6 pm el día siguiente. Los gráficos muestran su altura cada día. Arrastra el marcador hasta el momento en que estuvo a la misma altura a la misma hora ambos días.`,
              widget: {
                kind: 'graph', xmin: 6, xmax: 18, ymin: 0, ymax: 1.05, grid: false, height: 280, axes: { xlabel: "hora del día", ylabel: "altura", xticks: 2, yticks: 2, xfmt: (v) => `${v}:00` },
                params: { t: { min: 6, max: 18, step: 0.05, value: 9, slider: false } },
                curves: [{ f: (t) => { const u = (t - 6) / 12; return Math.min(1, u + 0.12 * Math.sin(3 * Math.PI * u)); }, color: 'blue', width: 3 }, { f: (t) => { const u = (t - 6) / 12; return 1 - Math.pow(u, 0.6); }, color: 'coral', width: 3 }],
                points: [{ x: (p) => p.t, y: () => 0.02, drag: { x: 't' }, color: 'violet' }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.t), x2: plot.X(p.t), y1: plot.Y(0), y2: plot.Y(1.05), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '5 5' })],
                readout: (p) => { const u = (p.t - 6) / 12, up = Math.min(1, u + 0.12 * Math.sin(3 * Math.PI * u)), dn = 1 - Math.pow(u, 0.6); return `subiendo: ${(100 * up).toFixed(0)}% del camino hacia arriba · bajando: ${(100 * dn).toFixed(0)}%`; },
                goal: (p) => { const u = (p.t - 6) / 12, up = Math.min(1, u + 0.12 * Math.sin(3 * Math.PI * u)), dn = 1 - Math.pow(u, 0.6); return Math.abs(up - dn) < 0.02; },
                hint: "Busca donde se cruzan las dos curvas.",
                solution: { t: 11.7 },
              },
              explain: r`Las dos curvas deben cruzarse: el ascenso comienza abajo y termina arriba, el descenso hace lo contrario. Imagínese a dos monjes caminando el mismo día, uno arriba y otro abajo: deben encontrarse. El cruce demuestra que ese momento existe, sin embargo el monje varía su ritmo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El monje en la montaña.",
              prompt: r`Un monje sube por un sendero de montaña de 6 am a 6 pm, deteniéndose y comenzando al azar. Al día siguiente camina por el mismo camino de 6 am a 6 pm. ¿Debe haber una hora del día en la que esté en el **mismo lugar** ambos días?`,
              choices: [
                { t: "si, siempre", ok: true },
                { t: "Sólo si camina a paso firme", why: "Imagínese ambos viajes el mismo día. Las pausas y los cambios de velocidad no importan." },
                { t: 'No', why: "Imagínese dos monjes: uno subiendo y bajando el mismo día. ¿Deben encontrarse?" },
              ],
              explain: r`Haz un dibujo: imagina **dos** monjes el mismo día, uno subiendo desde abajo y el otro bajando desde arriba. En un solo camino deben encontrarse en algún lugar, y en ese momento están en el mismo lugar a la misma hora del día. No se necesitan cálculos, solo la imagen correcta.`,
            },
          ],
          recap: [
            "La velocidad promedio es la distancia total ÷ tiempo total, no el promedio de las velocidades.",
            "Busca la cantidad simple (aquí, tiempo) en lugar de sumar piezas complicadas.",
            "Una buena imagen, como la de dos monjes en un día, puede hacer evidente un problema difícil.",
          ],
        },
      ],
    },
    {
      title: "Rompecabezas clásicos",
      summary: "Cruces y pesajes.",
      lessons: [
        {
          id: 'crossings',
          title: "Cruces de ríos",
          summary: "Buscando por estados",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "El problema del agricultor",
              body: r`Un granjero debe cruzar un río con un zorro, un ganso y un saco de grano. El barco contiene al granjero y **un** artículo. Si se le deja solo, el zorro se come al ganso y el ganso se come el grano. ¿Cómo puede todo cruzar con seguridad?

Este rompecabezas aparece en una colección atribuida a Alcuino de York, hacia el año 800 d.C. La estrategia clave es pensar en **estados** (quién está en qué banco) y los movimientos entre ellos.`,
            },
            {
              type: 'mcq',
              title: "El primer viaje",
              prompt: "¿Qué debe llevar el agricultor en el primer cruce?",
              cols: 3,
              choices: [
                { t: "el ganso", ok: true },
                { t: "el zorro", why: "Luego el ganso come el grano en la orilla inicial." },
                { t: "el grano", why: "Luego el zorro se come al ganso en la orilla inicial." },
              ],
              explain: r`El zorro y el grano están a salvo juntos, por lo que el ganso va primero. El ganso es el alborotador: entra en conflicto con los otros dos.`,
            },
            {
              type: 'order',
              title: "La solución completa",
              prompt: "Ordena los cruces.",
              items: [
                "Lleva al ganso al otro lado.",
                "Vuelve solo.",
                "Lleva al zorro al otro lado.",
                "Trae el ganso de vuelta.",
                "Lleva el grano al otro lado.",
                "Vuelve solo.",
                "Lleva al ganso al otro lado.",
              ],
              explain: r`El movimiento sorprendente está haciendo que el ganso **regrese**: a veces el progreso requiere un paso atrás. Siete cruces es el mínimo. (Tomar el grano en el viaje 3 y el zorro en el viaje 5 también funciona).`,
            },
            {
              type: 'numeric',
              title: "Contando estados",
              prompt: r`Cada uno de los granjeros, zorros, gansos y cereales pueden estar en cualquiera de las orillas. ¿Cuántos arreglos (estados) posibles hay en total, seguros o no?`,
              answer: 16,
              wrong: [{ v: 8, why: "Los cuatro pueden estar en cualquier lado: 2 × 2 × 2 × 2." }, { v: 4, why: "Cada uno de los cuatro tiene 2 opciones y las opciones se multiplican." }],
              explain: r`Estados $2^4 = 16$. Eliminar los inseguros deja un pequeño mapa de estados; Resolver el rompecabezas significa encontrar un camino desde "todo a la izquierda" a "todo a la derecha". Las computadoras resuelven acertijos mucho más grandes buscando en esos mapas estatales.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Quién lleva la antorcha?",
              body: r`Cuatro personas deben cruzar un puente estrecho de noche con una antorcha. Tardan 1, 2, 5 y 10 minutos; como máximo dos cruzan a la vez, a paso más lento, y alguien debe traer la antorcha. Compara dos estrategias.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 6, grid: false, height: 240, axes: { xlabel: "minutos", xticks: 2, yticks: 10 },
                params: { st: { min: 0, max: 1, step: 1, value: 0, label: "estrategia", color: 'violet', format: (v) => (v ? "emparejar los lentos" : "escorts más rápidas a todos") } },
                extra: ({ plot, p, s }) => { const plan = p.st ? [['1+2 →', 2], ['← 1', 1], ['5+10 →', 10], ['← 2', 2], ['1+2 →', 2]] : [['1+10 →', 10], ['← 1', 1], ['1+5 →', 5], ['← 1', 1], ['1+2 →', 2]]; let t = 0; return plan.flatMap(([lab, d], i) => { const el = [s('rect', { x: plot.X(t), y: plot.Y(5.4 - i), width: plot.X(d) - plot.X(0), height: plot.Y(0) - plot.Y(0.7), rx: 3, class: lab.includes('→') ? 'fl-blue' : 'fl-coral' }), s('text', { x: plot.X(t + d) + 6, y: plot.Y(5.05 - i) + 4, class: 'tick', text: lab })]; t += d; return el; }); },
                readout: (p) => (p.st ? "total: **17 minutos**" : "total: **19 minutos**"),
              },
              after: r`Acompañar a todos con el caminante más rápido lleva 19 minutos. El truco consiste en enviar a los dos más lentos **juntos**, de modo que la lentitud del caminante de 10 minutos oculte la lentitud del caminante de 5 minutos: 17 minutos. Calcular el orden al revés desde "el par lento debe cruzar una vez, juntos" lo encuentra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El puente de noche",
              prompt: r`Cuatro personas deben cruzar un puente estrecho de noche con una antorcha. Como máximo dos cruzan a la vez (necesitan la antorcha, que hay que llevar de vuelta). Tardan 1, 2, 5 y 10 minutos, y una pareja se mueve al ritmo de la persona más lenta. ¿Cuál es el tiempo total más corto?`,
              unit: "mín.",
              answer: 17,
              wrong: [{ v: 19, why: "Tener a la persona escoltando 1 minuto a todos les da 19. Intenta enviar a los dos más lentos juntos." }, { v: 18, why: "¡Cerca! El truco consiste en que 5 y 10 crucen juntos, con una persona rápida esperando al otro lado para traer la antorcha." }],
              explain: r`1 y 2 cruces (2), 1 retorno (1), 5 y 10 cruces (10), 2 retornos (2), 1 y 2 cruces (2): total **17**. La idea: deja que los dos más lentos viajen **juntos** para que solo pagues por los 10 una vez.`,
            },
          ],
          recap: [
            "Piensa en estados (quién está dónde) y te mueves entre ellos.",
            "A veces la solución necesita un paso que parece retroceder.",
            "Empareja inteligentemente los elementos más lentos o problemáticos.",
          ],
        },
        {
          id: 'weighing',
          title: "Pesaje de monedas",
          summary: "Tres resultados por pesaje",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Una balanza tiene tres respuestas.",
              body: r`Tienes 9 monedas de apariencia idéntica; uno es falso y ligeramente **más claro**. En una balanza de dos platos, ¿cuántos pesajes garantizan encontrarla?

El secreto: un pesaje tiene **tres** resultados posibles (izquierda más pesada, derecha más pesada, equilibrado), no dos. Utilice los tres.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dividir las monedas",
              prompt: r`Elige cuántas monedas poner en **cada** plato para el primer pesaje, de modo que pase lo que pase, queden como máximo 3 sospechosos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 3, grid: false, axes: false, height: 170,
                params: { k: { min: 1, max: 4, step: 1, value: 4, label: "monedas por sartén", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const off = 9 - 2 * p.k, els = [];
                  const coin = (x, y, c) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 11, class: `fl-${c}`, stroke: 'var(--ink)', 'stroke-width': 1.5 });
                  for (let i = 0; i < p.k; i++) els.push(coin(0.8 + i * 0.75, 2.1, 'blue'), coin(4.8 + i * 0.75, 2.1, 'coral'));
                  for (let i = 0; i < off; i++) els.push(coin(8.8 + (i % 4) * 0.75, 2.1 - Math.floor(i / 4) * 0.8, 'amber'));
                  els.push(s('text', { x: plot.X(1.9), y: plot.Y(0.5), class: 'tick', 'text-anchor': 'middle', text: "panorámica izquierda" }), s('text', { x: plot.X(5.9), y: plot.Y(0.5), class: 'tick', 'text-anchor': 'middle', text: "panorámica derecha" }), s('text', { x: plot.X(10), y: plot.Y(0.5), class: 'tick', 'text-anchor': 'middle', text: "fuera de la escala" }));
                  return els;
                },
                readout: (p) => `peor caso después de un pesaje: **${Math.max(p.k, 9 - 2 * p.k)}** sospechosos`,
                goal: (p) => Math.max(p.k, 9 - 2 * p.k) <= 3,
                hint: "Si los platos se equilibran, la falsificación está fuera de escala; si no, está en la bandeja más clara. Iguala los tres grupos.",
                solution: { k: 3 },
              },
              explain: r`3 contra 3, con 3 fuera de la balanza. Si una sartén sube, la falsificación está entre sus 3 monedas; si hacen equilibrio, está entre los 3 apartados. Repite con esos 3 (1 contra 1): **dos pesajes** encuentra el falso entre 9.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas monedas?",
              prompt: r`Cada pesaje divide a los sospechosos en tres grupos. ¿Cuál es el mayor número de monedas entre las cuales siempre puedes encontrar una falsificación ligera con **tres** pesajes?`,
              answer: 27,
              wrong: [{ v: 8, why: r`Ese es $2^3$. Una balanza tiene tres resultados, por lo que es $3^3$.` }, { v: 9, why: "Son dos pesajes. Cada peso adicional triplica el número." }],
              explain: r`$3^3 = 27$. Cada pesaje puede, como máximo, reducir los sospechosos a un tercio, por lo que los pesajes $n$ manejan hasta monedas $3^n$, y la división en tercios iguales lo logra.`,
            },
            {
              type: 'numeric',
              title: "Cuatro pesajes",
              prompt: r`Una moneda entre muchas es más pesada. Cada pesaje en una balanza tiene tres resultados. ¿Cuál es el mayor número de monedas de las que siempre se puede encontrar la pesada en 4 pesadas?`,
              unit: "monedas",
              answer: 81,
              wrong: [{ v: 16, why: r`Cada pesaje tiene **tres** resultados, no dos: $3^4$.` }],
              explain: r`$3^4 = 81$: cada pesaje divide a los candidatos en tres grupos (pesado izquierdo, pesado derecho, balanza) y se queda con uno. En general, las pesajes $n$ manejan monedas $3^n$.`,
            },
            {
              type: 'numeric',
              title: "Los doce clásicos",
              prompt: r`Una de cada 12 monedas es falsa y no se sabe si es más pesada o más liviana. ¿Cuál es el menor número de pesajes que siempre lo encuentra y te dice cuál?`,
              answer: 3,
              explain: r`Hay posibilidades $12 \times 2 = 24$ y tres pesajes dan resultados $3^3 = 27$, por lo que 3 podrían ser suficientes, y un esquema inteligente demuestra que lo es. (Con 13 monedas no siempre se puede hacer en 3.)`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Más pesado o más ligero?",
              prompt: r`Ahora hay 12 monedas y la falsificación podría ser más pesada **o** más liviana. Debes encontrarlo y decir cuál. Tres pesajes dan resultados $3^3 = 27$. ¿Por qué esto es (simplemente) suficiente?`,
              choices: [
                { t: "Hay 24 posibilidades (12 monedas × más pesadas/más livianas), menos de 27", ok: true },
                { t: "porque 12 es menor que 27", why: "Está cerca, pero cada moneda puede ser pesada o liviana: 24 posibilidades deben encajar en 27 resultados." },
                { t: "No es suficiente; necesitas cuatro pesajes", why: "Tres son suficientes: 24 casos caben en 27 resultados, y un pesaje inteligente lo consigue." },
              ],
              explain: r`Cada falsificación puede ser pesada o liviana: $12 \times 2 = 24$ posibilidades y tres pesajes dan 27 resultados. Eso no construye la estrategia, pero muestra que podría existir. (Uno lo hace, y es un famoso rompecabezas; con 13 monedas y ninguna moneda genuina adicional se vuelve imposible). Contar los resultados es la idea detrás de la **teoría de la información**.`,
            },
          ],
          recap: [
            "Un equilibrio tiene tres resultados, así que divida a los sospechosos en tres grupos iguales.",
            r`Los pesajes $n$ pueden encontrar una ligera falsificación entre monedas de hasta $3^n$.`,
            "Contar las posibilidades frente a los resultados muestra lo que es posible.",
          ],
        },
        {
          id: 'josephus',
          title: "El problema de Josefo",
          summary: "¿Quién queda en pie?",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Cada segunda persona",
              body: r`Las personas $n$ se paran en un círculo, numeradas de $1$ a $n$. A partir de la persona 1, se elimina cada **segunda** persona: 2 van, luego 4, luego 6, y así sucesivamente alrededor del círculo cada vez más reducido, hasta que queda una persona. ¿Dónde deberías situarte para ser el superviviente?

El rompecabezas lleva el nombre del historiador Flavio Josefo, quien, según la leyenda, utilizó una versión del mismo para sobrevivir a un asedio en el siglo I.`,
            },
            {
              type: 'numeric',
              title: "Cinco personas",
              prompt: r`Con 5 personas ¿quién sobrevive? (Quita 2, luego 4 y luego continúa alrededor del círculo).`,
              answer: 3,
              wrong: [{ v: 5, why: "Después de 2 y 4, la siguiente eliminación omite 5 y toma 1, luego omite 3 y toma 5." }, { v: 1, why: "Después de 2 y 4, se omite la persona 5 y se elimina la persona 1." }],
              explain: r`Elimina 2, 4, luego (omitiendo 5) 1, luego (omitiendo 3) 5. La persona **3** sobrevive.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mira cómo se encoge el círculo",
              prompt: r`Elige la cantidad de personas y recorra las mudanzas (los números muestran el orden en que se van las personas). Encuentra el círculo **más grande** de como máximo 40 personas en el que sobrevive **1** persona.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 360, pad: 6,
                params: { n: { min: 2, max: 40, step: 1, value: 10, label: "gente", color: 'violet' }, k: { min: 0, max: 39, step: 1, value: 39, label: "mudanzas mostradas", color: 'ink' } },
                extra: ({ plot, p, s }) => { const alive = Array.from({ length: p.n }, (_, i) => i), order = new Array(p.n).fill(0); let idx = 0, step = 0; while (alive.length > 1) { idx = (idx + 1) % alive.length; order[alive[idx]] = ++step; alive.splice(idx, 1); idx = idx % alive.length; } const out = []; for (let i = 0; i < p.n; i++) { const a = Math.PI / 2 - (2 * Math.PI * i) / p.n, x = Math.cos(a), y = Math.sin(a), gone = order[i] && order[i] <= p.k, win = !order[i] && p.k >= p.n - 1; out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: p.n > 24 ? 9 : 13, class: win ? 'fl-teal' : gone ? 'fl-muted' : 'fl-violet', stroke: 'var(--line-2)', opacity: gone ? 0.35 : 1 }), s('text', { x: plot.X(x), y: plot.Y(y) + 4, 'text-anchor': 'middle', class: 'lbl', style: `font-size:max(calc(${p.n > 24 ? 9 : 11}px * var(--fs, 1)), var(--fmin, 0px))`, fill: gone ? 'var(--ink-2)' : 'var(--card)', text: String(i + 1) })); if (gone) out.push(s('text', { x: plot.X(0.78 * x), y: plot.Y(0.78 * y) + 4, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(9px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--coral)', text: String(order[i]) })); } return out; },
                readout: (p) => { let J = 0; for (let m = 2; m <= p.n; m++) J = (J + 2) % m; return `${p.n} personas · sobreviviente: **persona ${J + 1}**${Math.min(p.k, p.n - 1) < p.n - 1 ? ` · Se muestran las eliminaciones de ${Math.min(p.k, p.n - 1)} de ${p.n - 1}` : ''}`; },
                goal: (p) => p.n === 32,
                hint: "Prueba con 2, 4, 8 y 16 personas. ¿Quién sobrevive?",
                solution: { n: 32, k: 39 },
              },
              explain: r`La persona 1 sobrevive exactamente cuando $n$ es una **potencia de 2**: 2, 4, 8, 16, 32. Con las personas $2^m$, la primera vuelta elimina todos los números pares y deja a las personas $2^{m-1}$ con la persona 1 a punto de comenzar de nuevo, la misma situación con la mitad del tamaño.`,
            },
            {
              type: 'mcq',
              title: "Encuentra el patrón",
              prompt: r`Los supervivientes de $n = 1, 2, 3, \dots, 9$ son $1, 1, 3, 1, 3, 5, 7, 1, 3$. ¿Qué descripción encaja?`,
              choices: [
                { t: "En cada potencia de 2, el superviviente se reinicia a 1 y luego aumenta en 2 cada vez.", ok: true },
                { t: "El superviviente es siempre un número impar cercano a n/2", why: "Siempre son impares, pero para n = 7 el superviviente es 7, no aproximadamente 3,5." },
                { t: "El superviviente es el mayor número impar hasta n.", why: "Eso funciona para n = 7 pero falla para n = 9 (superviviente 3)." },
              ],
              explain: r`Escribe $n = 2^m + L$ con $0 \le L < 2^m$. Después de que se elimina a las personas $L$, $2^m$ permanece y la siguiente persona en comenzar es el número $2L + 1$, quien luego sobrevive, como vimos. Entonces $J(n) = 2L + 1$.`,
            },
            {
              type: 'numeric',
              title: "Cuarenta y una personas",
              prompt: r`En la leyenda, Josefo estaba en un círculo de 41. Usando $n = 2^m + L$ y $J(n) = 2L + 1$, ¿qué posición sobrevive (con una de cada dos personas eliminadas)?`,
              answer: 19,
              wrong: [{ v: 9, why: r`$41 = 32 + 9$, entonces $L = 9$, y el superviviente es $2L + 1$.` }],
              explain: r`$41 = 32 + 9$, entonces $J(41) = 2 \times 9 + 1 = 19$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cien personas",
              prompt: r`Con 100 personas en el círculo, ¿quién sobrevive?`,
              answer: 73,
              wrong: [{ v: 37, why: r`$100 = 64 + 36$, entonces $L = 36$; el superviviente es $2L + 1$, no $L + 1$.` }, { v: 72, why: "El superviviente siempre es impar: 2L + 1." }],
              explain: r`$100 = 64 + 36$, entonces $J(100) = 2 \times 36 + 1 = 73$. Un ingenioso truco binario da la misma respuesta: escribe $n$ en binario ($1100100$) y mueve el 1 inicial hasta el final ($1001001 = 73$).`,
            },
          ],
          recap: [
            "Eliminando a una de cada dos personas, la persona 1 sobrevive cuando n es una potencia de 2.",
            "Escribe n = 2ᵐ + L; el superviviente es 2L + 1.",
            "En binario: mueva el 1 inicial de n hasta el final.",
          ],
        },
      ],
    },
  ],
};
