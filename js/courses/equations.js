import { machine, scale } from './_figs.js';
import { fix } from '../lib/svg.js';
import { label, box, seg, dot, pointer } from '../lib/draw.js';

const r = String.raw;

// a sweep over 0.7 ≤ x ≤ 7.3 that pauses where the two sides balance (x = 5)
const scanX = (t) => {
  const d = 4 - 3.6 * Math.cos(t) - 5, a = Math.abs(d);
  return 5 + Math.sign(d) * (a < 0.3 ? 0 : a < 1.1 ? 0.8 * ((a - 0.3) / 0.8) ** 2 : a - 0.3);
};

export default {
  id: 'equations',
  subject: 'math',
  title: "Resolución de ecuaciones",
  level: "Básico",
  cover: 'balance',
  tagline: "Equilibra escalas, botones de deshacer, fórmulas, sistemas y desigualdades.",
  description: r`Descubre lo que realmente significa el signo igual jugando con la balanza. Luego, aprenda a deshacer operaciones, convertir problemas escritos en ecuaciones, reorganizar fórmulas, resolver acertijos con dos incógnitas usando álgebra y gráficas y resolver desigualdades cuyas respuestas sean rangos completos.`,
  chapters: [
    {
      title: "El equilibrio",
      summary: "Una ecuación es una escala que se mantiene nivelada.",
      lessons: [
        {
          id: 'balance-scales',
          title: "Balanzas",
          summary: "¿Qué significa realmente \"=\"?",
          icon: 'target',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Una caja misteriosa",
              body: r`Esta escala está perfectamente nivelada. La caja {blue:blue} tiene un peso desconocido. Cada moneda {amber:gold} pesa exactamente 1.`,
              widget: scale({ c: 3, x: 1 }, { c: 7 }, { x: 4 }),
              prompt: "¿Cuánto pesa la caja azul?",
              answer: 4,
              wrong: [
                { v: 7, why: "La caja comparte su plato con 3 monedas, por lo que no tiene que equilibrar las 7 monedas sola." },
                { v: 10, why: "10 es el peso total de todas las monedas. En su lugar, compare las dos cacerolas." },
              ],
              hint: "La bandeja izquierda contiene la caja y 3 monedas. El recipiente derecho contiene 7 monedas. Ambas cacerolas pesan lo mismo.",
              explain: r`Las sartenes pesan lo mismo. El de la izquierda es "cuadro + 3", el de la derecha es 7. Entonces el cuadro debe compensar la diferencia: $7 - 3 = 4$.`,
            },
            {
              type: 'interactive',
              title: "Saca lo mismo de ambos lados",
              body: r`Probablemente razonaste así: *quita 3 monedas de cada recipiente*. La balanza se mantiene nivelada y la caja termina sola, equilibrando las monedas que quedan.

Pruébalo.`,
              widget: { kind: 'balance', left: { x: 1, c: 3 }, right: { c: 7 }, x: 4, ops: ['sub1'], goal: 'isolate' },
              prompt: "Consigue la caja sola por un lado.",
              explain: r`Cada vez que presiona, se quita una moneda de **ambos** recipientes, por lo que los recipientes siempre pesan lo mismo. Después de tres pulsaciones, la caja queda sola y equilibra 4 monedas: la caja pesa 4.`,
            },
            {
              type: 'mcq',
              title: "Rompiendo el equilibrio",
              widget: scale({ x: 1, c: 3 }, { c: 7 }, { x: 4 }),
              prompt: "Ahora saca 2 monedas solo del recipiente **izquierdo**. ¿Qué ocurre?",
              choices: [
                { t: "El plato izquierdo sube y el derecho se hunde.", ok: true },
                { t: "El plato izquierdo se hunde y el plato derecho sube.", why: "La panorámica izquierda acaba de volverse *más clara*. Una sartén más liviana no puede hundirse." },
                { t: "La báscula se mantiene nivelada", why: "El platillo izquierdo perdió 2 unidades de peso pero el platillo derecho no cambió, por lo que ya no pesan lo mismo." },
              ],
              explain: r`Antes, ambos platos pesaban 7. Quitar 2 monedas del izquierdo hace que pese 5, mientras que el derecho todavía pesa 7. El plato derecho, más pesado, se hunde.

Ése es el peligro: si se cambia sólo un lado, los dos lados dejarán de ser iguales.`,
            },
            {
              type: 'explain',
              title: "Una ecuación es un equilibrio.",
              body: r`Escribe la escala en símbolos. Llame al peso de la caja $\blue{x}$:

$$\blue{x} + 3 = 7$$

El **signo igual** dice que ambos lados tienen el mismo valor, al igual que la escala de niveles. Resolver la ecuación significa encontrar el valor de $\blue{x}$ que la hace verdadera.

::: key
Hagas lo que hagas con un lado de una ecuación, haz exactamente lo mismo con el otro lado. Entonces se mantiene equilibrado.
:::

Quitar 3 de ambos lados da $\blue{x} = 4$.`,
              widget: { kind: 'balance', left: { x: 1, c: 3 }, right: { c: 7 }, x: 4, showEq: true },
            },
            {
              type: 'multi',
              title: "Movimientos equilibrados",
              widget: { kind: 'balance', left: { x: 2, c: 1 }, right: { c: 7 }, x: 3, showEq: true },
              prompt: "¿Cuál de estos movimientos mantiene este nivel de escala? Selecciona todo lo que corresponda.",
              choices: [
                { t: "Retire 1 moneda de cada sartén.", ok: true },
                { t: "Agrega 5 monedas a cada molde.", ok: true },
                { t: "Retire 1 moneda solo del recipiente izquierdo.", why: "Cambiar solo un plato rompe el equilibrio." },
                { t: "Retire una caja de la izquierda y una moneda de la derecha.", why: "Una caja no pesa lo mismo que una moneda. Aquí cada caja pesa 3, por lo que los dos recipientes cambian en cantidades diferentes." },
                { t: "Cambia las dos sartenes", ok: true },
              ],
              explain: r`Agregar o quitar la **misma cantidad** en ambos moldes los mantiene iguales. Intercambiar los platos también funciona: si $2x + 1 = 7$, entonces $7 = 2x + 1$ también. La igualdad funciona en ambas direcciones.

Quitando una caja de un lado y una moneda del otro se cambian los lados por $x$ y por $1$. Esos sólo son iguales si $x = 1$.`,
            },
            {
              type: 'numeric',
              title: "Dos cajas",
              body: r`Las dos cajas son idénticas.`,
              widget: scale({ x: 2, c: 1 }, { c: 7 }, { x: 3 }),
              prompt: "¿Cuánto pesa cada caja?",
              lhs: r`$\blue{x} =$`,
              answer: 3,
              wrong: [
                { v: 6, why: "Eso es lo que pesan las **dos** cajas juntas. ¿Cuánto es uno?" },
                { v: 3.5, why: "Divides 7 por la mitad, pero la moneda de la izquierda debe salir primero." },
                { v: 4, why: "Compruébalo: dos cajas de 4 más una moneda pesarían 9, no 7." },
              ],
              explain: r`Retire la moneda por ambos lados: $2\blue{x} = 6$. Dos cajas idénticas equilibran 6 monedas, por lo que cada caja equilibra la mitad de ellas: $\blue{x} = 3$.`,
            },
            {
              type: 'interactive',
              title: "Dividir ambos lados",
              body: r`Una vez que dos cajas equilibren 6 monedas, puedes dividir **cada** lado en dos grupos iguales. Mantenga un grupo de cada lado y aún se equilibrará. Eso es dividir ambos lados por 2.`,
              widget: { kind: 'balance', left: { x: 2, c: 1 }, right: { c: 7 }, x: 3, ops: ['sub1', 'div'], goal: 'isolate' },
              prompt: "Usa los movimientos para conseguir una sola caja.",
              hint: "Primero retire las monedas de las cajas. Luego divide.",
              explain: r`$$\begin{aligned} 2\blue{x} + 1 &= 7 \\ 2\blue{x} &= 6 \quad (\text{resta 1 a ambos}) \\ \blue{x} &= 3 \quad (\text{divide ambos entre } 2) \end{aligned}$$`,
            },
            {
              type: 'interactive',
              title: "Cajas en ambos lados",
              body: r`Las cajas pueden colocarse en ambas bandejas. Se aplica la misma regla: puedes quitar una caja por ambos lados, porque las cajas pesan lo mismo.`,
              widget: { kind: 'balance', left: { x: 3, c: 1 }, right: { x: 1, c: 9 }, x: 4, ops: ['sub1', 'subx', 'div'], goal: 'isolate' },
              prompt: "Consigue una caja sola.",
              hint: "Retire una caja de ambos lados para que todas las cajas queden juntas a la izquierda. Luego ocúpate de las monedas.",
              explain: r`$$\begin{aligned} 3\blue{x} + 1 &= \blue{x} + 9 \\ 2\blue{x} + 1 &= 9 \quad (\text{quita } \blue{x} \text{ de ambos}) \\ 2\blue{x} &= 8 \quad (\text{resta 1 a ambos}) \\ \blue{x} &= 4 \quad (\text{divide ambos entre 2}) \end{aligned}$$`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Esta vez no hay escala",
              body: r`Imagina el equilibrio en tu cabeza.`,
              prompt: r`Resuelve $4\blue{x} + 2 = \blue{x} + 14$.`,
              lhs: r`$\blue{x} =$`,
              answer: 4,
              wrong: [
                { v: 3, why: r`No olvides el $\blue{x}$ en el lado derecho. Retire también un $\blue{x}$ de ambos lados.` },
                { v: 2.4, why: r`Quitar $\blue{x}$ de la derecha significa eliminarlo también de la izquierda: $4x - x = 3x$, no $5x$.` },
                { v: 16 / 3, tol: 0.01, why: "Para deshacerse del +2, reste 2 de ambos lados (no lo sume)." },
              ],
              hint: r`Retire un $\blue{x}$ de ambos lados y luego retire 2 de ambos lados.`,
              explain: r`$$\begin{aligned} 4\blue{x} + 2 &= \blue{x} + 14 \\ 3\blue{x} + 2 &= 14 \\ 3\blue{x} &= 12 \\ \blue{x} &= 4 \end{aligned}$$
Verificar: $4(4) + 2 = 18$ y $4 + 14 = 18$. ✓`,
            },
          ],
          recap: [
            "Una ecuación es como una escala de niveles: ambos lados tienen el mismo valor.",
            "Hacer lo mismo en ambos lados lo mantiene equilibrado.",
            r`Para resolverlo, usa movimientos equilibrados hasta que $x$ esté solo en un lado.`,
          ],
        },
        {
          id: 'undoing',
          title: "Deshacer operaciones",
          summary: "Operaciones inversas, en orden inverso.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Cada operación tiene un botón deshacer",
              body: r`Aquí tienes un acertijo: *Pienso en un número, lo multiplico por 3 y luego le sumo 5.* Piensa en ello como en una máquina. Su número entra, se multiplica por 3 y luego se le suman 5.

Para ejecutarlo **al revés**, use lo opuesto (el *inverso*) de cada operación, comenzando con la **última**.`,
              widget: machine(['×3', '+5'], { input: 'x', output: '26', back: true, mids: ['21'], backMids: ['7', '21'] }),
              after: r`Es como vestirse: primero los calcetines y luego los zapatos. Al desvestirse, primero se quitan los zapatos. La suma y la resta se deshacen entre sí, al igual que la multiplicación y la división.`,
            },
            {
              type: 'numeric',
              title: "Piensa en un numero",
              body: r`Pienso en un número. Lo multiplico por 3, luego sumo 5. Obtengo **26**.`,
              prompt: "¿Cuál era mi número?",
              answer: 7,
              wrong: [
                { v: 31 / 3, tol: 0.01, why: "Agregaste 5 nuevamente. Para deshacer “sumar 5”, reste 5." },
                { v: 26 / 3 - 5, tol: 0.01, why: "Operaciones correctas, orden incorrecto. El +5 ocurrió al final, así que deshazlo primero." },
                { v: 93, why: "Deshacer “multiplicar por 3” significa dividir por 3, no multiplicar." },
              ],
              hint: "Trabaja hacia atrás desde 26. ¿Cuál era el número justo antes de sumar 5?",
              explain: r`Trabaja al revés: antes de sumar 5 el número era $26 - 5 = 21$. Antes de multiplicar por 3 era $21 \div 3 = 7$.`,
            },
            {
              type: 'mcq',
              title: "El derecho a deshacer",
              prompt: r`¿Qué operación deshace "dividir entre 4"?`,
              cols: 2,
              choices: [
                { t: "multiplicar por 4", ok: true },
                { t: "restar 4", why: "La resta deshace la suma, no la división." },
                { t: "Dividir entre 4 nuevamente", why: "Eso hace que el número sea aún menor. Pruébalo con 20: 20 → 5 → 1,25." },
                { t: r`Multiplicar por $\tfrac14$`, why: r`Multiplicar por $\tfrac14$ es *lo mismo* que dividir por 4, por lo que realiza la operación por segunda vez.` },
              ],
              explain: r`Pruébelo: $20 \div 4 = 5$ y $5 \times 4 = 20$. Multiplicar por 4 te lleva de vuelta al punto de partida.`,
            },
            {
              type: 'order',
              title: "Resolviendo en orden",
              body: r`Aquí hay una ecuación:
$$\frac{\blue{x}}{2} - 3 = 5$$
En palabras: toma $\blue{x}$, divide por 2 y luego resta 3. El resultado es 5.`,
              prompt: "Ordena los pasos de la solución.",
              items: [
                r`Suma 3 a ambos lados: $\frac{x}{2} = 8$`,
                r`Multiplica ambos lados por 2: $x = 16$`,
                r`Verificar: $16 \div 2 - 3 = 5$ ✓`,
              ],
              explain: r`El resto 3 fue la cosa ** última** hecha a $x$, así que deshazlo primero añadiendo 3. Luego deshace la división multiplicando por 2. Finalmente, compruebe poniendo 16 de nuevo en la ecuación original.`,
            },
            {
              type: 'numeric',
              title: "Ahora tú",
              prompt: r`Resuelve $\dfrac{\blue{x}}{3} - 2 = 5$.`,
              lhs: r`$\blue{x} =$`,
              answer: 21,
              wrong: [
                { v: 9, why: r`Para deshacer $-2$, **agregue** 2 a ambos lados.` },
                { v: 7 / 3, tol: 0.01, why: r`Para deshacer $\div 3$, **multiplica** por 3.` },
                { v: 13, why: r`Parece que primero multiplicaste y luego sumaste: $3\cdot5 - 2 = 13$. Primero deshaga el $-2$, luego multiplíquelo por 3.` },
              ],
              explain: r`$$\begin{aligned} \frac{x}{3} - 2 &= 5 \\ \frac{x}{3} &= 7 \\ x &= 21 \end{aligned}$$
Verificar: $21 \div 3 - 2 = 7 - 2 = 5$. ✓`,
            },
            {
              type: 'numeric',
              title: "Bajo cero",
              body: r`Deshacer también funciona con números negativos. Una balanza no puede contener pesos negativos, pero a la ecuación no le importa.`,
              prompt: r`Resuelve $\blue{x} + 9 = 4$.`,
              lhs: r`$\blue{x} =$`,
              answer: -5,
              wrong: [
                { v: 5, why: "Compruébalo: 5 + 9 = 14, no 4. Observa la señal." },
                { v: 13, why: r`Para deshacer $+9$, reste 9 de ambos lados.` },
              ],
              explain: r`Resta 9 de ambos lados: $x = 4 - 9 = -5$. Verificar: $-5 + 9 = 4$. ✓`,
            },
            {
              type: 'mcq',
              title: "Encuentra el error",
              body: r`Sam resolvió $2(\blue{x} + 4) = 18$ así:

1. $2x + 4 = 18$
2. $2x = 14$
3. $x = 7$`,
              prompt: "¿Dónde está el primer error de Sam?",
              fixed: true,
              choices: [
                { t: "Línea 1", ok: true },
                { t: "Línea 2", why: "Pasar de la línea 1 a la línea 2 correctamente resta 4 de ambos lados. El problema empieza antes." },
                { t: "Línea 3", why: "Dividir 14 entre 2 está bien. El problema empieza antes." },
                { t: "no hay ningún error", why: r`Verificar: $2(7 + 4) = 22$, no 18.` },
              ],
              explain: r`El 2 multiplica **todo** entre paréntesis: $2(x + 4) = 2x + 8$, no $2x + 4$. Imagínese dos bolsas, cada una con un $x$ y 4 monedas: son dos $x$ y 8 monedas.`,
            },
            {
              type: 'numeric',
              title: "Arreglarlo",
              prompt: r`Ahora resuelve $2(\blue{x} + 4) = 18$ correctamente.`,
              lhs: r`$\blue{x} =$`,
              answer: 5,
              wrong: [{ v: 7, why: r`Esa es la respuesta de Sam. Recuerda que $2(x+4) = 2x + 8$.` }],
              explain: r`Dos formas, misma respuesta:

- Primero divide ambos lados entre 2: $x + 4 = 9$, entonces $x = 5$.
- O expandir: $2x + 8 = 18$, entonces $2x = 10$ y $x = 5$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Paseo en taxi",
              body: r`Un taxi cobra una tarifa fija de \$3, más \$2 por cada kilómetro. Su viaje costó \$19.`,
              prompt: "¿Cuántos kilómetros fue el recorrido?",
              unit: 'km',
              answer: 8,
              wrong: [
                { v: 9.5, why: r`No olvides la tarifa plana \$3. Sólo una parte del \$19 paga por la distancia.` },
                { v: 11, why: "La tarifa fija se *sumó* al costo, así que réstala antes de dividir." },
              ],
              explain: r`Sea $d$ la distancia. El costo es $3 + 2d = 19$. Deshacer el $+3$: $2d = 16$. Deshacer el $\times 2$: $d = 8$ km.`,
            },
          ],
          recap: [
            "La suma y la resta se deshacen entre sí, al igual que la multiplicación y la división.",
            "Deshacer operaciones en orden inverso: lo último que se hace en $x$ es lo primero que se deshace.",
            r`Un número delante de paréntesis multiplica todo lo que hay dentro: $2(x+4) = 2x+8$.`,
            "Comprueba siempre volviendo a colocar tu respuesta en la ecuación original.",
          ],
        },
      ],
    },
    {
      title: "Ecuaciones en la naturaleza",
      summary: "Convertir palabras en ecuaciones y ecuaciones que se comportan mal.",
      lessons: [
        {
          id: 'writing-equations',
          title: "Palabras a ecuaciones",
          summary: "Traducir historias al álgebra",
          icon: 'pencil',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Traducir",
              prompt: r`Sea $n$ un número. ¿Qué expresión significa “3 menos que el doble de un número”?`,
              cols: 2,
              choices: [
                { t: r`$2n - 3$`, ok: true },
                { t: r`$3 - 2n$`, why: r`"3 menos que" algo significa que comienzas con ese algo y le quitas 3. $3 - 2n$ es "el doble de un número menor que 3".` },
                { t: r`$2(n - 3)$`, why: r`Eso es "dos veces (3 menos que un número)": primero se resta y luego se duplica.` },
                { t: r`$2 - 3n$`, why: r`El doble de un número es $2n$, no $3n$.` },
              ],
              explain: r`"El doble de un número" es $2n$. "3 menos que" eso significa restarle 3: $2n - 3$. Prueba con $n = 10$: el doble de 10 es 20 y 3 menos de 20 es 17. Sólo $2n - 3$ da 17.`,
            },
            {
              type: 'explain',
              title: "Una receta para problemas verbales",
              body: r`Los problemas planteados resultan difíciles porque se mezclan dos trabajos: *traducir* y *resolver*. Hazlos por separado.

1. **Nombra** lo desconocido con una letra. Di lo que significa.
2. **Traduce** cada hecho al álgebra.
3. **Resuelve** la ecuación usando los movimientos de equilibrio.
4. **Comprueba** la respuesta con la historia original, no solo con tu ecuación.

El paso de verificación detecta errores de traducción que el álgebra no puede detectar.`,
            },
            {
              type: 'numeric',
              title: "El rectángulo",
              body: r`Un rectángulo mide 3 cm más largo que ancho. Su perímetro es de 26 cm.`,
              widget: {
                kind: 'figure', w: 600, h: 220, label: "Rectángulo con ancho w y largo w + 3",
                draw: ({ s }) => [
                  s('rect', { x: 170, y: 40, width: 260, height: 130, rx: 6, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3 }),
                  s('text', { x: 300, y: 30, 'text-anchor': 'middle', class: 'lbl-math', text: 'w + 3' }),
                  s('text', { x: 150, y: 112, 'text-anchor': 'end', class: 'lbl-math', text: 'w' }),
                  s('text', { x: 300, y: 196, 'text-anchor': 'middle', class: 'lbl-math', text: 'w + 3' }),
                  s('text', { x: 450, y: 112, class: 'lbl-math', text: 'w' }),
                ],
              },
              prompt: r`¿Cuál es el ancho $w$?`,
              lhs: r`$w =$`,
              unit: 'cm',
              answer: 5,
              wrong: [
                { v: 11.5, why: "El perímetro abarca todo el contorno, por lo que incluye dos anchos y dos largos." },
                { v: 6.5, why: r`Cuidado: hay dos longitudes, y cada una es $w + 3$. Juntos suman 6, no 3.` },
                { v: 8, why: "Esa es la longitud. La pregunta es por el ancho." },
              ],
              hint: r`Suma los cuatro lados: $w + (w+3) + w + (w+3)$.`,
              explain: r`Dando vueltas: $w + (w + 3) + w + (w + 3) = 4w + 6$. entonces
$$4w + 6 = 26 \;\Rightarrow\; 4w = 20 \;\Rightarrow\; w = 5.$$
Comprobar: ancho 5, largo 8, perímetro $5 + 8 + 5 + 8 = 26$. ✓`,
            },
            {
              type: 'mcq',
              title: "Tres seguidos",
              body: r`Tres números enteros consecutivos (como 7, 8, 9) suman 51.`,
              prompt: r`Si la más pequeña es $n$, ¿qué ecuación encaja?`,
              choices: [
                { t: r`$n + (n+1) + (n+2) = 51$`, ok: true },
                { t: r`$n + n + n = 51$`, why: "Eso dice que los tres números son iguales. Los números consecutivos aumentan en 1 cada vez." },
                { t: r`$n + 2n + 3n = 51$`, why: r`Eso es $n$, doble $n$ y triple $n$. Para $n = 7$ da 7, 14, 21, que no son consecutivos.` },
                { t: r`$(n+1) + (n+2) + (n+3) = 51$`, why: r`Si el número más pequeño es $n$, la lista debe comenzar en $n$.` },
              ],
              explain: r`Si el más pequeño es $n$, los dos siguientes son $n + 1$ y $n + 2$. Agregarlos da $3n + 3 = 51$.`,
            },
            {
              type: 'numeric',
              title: "Encuéntralos",
              prompt: r`Resuelve $n + (n+1) + (n+2) = 51$. ¿Cuál es el **mayor** de los tres números?`,
              answer: 18,
              wrong: [
                { v: 16, why: r`Ese es el $n$, el más pequeño. El más grande es $n + 2$.` },
                { v: 17, why: "Ese es el número del medio." },
              ],
              explain: r`$3n + 3 = 51$, entonces $3n = 48$ y $n = 16$. Los números son 16, 17 y 18, y el mayor es **18**.

Un atajo: el número del medio de tres números consecutivos es su promedio, $51 \div 3 = 17$.`,
            },
            {
              type: 'numeric',
              title: "Edades",
              body: r`Maya tiene 4 veces la edad de su hermano. Dentro de 6 años, ella tendrá sólo el doble de edad que él.`,
              widget: {
                kind: 'figure', h: 250, label: "Modelo de barra de las dos edades, ahora y dentro de 6 años.",
                draw: () => {
                  const u = 56, x0 = 150, row = (y, n, extra) => [...[...Array(n)].map((_, i) => box(x0 + i * u, y, u, 30, 'blue', { soft: true, stroke: 'blue', rx: 3 })), ...[...Array(n)].map((_, i) => label(x0 + i * u + u / 2, y + 21, 'b', { size: 15, italic: true, halo: false })),
                    extra ? box(x0 + n * u, y, 44, 30, 'coral', { soft: true, stroke: 'coral', rx: 3 }) : null, extra ? label(x0 + n * u + 22, y + 21, '+6', { size: 14, color: 'coral', halo: false }) : null];
                  return [
                    label(20, 32, "ahora", { size: 15, anchor: 'start', color: 'ink-2' }),
                    label(135, 66, "hermano", { size: 14, anchor: 'end' }), ...row(45, 1),
                    label(135, 104, "maya", { size: 14, anchor: 'end' }), ...row(83, 4),
                    label(20, 160, "en 6 años", { size: 15, anchor: 'start', color: 'ink-2' }),
                    label(135, 194, "hermano", { size: 14, anchor: 'end' }), ...row(173, 1, true),
                    label(135, 232, "maya", { size: 14, anchor: 'end' }), ...row(211, 4, true),
                    label(470, 230, "= doble de su edad", { size: 14, anchor: 'start', color: 'ink-2' }),
                  ];
                },
              },
              prompt: "¿Cuántos años tiene su hermano ahora?",
              unit: "años",
              answer: 3,
              wrong: [
                { v: 12, why: "Esa es la edad de Maya. La pregunta es sobre su hermano." },
                { v: 6, why: r`Compruébalo: si ahora tiene 6 años, Maya tiene 24. En 6 años tendrían 12 y 30, y 30 no es el doble de 12.` },
              ],
              hint: r`Sea el hermano $b$, entonces Maya es $4b$. En 6 años serán $b + 6$ y $4b + 6$.`,
              explain: r`Que el hermano sea $b$. Maya es $4b$. En 6 años: $4b + 6 = 2(b + 6)$.
$$4b + 6 = 2b + 12 \;\Rightarrow\; 2b = 6 \;\Rightarrow\; b = 3.$$
Comprueba: ahora 3 y 12. En 6 años, 9 y 18, y 18 es el doble de 9. ✓`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué ecuación?",
              body: r`Una escuela tiene 3 veces más estudiantes que profesores. Sea $s$ el número de estudiantes y $t$ el número de profesores.`,
              prompt: "¿Qué ecuación es correcta?",
              cols: 2,
              choices: [
                { t: r`$s = 3t$`, ok: true },
                { t: r`$3s = t$`, why: r`Pruébalo: con 10 profesores debería haber 30 alumnos. $3s = t$ daría $3 \cdot 30 = 90 \ne 10$. Esta es una trampa clásica: las palabras ponen "3" al lado de "estudiantes", pero es el número de *maestros* el que se multiplica por 3.` },
                { t: r`$s + 3 = t$`, why: r`"Tres veces más" significa multiplicar, no sumar.` },
                { t: r`$s = t + 3$`, why: r`Eso significa 3 *más* estudiantes que profesores, no 3 *veces* más.` },
              ],
              explain: r`Hay más estudiantes, por lo que $s$ debe ser el número mayor: $s = 3t$. Prueba siempre con números. Con 10 profesores, alumnos de $s = 3 \times 10 = 30$, lo cual tiene sentido.

Incluso muchos estudiantes universitarios escriben $3s = t$ para este tipo de problemas. Verificar con números reales lo detecta.`,
            },
          ],
          recap: [
            "Nombra lo desconocido, traduce cada hecho, resuélvelo y luego compáralo con la historia.",
            r`"3 menos que $x$" es $x - 3$, y "3 veces más" significa multiplicar.`,
            "Al probar una ecuación con números reales se detectan errores de traducción.",
          ],
        },
        {
          id: 'formulas',
          title: "Reorganizar fórmulas",
          summary: "Convertir cualquier letra en asunto",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Las fórmulas también son ecuaciones.",
              body: r`Una fórmula como $v = \dfrac{d}{t}$ (velocidad = distancia ÷ tiempo) es solo una ecuación con varias letras. Para encontrar el tiempo para un viaje, necesitas $t$ por sí solo: **reorganizas** la fórmula, usando exactamente los mismos movimientos de equilibrio que antes.

$$v = \frac{d}{t} \;\xrightarrow{\;\times t\;}\; vt = d \;\xrightarrow{\;\div v\;}\; t = \frac{d}{v}$$`,
            },
            {
              type: 'numeric',
              title: "Tiempo de viaje",
              prompt: r`Usando $t = \dfrac{d}{v}$: ¿cuántas horas dura un viaje de 270 km a 90 km/h?`,
              unit: 'h',
              answer: 3,
              wrong: [{ v: 24300, why: r`Ese es $d \times v$. El tiempo es la distancia **dividida** por la velocidad.` }, { v: 1 / 3, tol: 0.01, why: r`Ese es $v \div d$. Utilice $t = d \div v$.` }],
              explain: r`$t = \dfrac{270}{90} = 3$ horas.`,
            },
            {
              type: 'mcq',
              title: "Celsius de Fahrenheit",
              prompt: r`Reorganice $F = \tfrac95 C + 32$ para que $C$ sea el sujeto.`,
              choices: [
                { t: r`$C = \tfrac59 (F - 32)$`, ok: true },
                { t: r`$C = \tfrac59 F - 32$`, why: r`Deshacer en orden inverso: primero resta 32 (se sumó el último), luego multiplica por $\tfrac59$.` },
                { t: r`$C = \tfrac95 (F - 32)$`, why: r`Para deshacer la multiplicación por $\tfrac95$, multiplica por su recíproco, $\tfrac59$.` },
              ],
              explain: r`La fórmula es "× 9/5, luego + 32". Deshacer a la inversa: "− 32, luego × 5/9": $C = \tfrac59(F - 32)$. Verificar: $F = 212$ da $C = \tfrac59 \times 180 = 100$ ✓.`,
            },
            {
              type: 'order',
              title: "Radio desde el volumen",
              body: r`El volumen de un cono es $V = \tfrac13 \pi r^2 h$.`,
              prompt: r`Pon en orden los pasos para hacer que $r$ sea el tema.`,
              items: [
                r`Multiplica ambos lados por 3: $3V = \pi r^2 h$`,
                r`Divide ambos lados por $\pi h$: $\dfrac{3V}{\pi h} = r^2$`,
                r`Saca la raíz cuadrada: $r = \sqrt{\dfrac{3V}{\pi h}}$`,
              ],
              explain: r`Despegue las operaciones alrededor del $r$ desde afuera hacia adentro: el $\tfrac13$, luego el $\pi h$ y finalmente el cuadrado.`,
            },
            {
              type: 'numeric',
              title: "Un jardín circular",
              prompt: r`Un césped circular tiene área $A = \pi r^2 = 50\ \text{m}^2$. ¿Cuál es su radio? (2 decimales.)`,
              unit: 'm',
              answer: Math.sqrt(50 / Math.PI),
              tol: 0.006,
              wrong: [{ v: 50 / Math.PI, tol: 0.01, why: r`Ese es $r^2$. Toma la raíz cuadrada como último paso.` }, { v: Math.sqrt(50) / Math.PI, tol: 0.01, why: r`Dividir por $\pi$ **antes** de sacar la raíz cuadrada: $r = \sqrt{A / \pi}$.` }],
              hint: r`Deshacer en orden inverso. $r$ se elevó al cuadrado y luego se multiplicó por $\pi$. Así que primero divide ambos lados por $\pi$ y luego saca la raíz cuadrada.`,
              explain: r`$r = \sqrt{\dfrac{A}{\pi}} = \sqrt{\dfrac{50}{3.1416}} = \sqrt{15.92} \approx 3.99$ m.`,
            },
            {
              type: 'interactive',
              title: "Donde las escalas están de acuerdo",
              body: r`La línea muestra $F = \frac95 C + 32$, que convierte grados Celsius a Fahrenheit. La línea discontinua es $F = C$. Arrastra el punto a la temperatura que indique lo mismo en ambas escalas.`,
              widget: {
                kind: 'graph', xmin: -60, xmax: 60, ymin: -80, ymax: 140, grid: 20, gridY: 20, height: 320, axes: { xlabel: '°C', ylabel: '°F' },
                params: { c: { min: -60, max: 60, step: 1, value: 20, slider: false } },
                curves: [{ f: (x) => 1.8 * x + 32, color: 'violet', width: 3 }, { f: (x) => x, color: 'muted', dash: true }],
                points: [{ x: (p) => p.c, y: (p) => 1.8 * p.c + 32, drag: { x: 'c' }, color: 'coral' }],
                readout: (p) => `${p.c} °C = **${(1.8 * p.c + 32).toFixed(0)} °F**`,
                goal: (p) => p.c === -40,
                hint: r`Resuelve $C = \frac95 C + 32$.`,
                solution: { c: -40 },
              },
              explain: r`$C = \frac95 C + 32$ da $-\frac45 C = 32$, por lo que $C = -40$: $-40°$ es igual en ambas escalas. La reorganización de las fórmulas genera preguntas como "¿cuándo son iguales?" en una línea de álgebra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Altura del trapecio",
              prompt: r`El área de un trapecio es $A = \tfrac12 (a + b) h$. Si $A = 45\ \text{cm}^2$ y los lados paralelos son $a = 7$ cm y $b = 11$ cm, ¿cuál es la altura $h$?`,
              unit: 'cm',
              answer: 5,
              wrong: [{ v: 2.5, why: r`No te olvides del $\tfrac12$: $h = \dfrac{2A}{a + b}$.` }, { v: 10, why: r`$h = \dfrac{2 \times 45}{18}$.` }],
              explain: r`$h = \dfrac{2A}{a + b} = \dfrac{90}{18} = 5$ cm. Reorganizar primero y luego sustituir suele ser más limpio que sustituir números inmediatamente.`,
            },
          ],
          recap: [
            "Una fórmula es una ecuación; reorganícelo con los mismos movimientos de equilibrio.",
            "Deshaga las operaciones alrededor de la letra objetivo en orden inverso.",
            "Primero reorganice y luego sustituya los números.",
          ],
        },
        {
          id: 'strange-solutions',
          title: "Ecuaciones sin solución o con infinitas soluciones",
          summary: "Ninguna solución, o infinitas",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Cuando las incógnitas desaparecen",
              body: r`A veces los movimientos de equilibrio hacen que $x$ desaparezca por completo. Lo que queda te cuenta la historia:

- **Una declaración falsa** (como $3 = 5$): ningún valor de $x$ funciona. La ecuación **no tiene solución**.
- **Una afirmación verdadera** (como $5 = 5$): todos los valores de $x$ funcionan. La ecuación es verdadera para **todos** $x$ y se llama **identidad**.

Por ejemplo, $2(x + 1) = 2x + 2$ se convierte en $2x + 2 = 2x + 2$ y luego en $2 = 2$. Eso siempre es cierto: ambos lados son la misma expresión escrita de dos maneras.`,
            },
            {
              type: 'mcq',
              title: "Algo esta mal",
              prompt: r`Intenta resolver $2x + 3 = 2x + 5$. ¿Qué ocurre?`,
              choices: [
                { t: "no hay solucion", ok: true },
                { t: r`$x = 0$`, why: r`Compruébalo: $2(0) + 3 = 3$ pero $2(0) + 5 = 5$.` },
                { t: r`$x = 1$`, why: r`Compruébalo: $2(1) + 3 = 5$ pero $2(1) + 5 = 7$.` },
                { t: "Cada número es una solución.", why: r`Prueba con cualquier número: el lado derecho siempre sale 2 más grande que el izquierdo.` },
              ],
              explain: r`Elimina $2x$ de ambos lados y te quedará $3 = 5$, lo cual nunca es cierto. Sea lo que sea $x$, el lado derecho siempre es 2 más que el izquierdo. No hay **ninguna solución**.`,
            },
            {
              type: 'mcq',
              title: "¿Qué tipo?",
              prompt: r`¿Cuántas soluciones tiene $3(x - 2) = 3x - 6$?`,
              choices: [
                { t: "Infinitos (todos los números funcionan)", ok: true },
                { t: "exactamente uno", why: r`Expande el lado izquierdo y compáralo con el lado derecho.` },
                { t: "Ninguno", why: r`Expandir: $3(x-2) = 3x - 6$, que es exactamente el lado derecho.` },
              ],
              explain: r`$3(x - 2) = 3x - 6$, por lo que ambos lados son idénticos. Restar $3x$ de ambos deja $-6 = -6$, lo cual siempre es cierto.`,
            },
            {
              type: 'mcq',
              title: "¿Y éste?",
              prompt: r`¿Cuántas soluciones tiene $5x - 1 = 3x - 1$?`,
              choices: [
                { t: r`Exactamente uno ($x = 0$)`, ok: true },
                { t: "Ninguno", why: r`Recuerda que $x = 0$ es una solución perfectamente buena. Verificar: $5(0) - 1 = -1$ y $3(0) - 1 = -1$.` },
                { t: "infinitamente muchos", why: r`Prueba $x = 1$: $5 - 1 = 4$ pero $3 - 1 = 2$. No todos los números funcionan.` },
              ],
              explain: r`Suma 1 a ambos lados: $5x = 3x$. Resta $3x$: $2x = 0$, entonces $x = 0$.

Una solución de cero sigue siendo una solución. "No hay solución" sólo ocurre cuando terminas con una declaración falsa como $3 = 5$.`,
            },
            {
              type: 'mcq',
              title: "La solución que se desvanece",
              body: r`Alex quiere resolver $x^2 = 3x$ y escribe: "Divide ambos lados por $x$, entonces $x = 3$". Alex está feliz porque $3^2 = 9 = 3 \cdot 3$.`,
              prompt: "¿Qué se perdió Alex?",
              choices: [
                { t: r`$x = 0$ también es una solución`, ok: true },
                { t: r`$x = -3$ también es una solución`, why: r`Verificar: $(-3)^2 = 9$ pero $3 \cdot (-3) = -9$.` },
                { t: "Nada, 3 es la única solución.", why: r`Prueba $x = 0$: $0^2 = 0$ y $3 \cdot 0 = 0$.` },
              ],
              explain: r`Solo se permite dividir por $x$ cuando $x \ne 0$, por lo que silenciosamente descarta el caso $x = 0$. Y $x = 0$ funciona: $0^2 = 0 = 3 \cdot 0$.

La forma segura es mover todo a un lado: $x^2 - 3x = 0$, que se factoriza como $x(x - 3) = 0$. Un producto es cero cuando cualquiera de los factores es cero, entonces $x = 0$ o $x = 3$.

::: key
Nunca dividas ambos lados por algo que podría ser cero.
:::`,
            },
            { /*anim:equations*/
              type: 'explain',
              kicker: "Explora",
              title: "Un equilibrio en un gráfico.",
              body: r`Resuelva $\blue{3x - 1} = \coral{x + 9}$ por fuerza bruta: pruebe todos los $x$. Cada lado es una línea. El escáner prueba los valores de $x$ y carga los dos lados en una balanza.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8, ymin: -2, ymax: 26, grid: 1, gridY: 2, height: 340, axes: { xlabel: 'x', yticks: 4, xticks: 1 },
                animate: { param: 't', speed: 0.3, max: 2 * Math.PI, autoplay: true },
                curves: [
                  { f: (x) => 3 * x - 1, color: 'blue' },
                  { f: (x) => x + 9, color: 'coral' },
                ],
                extra: ({ plot, p, s }) => {
                  const x = scanX(p.t), L = 3 * x - 1, R = x + 9;
                  const els = [s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(-2), y2: plot.Y(26), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' })];
                  els.push(s('circle', { cx: plot.X(x), cy: plot.Y(L), r: 7, class: 'fl-blue', stroke: 'var(--card)', 'stroke-width': 2.5 }));
                  els.push(s('circle', { cx: plot.X(x), cy: plot.Y(R), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2.5 }));
                  // the balance, drawn in pixels in the empty top-left corner
                  const px = plot.X(1.9), py = plot.Y(19.5), half = 66, ang = Math.max(-0.35, Math.min(0.35, (L - R) * 0.03));
                  const ex = half * Math.cos(ang), ey = half * Math.sin(ang);
                  const lx = px - ex, ly = py + ey, rx = px + ex, ry = py - ey;
                  els.push(s('path', { d: `M${px} ${py} L${px - 14} ${py + 34} L${px + 14} ${py + 34} Z`, class: 'fl-muted' }));
                  els.push(s('line', { x1: lx, y1: ly, x2: rx, y2: ry, stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  const pan = (cx, cy, cls, v) => [
                    s('line', { x1: cx, y1: cy, x2: cx, y2: cy + 16, stroke: 'var(--ink-3)', 'stroke-width': 1.5 }),
                    s('rect', { x: cx - 26, y: cy + 16, width: 52, height: 10, rx: 4, class: cls }),
                    s('text', { x: cx, y: cy + 44, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: fix(v, 1) }),
                  ];
                  els.push(pan(lx, ly, 'fl-blue', L), pan(rx, ry, 'fl-coral', R));
                  if (Math.abs(L - R) < 0.03) els.push(s('circle', { cx: plot.X(5), cy: plot.Y(14), r: 13, fill: 'none', stroke: 'var(--success)', 'stroke-width': 3 }));
                  return els;
                },
                readout: (p) => { const x = scanX(p.t), L = 3 * x - 1, R = x + 9; return r`$x = ${fix(x, 1)}$: $\;\blue{3x - 1} = ${fix(L, 1)}$, $\;\coral{x + 9} = ${fix(R, 1)}$ ${Math.abs(L - R) < 0.03 ? "· **¡equilibrado!**" : L > R ? "· la izquierda es más pesada" : "· la derecha es más pesada"}`; },
              },
              after: r`A la izquierda del cruce, la sartén derecha es más pesada; A la derecha está la bandeja izquierda. La escala está nivelada exactamente en un $x$, donde se cruzan las rectas: $x = 5$, con ambos lados iguales a 14. Resolver una ecuación es encontrar dónde se encuentran dos gráficas, por eso las rectas que nunca se cruzan no dan solución, y las rectas que coinciden dan infinitas.`,
            },
            {
              type: 'interactive',
              title: "Uno, ninguno o infinitos",
              body: r`Resolver $2x + 3 = mx + c$ significa encontrar dónde se cruzan dos líneas. Cambia la segunda línea. Haz que la ecuación tenga **infinitas** soluciones.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: -8, ymax: 12, grid: 1, gridY: 2, height: 300, axes: { xlabel: 'x' },
                params: { m: { min: -3, max: 3, step: 0.5, value: 1, label: "pendiente $m$", color: 'coral', format: (v) => v.toFixed(1) }, c: { min: -5, max: 5, step: 1, value: 0, label: "interceptar $c$", color: 'teal' } },
                curves: [{ f: (x) => 2 * x + 3, color: 'blue', width: 3 }, { f: (x, p) => p.m * x + p.c, color: 'coral', width: 3, dash: true }],
                readout: (p) => (p.m !== 2 ? `una solución: $x = ${((p.c - 3) / (2 - p.m)).toFixed(2)}$` : p.c !== 3 ? "**sin solución**: las líneas paralelas nunca se encuentran" : "**infinitos**: las líneas son iguales, por lo que todos los $x$ funcionan"),
                goal: (p) => p.m === 2 && p.c === 3,
                hint: "Los dos lados deben tener exactamente la misma expresión.",
                solution: { m: 2, c: 3 },
              },
              explain: r`Con $m = 2$ y $c = 3$, ambos lados son $2x + 3$: una identidad, cierta para cada $x$. La misma pendiente pero una intersección diferente da líneas paralelas: no hay solución y el álgebra colapsa en algo falso como $3 = 0$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Hazlo imposible",
              body: r`Mira la ecuación $ax + 4 = 6x + 1$, donde $a$ es algún número.`,
              prompt: r`¿Para qué valor de $a$ la ecuación **no tiene solución**?`,
              lhs: r`$a =$`,
              answer: 6,
              wrong: [{ v: -6, why: r`Con $a = -6$ obtendrías $-6x + 4 = 6x + 1$, lo que da $12x = 3$, entonces $x = \tfrac14$. Eso tiene solución.` }],
              hint: r`Los términos $x$ deben cancelarse por completo, dejando una declaración falsa.`,
              explain: r`Si $a = 6$, restar $6x$ de ambos lados deja $4 = 1$, lo cual es falso. Para cualquier otro valor de $a$, obtienes $(a - 6)x = -3$, por lo que $x = \frac{-3}{a - 6}$: exactamente una solución.`,
            },
          ],
          recap: [
            r`Si $x$ cancela y deja una declaración falsa (como $3 = 5$), no hay solución.`,
            r`Si deja una declaración verdadera (como $2 = 2$), cada $x$ es una solución: una identidad.`,
            r`$x = 0$ es una solución real. Nunca dividas por algo que pueda ser cero.`,
          ],
        },
      ],
    },
    {
      title: "Dos incógnitas",
      summary: "Sistemas de ecuaciones, resueltos con balanzas.",
      lessons: [
        {
          id: 'two-scales',
          title: "Dos balanzas",
          summary: "Sustitución: cambiar una cosa por otra.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Sustitución",
              body: r`Aquí está el movimiento clave para dos escalas a la vez. Se llama **sustitución**. Si dos cosas pesan igual, puedes cambiar una por otra en cualquier báscula sin romper la balanza.

