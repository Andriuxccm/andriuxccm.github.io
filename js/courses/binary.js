import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f3 = (v) => fix(v, 3);
const hex2 = (v) => v.toString(16).toUpperCase().padStart(2, '0');
const H = (p) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

// Hamming(7,4): positions 1..7 left to right; parity bits at 1, 2, 4.
const HAM_CHECKS = [
  { name: 'A', pos: [1, 3, 5, 7], color: 'blue' },
  { name: 'B', pos: [2, 3, 6, 7], color: 'coral' },
  { name: 'C', pos: [4, 5, 6, 7], color: 'teal' },
];
const hamReadout = (v, b) =>
  HAM_CHECKS.map(({ name, pos }) => {
    const sum = pos.reduce((a, p) => a + b[p - 1], 0);
    return `comprobar ${name} (${pos.join(',')}): ${sum % 2 ? "**extraño ✗**" : "incluso ✓"}`;
  }).join(' · ');

// two's complement: 8-bit pattern v as a signed number
const signed8 = (v) => (v >= 128 ? v - 256 : v);
// prefix code for symbols with probabilities ½, ¼, ⅛, ⅛
const CODE_P = [0.5, 0.25, 0.125, 0.125];
const kraft = (p) => [p.a, p.b, p.c, p.d].reduce((s, l) => s + 2 ** -l, 0);
const avgLen = (p) => [p.a, p.b, p.c, p.d].reduce((s, l, i) => s + l * CODE_P[i], 0);

