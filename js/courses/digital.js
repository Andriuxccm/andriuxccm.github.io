const r = String.raw;

// ── circuits ─────────────────────────────────────────────
const andDemo = {
  kind: 'gates', width: 560, height: 230, ready: true,
  inputs: [{ id: 'A', x: 70, y: 70 }, { id: 'B', x: 70, y: 160 }],
  gates: [{ id: 'g', type: 'AND', in: ['A', 'B'], x: 250, y: 115 }],
  outputs: [{ id: 'L', from: 'g', x: 460, y: 115, label: "lámpara" }],
  readout: (v) => `A = ${v.A}, B = ${v.B} → lámpara = **${v.L}**`,
};

const combo = {
  kind: 'gates', width: 600, height: 280,
  inputs: [{ id: 'A', x: 60, y: 60 }, { id: 'B', x: 60, y: 140 }, { id: 'C', x: 60, y: 220 }],
  gates: [
    { id: 'g1', type: 'AND', in: ['A', 'B'], x: 200, y: 100 },
    { id: 'g2', type: 'NOT', in: ['C'], x: 200, y: 220 },
    { id: 'g3', type: 'OR', in: ['g1', 'g2'], x: 360, y: 160 },
  ],
  outputs: [{ id: 'L', from: 'g3', x: 520, y: 160, label: "lámpara" }],
  goal: (v) => v.L === 0,
  hint: "La puerta OR enciende la lámpara si **cualquiera** de sus entradas es 1. Haga ambas 0.",
  solution: { C: 1 },
};

const mystery = {
  kind: 'gates', width: 560, height: 240, ready: true,
  inputs: [{ id: 'A', x: 70, y: 75 }, { id: 'B', x: 70, y: 165 }],
  gates: [{ id: 'g', type: 'XOR', in: ['A', 'B'], x: 250, y: 120, hidden: true }],
  outputs: [{ id: 'L', from: 'g', x: 460, y: 120, label: "lámpara" }],
  readout: (v) => `A = ${v.A}, B = ${v.B} → lámpara = **${v.L}**`,
};

const nandNot = {
  kind: 'gates', width: 520, height: 200, ready: true,
  inputs: [{ id: 'A', x: 80, y: 100 }],
  gates: [{ id: 'g', type: 'NAND', in: ['A', 'A'], x: 240, y: 100, via: [170, 170] }],
  outputs: [{ id: 'L', from: 'g', x: 430, y: 100, label: "fuera" }],
  readout: (v) => `A = ${v.A} → fuera = **${v.L}**`,
};

const nandAnd = {
  kind: 'gates', width: 600, height: 230,
  inputs: [{ id: 'A', x: 60, y: 70 }, { id: 'B', x: 60, y: 160 }],
  gates: [
    { id: 'g1', type: 'NAND', in: ['A', 'B'], x: 200, y: 115 },
    { id: 'g2', type: 'NAND', in: ['g1', 'g1'], x: 350, y: 115, via: [305, 305] },
  ],
  outputs: [{ id: 'L', from: 'g2', x: 530, y: 115, label: "lámpara" }],
  readout: (v) => `A = ${v.A}, B = ${v.B} → primera NAND = ${v.g1} → lámpara = **${v.L}**`,
  goal: (v) => v.L === 1,
  hint: "La segunda NAND tiene ambas entradas unidas: es una puerta NOT.",
  solution: { A: 1, B: 1 },
};

const halfAdder = {
  kind: 'gates', width: 600, height: 260,
  inputs: [{ id: 'A', x: 60, y: 80 }, { id: 'B', x: 60, y: 190 }],
  gates: [
    { id: 'x', type: 'XOR', in: ['A', 'B'], x: 270, y: 91, via: [null, 180] },
    { id: 'a', type: 'AND', in: ['A', 'B'], x: 270, y: 190, via: [140, 180] },
  ],
  outputs: [{ id: 'S', from: 'x', x: 470, y: 91, label: "suma" }, { id: 'C', from: 'a', x: 470, y: 190, label: "llevar" }],
  readout: (v) => `$${v.A} + ${v.B} = ${v.C}${v.S}_2$ $\\;$ (llevar ${v.C}, suma ${v.S})`,
  goal: (v) => v.S === 0 && v.C === 1,
  hint: "¿Qué suma de un solo bit produce un acarreo?",
  solution: { A: 1, B: 1 },
};

const latch = {
  kind: 'gates', width: 600, height: 300,
  inputs: [{ id: 'R', x: 115, y: 89, label: "Reiniciar" }, { id: 'S', x: 115, y: 211, label: "conjunto" }],
  gates: [
    { id: 'q', type: 'NOR', in: ['R', 'nq'], x: 240, y: 100, init: 0, via: [null, [[336, 200], [336, 175], [212, 136], [212, 111]]] },
    { id: 'nq', type: 'NOR', in: ['q', 'S'], x: 240, y: 200, init: 1, via: [[[322, 100], [322, 125], [224, 164], [224, 189]], null] },
  ],
  outputs: [{ id: 'Q', from: 'q', x: 500, y: 100, label: 'Q' }],
  readout: (v) => `Establecer = ${v.S}, Restablecer = ${v.R} → **Q = ${v.Q}**${!v.S && !v.R ? " (sosteniendo su memoria)" : ''}`,
  goal: (v) => v.Q === 1 && v.S === 0 && v.R === 0,
  hint: "Enciende el Set y luego apágalo nuevamente. Observa si Q cambia cuando lo sueltas.",
  solution: [{ S: 1 }, { S: 0 }],
};