$$\begin{aligned} \blue{x} &= 2\teal{y} \\ \blue{x} + \teal{y} &= 6 \end{aligned} \quad\longrightarrow\quad 2\teal{y} + \teal{y} = 6$$

El intercambio elimina una incógnita por completo, dejando una ecuación con una incógnita que ya sabes cómo resolver.`,
              widget: { kind: 'balance', left: { y: 3 }, right: { c: 6 }, x: 4, y: 2, showEq: true, label: 'x', labelY: 'y' },
              after: "Después del intercambio, la escala 2 muestra tres bolas que equilibran 6 monedas.",
            },
            {
              type: 'numeric',
              title: "Cajas y bolas",
              body: r`Ambas escalas están niveladas. Cada {blue:box} pesa lo mismo y cada {teal:ball} pesa lo mismo.

**Escala 1:** una caja equilibra dos bolas.`,
              widget: { kind: 'balance', left: { x: 1 }, right: { y: 2 }, x: 4, y: 2, showEq: true, label: 'x', labelY: 'y' },
              after: r`**Escala 2:** una caja y una bola juntas equilibran 6 monedas.

$$\blue{x} + \teal{y} = 6$$`,
              prompt: "¿Cuánto pesa una pelota?",
              lhs: r`$\teal{y} =$`,
              answer: 2,
              wrong: [
                { v: 3, why: r`Eso haría que la caja también pesara 3, pero la escala 1 dice que una caja pesa tanto como **dos** bolas.` },
                { v: 4, why: "Esa es la caja. La pregunta es sobre la pelota." },
                { v: 1.5, why: r`Compruébalo: la caja pesaría 3, y $3 + 1.5 = 4.5$, no 6.` },
              ],
              hint: "En la escala 2, cambia la caja por dos bolas. Eso lo mantiene equilibrado, porque pesan lo mismo.",
              explain: r`La escala 1 dice $\blue{x} = 2\teal{y}$. En la escala 2, cambia la caja por dos bolas: $2\teal{y} + \teal{y} = 6$, entonces $3\teal{y} = 6$ y $\teal{y} = 2$. Entonces la caja pesa $\blue{x} = 4$.`,
            },
            {
              type: 'numeric',
              title: "Ahora tú",
              body: r`$$\begin{aligned} \blue{x} &= \teal{y} + 3 \\ \blue{x} + \teal{y} &= 11 \end{aligned}$$`,
              prompt: r`Encuentra $\teal{y}$.`,
              lhs: r`$\teal{y} =$`,
              answer: 4,
              wrong: [
                { v: 7, why: r`Ese es $\blue{x}$. Utilice $\blue{x} = \teal{y} + 3$ para encontrar $\teal{y}$.` },
                { v: 5.5, why: r`Eso sería cierto si $\blue{x}$ y $\teal{y}$ fueran iguales, pero $\blue{x}$ es 3 más.` },
                { v: 8, why: r`Sustituto: $(\teal{y} + 3) + \teal{y} = 11$. Eso es $2\teal{y} + 3 = 11$, así que resta 3 antes de dividir.` },
              ],
              explain: r`Reemplace $\blue{x}$ con $\teal{y} + 3$ en la segunda ecuación:
$$(\teal{y} + 3) + \teal{y} = 11 \;\Rightarrow\; 2\teal{y} = 8 \;\Rightarrow\; \teal{y} = 4.$$
Entonces $\blue{x} = 4 + 3 = 7$. Verificar: $7 + 4 = 11$. ✓`,
            },
            {
              type: 'explain',
              title: "Otro truco: combina las escalas",
              body: r`Aquí tienes una idea diferente. Supongamos
$$\begin{aligned} \blue{x} + \teal{y} &= 10 \\ \blue{x} - \teal{y} &= 2 \end{aligned}$$

Se pueden **sumar** dos ecuaciones verdaderas, de lado izquierdo con lado izquierdo y de lado derecho con lado derecho, porque estás sumando cantidades iguales a cantidades iguales.

$$(\blue{x} + \teal{y}) + (\blue{x} - \teal{y}) = 10 + 2 \;\Rightarrow\; 2\blue{x} = 12$$

¡El $\teal{y}$ se cancela! Entonces $\blue{x} = 6$ y luego $\teal{y} = 4$. Esto se llama **eliminación**.`,
            },
            {
              type: 'mcq',
              title: "Elige el movimiento",
              body: r`$$\begin{aligned} 3a + 2b &= 16 \\ a + 2b &= 8 \end{aligned}$$`,
              prompt: r`¿Qué movimiento elimina a $b$?`,
              choices: [
                { t: "Resta la segunda ecuación de la primera.", ok: true },
                { t: "Suma las dos ecuaciones", why: r`Agregar da $4a + 4b = 24$. Los $b$ se acumulan en lugar de cancelarse.` },
                { t: "Multiplica la segunda ecuación por 3.", why: r`Eso hace que coincidan los términos $a$ ($3a$ y $3a$), no los términos $b$.` },
              ],
              explain: r`Ambas ecuaciones tienen $+2b$, por lo que restarlas las cancela:
$$(3a + 2b) - (a + 2b) = 16 - 8 \;\Rightarrow\; 2a = 8 \;\Rightarrow\; a = 4.$$
Entonces $4 + 2b = 8$ da $b = 2$.`,
            },
            {
              type: 'numeric',
              title: "Entradas",
              body: r`En un cine, 2 entradas de adulto y 1 entrada de niño cuestan \$32. 1 boleto de adulto y 1 boleto de niño cuestan \$20.`,
              prompt: "¿Cuánto cuesta un boleto de adulto?",
              unit: "dolares",
              answer: 12,
              wrong: [
                { v: 8, why: "Ese es el billete infantil. La pregunta es por el billete de adulto." },
                { v: 16, why: r`$32 \div 2 = 16$ ignora el ticket infantil en el primer orden.` },
              ],
              hint: "Compara los dos órdenes. ¿Cuál es la única diferencia entre ellos?",
              explain: r`El primer pedido es exactamente el segundo pedido más un boleto de adulto adicional. Entonces, ese boleto adicional de adulto cuesta $32 - 20 = \$12$ y un boleto de niño cuesta $20 - 12 = \$8$.

En álgebra: $(2a + c) - (a + c) = 32 - 20$, entonces $a = 12$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cabezas y piernas",
              body: r`En un corral hay gallinas (de 2 patas cada una) y vacas (de 4 patas cada una). Hay 20 cabezas y 56 patas.`,
              prompt: "¿Cuántas vacas hay?",
              answer: 8,
              wrong: [
                { v: 12, why: "Esa es la cantidad de gallinas." },
                { v: 14, why: r`$56 \div 4 = 14$ significaría que cada animal es una vaca, pero entonces solo habría 14 cabezas.` },
              ],
              hint: "Imagina que los 20 animales son gallinas. ¿Cuántas patas serían y cuántas faltan?",
              explain: r`Sean $c$ gallinas y $w$ vacas: $c + w = 20$ y $2c + 4w = 56$.

**Eliminación:** duplica la primera ecuación para obtener $2c + 2w = 40$, luego réstala de la segunda: $2w = 16$, entonces $w = 8$ vacas (y 12 pollos).

**Intuición:** si los 20 animales fueran gallinas, habría 40 patas. Tenemos 16 patas extra y cada vaca agrega 2 extra, por lo que hay vacas $16 \div 2 = 8$.

Verificar: $12 \cdot 2 + 8 \cdot 4 = 24 + 32 = 56$. ✓`,
            },
          ],
          recap: [
            "**Sustitución:** si dos cosas son iguales, cambia una por la otra para eliminar una incógnita.",
            "**Eliminación:** suma o resta ecuaciones completas para que una incógnita se cancele.",
            "Dos incógnitas suelen necesitar dos hechos independientes (ecuaciones).",
          ],
        },
        {
          id: 'lines-cross',
          title: "Líneas que se cruzan",
          summary: "Resolver sistemas mediante gráficas.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Cada ecuación es una recta.",
              body: r`Una ecuación con dos incógnitas, como $x + y = 10$, tiene infinitas soluciones: $(0, 10)$, $(3, 7)$, $(6, 4)$,… Grácalas todas y obtendrás una **línea recta**.

Un sistema de dos ecuaciones solicita un par $(x, y)$ que satisfaga **ambas**. En un gráfico, ahí es donde las dos líneas **se cruzan**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encontrar el cruce",
              prompt: r`Arrastra el punto a la solución del sistema $\;y = 2x - 1\;$ y $\;y = -x + 8$.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 7, ymin: -2, ymax: 10, grid: 1, height: 320, equal: false,
                params: { x: { min: -1, max: 7, step: 0.5, value: 1, slider: false }, y: { min: -2, max: 10, step: 0.5, value: 1, slider: false } },
                curves: [{ f: (x) => 2 * x - 1, color: 'blue', width: 3 }, { f: (x) => -x + 8, color: 'coral', width: 3 }],
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet' }],
                readout: (p) => r`$(${fix(p.x, 1)}, ${fix(p.y, 1)})$: $\;2x - 1 = ${fix(2 * p.x - 1, 0)}$ ${2 * p.x - 1 === p.y ? '✓' : '✗'}, $\;-x + 8 = ${fix(-p.x + 8, 1)}$ ${-p.x + 8 === p.y ? '✓' : '✗'}`,
                goal: (p) => p.x === 3 && p.y === 5,
                hint: "Coloca el punto donde se unen las líneas azul y coral. Luego verifique que satisface ambas ecuaciones.",
                solution: { x: 3, y: 5 },
              },
              explain: r`Se cruzan en $(3, 5)$. El álgebra está de acuerdo: $2x - 1 = -x + 8$ da $3x = 9$, por lo que $x = 3$ y $y = 5$. El gráfico muestra **por qué** hay exactamente una respuesta.`,
            },
            {
              type: 'numeric',
              title: "Planes telefónicos",
              prompt: r`El plan A cuesta £20 al mes más 10p por minuto. El plan B cuesta £5 al mes más 25p por minuto. ¿A cuántos minutos al mes cuestan lo mismo?`,
              unit: "minutos",
              answer: 100,
              wrong: [{ v: 60, why: r`Configura $20 + 0.10m = 5 + 0.25m$: luego $15 = 0.15m$.` }],
              explain: r`$20 + 0.1m = 5 + 0.25m \Rightarrow 15 = 0.15m \Rightarrow m = 100$ minutos. Por debajo de los 100 minutos, el plan B es más económico; encima, el plan A. El **punto de equilibrio** es donde se cruzan las dos líneas de costo.`,
            },
            {
              type: 'mcq',
              title: "Líneas que nunca se encuentran",
              prompt: r`¿Cuántas soluciones tiene el sistema $\;y = 3x + 1\;$ y $\;y = 3x - 4\;$?`,
              choices: [
                { t: "Ninguno: las rectas son paralelas", ok: true },
                { t: "exactamente uno", why: r`Ambas rectas tienen pendiente 3, por lo que nunca se cruzan. El álgebra da $3x + 1 = 3x - 4$, es decir, $1 = -4$: imposible.` },
                { t: "infinitamente muchos", why: "Eso sucede sólo si las dos ecuaciones describen la misma recta. Estos tienen diferentes interceptos." },
              ],
              explain: r`Misma pendiente, diferentes intersecciones: líneas paralelas, sin cruce, sin solución. Si las ecuaciones describieran la **misma** línea (por ejemplo, $y = 3x + 1$ y $2y = 6x + 2$), cada punto de ella sería una solución.`,
            },
            {
              type: 'numeric',
              title: "Donde se encuentran",
              prompt: r`Encuentra dónde $y = 2x + 1$ cruza $y = -x + 7$. ¿Qué es la coordenada $y$?`,
              answer: 5,
              explain: r`Al configurar $2x + 1 = -x + 7$ se obtiene $x = 2$ y luego $y = 5$. El punto de cruce $(2, 5)$ satisface ambas ecuaciones a la vez.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ponerse al día",
              widget: {
                kind: 'figure', h: 190, label: "La carretera a las 10:00: ciclista delante, coche saliendo de la ciudad",
                draw: () => [
                  seg([40, 110], [570, 110], { color: 'ink-3', width: 10 }), seg([40, 110], [570, 110], { color: 'surface', width: 2, dash: '10 10' }),
                  label(40, 150, "ciudad", { size: 14, anchor: 'start' }), seg([40, 96], [40, 124], { width: 3 }),
                  label(300, 26, "el camino a las 10:00", { size: 15, color: 'ink-2' }),
                  dot(52, 110, 'coral', 11), pointer(70, 82, 140, 82, 'coral'), label(52, 70, "coche: 60 kilómetros por hora", { size: 14, anchor: 'start', color: 'coral' }),
                  dot(230, 110, 'blue', 11), pointer(248, 82, 300, 82, 'blue'), label(230, 70, "ciclista: 15 km/h", { size: 14, anchor: 'start', color: 'blue' }),
                  label(230, 150, "salió a las 9:00", { size: 13, color: 'blue', weight: 600 }), label(52, 172, "sale a las 10:00", { size: 13, anchor: 'start', color: 'coral', weight: 600 }),
                  label(470, 150, "¿donde se encuentran?", { size: 14 }),
                ],
              },
              prompt: r`Un ciclista sale de la ciudad a las 9:00 a 15 km/h. Un automóvil sigue el mismo camino desde el mismo lugar a las 10:00, a 60 km/h. ¿A cuántos kilómetros de la ciudad alcanza el coche al ciclista?`,
              unit: 'km',
              answer: 20,
              wrong: [{ v: 15, why: "Esa es la distancia a la que se encuentra el ciclista cuando arranca el coche. El coche todavía necesita tiempo para recortar distancias." }, { v: 60, why: r`Ajusta las distancias iguales: $15t = 60(t - 1)$, donde $t$ son horas después de las 9:00.` }],
              hint: r`Sean $t$ las horas posteriores a las 9:00. El ciclista ha recorrido $15t$ km. El coche salió una hora más tarde, por lo que ha recorrido sólo $t - 1$ horas: $60(t - 1)$ km. Iguala las dos distancias.`,
              explain: r`Horas después de las 9:00: ciclista $15t$, coche $60(t - 1)$. Igual cuando $15t = 60t - 60$, entonces $t = \tfrac43$ h (10:20), en $15 \times \tfrac43 = 20$ km. Trazando la distancia contra el tiempo, es donde se cruzan las dos líneas.`,
            },
          ],
          recap: [
            "Una ecuación con dos incógnitas es una recta de soluciones.",
            "La solución de un sistema es donde se cruzan las líneas; Las líneas paralelas no significan solución.",
            "Los problemas de equilibrio y recuperación son cruces de líneas.",
          ],
        },
      ],
    },
    {
      title: "Inecuaciones",
      summary: "Cuando la respuesta es un rango.",
      lessons: [
        {
          id: 'inequalities',
          title: "Inecuaciones",
          summary: "Resolver una variedad de respuestas",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Más o menos",
              body: r`Una **desigualdad** compara dos lados que no son necesariamente iguales: $<$ (menor que), $\le$ (como máximo), $>$ (más que), $\ge$ (al menos). Un ascensor que soporta como máximo 600 kg y transporta personas de 75 kg cada uno, da $75n \le 600$.

En lugar de una respuesta, la solución es un **rango** completo: aquí $n \le 8$. Resuelves desigualdades con los mismos movimientos de equilibrio que las ecuaciones, con un giro importante (próximamente).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mostrar el conjunto de soluciones",
              prompt: r`Resuelve $3x - 4 < 11$ y muestra la solución en la recta numérica: establece el límite y la dirección.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 11, ymin: -1, ymax: 1, grid: false, axes: false, height: 140,
                params: {
                  b: { min: 0, max: 10, step: 1, value: 2, label: "límite", color: 'violet' },
                  d: { min: 0, max: 1, step: 1, value: 1, label: "dirección", color: 'teal', format: (v) => (v ? "x > límite" : "x < límite") },
                },
                extra: ({ plot, p, s }) => {
                  const els = [s('line', { x1: plot.X(-0.8), x2: plot.X(10.8), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  for (let k = 0; k <= 10; k++) {
                    els.push(s('line', { x1: plot.X(k), x2: plot.X(k), y1: plot.Y(0.12), y2: plot.Y(-0.12), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                    els.push(s('text', { x: plot.X(k), y: plot.Y(-0.78), class: 'tick', 'text-anchor': 'middle', text: String(k) }));
                  }
                  const end = p.d ? 10.8 : -0.8;
                  els.push(s('line', { x1: plot.X(p.b), x2: plot.X(end), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--violet)', 'stroke-width': 7, 'stroke-linecap': 'round' }));
                  els.push(s('circle', { cx: plot.X(p.b), cy: plot.Y(0), r: 9, fill: 'var(--card)', stroke: 'var(--violet)', 'stroke-width': 3.5 }));
                  return els;
                },
                readout: (p) => r`$x ${p.d ? '>' : '<'} ${p.b}$ (círculo abierto: el propio ${p.b} no está incluido)`,
                goal: (p) => p.b === 5 && p.d === 0,
                hint: "Resuélvelo como una ecuación: suma 4 a ambos lados, luego divide por 3.",
                solution: { b: 5, d: 0 },
              },
              explain: r`$3x - 4 < 11 \Rightarrow 3x < 15 \Rightarrow x < 5$. El círculo abierto muestra que el 5 en sí no está incluido (ya que $3 \times 5 - 4 = 11$, que no es **menos** que 11). Para $\le$ o $\ge$, utilice un círculo relleno.`,
            },
            {
              type: 'mcq',
              title: "El giro",
              prompt: r`Comience con la afirmación verdadera $2 < 5$. Multiplica ambos lados por $-1$. ¿Qué afirmación es verdadera?`,
              cols: 2,
              choices: [
                { t: r`$-2 > -5$`, ok: true },
                { t: r`$-2 < -5$`, why: r`En la recta numérica, $-2$ está a la **derecha** de $-5$, por lo que $-2$ es más grande.` },
              ],
              explain: r`Multiplicar (o dividir) por un número negativo **invierte** la desigualdad: el orden de los números se invierte cuando los reflejas hasta el cero. Entonces $-2x < 6$ significa $x > -3$, no $x < -3$.`,
            },
            {
              type: 'numeric',
              title: "Número entero más grande",
              prompt: r`¿Cuál es el mayor número entero $x$ que satisface $2x + 3 \le 20$?`,
              answer: 8,
              wrong: [{ v: 8.5, why: "Ese es el límite, pero la pregunta pide un número entero." }, { v: 9, why: r`$2 \times 9 + 3 = 21 > 20$.` }],
              explain: r`$2x \le 17 \Rightarrow x \le 8.5$. El número entero más grande es 8: marque $2 \times 8 + 3 = 19 \le 20$ ✓.`,
            },
            {
              type: 'numeric',
              title: "Dale la vuelta",
              prompt: r`Resuelve $5 - 2x > 13$. La respuesta es $x < k$ o $x > k$; ¿Qué es $k$?`,
              lhs: r`$k =$`,
              answer: -4,
              wrong: [{ v: 4, why: r`$-2x > 8$ da $x < -4$ (invertido y negativo).` }, { v: 9, why: r`Resta 5 primero: $-2x > 8$.` }],
              explain: r`$-2x > 8$. Al dividir por $-2$ se invierte el signo: $x < -4$. Consultar con $x = -5$: $5 + 10 = 15 > 13$ ✓.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una doble desigualdad",
              prompt: r`¿Cuántos enteros $x$ satisfacen $-3 < 2x + 1 \le 9$?`,
              answer: 6,
              wrong: [{ v: 5, why: r`Resuelva las tres partes a la vez: $-4 < 2x \le 8$, entonces $-2 < x \le 4$. Incluya 4, excluya −2.` }, { v: 7, why: r`Se excluye $-2$ (desigualdad estricta): $2(-2) + 1 = -3$, que no es mayor que $-3$.` }],
              explain: r`Resta 1 en todas partes: $-4 < 2x \le 8$. Dividir por 2: $-2 < x \le 4$. Los números enteros en ese rango son $-1, 0, 1, 2, 3, 4$: **seis** de ellos.`,
            },
          ],
          recap: [
            "Las desigualdades se resuelven como ecuaciones; la solución es un rango.",
            "Multiplicar o dividir por un número negativo invierte la desigualdad.",
            "En una recta numérica: círculo abierto para < y >, lleno para ≤ y ≥.",
          ],
        },
      ],
    },
  ],
};