export default {
  id: 'binary',
  subject: 'math',
  title: "Sistema binario e información",
  level: "Intermedio",
  cover: 'binary',
  tagline: "Bits, bytes, colores hexadecimales, entropía, códigos de corrección de errores, números negativos y compresión.",
  description: r`Todo lo que almacena una computadora, desde fotografías hasta esta oración, está hecho de 0 y 1. Aprenda a contar en binario, vea cómo el texto y los colores se convierten en números, mida información en bits como lo hizo Claude Shannon, descubra códigos que corrigen sus propios errores, vea cómo las computadoras almacenan números negativos y diseñe códigos que compriman datos.`,
  prereq: "Potencias y raíces",
  chapters: [
    {
      title: "Pensando en binario",
      summary: "Dos dígitos son suficientes.",
      lessons: [
        {
          id: 'counting',
          title: "Contar en binario",
          summary: "Valor posicional con potencias de dos",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Valor posicional, otra vez",
              body: r`En números ordinarios (decimales), cada lugar vale **10 veces** el de su derecha: $347 = 3 \times 100 + 4 \times 10 + 7 \times 1$.

**Binario** usa la misma idea con solo dos dígitos, 0 y 1, y cada lugar vale **el doble** que el de su derecha:
$$1011_2 = 1 \times 8 + 0 \times 4 + 1 \times 2 + 1 \times 1 = 11$$
Cada dígito binario se llama **bit**. Las computadoras usan binario porque un interruptor, un transistor o un punto magnético es fácil de construir con sólo dos estados: encendido o apagado.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hacer 42",
              prompt: r`Haz clic en los bits para activarlos y desactivarlos. Haz el número **42**.`,
              widget: { kind: 'bits', n: 8, value: 0, goal: (v) => v === 42, hint: "Comience con el valor posicional más grande que se ajuste: 32. ¿Qué queda?", solution: 42 },
              explain: r`$42 = 32 + 8 + 2$, entonces $42 = 00101010_2$. Una buena estrategia es tomar la potencia mayor de dos que encaje, restarla y repetir.`,
            },
            {
              type: 'numeric',
              title: "Léelo",
              prompt: r`¿Qué es $110101_2$ en decimal?`,
              answer: 53,
              wrong: [{ v: 43, why: r`Coloque los valores desde la derecha: 1, 2, 4, 8, 16, 32. Entonces $32 + 16 + 4 + 1$.` }, { v: 110101, why: "Léelo como binario: cada lugar es una potencia de dos." }],
              explain: r`$110101_2 = 32 + 16 + 0 + 4 + 0 + 1 = 53$.`,
            },
            {
              type: 'mcq',
              title: "Duplicar",
              prompt: r`¿Qué le sucede a un número binario cuando le sumas un 0 a la derecha, como $101_2 \to 1010_2$?`,
              cols: 2,
              choices: [
                { t: "se duplica", ok: true },
                { t: "Se multiplica por 10", why: r`En decimal, añadiendo 0 se multiplica por 10. En binario cada lugar vale 2× el de su derecha, por lo que se duplica: $5 \to 10$.` },
                { t: "Nada cambia", why: r`$101_2 = 5$, pero $1010_2 = 10$.` },
              ],
              explain: r`Cada dígito se desplaza un lugar hacia la izquierda, por lo que cada uno vale el doble: $101_2 = 5$ se convierte en $1010_2 = 10$. Las computadoras usan este **cambio** para multiplicar por 2 muy rápidamente.`,
            },
            {
              type: 'numeric',
              title: "Leer uno más largo",
              prompt: r`¿Qué es $101101_2$ en decimal?`,
              answer: 45,
              explain: r`$32 + 8 + 4 + 1 = 45$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El byte más grande",
              prompt: r`¿Cuál es el número más grande que puedes escribir con 8 bits?`,
              answer: 255,
              wrong: [{ v: 256, why: r`8 bits dan 256 patrones diferentes, pero uno de ellos es 0, por lo que el mayor es 255.` }, { v: 128, why: r`128 es el valor del bit superior solo. Encienda los 8: $128 + 64 + \dots + 1$.` }, { v: 11111111, why: "Ese es el patrón binario. ¿Qué es en decimal?" }],
              explain: r`$11111111_2 = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255$. Un buen truco: es uno menos que el siguiente valor posicional, $256 - 1$, al igual que $999 = 1000 - 1$ en decimal.`,
            },
          ],
          recap: [
            "El binario utiliza los dígitos 0 y 1. Cada lugar vale el doble que el de su derecha.",
            "Para convertir a binario, toma la potencia más grande de dos que encaje y repite.",
            r`Los bits $n$ pueden contar desde 0 hasta $2^n - 1$.`,
          ],
        },
        {
          id: 'bytes',
          title: "Bits, bytes y texto",
          summary: "¿Cuántos patrones?",
          icon: 'book',
          steps: [
            {
              type: 'explain',
              title: "Texto como números",
              body: r`Primero, ¿cuántos patrones diferentes puede formar una fila de bits? Cada bit extra **duplica** el recuento: 1 bit da 2 patrones (0, 1), 2 bits dan 4 (00, 01, 10, 11), 3 bits dan 8 y los bits $n$ dan $2^n$.

Para almacenar texto, las computadoras asignan un número a cada carácter. El clásico código **ASCII** (1963) utiliza 7 bits, suficientes para caracteres $2^7 = 128$: letras, dígitos, puntuación y códigos de control.

| Personaje | decimales | binario |
|---|---|---|
| A | 65 | 1000001 |
| B | 66 | 1000010 |
| a | 97 | 1100001 |
| 0 | 48 | 0110000 |

Hoy en día, **Unicode** extiende esto a más de 100.000 caracteres, cubriendo los sistemas de escritura y emoji del mundo. Los bits se agrupan en ochos, llamados **bytes**.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos patrones?",
              prompt: r`¿Cuántos patrones diferentes pueden formar 5 bits?`,
              answer: 32,
              wrong: [{ v: 10, why: r`Cada bit duplica el número de patrones: $2 \times 2 \times 2 \times 2 \times 2$.` }, { v: 25, why: r`Ese es $5^2$. Necesitas $2^5$: dos opciones para cada uno de los cinco bits.` }, { v: 31, why: "Ese es el valor más grande. Incluyendo 0, hay 32 patrones." }],
              explain: r`Cada bit tiene 2 opciones, por lo que 5 bits dan patrones $2^5 = 32$. Con puntas $n$: $2^n$.`,
            },
            {
              type: 'interactive',
              title: "Deletrear una letra",
              prompt: r`En ASCII, "A" es 65, "B" es 66, y así sucesivamente. Establezca los bits en el código para **"J"**.`,
              widget: { kind: 'bits', n: 8, value: 65, goal: (v) => v === 74, hint: "J es la décima letra, por lo que su código es 65 + 9.", solution: 74, readout: (v) => `$= ${v}$ → ${v >= 32 && v < 127 ? `**"${String.fromCharCode(v)}"**` : "no es un personaje imprimible"}` },
              explain: r`J está 9 letras después de A, por lo que su código es $65 + 9 = 74 = 64 + 8 + 2 = 01001010_2$.`,
            },
            {
              type: 'numeric',
              title: "Suficientes bits",
              prompt: r`Una escuela quiere un código de identificación diferente para cada uno de sus 1.000 estudiantes, utilizando la menor cantidad de bits posible. ¿Cuántos bits se necesitan?`,
              unit: 'bits',
              answer: 10,
              wrong: [{ v: 9, why: r`$2^9 = 512$: no alcanza para 1.000 estudiantes.` }, { v: 1000, why: "Cada bit extra duplica el número de códigos, por lo que se necesitan muchos menos bits." }, { v: 11, why: r`$2^{10} = 1024$ ya es suficiente.` }],
              explain: r`$2^9 = 512$ son muy pocos, pero $2^{10} = 1024 \geq 1000$. Entonces **10 bits**. En general, necesitas bits $\lceil \log_2 N \rceil$ para etiquetar cosas $N$.`,
            },
            {
              type: 'numeric',
              title: "Espacio para cada personaje",
              prompt: r`Unicode tiene espacio para 1.114.112 puntos de código. ¿Cuál es el menor número de bits que pueden darle a cada uno de ellos un patrón diferente?`,
              answer: 21,
              explain: r`$2^{20} = 1{,}048{,}576$ es muy poco; $2^{21} = 2{,}097{,}152$ es suficiente. En la práctica, UTF-8 almacena caracteres de 1 a 4 bytes, utilizando códigos cortos para caracteres comunes.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Kilo o kibi?",
              prompt: r`Un archivo es de 2 MB. Estrictamente, según la definición del SI, ¿cuántos bytes son?`,
              choices: [
                { t: "2.000.000 bytes", ok: true },
                { t: "2.097.152 bytes", why: r`Eso es 2 **MiB** (mebibytes), usando $2^{20}$. Algunos programas todavía lo llaman "MB", lo que genera confusión.` },
                { t: "16.000.000 bytes", why: "Esa es la cantidad de bits (8 bits por byte)." },
              ],
              explain: r`Los prefijos SI son potencias de 10, por lo que 1 MB $= 10^6$ bytes. Las unidades binarias tienen sus propios nombres: 1 KiB $= 2^{10} = 1024$ bytes y 1 MiB $= 2^{20} = 1{,}048{,}576$ bytes. Es por eso que una unidad de "500 GB" aparece como aproximadamente 466 "GB" en algunas computadoras: en realidad están contando GiB.`,
            },
          ],
          recap: [
            r`Los bits $n$ forman patrones $2^n$.`,
            "El texto se almacena como números: ASCII le da a \"A\" el código 65.",
            r`Etiquetar cosas $N$ requiere bits $\lceil \log_2 N \rceil$. 1 byte = 8 bits.`,
          ],
        },
        {
          id: 'hex',
          title: "Hexadecimal y color",
          summary: "Base 16 y píxeles de pantalla",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: 'Base 16',
              body: r`Las cadenas binarias largas son difíciles de leer, por lo que los programadores usan **hexadecimal** (base 16). Necesita 16 dígitos: $0$ – $9$, luego $\text{A} = 10$, $\text{B} = 11$, hasta $\text{F} = 15$.

El truco: un dígito hexadecimal es exactamente **4 bits**, por lo que la conversión es fácil:
$$\underbrace{1101}_{\text{D}}\ \underbrace{0110}_{6}{}_2 = \text{D6}_{16} = 13 \times 16 + 6 = 214$$`,
            },
            {
              type: 'numeric',
              title: "Leer hexadecimal",
              prompt: r`¿Qué es $\text{FF}_{16}$ en decimal?`,
              answer: 255,
              wrong: [{ v: 30, why: r`La primera F está en el puesto de dieciséis: $15 \times 16 + 15$.` }, { v: 1515, why: r`F significa 15, pero las plazas valen 16 y 1: $15 \times 16 + 15$.` }],
              explain: r`$\text{FF}_{16} = 15 \times 16 + 15 = 255 = 11111111_2$: un byte con cada bit activado.`,
            },
            {
              type: 'interactive',
              kicker: "Explora",
              title: "Luz mezcladora",
              prompt: r`Cada píxel de una pantalla mezcla luz roja, verde y azul, cada una de 0 a 255 (un byte cada una). Los colores suelen escribirse como códigos hexadecimales como #FF8800. Mezclar puro **amarillo**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4, grid: false, axes: false, height: 220,
                params: {
                  R: { min: 0, max: 255, step: 17, value: 0, label: "rojo", color: 'coral', format: (v) => `${v} (${hex2(v)})` },
                  G: { min: 0, max: 255, step: 17, value: 0, label: "verde", color: 'teal', format: (v) => `${v} (${hex2(v)})` },
                  B: { min: 0, max: 255, step: 17, value: 0, label: "azul", color: 'blue', format: (v) => `${v} (${hex2(v)})` },
                },
                extra: ({ plot, p, s }) => [
                  s('rect', { x: plot.X(0.5), y: plot.Y(3.7), width: plot.X(9.5) - plot.X(0.5), height: plot.Y(0.3) - plot.Y(3.7), rx: 18, fill: `rgb(${p.R},${p.G},${p.B})`, stroke: 'var(--line-2)', 'stroke-width': 2 }),
                  s('text', { x: plot.X(5), y: plot.Y(2) + 10, 'text-anchor': 'middle', style: `font-family:var(--font-mono);font-size:30px;font-weight:600;fill:${p.R * 0.3 + p.G * 0.59 + p.B * 0.11 > 140 ? '#000' : '#fff'}`, text: `#${hex2(p.R)}${hex2(p.G)}${hex2(p.B)}` }),
                ],
                goal: (p) => p.R === 255 && p.G === 255 && p.B === 0,
                hint: "Las mamparas mezclan luz, no pintura. ¿Qué dos colores de luz forman el amarillo?",
                solution: { R: 255, G: 255, B: 0 },
              },
              explain: r`Luz roja + luz verde = **amarillo**: #FFFF00. La mezcla de luces es **aditiva**: las tres con toda su potencia hacen blanco (#FFFFFF), y ninguna hace negro (#000000). Eso es diferente a mezclar pintura.`,
            },
            {
              type: 'numeric',
              title: "Hexadecimal a decimal",
              prompt: r`¿Qué es $\text{2A}_{16}$ en decimal?`,
              answer: 42,
              wrong: [{ v: 210, why: r`A es un dígito hexadecimal que vale 10, no "1" y "0": $2 \times 16 + 10$.` }, { v: 12, why: r`El 2 está en el puesto de dieciséis: $2 \times 16 + 10 = 42$.` }],
              explain: r`$\text{2A}_{16} = 2 \times 16 + 10 = 42 = 00101010_2$, el número que creaste en la primera lección. Cada dígito hexadecimal es un grupo de 4 bits: 2 es $0010$ y A es $1010$.`,
            },
            {
              type: 'numeric',
              title: "Naranja",
              prompt: r`El color #FF8000 tiene rojo FF, verde 80 y azul 00. ¿Cuál es el valor del verde en decimal?`,
              answer: 128,
              explain: r`$80_{16} = 8 \times 16 = 128$, la mitad del máximo 255. Rojo completo más mitad verde da como resultado naranja.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuántos colores?",
              prompt: r`Con 8 bits cada uno para rojo, verde y azul, ¿cuántos colores diferentes puede mostrar un píxel?`,
              answer: 16777216,
              tol: 1,
              wrong: [{ v: 768, why: r`Ese es $3 \times 256$. Cada valor rojo se combina con cada verde y cada azul: multiplica.` }, { v: 24, why: r`24 es el número de bits. El número de colores es $2^{24}$.` }, { v: 765, why: "Multiplica las opciones juntas: 256 × 256 × 256." }],
              explain: r`$256 \times 256 \times 256 = 2^{24} = 16{,}777{,}216$: los "16,7 millones de colores" en las especificaciones de pantalla.`,
            },
          ],
          recap: [
            "El hexadecimal utiliza 0–9 y A–F. Un dígito hexadecimal equivale exactamente a 4 bits.",
            "Los colores de la pantalla mezclan luz roja, verde y azul, un byte cada uno (#RRGGBB).",
            r`El color de 24 bits proporciona $2^{24} \approx 16.7$ millones de colores.`,
          ],
        },
      ],
    },
    {
      title: "Información",
      summary: "Medir la sorpresa, corregir errores.",
      lessons: [
        {
          id: 'information',
          title: "Información y entropía",
          summary: "La medida de sorpresa de Shannon",
          icon: 'question',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Veinte preguntas",
              prompt: r`Estoy pensando en un número entero del 1 al 1.000.000. Puede hacer preguntas de sí o no. Con la mejor estrategia, ¿cuántas preguntas te garantizan encontrarla?`,
              answer: 20,
              wrong: [{ v: 1000000, why: "Puedes hacerlo mucho mejor que adivinar un número a la vez: reducir el rango a la mitad con cada pregunta." }, { v: 19, why: r`$2^{19} = 524{,}288$: no alcanza para separar un millón de posibilidades.` }, { v: 500000, why: "Haga preguntas que dividan las posibilidades a la mitad, como \"¿Son más de 500.000?\"" }],
              hint: r`La mejor pregunta divide los números aún posibles en dos mitades iguales ("¿Son más de 500.000?"). ¿Cuántas reducciones a la mitad reducen un millón a uno? Utilice $2^{10} \approx 1000$.`,
              explain: r`Cada respuesta puede, en el mejor de los casos, **reducir a la mitad** las posibilidades. Después de las preguntas $q$, puede distinguir los números $2^q$ y $2^{20} = 1{,}048{,}576 \geq 1{,}000{,}000$. Entonces 20 preguntas son suficientes (y 19 no).`,
            },
            {
              type: 'explain',
              title: "La información es sorpresa.",
              body: r`En 1948, **Claude Shannon** definió la información con precisión. Un **bit** es la información en la respuesta a una pregunta justa de sí o no. En términos más generales, saber que ocurrió un evento con probabilidad $p$ da
$$I = \log_2 \frac{1}{p}\ \text{bits}$$
Los eventos improbables son **sorprendentes**, por lo que contienen más información. "Hoy salió el sol" no te dice casi nada ($p \approx 1$, entonces $I \approx 0$).`,
            },
            {
              type: 'numeric',
              title: "Una tarjeta",
              prompt: r`Se extrae una carta de una baraja de 32 cartas bien barajada. ¿Cuánta información te proporciona aprender **qué** tarjeta?`,
              unit: 'bits',
              answer: 5,
              wrong: [{ v: 32, why: r`La información es $\log_2(1/p) = \log_2 32$.` }, { v: 0.03125, tol: 0.001, why: r`Esa es la probabilidad $p = 1/32$. La información es $\log_2(1/p)$.` }],
              explain: r`$p = \tfrac{1}{32}$, entonces bits $I = \log_2 32 = 5$. Esto coincide con la intuición: 5 preguntas de sí/no bien elegidas identifican una carta entre 32.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Entropía",
              body: r`**Entropía** $H$ es la información **promedio** por resultado. Para una moneda que sale cara con probabilidad $p$:
$$H = p\log_2\frac1p + (1-p)\log_2\frac{1}{1-p}$$
Ajusta el sesgo de la moneda.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1.15, grid: 0.1, gridY: 0.25, height: 300, axes: { xlabel: "p (caras)", ylabel: 'H (bits)' },
                params: { p: { min: 0, max: 1, step: 0.01, value: 0.9, label: '$p$', color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => H(x), color: 'violet' }],
                points: [{ x: (p) => p.p, y: (p) => H(p.p), color: 'coral' }],
                readout: (p) => r`$p = ${p.p.toFixed(2)}$: $\;H = ${f3(H(p.p))}$ bits por vuelta`,
              },
              after: r`Una moneda justa ($p = 0.5$) es la más impredecible: exactamente 1 bit por lanzamiento. Una moneda muy sesgada es predecible, por lo que cada lanzamiento dice menos en promedio. En $p = 0$ o $1$ no hay ninguna sorpresa: $H = 0$.`,
            },
            {
              type: 'numeric',
              title: "Un dado justo",
              prompt: r`¿Cuántos bits de información proporciona una tirada de un dado de seis caras? (3 decimales).`,
              answer: Math.log2(6),
              tol: 0.001,
              explain: r`Bits $\log_2 6 \approx 2.585$. No puedes usar una fracción de bit para un rollo, pero al codificar muchos rollos juntos puedes acercarte a 2.585 bits por rollo (5 rollos caben en 13 bits, desde $6^5 = 7776 < 8192$).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Por qué funciona la compresión",
              prompt: r`El inglés tiene 26 letras y $\log_2 26 \approx 4.7$. Sin embargo, una buena compresión almacena texto en inglés en **mucho menos** que 4,7 bits por letra. ¿Por qué?`,
              choices: [
                { t: "El inglés es predecible: las letras no son igualmente probables y el contexto ayuda a adivinar la siguiente", ok: true },
                { t: "La compresión tira algunas letras", why: "La compresión sin pérdidas (como ZIP) devuelve cada letra exactamente." },
                { t: "Las computadoras usan base 26 internamente", why: "Las computadoras funcionan en binario. El ahorro proviene de los patrones en el texto." },
              ],
              explain: r`4,7 bits por letra sería la entropía si cada letra fuera igualmente probable e independiente. Pero la "e" es común, la "q" casi siempre va seguida de una "u" y el contexto hace que la siguiente letra sea bastante adivinable. Shannon estimó que el inglés sólo contiene alrededor de **1 bit por letra**. Los algoritmos de compresión explotan exactamente esa redundancia.`,
            },
          ],
          recap: [
            r`Un evento con probabilidad $p$ transporta bits de información $\log_2(1/p)$.`,
            "La entropía es la información promedio. Es mayor cuando los resultados son igualmente probables.",
            "Los datos predecibles tienen baja entropía, por eso se comprimen bien.",
          ],
        },
        {
          id: 'error-correction',
          title: "Códigos de corrección de errores",
          summary: "Mensajes que se solucionan solos",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "El ruido sucede",
              body: r`Los rayos cósmicos voltean pedazos en la memoria. Los rayones dañan los discos. Las señales de radio de las sondas espaciales llegan débiles y ruidosas. ¿Cómo puede un receptor saber si se invirtió un bit? La respuesta es agregar algunos **bits adicionales**, elegidos inteligentemente.

El más simple es un **bit de paridad**: agregue un bit para que el número total de unos sea **par**. Si un solo bit cambia en el camino, la cuenta se vuelve impar y el receptor sabe que algo salió mal.`,
            },
            {
              type: 'interactive',
              title: "Establecer el bit de paridad",
              prompt: r`Los primeros 7 bits son datos (bloqueados). Establezca el último bit, el bit de paridad, de modo que el número total de unos sea **par**.`,
              widget: {
                kind: 'bits', n: 8, value: 0b10110110, places: false, lock: [0, 1, 2, 3, 4, 5, 6],
                labels: ['d', 'd', 'd', 'd', 'd', 'd', 'd', "paridad"], colors: [null, null, null, null, null, null, null, 'coral'],
                readout: (v, b) => `número de unos: **${b.reduce((a, x) => a + x, 0)}** (${b.reduce((a, x) => a + x, 0) % 2 ? "impar" : "incluso"})`,
                goal: (v) => v === 0b10110111, hint: "Primero cuente los unos en los bits de datos.", solution: 0b10110111,
              },
              explain: r`Los datos $1011011$ tienen cinco unos (impar), por lo que el bit de paridad debe ser **1** para que el total sea par (seis).`,
            },
            {
              type: 'mcq',
              title: "Límites de paridad",
              prompt: r`Un receptor recibe un byte con un número **impar** de unos. ¿Qué puede concluir?`,
              choices: [
                { t: "Se volteó un número impar de bits, pero no se puede decir cuál", ok: true },
                { t: "Exactamente qué bit se volteó", why: "Cualquier bit invertido hace que el conteo sea impar, por lo que la paridad por sí sola no puede señalar al culpable." },
                { t: "nada salió mal", why: "Con paridad par, un conteo impar significa que al menos un bit se invirtió." },
              ],
              explain: r`Parity **detecta** un único error pero no puede **localizarlo**, por lo que el receptor debe solicitar los datos nuevamente. Y si dos bits cambian, la cuenta vuelve a ser par y el error pasa desapercibido.`,
            },
            {
              type: 'explain',
              title: "El truco de Hamming",
              body: r`En 1950, Richard Hamming encontró una manera de **localizar** y corregir cualquier error. Envía 7 bits: 4 bits de datos más 3 bits de paridad, en las posiciones 1, 2 y 4. Cada bit de paridad forma un grupo diferente de posiciones, incluso:

| Comprobar | Posiciones |
|---|---|
| A | 1, 3, 5, 7 |
| B | 2, 3, 6, 7 |
| C | 4, 5, 6, 7 |

Cada posición pertenece a una **combinación diferente** de controles. Entonces, cuando un bit cambia, el patrón de comprobaciones fallidas lo señala: **sume las primeras posiciones de las comprobaciones fallidas** (A = 1, B = 2, C = 4) para obtener la posición del bit incorrecto.`,
            },
            {
              type: 'numeric',
              title: "El precio de la protección",
              prompt: r`El código Hamming(7,4) envía 7 bits por cada 4 bits de datos. ¿Qué fracción de los bits transmitidos transportan datos? (3 decimales).`,
              answer: 4 / 7,
              tol: 0.001,
              explain: r`$\frac47 \approx 0.571$: El 43% de los bits son bits de verificación, lo que permite corregir cualquier error. Los códigos modernos (como los códigos LDPC en Wi-Fi y 5G) se acercan mucho más al límite teórico de Shannon.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Arreglar el mensaje",
              prompt: r`Esta palabra clave Hamming de 7 bits llegó con **un** bit invertido. Utilice las comprobaciones para encontrarlo y haga clic en él para solucionarlo.`,
              widget: {
                kind: 'bits', n: 7, value: 0b0110001, places: false,
                labels: ['1', '2', '3', '4', '5', '6', '7'],
                readout: hamReadout,
                goal: (v) => v === 0b0110011,
                hint: "Los controles B y C fallan. Suma sus primeras posiciones: 2 + 4.",
                solution: 0b0110011,
              },
              explain: r`Las comprobaciones B (primera posición 2) y C (primera posición 4) fallan mientras A pasa, por lo que el error está en la posición $2 + 4 = 6$. Al voltearlo se obtiene $0110011$ y se pasan las tres comprobaciones. Variantes de estas ideas (códigos Reed-Solomon y otros) protegen los códigos QR, el Wi-Fi, la memoria de la computadora y las señales de las sondas del espacio profundo.`,
            },
          ],
          recap: [
            "Un bit de paridad detecta un único bit invertido, pero no puede localizarlo.",
            "Hamming(7,4) utiliza 3 bits de paridad para localizar y corregir cualquier error.",
            "Los códigos de corrección de errores protegen los códigos QR, la memoria, la conexión Wi-Fi y la comunicación espacial.",
          ],
        },
      ],
    },
    {
      title: "Codificaciones inteligentes",
      summary: "Números negativos y compresión.",
      lessons: [
        {
          id: 'negative',
          title: "Números negativos",
          summary: "Complemento a dos",
          icon: 'left',
          steps: [
            {
              type: 'explain',
              title: "¿Dónde está el signo menos?",
              body: r`Las computadoras solo almacenan bits, entonces, ¿cómo almacenan $-5$? El método que utilizan casi todas las computadoras es **complemento a dos**: en un número de 8 bits, el bit más a la izquierda vale $-128$ en lugar de $+128$. Los demás mantienen sus valores habituales.

Entonces $11111111_2 = -128 + 127 = -1$ y $10000000_2 = -128$. Los números positivos del 0 al 127 se ven exactamente como antes.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hacer −5",
              prompt: r`El bit más a la izquierda vale $-128$. Configura los bits para hacer **−5**.`,
              widget: {
                kind: 'bits', n: 8, value: 0, places: false,
                labels: ['−128', '64', '32', '16', '8', '4', '2', '1'],
                readout: (v) => `valor con signo: **${signed8(v)}**`,
                goal: (v) => signed8(v) === -5,
                hint: "Active el bit −128, luego sume 123 con los demás: −128 + 123 = −5.",
                solution: 251,
              },
              explain: r`$-5 = -128 + 64 + 32 + 16 + 8 + 2 + 1 = 11111011_2$. Observa que es $5 = 00000101_2$ con cada bit invertido (dando $11111010$), más 1.`,
            },
            {
              type: 'mcq',
              title: "Voltear y agregar uno",
              prompt: r`Para negar un número en complemento a dos, se voltea cada bit y se suma 1. ¿Por qué este formato es tan popular entre los diseñadores de chips?`,
              choices: [
                { t: "La suma binaria ordinaria funciona sin cambios para números negativos, por lo que el mismo circuito suma y resta", ok: true },
                { t: "Ahorra memoria", why: "Utiliza los mismos 8 bits que otros esquemas. Su ventaja está en la aritmética." },
                { t: "Tiene dos ceros, lo cual es útil.", why: "Tiene sólo un cero, a diferencia de \"signo y magnitud\", que desperdiciadamente tiene +0 y −0." },
              ],
              explain: r`Suma $5 + (-5)$: $00000101 + 11111011 = 1\,00000000$, y el noveno bit se cae del final, dejando 0. No hay reglas especiales para los signos: la resta es simplemente sumar la negación.`,
            },
            {
              type: 'numeric',
              title: "La gama",
              prompt: r`¿Cuál es el número más pequeño (más negativo) que puede contener un valor en complemento a dos de 8 bits?`,
              answer: -128,
              wrong: [{ v: -127, why: "10000000 es −128 + 0 = −128." }, { v: 0, why: "El complemento a dos también tiene números negativos." }],
              explain: r`De $-128$ a $+127$: 256 valores en total, ligeramente desequilibrados porque el cero toma uno de los patrones no negativos.`,
            },
            {
              type: 'mcq',
              title: "Desbordamiento",
              prompt: r`Un contador con signo de 8 bits contiene 127 ($01111111_2$). ¿Qué sucede cuando la computadora suma 1?`,
              choices: [
                { t: "Se convierte en 10000000, que se lee como −128", ok: true },
                { t: "se convierte en 128", why: "128 no cabe en 8 bits con signo: el patrón 10000000 significa −128." },
                { t: "La computadora se niega", why: "La mayoría de los procesadores simplemente funcionan silenciosamente (aunque establecen una señal que el software puede verificar)." },
              ],
              explain: r`El recuento **se desborda** y se ajusta al valor más negativo. Los errores de desbordamiento han causado verdaderos desastres: el primer cohete Ariane 5 (1996) se autodestruyó después de que un número de 64 bits se redujera a 16 bits.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Estilo gangnam",
              prompt: r`En 2014, el recuento de vistas del vídeo "Gangnam Style" se acercó al valor más alto que puede contener un entero con signo de 32 bits, y YouTube tuvo que actualizar su contador. ¿Cuál es ese valor? (Es $2^{31} - 1$.)`,
              answer: 2 ** 31 - 1,
              wrong: [{ v: 2 ** 32 - 1, why: "Eso es para 32 bits sin firmar. Firmado pierde un bit con respecto al signo." }, { v: 2 ** 31, why: "El valor positivo más grande es uno menos, ya que el cero sigue un patrón." }],
              explain: r`$2^{31} - 1 = 2{,}147{,}483{,}647$. YouTube cambió a contadores de 64 bits, cuyo límite es aproximadamente $9.2 \times 10^{18}$, más de mil millones de visitas por cada persona viva.`,
            },
          ],
          recap: [
            "Complemento a dos: la parte superior vale −2ⁿ⁻¹.",
            "Negar volteando todos los bits y sumando 1; La adición funciona sin cambios.",
            "Superar el rango se desborda y se envuelve.",
          ],
        },
        {
          id: 'compression',
          title: "Códigos de compresión",
          summary: "Códigos cortos para símbolos comunes",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "No todas las letras son iguales",
              body: r`ASCII utiliza 8 bits para cada carácter, pero algunas letras son mucho más comunes que otras. El **código Morse** ya explotaba esto en la década de 1830: E, la letra más común en inglés, es un solo punto, mientras que Q es guión-rayón-punto-rayón.

Un **código de longitud variable** proporciona palabras de código cortas para símbolos comunes y palabras más largas para símbolos raros, ahorrando bits en promedio.`,
            },
            {
              type: 'mcq',
              title: "Sin prefijo",
              prompt: r`Supongamos que A = 0, B = 01, C = 1. Un receptor recibe los bits 01. ¿Cuál es el problema?`,
              choices: [
                { t: "Podría ser “B” o “A y luego C”: el código es ambiguo porque 0 es el comienzo de 01", ok: true },
                { t: "no hay problema", why: "Intenta decodificar 01 de dos maneras diferentes." },
                { t: "Los bits no se pueden agrupar en símbolos en absoluto", why: "Pueden hacerlo, si ninguna palabra clave es el comienzo de otra (un código sin prefijos)." },
              ],
              explain: r`En un código **sin prefijo**, ninguna palabra clave comienza con otra, por lo que el receptor puede dividir la transmisión sin ambigüedades. Dichos códigos existen exactamente cuando las longitudes del código satisfacen la **desigualdad de Kraft**: $\sum 2^{-\ell_i} \le 1$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Diseña el código",
              prompt: r`Cuatro símbolos ocurren con probabilidades $\frac12, \frac14, \frac18, \frac18$. Elige una longitud de palabra de código para cada uno, manteniendo el código decodificable (suma de Kraft ≤ 1), para que el número **promedio** de bits por símbolo sea lo más pequeño posible.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: -0.5, ymax: 4.6, grid: false, axes: false, height: 210,
                params: {
                  a: { min: 1, max: 4, step: 1, value: 2, label: 'A (½)', color: 'blue' },
                  b: { min: 1, max: 4, step: 1, value: 2, label: 'B (¼)', color: 'coral' },
                  c: { min: 1, max: 4, step: 1, value: 2, label: 'C (⅛)', color: 'teal' },
                  d: { min: 1, max: 4, step: 1, value: 2, label: 'D (⅛)', color: 'amber' },
                },
                extra: ({ plot, p, s }) => [p.a, p.b, p.c, p.d].flatMap((l, i) => {
                  const x = 0.5 + i, els = [s('text', { x: plot.X(x), y: plot.Y(-0.12), 'text-anchor': 'middle', class: 'lbl', text: 'ABCD'[i] })];
                  for (let k = 0; k < l; k++) els.push(s('rect', { x: plot.X(x - 0.3), y: plot.Y(0.55 + k + 0.85), width: plot.X(0.6) - plot.X(0), height: plot.Y(0) - plot.Y(0.85), rx: 5, class: ['fl-blue', 'fl-coral', 'fl-teal', 'fl-amber'][i] }));
                  return els;
                }),
                readout: (p) => {
                  const k = kraft(p);
                  return k > 1 + 1e-9 ? `Suma Kraft ${k.toFixed(3)} > 1: **no decodificable** (demasiadas palabras de código cortas)` : `Suma kraft ${k.toFixed(3)} ✓ · promedio **${avgLen(p).toFixed(3)} bits** por símbolo`;
                },
                goal: (p) => kraft(p) <= 1 + 1e-9 && Math.abs(avgLen(p) - 1.75) < 1e-9,
                hint: "Asigne al símbolo más común un código de 1 bit. ¿Qué les queda a los demás?",
                solution: { a: 1, b: 2, c: 3, d: 3 },
              },
              explain: r`Las longitudes 1, 2, 3, 3 (por ejemplo A = 0, B = 10, C = 110, D = 111) dan bits $\frac12 + \frac24 + \frac38 + \frac38 = 1.75$. Esa es exactamente la **entropía** de estas probabilidades: ningún código puede funcionar mejor en promedio. Un código fijo de 2 bits necesitaría 2 bits.`,
            },
            {
              type: 'numeric',
              title: "El ahorro",
              prompt: r`¿En qué porcentaje el código de 1,75 bits reduce un mensaje largo, en comparación con el código fijo de 2 bits?`,
              unit: '%',
              answer: 12.5,
              wrong: [{ v: 25, why: r`El ahorro es $\frac{2 - 1.75}{2}$.` }],
              explain: r`$\frac{0.25}{2} = 12.5\%$. Con probabilidades más sesgadas, el ahorro es mayor. El texto en inglés se comprime a aproximadamente un tercio de su tamaño ASCII utilizando estas ideas.`,
            },
            {
              type: 'explain',
              title: "El algoritmo de Huffman.",
              body: r`En 1952, el estudiante del MIT David Huffman descubrió cómo construir el mejor código de prefijo para cualquier conjunto de probabilidades, en un trabajo final (su profesor lo había ofrecido como alternativa al examen final):
1. Toma los dos símbolos **menos probables** y combínelos en uno, sumando sus probabilidades.
2. Repita hasta que quede un símbolo.
3. Cada fusión es una rama de un árbol; leer 0 y 1 en el árbol proporciona las palabras en clave.

Los códigos Huffman se utilizan dentro de archivos ZIP, imágenes JPEG y audio MP3.`,
            },
            { /*anim:binary*/
              type: 'explain',
              kicker: "Explora",
              title: "Construyendo un árbol de Huffman",
              body: r`Algoritmo de Huffman sobre la palabra **ABRACADABRA**, cuyas letras aparecen A ×5, B ×2, R ×2, C ×1, D ×1. Míralo repetidamente unirse a los dos grupos más raros.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8, ymin: -1.1, ymax: 3.5, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 0.55, max: 6.2, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const N = { A: [1, 0, 5], C: [3, 0, 1], D: [4.2, 0, 1], B: [5.6, 0, 2], R: [6.8, 0, 2], m1: [3.6, 1, 2], m2: [6.2, 1, 4], m3: [4.9, 2, 6], m4: [2.95, 3, 11] };
                  const merges = [['m1', 'C', 'D'], ['m2', 'B', 'R'], ['m3', 'm1', 'm2'], ['m4', 'A', 'm3']];
                  const step = Math.floor(p.t), half = p.t - step > 0.5, els = [];
                  const made = merges.filter((_, i) => i < step || (i === step && half));
                  const chosen = step < 4 ? merges[step].slice(1) : [];
                  made.forEach(([par, a, b]) => {
                    for (const [ch, bit] of [[a, '0'], [b, '1']]) {
                      const [x1, y1] = N[par], [x2, y2] = N[ch];
                      els.push(s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                      els.push(s('text', { x: plot.X((x1 + x2) / 2) + (bit === '0' ? -10 : 10), y: plot.Y((y1 + y2) / 2) - 4, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:800;fill:var(--violet)', text: bit }));
                    }
                  });
                  const show = ['A', 'C', 'D', 'B', 'R', ...made.map((m) => m[0])];
                  show.forEach((k) => {
                    const [x, y, w] = N[k], leaf = k.length === 1, hot = chosen.includes(k) && !half;
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 19, class: hot ? 'fl-amber' : leaf ? 'fl-blue' : 'fl-surface', stroke: hot ? 'var(--ink)' : 'var(--line-2)', 'stroke-width': 2 }));
                    els.push(s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', style: `font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:800;${leaf && !hot ? 'fill:#fff' : hot ? 'fill:var(--night)' : ''}`, text: leaf ? `${k} ${w}` : String(w) }));
                  });
                  if (step >= 4) {
                    const codes = { A: '0', C: '100', D: '101', B: '110', R: '111' };
                    for (const [k, c] of Object.entries(codes)) els.push(s('text', { x: plot.X(N[k][0]), y: plot.Y(-0.75), 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:800;fill:var(--violet);font-family:var(--font-mono)', text: c }));
                  }
                  return els;
                },
                readout: (p) => ["Los dos más raros son C (1) y D (1): únelos en un grupo de 2.", "Ahora los más raros son B (2) y R (2) (el grupo CD también tiene 2; cualquier empate vale): únelos en 4.", "Los más raros son ahora los grupos de 2 y 4: únelos en 6.", "Finalmente A (5) y el grupo de 6 se unen en 11, la palabra completa.", "Lea cada código desde arriba: la izquierda es 0, la derecha es 1. A obtiene 1 bit; las letras raras obtienen 3."][Math.min(4, Math.floor(p.t))],
              },
              after: r`La letra común A termina cerca de la parte superior con un código de 1 bit, y las letras raras se hunden más. ABRACADABRA ahora toma bits $5 \times 1 + 6 \times 3 = 23$, en lugar de 33 con 3 bits fijos por letra (u 88 en ASCII de 8 bits). Debido a que cada letra se encuentra al final de una rama, ningún código es el comienzo de otro, por lo que los bits se pueden decodificar sin ningún separador.`,
            },
            {
              type: 'numeric',
              title: "Construye un código Huffman",
              prompt: r`Los símbolos tienen probabilidades de 0,4, 0,3, 0,2 y 0,1. El algoritmo de Huffman les da longitudes de palabras clave 1, 2, 3 y 3. ¿Cuál es la longitud promedio en bits?`,
              answer: 1.9,
              tol: 0.001,
              wrong: [{ v: 2, why: "Es un código fijo de 2 bits. Pesa cada longitud según su probabilidad." }, { v: 2.25, tol: 0.001, why: "Ese es el promedio simple de las longitudes. Pesarlos por probabilidad." }],
              explain: r`Bits $0.4 \times 1 + 0.3 \times 2 + 0.2 \times 3 + 0.1 \times 3 = 1.9$. (La entropía aquí es de aproximadamente 1,85 bits: los códigos de Huffman se encuentran a 1 bit de ella, a menudo mucho más cerca).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Comprimir todo?",
              prompt: r`¿Podría un programa inteligente reducir **cada** archivo posible de 1000 bits a menos bits?`,
              choices: [
                { t: "No: existen archivos 2¹⁰⁰⁰ de este tipo, pero menos cadenas de bits más cortas, por lo que algunos archivos deben mantener el mismo tamaño o crecer", ok: true },
                { t: "Sí, con un algoritmo suficientemente bueno.", why: "Contar: hay más archivos de 1000 bits que todos los archivos más cortos juntos." },
                { t: "Sólo si los archivos son de texto.", why: "La pregunta es sobre todos los archivos posibles, incluidos los que parecen aleatorios." },
              ],
              explain: r`Todas las cadenas de bits de menos de 1.000 bits tienen el número $2^{1000} - 1$: uno menos que los archivos a comprimir. Según el principio de casillero, dos archivos obtendrían el mismo resultado, por lo que la descompresión no podría diferenciarlos. La compresión sólo funciona porque los datos reales tienen patrones; Los datos aleatorios no se pueden comprimir.`,
            },
          ],
          recap: [
            "Los códigos de prefijo de longitud variable proporcionan códigos cortos para símbolos comunes.",
            r`Las longitudes decodificables cumplen con Kraft: $\sum 2^{-\ell} \le 1$; el promedio no puede vencer a la entropía.`,
            "El algoritmo de Huffman construye un código óptimo; los datos aleatorios no se pueden comprimir.",
          ],
        },
      ],
    },
  ],
};