const majority = {
  kind: 'gates', width: 600, height: 300,
  inputs: [{ id: 'A', x: 60, y: 60 }, { id: 'B', x: 60, y: 150 }, { id: 'C', x: 60, y: 240 }],
  gates: [
    { id: 'g1', type: 'AND', in: ['A', 'B'], x: 250, y: 90, via: [130, 145] },
    { id: 'g2', type: 'AND', in: ['B', 'C'], x: 250, y: 170, via: [160, 175] },
    { id: 'g3', type: 'AND', in: ['A', 'C'], x: 250, y: 250, via: [115, 190] },
    { id: 'o', type: 'OR', in: ['g1', 'g2', 'g3'], x: 420, y: 170, via: [360, 375, 390] },
  ],
  outputs: [{ id: 'L', from: 'o', x: 545, y: 170, label: "si" }],
  readout: (v) => `votos a favor: ${v.A + v.B + v.C} de 3 → decisión = **${v.L ? "si" : 'no'}**`,
  goal: (v) => v.L === 1 && v.A + v.B + v.C === 2,
  hint: "Cada puerta AND verifica un par de votantes.",
  solution: { A: 1, B: 1 },
};

const mux = {
  kind: 'gates', width: 620, height: 290,
  inputs: [{ id: 'A', x: 60, y: 60 }, { id: 'S', x: 60, y: 150 }, { id: 'B', x: 60, y: 240 }],
  gates: [
    { id: 'n', type: 'NOT', in: ['S'], x: 170, y: 110, via: [130] },
    { id: 'a1', type: 'AND', in: ['A', 'n'], x: 300, y: 70, via: [250, 260] },
    { id: 'a2', type: 'AND', in: ['S', 'B'], x: 300, y: 230, via: [200, 230] },
    { id: 'o', type: 'OR', in: ['a1', 'a2'], x: 440, y: 150, via: [395, 410] },
  ],
  outputs: [{ id: 'L', from: 'o', x: 565, y: 150, label: "fuera" }],
  readout: (v) => `select = ${v.S} → pasando la entrada **${v.S ? 'B' : 'A'}** (A = ${v.A}, B = ${v.B}) → out = **${v.L}**`,
  goal: (v) => v.S === 1 && v.B === 1 && v.A === 0 && v.L === 1,
  hint: "Configura el interruptor de selección para elegir B, luego haga que B lleve un 1 mientras que A lleva un 0.",
  solution: { S: 1, B: 1 },
};

const comparator = {
  kind: 'gates', width: 620, height: 320,
  inputs: [{ id: 'A1', x: 70, y: 50 }, { id: 'B1', x: 70, y: 120 }, { id: 'A0', x: 70, y: 200 }, { id: 'B0', x: 70, y: 270 }],
  gates: [
    { id: 'x1', type: 'XNOR', in: ['A1', 'B1'], x: 260, y: 85, via: [190, 190] },
    { id: 'x0', type: 'XNOR', in: ['A0', 'B0'], x: 260, y: 235, via: [190, 190] },
    { id: 'e', type: 'AND', in: ['x1', 'x0'], x: 420, y: 160, via: [370, 370] },
  ],
  outputs: [{ id: 'L', from: 'e', x: 550, y: 160, label: "igual" }],
  readout: (v) => `A = ${v.A1}${v.A0}₂ = ${2 * v.A1 + v.A0}, B = ${v.B1}${v.B0}₂ = ${2 * v.B1 + v.B0} → igual = **${v.L}**`,
  goal: (v) => v.A1 === 1 && v.A0 === 0 && v.L === 1,
  hint: "Cada XNOR se enciende cuando sus dos bits coinciden.",
  solution: { A1: 1, B1: 1 },
};

export default {
  id: 'digital',
  subject: 'math',
  title: "Lógica digital",
  level: "Intermedio",
  cover: 'digital',
  tagline: "Puertas lógicas, sumadores, memoria, diseño de circuitos y multiplexores: cómo piensan las computadoras en 0 y 1.",
  description: r`Cada computadora está construida a partir de pequeños interruptores combinados en **puertas lógicas**. Mueve los interruptores para explorar Y, O y NO, descubra la única puerta que puede construir todas las demás, conecte un circuito que sume números binarios, construya un circuito que recuerde, luego diseñe circuitos a partir de tablas de verdad y construya los selectores y comparadores dentro de cada procesador.`,
  prereq: "Sistema binario e información",
  chapters: [
    {
      title: "Puertas lógicas",
      summary: "Interruptores que deciden.",
      lessons: [
        {
          id: 'gates',
          title: "Y, O, NO",
          summary: "Los componentes básicos",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Bits como voltajes",
              body: r`Dentro de un chip, un bit es un voltaje en un cable: **alto** significa 1, **bajo** significa 0. Una **puerta lógica** es un circuito pequeño que toma uno o más bits de entrada y produce un bit de salida mediante una regla fija.

Las tres puertas básicas:
- **Y**: la salida es 1 solo si **todas** las entradas son 1.
- **O**: la salida es 1 si **al menos una** entrada es 1.
- **NO**: invierte su entrada: 0 se convierte en 1, 1 se convierte en 0.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una puerta Y",
              body: r`Haz clic en los interruptores. Los cables vivos brillan como coral.`,
              widget: andDemo,
              after: r`La lámpara se enciende solo cuando **tanto** A como B están encendidos. Al enumerar cada combinación de entradas se obtiene la **tabla de verdad** de la puerta:

| A | B | A Y B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Apaga la lámpara",
              prompt: r`Este circuito calcula **(A Y B) O (NO C)**. Ahora mismo la lámpara está encendida. Configura los interruptores para apagarlo **apagado**.`,
              widget: combo,
              explain: r`La puerta OR está desactivada solo cuando ambas entradas son 0. Eso NO necesita C = 0, por lo que **C = 1**, y A Y B = 0, por lo que A y B no deben estar ambos activados.`,
            },
            {
              type: 'numeric',
              title: "Filas en la tabla",
              prompt: r`¿Cuántas filas tiene la tabla de verdad de un circuito con **3** entradas?`,
              answer: 8,
              wrong: [{ v: 3, why: r`Cada entrada puede ser 0 o 1, por lo que todas las filas son combinaciones: $2 \times 2 \times 2$.` }, { v: 6, why: r`Es $2^3$, no $2 \times 3$.` }, { v: 9, why: r`Es $2^3$: cada entrada tiene dos valores posibles, no tres.` }],
              explain: r`Cada entrada es 0 o 1, por lo que hay combinaciones $2^3 = 8$, una por fila. Con las entradas $n$ hay filas $2^n$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una puerta misteriosa",
              body: r`El tipo de esta puerta está oculto. Prueba cada combinación de entradas y determine su regla.`,
              widget: mystery,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Nombra esa puerta",
              prompt: r`¿Qué regla siguió la puerta misteriosa?`,
              choices: [
                { t: "La salida es 1 cuando exactamente una entrada es 1", ok: true },
                { t: "La salida es 1 cuando al menos una entrada es 1 (O)", why: "Prueba A = 1 y B = 1: la lámpara se apaga, lo que una puerta OR no haría." },
                { t: "La salida es 1 cuando ambas entradas son iguales.", why: "Esa regla se llama XNOR. Aquí, la lámpara se enciende cuando las entradas son diferentes." },
              ],
              explain: r`Es una puerta **XOR** ("exclusiva o"): 1 cuando las entradas **difieren**. Responde "uno o el otro, pero no ambos". XOR resultará ser exactamente lo que necesitamos para agregar bits.`,
            },
          ],
          recap: [
            "AND: 1 solo si todas las entradas son 1. O: 1 si alguna entrada es 1. NOT: voltea.",
            r`Una tabla de verdad enumera la salida de todas las combinaciones de entradas $2^n$.`,
            "XOR genera 1 cuando sus entradas difieren.",
          ],
        },
        {
          id: 'nand',
          title: "Una puerta para gobernarlos a todos",
          summary: "NAND es universal",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: 'NAND',
              body: r`Una puerta **NAND** es un AND seguido de un NOT. Su salida es 0 sólo cuando **ambas** entradas son 1. El pequeño círculo en su punta significa "luego voltear".

| A | B | A y B |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Sorprendentemente, las puertas NAND **por sí solas** pueden construir **cualquier** circuito lógico. Veamos cómo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "NO de NAND",
              body: r`Introduce la misma señal en ambas entradas de una NAND.`,
              widget: nandNot,
              after: r`A NAND A $=$ NOT(A AND A) $=$ NOT A. Una NAND con sus entradas unidas es una puerta **NO**.`,
            },
            {
              type: 'interactive',
              title: "Y de NAND",
              prompt: r`Este circuito es una NAND seguida de una NAND-como-NO. Encuentra las entradas que encienden la lámpara.`,
              widget: nandAnd,
              explain: r`NOT(NAND) es solo AND, por lo que la lámpara se enciende solo cuando A = B = 1. Dos puertas NAND forman una puerta **AND**.`,
            },
            {
              type: 'explain',
              title: "Las leyes de De Morgan",
              body: r`Para obtener OR utilizamos dos reglas descubiertas por Augustus De Morgan:
$$\text{NOT}(A \text{ AND } B) = (\text{NOT } A) \text{ OR } (\text{NOT } B)$$
$$\text{NOT}(A \text{ OR } B) = (\text{NOT } A) \text{ AND } (\text{NOT } B)$$
"No es cierto que ambos se cumplan" significa "al menos uno falla".`,
            },
            {
              type: 'numeric',
              title: "XOR de NAND",
              prompt: r`OR exclusivo (XOR) genera 1 cuando exactamente una entrada es 1. ¿Cuál es el número más pequeño de puertas NAND que pueden construirlo?`,
              answer: 4,
              explain: r`Cuatro puertas NAND forman un XOR: una NAND de las entradas, dos NAND que combinan cada entrada con esa y una NAND final. XOR es el corazón de la suma binaria y de muchos cifrados.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "O de NAND",
              prompt: r`Voltee A y B con NOT, luego introdúzcalos en una NAND: $(\text{NOT } A) \text{ NAND } (\text{NOT } B)$. ¿Qué calcula esto?`,
              cols: 2,
              choices: [
                { t: "A O B", ok: true },
                { t: "A Y B", why: r`Comprueba $A = 1, B = 0$: NOT A = 0 y NOT B = 1, y 0 NAND 1 = 1. Pero A AND B = 0.` },
                { t: "A NI B", why: r`Comprueba $A = B = 0$: NOT A = NOT B = 1 y 1 NAND 1 = 0. A NOR B sería 1.` },
                { t: 'A XOR B', why: r`Comprueba $A = B = 1$: ambos NOT dan 0 y 0 NAND 0 = 1. XOR sería 0.` },
              ],
              explain: r`$(\text{NOT } A) \text{ NAND } (\text{NOT } B) = \text{NOT}((\text{NOT } A) \text{ AND } (\text{NOT } B)) = A \text{ OR } B$, de De Morgan. Dado que NOT, AND y OR pueden construirse a partir de NAND, también puede hacerlo **todos** los circuitos. (NOR también es universal: la computadora de guía Apollo se construyó casi en su totalidad a partir de puertas NOR).`,
            },
          ],
          recap: [
            "NAND = NO Y. NAND con ambas entradas unidas NO lo es.",
            "De Morgan: NO(A Y B) = NO A O NO B, y NO(A O B) = NO A Y NO B.",
            "Solo NAND puede construir cualquier circuito lógico.",
          ],
        },
      ],
    },
    {
      title: "Computación",
      summary: "Sumar y recordar.",
      lessons: [
        {
          id: 'adders',
          title: "Sumar máquinas",
          summary: "Medios sumadores y sumadores completos",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Agregar bits individuales",
              body: r`Sumar dos bits tiene solo cuatro casos:
$$0 + 0 = 0, \qquad 0 + 1 = 1, \qquad 1 + 0 = 1, \qquad 1 + 1 = 10_2$$
La respuesta necesita dos bits: un bit de **suma** y un bit de **acarreo**.

| A | B | llevar | suma |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

Mira las columnas. ¿Los reconoces?`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Medio sumador",
              prompt: r`La suma es un **XOR** y el acarreo es un **AND**. Configura las entradas para producir **suma 0, transporte 1**.`,
              widget: halfAdder,
              explain: r`$1 + 1 = 10_2$: suma 0, lleva 1. Este circuito de dos puertas es un **medio sumador**. "Mitad", porque no puede aceptar un acarreo proveniente de la columna anterior.`,
            },
            {
              type: 'explain',
              title: "Sumadores completos en una cadena",
              body: r`Para agregar números más largos, cada columna debe agregar **tres** bits: $A$, $B$ y el acarreo de la columna de su derecha. Un **sumador completo** hace esto (está construido a partir de dos medios sumadores y una puerta OR).

Encadene sumadores completos, cada uno pasando su acarreo al siguiente, y obtendrá un **sumador de acarreo continuo** que suma números de cualquier longitud, tal como la suma de columnas a mano:
$$\begin{array}{r} \scriptstyle 1\,1\,1\phantom{0} \\ 1011 \\ +\ 0111 \\ \hline 10010 \end{array}$$`,
            },
            {
              type: 'numeric',
              title: "Agregar en binario",
              prompt: r`Calcula $1101_2 + 0110_2$. Da la respuesta en **binario**.`,
              answer: 10011,
              wrong: [{ v: 19, why: "¡Eso es correcto en decimal! Ahora escribe 19 en binario." }, { v: 1011, why: r`Recuerda los acarreos: $1 + 1 = 10_2$ lleva un 1 a la siguiente columna.` }, { v: 11011, why: r`Comprueba los acarreos nuevamente: $13 + 6 = 19 = 10011_2$.` }],
              explain: r`$1101_2 = 13$ y $0110_2 = 6$, por lo que la suma es $19 = 10011_2$. Columna por columna desde la derecha: $1 + 0 = 1$; $0 + 1 = 1$; $1 + 1 = 0$ lleva 1; $1 + 0 + 1 = 0$ lleva 1; y el acarreo final da el 1 líder.`,
            },
            {
              type: 'numeric',
              title: "Espacio para el transporte",
              prompt: r`Sumar dos números de 8 bits puede dar como máximo $255 + 255$. ¿Cuántos bits se necesitan para contener tal suma?`,
              answer: 9,
              explain: r`$510$ necesita 9 bits ($2^9 = 512$). El bit extra es la ejecución final del sumador, que los procesadores almacenan como un "indicador de acarreo".`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué se ondula?",
              prompt: r`En un sumador de acarreo ondulado de 64 bits, ¿por qué la respuesta del bit superior puede tardar más?`,
              choices: [
                { t: "Tiene que esperar un acarreo que pueda extenderse a través de las 63 columnas debajo de él.", ok: true },
                { t: "La parte superior utiliza un tipo diferente de puerta.", why: "Cada columna utiliza el mismo sumador completo." },
                { t: "Un número mayor necesita más electricidad", why: "El retraso proviene de la espera: cada columna necesita el acarreo de la columna anterior." },
              ],
              explain: r`Agregar $0111\ldots1 + 1$ genera una onda de acarreo desde abajo hasta arriba, un retraso de puerta tras otro. Los procesadores reales utilizan sumadores **carry-lookahead** más inteligentes que calculan muchos acarreos a la vez, intercambiando puertas adicionales por velocidad.`,
            },
            { /*anim:digital*/
              type: 'explain',
              kicker: "Explora",
              title: "Mira la onda expansiva",
              body: r`Un sumador de acarreo de ondulación de 8 bits calcula $11111111 + 00000001$ (es decir, $255 + 1$). Cada sumador completo necesita aproximadamente **2 retrasos de puerta** para pasar su transferencia. Cada cuadro agrega un bit de cada número (que se muestra arriba) más el acarreo desde su derecha. Observa el viaje del {coral:carry} y la suma de los bits debajo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8.7, ymin: -1.5, ymax: 2.1, grid: false, axes: false, height: 260,
                animate: { param: 't', speed: 1.4, max: 11, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.min(8, Math.floor(p.t)), els = [], A = [1, 1, 1, 1, 1, 1, 1, 1], B = [0, 0, 0, 0, 0, 0, 0, 1];
                  const T = (x, y, text, o = {}) => s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', style: `font-size:max(calc(${o.fs || 14}px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;font-family:var(--font-mono);${o.fill ? 'fill:' + o.fill : ''}`, text });
                  // bit i (0 = least significant) sits at column 7 - i; carry into bit i is known after i stages
                  for (let i = 0; i < 8; i++) {
                    const x = 8.1 - i, cin = i === 0 ? 0 : i <= k ? 1 : 0, known = i <= k, sum = A[7 - i] ^ B[7 - i] ^ cin;
                    els.push(s('rect', { x: plot.X(x - 0.38), y: plot.Y(0.85), width: plot.X(0.76) - plot.X(0), height: plot.Y(0) - plot.Y(0.85), rx: 8, class: known ? 'fl-blue-soft' : 'fl-surface', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                    els.push(T(x - 0.15, 1.35, String(A[7 - i]), { fill: 'var(--ink-2)' }), T(x + 0.15, 1.35, String(B[7 - i]), { fill: 'var(--ink-2)' }));
                    els.push(T(x, 0.42, '+', { fill: 'var(--ink-3)' }));
                    els.push(T(x, -0.55, String(sum), { fs: 20, fill: known ? 'var(--ink)' : 'var(--coral)' }));
                    // carry wire to the next column on the left
                    const cout = i < k ? 1 : 0;
                    if (i < 7) els.push(s('line', { x1: plot.X(x - 0.38), x2: plot.X(x - 0.62), y1: plot.Y(0.42), y2: plot.Y(0.42), stroke: cout ? 'var(--coral)' : 'var(--line-2)', 'stroke-width': cout ? 5 : 3 }));
                  }
                  els.push(T(0.3, -0.55, k >= 8 ? '1' : '·', { fs: 20, fill: k >= 8 ? 'var(--ink)' : 'var(--ink-3)' }));
                  els.push(s('line', { x1: plot.X(0.72), x2: plot.X(0.45), y1: plot.Y(0.42), y2: plot.Y(0.42), stroke: k >= 8 ? 'var(--coral)' : 'var(--line-2)', 'stroke-width': k >= 8 ? 5 : 3 }));
                  return els;
                },
                readout: (p) => { const k = Math.min(8, Math.floor(p.t)); return k < 8 ? `después de los retrasos de la puerta ${2 * k}, la salida aún dice ${'1'.repeat(7 - k)}${'0'.repeat(k + 1)}: **no terminado** (los bits de coral aún están incorrectos)` : "después de 16 retrasos de puerta: 1 00000000 = 256 ✓"; },
              },
              after: r`Cada columna no puede terminar hasta que llegue el acarreo de la columna de su derecha, por lo que el acarreo avanza paso a paso. Sumar 1 a 11111111 es el peor de los casos: el acarreo debe extenderse a través de cada columna y la salida parpadea con valores incorrectos en el camino. Un sumador de ondulación de 64 bits necesitaría más de 100 retrasos de puerta, razón por la cual los procesadores reales utilizan sumadores **carry-lookahead** que calculan todos los acarreos en paralelo.`,
            },
          ],
          recap: [
            "Medio sumador: suma = A XOR B, acarreo = A AND B.",
            "Un sumador completo también tiene un acarreo. Encadenados, suman números de cualquier longitud.",
            "Los acarreos de ondulación son lentos, por lo que los chips rápidos predicen los acarreos de antemano.",
          ],
        },
        {
          id: 'memory',
          title: "Circuitos que recuerdan",
          summary: "Comentarios y pestillos",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Comentarios",
              body: r`Hasta ahora, cada circuito ha sido una calle de sentido único: las entradas fluyen hacia las salidas, y la salida depende sólo de las entradas actuales. Para **recordar**, un circuito necesita **retroalimentación**: salidas que vuelven a sus propias entradas.

La memoria más simple es el **latch SR**: dos puertas NOR, cada una alimentando su salida a la otra. Tiene dos entradas: **Set** (almacena un 1) y **Reset** (almacena un 0).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Almacenar un poco",
              prompt: r`Haga que Q se encienda y luego apague **ambos** interruptores. ¿Recuerda el pestillo?`,
              widget: latch,
              explain: r`Activar Set obliga a Q a 1. Cuando lo sueltas, las dos puertas NOR se mantienen en su lugar: Q = 1 mantiene la salida de la puerta inferior en 0, lo que mantiene a Q en 1. El circuito **recuerda** un bit hasta que presionas Restablecer.`,
            },
            {
              type: 'mcq',
              title: "Ambos a la vez",
              prompt: r`¿Qué sucede si Set y Reset son **ambos** 1?`,
              choices: [
                { t: "Ambas salidas NOR se fuerzan a 0: un estado no válido que los diseñadores evitan", ok: true },
                { t: "Q se convierte en 1", why: "Un NOR con cualquier entrada en 1 genera 0, por lo que ambas salidas van a 0." },
                { t: "El circuito almacena lo que se presionó primero.", why: "Mientras ambas están retenidas, ambas salidas son 0. Lo que sucede cuando las liberas depende del tiempo, que es impredecible." },
              ],
              explain: r`Cada puerta NOR tiene una entrada 1, por lo que tanto la salida 0 como $Q$ y $\bar Q$ ya no son opuestas. Cuando ambos se liberan juntos, el resultado depende de qué puerta es un poco más rápida. Los diseños prácticos (como el **chanclas D**) están cableados para que esto no pueda suceder.`,
            },
            {
              type: 'explain',
              title: "De pestillos a computadoras",
              body: r`Añade un **reloj** (una señal que suena miles de millones de veces por segundo) para que los pestillos solo se actualicen con cada tic, y obtendrá **flip-flops**. Filas de flip-flops forman **registros** y enormes cuadrículas de celdas de memoria forman **RAM**. (La SRAM rápida utiliza alrededor de 6 transistores por bit. La DRAM densa almacena cada bit como carga en un pequeño condensador que debe actualizarse muchas veces por segundo).

Puertas para la informática, más memoria para recordar, más un reloj para marcar el tiempo: eso es una computadora.`,
            },
            {
              type: 'numeric',
              title: "Almacenar un kibibyte",
              prompt: r`Cada flip-flop almacena un bit. ¿Cuántos flip-flops almacenarían 1 KiB (1024 bytes)?`,
              answer: 8192,
              explain: r`$1{,}024 \times 8 = 8{,}192$. La memoria principal utiliza celdas mucho más densas (un transistor y un pequeño condensador por bit, que se actualiza constantemente), pero los registros y cachés del procesador utilizan circuitos tipo flip-flop.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La ley de moore",
              prompt: r`El primer microprocesador (Intel 4004, 1971) tenía unos 2.300 transistores. Si el número de transistores se duplicara cada 2 años durante 50 años, ¿en qué factor crecerían?`,
              unit: '×',
              answer: 2 ** 25,
              relTol: 0.02,
              wrong: [{ v: 50, why: r`Duplicar multiplica: 50 años son 25 duplicaciones, entonces $2^{25}$.` }, { v: 2 ** 50, tol: 2 ** 50 * 0.02, why: "Se duplica cada 2 años, no cada año: 25 duplicaciones." }, { v: 25, why: r`25 es el número de duplicaciones. El factor es $2^{25}$.` }],
              explain: r`50 años son 25 duplicaciones: $2^{25} \approx 33.5$ millones. Luego $2{,}300 \times 33.5$ millones $\approx 77$ mil millones, que es de hecho la escala de los chips más grandes de la actualidad, con decenas de miles de millones de transistores. Gordon Moore hizo esta predicción en 1965 (revisada a dos años en 1975), y se mantuvo notablemente bien durante décadas.`,
            },
          ],
          recap: [
            "La memoria necesita retroalimentación: las salidas regresan a las entradas.",
            "Un pestillo SR (dos puertas NOR cruzadas) almacena un bit.",
            "Los pestillos sincronizados se convierten en flip-flops, registros y RAM.",
          ],
        },
      ],
    },
    {
      title: "Diseñando con puertas",
      summary: "Desde tablas de verdad hasta circuitos útiles.",
      lessons: [
        {
          id: 'design',
          title: "Diseñando circuitos",
          summary: "De una tabla de verdad a las puertas",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Suma de productos",
              body: r`Cualquier tabla de verdad se puede convertir en un circuito:
1. Para cada fila donde la salida debería ser 1, cree un **Y** de las entradas, usando NOT en cualquier entrada que sea 0 en esa fila.
2. **O** todos esos términos AND juntos.

Por ejemplo, XOR es 1 para las filas (A = 1, B = 0) y (A = 0, B = 1), entonces $\text{XOR} = (A \text{ Y NO } B) \text{ OR } (\text{NOT } A \text{ AND } B)$. Esta receta de "suma de productos" demuestra que AND, OR y NOT pueden construir **cualquier** función lógica.`,
            },
            {
              type: 'numeric',
              title: "La mayoría gobierna",
              prompt: r`Tres jueces votan sí (1) o no (0), y la decisión es sí cuando **al menos dos** votan sí. En la tabla de verdad de 8 filas, ¿cuántas filas dan "sí"?`,
              answer: 4,
              wrong: [{ v: 3, why: "No olvide la fila donde los tres votan sí." }, { v: 1, why: "Dos votos a favor son suficientes, no sólo los tres." }],
              explain: r`110, 101, 011 y 111: cuatro filas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una maquina de votacion",
              prompt: r`Este circuito verifica cada par de jueces con una puerta AND y luego combina los tres con OR. Haga que decida **sí** con exactamente dos jueces votando sí.`,
              widget: majority,
              explain: r`Dos votos afirmativos cualesquiera activan una de las puertas AND y el OR la ​​transmite. La receta habría necesitado cuatro términos AND (uno por fila), pero $AB + BC + AC$ cubre las cuatro filas con tres: simplificar circuitos ahorra puertas, energía y espacio.`,
            },
            {
              type: 'mcq',
              title: "Simplificar",
              prompt: r`Un circuito calcula $(A \text{ AND } B) \text{ OR } (A \text{ Y NO } B)$. ¿A qué equivale?`,
              cols: 2,
              choices: [
                { t: "solo un", ok: true },
                { t: "A Y B", why: "Comprueba A = 1, B = 0: el segundo término es 1." },
                { t: 'A XOR B', why: "Comprueba A = 1, B = 1: el primer término es 1, pero XOR da 0." },
                { t: "Siempre 1", why: "Marca A = 0: ambos términos son 0." },
              ],
              explain: r`Factoriza A: $A \text{ AND } (B \text{ O NO } B) = A \text{ AND } 1 = A$. El álgebra booleana, inventada por George Boole en 1854, permite a los ingenieros simplificar circuitos como el álgebra, mucho antes de que alguien construyera una computadora.`,
            },
            {
              type: 'numeric',
              title: "Tamaño de la tabla de verdad",
              prompt: r`Un circuito tiene 4 entradas. ¿Cuántas filas tiene su tabla de verdad?`,
              answer: 16,
              explain: r`Combinaciones $2^4 = 16$ de entradas. Cada salida puede estar en o apagado para cada fila, por lo que hay diferentes funciones booleanas de 4 entradas $2^{16} = 65{,}536$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuántas puertas hay?",
              prompt: r`Una función lógica de dos entradas se define por sus salidas para las 4 filas de entrada posibles. ¿Cuántas funciones diferentes de dos entradas hay?`,
              answer: 16,
              wrong: [{ v: 4, why: "Hay 4 filas, pero la salida de cada fila puede ser 0 o 1 de forma independiente." }, { v: 8, why: r`Cada una de las 4 filas tiene 2 opciones: $2^4$.` }],
              explain: r`$2^4 = 16$. Incluyen AND, OR, NAND, NOR, XOR, XNOR, "siempre 0", "siempre 1", "solo A", "NO B" y otros. Con las entradas $n$ hay funciones $2^{2^n}$: 256 para tres entradas, más de 4 mil millones para cinco.`,
            },
          ],
          recap: [
            "Suma de productos: Y cada fila “sí”, luego O ellos juntos.",
            "AND, OR y NOT pueden construir cualquier función lógica.",
            "El álgebra booleana simplifica circuitos y ahorra puertas.",
          ],
        },
        {
          id: 'select',
          title: "Seleccionar y comparar",
          summary: "Multiplexores y comparadores",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Un cruce ferroviario para los datos",
              body: r`Un **multiplexor** elige cuál de varias entradas llega a la salida, controlado por una señal **selecta**, como puntos en una línea de ferrocarril. Con un bit de selección, elige entre dos entradas:
$$\text{salida} = (A \text{ Y NO } S) \text{ OR } (B \text{ AND } S)$$
Cuando $S = 0$, A pasa; cuando $S = 1$, B lo hace.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Enrutar la señal",
              prompt: r`Haga que la salida muestre el valor de **B**: use el interruptor de selección S para elegir B, configure B en 1 y A en 0, y verifique las luces de la lámpara.`,
              widget: mux,
              explain: r`Con select = 1, la puerta NOT bloquea la puerta AND de A y abre la puerta B. Haga lo que haga B, el resultado sigue. Las computadoras utilizan enormes multiplexores para elegir qué ubicación de memoria, registro o resultado va a dónde.`,
            },
            {
              type: 'numeric',
              title: "Ocho entradas",
              prompt: r`¿Cuántos bits de selección necesita un multiplexor para elegir entre 8 entradas?`,
              answer: 3,
              wrong: [{ v: 8, why: "Cada bit de selección duplica el número de opciones." }, { v: 4, why: r`$2^3 = 8$, por lo que 3 bits son suficientes.` }],
              explain: r`$2^3 = 8$: tres bits de selección dan una "dirección" binaria de 000 a 111 para la entrada.`,
            },
            {
              type: 'explain',
              title: "¿Son dos números iguales?",
              body: r`Una puerta **XNOR** genera 1 exactamente cuando sus dos entradas son **iguales**. Para probar si dos números binarios son iguales, compárelos bit a bit con las puertas XNOR y AND con los resultados: solo si cada par de bits coincide, la salida se ilumina.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Iguales o no?",
              prompt: r`Configura $A = 2$ (binario 10), luego elija B para que se encienda la lámpara **igual**.`,
              widget: comparator,
              explain: r`B también debe ser 10: ambas puertas XNOR emiten 1 y AND enciende la lámpara. Cambia cualquier bit y la lámpara se apagará.`,
            },
            {
              type: 'mcq',
              title: "Dentro de un procesador",
              prompt: r`La unidad lógica aritmética (ALU) de un procesador puede sumar, restar, Y, O y comparar. ¿Cómo cambia entre operaciones tan rápidamente?`,
              choices: [
                { t: "Los circuitos para cada operación funcionan en paralelo y un multiplexor selecciona el resultado que solicita la instrucción.", ok: true },
                { t: "Se reconecta a sí mismo para cada instrucción.", why: "Los procesadores comunes no vuelven a cablear. Todos los circuitos existen permanentemente." },
                { t: "Realiza solo una operación, la suma, y simula las demás.", why: "La resta utiliza la suma, pero las operaciones lógicas y las comparaciones tienen sus propios circuitos." },
              ],
              explain: r`Construir cada circuito y elegir un resultado es más rápido que hacer una cosa a la vez. Los bits de la instrucción controlan las entradas seleccionadas del multiplexor: el equivalente en hardware de una declaración if, miles de millones de veces por segundo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Comparando grandes números",
              prompt: r`¿Cuántas puertas XNOR necesita un comparador de igualdad para dos números de 32 bits?`,
              answer: 32,
              wrong: [{ v: 64, why: "Cada XNOR compara un par de bits: 32 pares." }, { v: 1, why: "Un XNOR maneja un par de bits." }],
              explain: r`32 puertas XNOR, una por posición de bit, que alimentan un AND grande (construido a partir de 31 AND de dos entradas, o un árbol de ellos). Los procesadores reales comparan números de esta manera en una fracción de nanosegundo.`,
            },
          ],
          recap: [
            "Un multiplexor utiliza bits seleccionados para elegir una entrada; n seleccionar bits elige entre 2ⁿ entradas.",
            "XNOR detecta bits iguales; Hacerles AND prueba si los números son iguales.",
            "Las ALU calculan muchos resultados en paralelo y seleccionan uno.",
          ],
        },
        {
          id: 'seven-segment',
          title: "Pantallas de siete segmentos",
          summary: "Convertir binario en dígitos",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Siete barras forman diez dígitos",
              body: r`Las calculadoras, los relojes despertadores y los hornos microondas muestran números con siete barras iluminadas, etiquetadas como **a** (arriba), **b** (arriba a la derecha), **c** (abajo a la derecha), **d** (abajo), **e** (abajo a la izquierda), **f** (arriba a la izquierda) y **g** (centro).

En el interior, un circuito **decodificador** toma un dígito como un número binario de 4 bits y decide, para cada uno de los siete segmentos, si debe estar encendido. Cada segmento es simplemente una función booleana de los cuatro bits de entrada.`,
            },
            {
              type: 'mcq',
              title: "Encendiendo un 7",
              prompt: r`¿Qué segmentos se iluminan para mostrar el dígito 7?`,
              choices: [
                { t: "a, b y c", ok: true },
                { t: "a, b, c y f", why: "Algunas pantallas agregan f para un 7 más elegante, pero el 7 estándar usa solo la barra superior y el lado derecho." },
                { t: "b y c", why: "Ese es el dígito 1. Un 7 también necesita la barra superior a." },
              ],
              explain: r`La barra superior más la del lado derecho: **a, b, c**. Sólo 1 utiliza menos segmentos (byc).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dentro del decodificador",
              prompt: r`Elige un dígito para ver su entrada binaria y sus segmentos iluminados. Encuentra el único dígito que ilumina el segmento **e** (abajo a la izquierda) pero **no** el segmento **c** (abajo a la derecha).`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 8, grid: false, axes: false, maxWidth: 380, pad: 6,
                params: { d: { min: 0, max: 9, step: 1, value: 4, label: "dígito", color: 'coral' } },
                extra: ({ plot, p, s }) => { const SEG = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'][p.d], R = { a: [[1.6, 7], [4.4, 7]], b: [[4.6, 6.8], [4.6, 4.2]], c: [[4.6, 3.8], [4.6, 1.2]], d: [[1.6, 1], [4.4, 1]], e: [[1.4, 3.8], [1.4, 1.2]], f: [[1.4, 6.8], [1.4, 4.2]], g: [[1.6, 4], [4.4, 4]] }, out = []; for (const [k, [[x1, y1], [x2, y2]]] of Object.entries(R)) { const on = SEG.includes(k); out.push(s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: on ? 'var(--coral)' : 'var(--line-2)', 'stroke-width': 13, 'stroke-linecap': 'round', opacity: on ? 1 : 0.5 }), s('text', { x: plot.X((x1 + x2) / 2 + (x1 === x2 ? (x1 < 3 ? -0.6 : 0.6) : 0)), y: plot.Y((y1 + y2) / 2 + (y1 === y2 ? 0.55 : 0)) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: k })); } const bits = p.d.toString(2).padStart(4, '0'); [...bits].forEach((b, i) => out.push(s('rect', { x: plot.X(6.4 + i * 0.85), y: plot.Y(4.6), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(1.2), rx: 4, class: b === '1' ? 'fl-blue' : 'fl-card', stroke: 'var(--line-2)' }), s('text', { x: plot.X(6.75 + i * 0.85), y: plot.Y(4) + 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px))', fill: b === '1' ? 'var(--card)' : 'var(--ink-2)', text: b }))); out.push(s('text', { x: plot.X(8.05), y: plot.Y(5.2), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "entrada binaria" })); return out; },
                readout: (p) => { const SEG = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'][p.d]; return `dígito ${p.d} = ${p.d.toString(2).padStart(4, '0')} · segmentos **${SEG.split('').join(', ')}** (${SEG.length} encendido)`; },
                goal: (p) => p.d === 2,
                hint: "El segmento c está activado para casi todos los dígitos. ¿Qué dígito deja la parte inferior derecha oscura?",
                solution: { d: 2 },
              },
              explain: r`Sólo **2** (segmentos a, b, d, e, g) usa la barra inferior izquierda sin la inferior derecha; c no está desactivado para ningún otro dígito. Por tanto, la lógica del decodificador para el segmento c es simple: "encendido a menos que la entrada sea 0010".`,
            },
            {
              type: 'mcq',
              title: "Segmento e",
              prompt: r`¿Para qué dígitos está iluminado el segmento **e** (abajo a la izquierda)?`,
              choices: [
                { t: "0, 2, 6 y 8", ok: true },
                { t: "Todos los dígitos pares", why: "4 es par, pero su barra inferior izquierda está oscura." },
                { t: "0, 6 y 8", why: "No olvides 2, que usa la barra inferior izquierda." },
              ],
              explain: r`0, 2, 6 y 8: todos pares, por lo que todos tienen el último bit 0. Un diseñador de circuitos escribiría e como (el último bit es 0) Y NO (la entrada es 4), y luego lo simplificaría con álgebra booleana o un mapa de Karnaugh.`,
            },
            {
              type: 'numeric',
              title: "Contando segmentos",
              prompt: r`Suma el número de segmentos iluminados para cada uno de los diez dígitos del 0 al 9. ¿Cuál es el total?`,
              answer: 49,
              hint: '0:6, 1:2, 2:5, 3:5, 4:4, 5:5, 6:6, 7:3, 8:7, 9:6.',
              explain: r`$6 + 2 + 5 + 5 + 4 + 5 + 6 + 3 + 7 + 6 = 49$. Las pantallas que funcionan con baterías se preocupan por esto: un reloj que muestra 8 consume más de tres veces la corriente de uno que muestra 1.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Leer la entrada",
              prompt: r`El decodificador recibe la entrada binaria 0110. ¿Cuántos segmentos se iluminan?`,
              answer: 6,
              wrong: [{ v: 2, why: r`0110 en binario es 6, no dos unos. El dígito 6 enciende a, c, d, e, f, g.` }],
              explain: r`$0110_2 = 6$, y el dígito 6 enciende a, c, d, e, f y g: **6** segmentos.`,
            },
          ],
          recap: [
            "Siete segmentos a–g, cada uno controlado por una función booleana de la entrada de 4 bits.",
            "Un decodificador convierte dígitos binarios en patrones de segmentos.",
            "Simplificar la función de cada segmento es un diseño lógico clásico.",
          ],
        },
      ],
    },
  ],
};
