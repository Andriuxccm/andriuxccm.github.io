import { label, circle } from '../lib/draw.js';

const r = String.raw;

// three overlapping circles; counts: how many times each region has been counted so far
const venn3 = (counts) => {
  const A = [250, 118], B = [350, 118], Cc = [300, 205], R = 82;
  const spots = { a: [200, 95], b: [400, 95], c: [300, 262], ab: [300, 84], ac: [246, 188], bc: [354, 188], abc: [300, 148] };
  const els = [circle(A, R, { fill: 'blue', stroke: 'blue' }), circle(B, R, { fill: 'coral', stroke: 'coral' }), circle(Cc, R, { fill: 'teal', stroke: 'teal' }),
    circle(A, R, { stroke: 'blue' }), circle(B, R, { stroke: 'coral' }), circle(Cc, R, { stroke: 'teal' }),
    label(150, 40, "futbol", { size: 14, color: 'blue' }), label(450, 40, "teatro", { size: 14, color: 'coral' }), label(420, 285, "ajedrez", { size: 14, color: 'teal' })];
  if (counts) for (const [k, v] of Object.entries(counts)) els.push(label(spots[k][0], spots[k][1] + 6, `×${v}`, { size: 16, color: v === 1 ? 'ink' : 'coral' }));
  return els;
};

const cardFig = (cards) => ({
  kind: 'figure', w: 600, h: 170, label: "Cuatro cartas sobre una mesa",
  draw: ({ s }) => cards.flatMap((c, i) => {
    const x = 40 + i * 140;
    return [
      s('rect', { x, y: 20, width: 100, height: 130, rx: 12, class: 'fl-card', stroke: 'var(--ink-2)', 'stroke-width': 2.5 }),
      s('text', { x: x + 50, y: 102, 'text-anchor': 'middle', style: 'font-size:48px;font-weight:800;fill:var(--ink)', text: c }),
    ];
  }),
});

export default {
  id: 'logic',
  subject: 'math',
  title: "Lógica y demostración",
  level: "Básico",
  cover: 'logic',
  tagline: "Tablas de verdad, trampas si-entonces, diagramas de Venn, falacias, caballeros y bribones y cómo probar cosas.",
  description: r`Las matemáticas se basan en un razonamiento hermético. Aprenda la lógica de "y", "o", "no" y "si-entonces", resuelva acertijos clásicos de caballeros y bribones, dibuje lógica con diagramas de Venn, detecte argumentos inválidos y domine tres poderosas técnicas de prueba: contradicción, inducción y el principio del casillero.`,
  chapters: [
    {
      title: "Lógica",
      summary: "Las reglas del razonamiento.",
      lessons: [
        {
          id: 'truth',
          title: "Conjunción, disyunción y negación",
          summary: "Tablas de verdad",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Tablas de verdad",
              body: r`Una **tabla de verdad** enumera cada combinación de verdadero (V) y falso (F):

| P | Q | P y Q | P o Q | no P |
|---|---|---|---|---|
| T | T | T | T | F |
| T | F | F | T | F |
| F | T | F | T | T |
| F | F | F | F | T |

Lea cada columna como regla:
- **P y Q** son verdaderas solo cuando **ambas** son verdaderas.
- **P o Q** es verdadero cuando **al menos uno** es verdadero, incluso cuando ambos lo son. (Todos los días "sopa o ensalada" generalmente significa solo una, pero en lógica "o" siempre permite ambas).
- **no P** invierte verdadero y falso.

La **negación** (opuesta) de una afirmación es lo que es verdadero exactamente cuando la afirmación es falsa.`,
            },
            {
              type: 'mcq',
              title: "¿O significa…?",
              body: r`Un menú dice: "El almuerzo viene con sopa **o** ensalada". En el habla cotidiana eso normalmente significa uno u otro, pero no ambos.`,
              prompt: "En lógica matemática, ¿cuándo es verdadero \"P o Q\"?",
              choices: [
                { t: "Cuando al menos uno de P, Q es verdadero (incluidos ambos)", ok: true },
                { t: "Cuando exactamente una de ellas es cierta", why: "Eso es \"exclusivo o\". Los matemáticos utilizan el inclusivo \"o\", que también permite ambas cosas." },
                { t: "Sólo cuando ambas son ciertas", why: "Eso es \"y\"." },
              ],
              explain: r`El "o" matemático es **inclusivo**: "P o Q" es verdadero si P es verdadero, Q es verdadero o ambos. Es falso sólo cuando ambos son falsos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Activa los interruptores",
              prompt: r`Cada cambio es una declaración: activado = verdadero, desactivado = falso. El interruptor $C$ está atascado. Configura $A$ y $B$ para que esta declaración compuesta sea **verdadera**:
$$(A \text{ or } B) \text{ y } (\text{no } A \text{ or } C)$$`,
              widget: {
                kind: 'bits', n: 3, value: 4, labels: ['A', 'B', 'C'], lock: [2], maxWidth: 340, colors: ['blue', 'teal', 'coral'],
                readout: (v, b) => {
                  const [A, B, C] = b.map(Boolean);
                  const left = A || B, right = !A || C;
                  return r`$(A \text{ or } B) = ${left ? '\\text{T}' : '\\text{F}'}$, $\;(\text{no } A \text{ or } C) = ${right ? '\\text{T}' : '\\text{F}'}$ $\;\Rightarrow\;$ **${left && right ? 'TRUE' : 'false'}**`;
                },
                goal: (v, b) => (b[0] || b[1]) && (!b[0] || b[2]),
                hint: "Con C desactivado, el segundo paréntesis necesita \"no A\" para ser verdadero.",
                solution: 2,
              },
              explain: r`Con $C$ falso, "ni $A$ ni $C$" obliga a $A$ a ser **falso**. Entonces "$A$ o $B$" necesita $B$ **verdadero**. Entonces $A = $ apagado, $B = $ encendido. Razonando paso a paso de esta manera es exactamente como los "solucionadores SAT" informáticos resuelven enormes acertijos de lógica.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas filas?",
              prompt: r`Una tabla de verdad enumera cada combinación de T y F para sus enunciados. ¿Cuántas filas necesita una tabla para **4** declaraciones?`,
              answer: 16,
              wrong: [{ v: 8, why: "Eso es por 3 declaraciones. Cada nueva declaración duplica las filas." }, { v: 4, why: "Cada enunciado tiene 2 opciones y se multiplican: 2 × 2 × 2 × 2." }],
              explain: r`Cada declaración puede ser T o F: filas $2^4 = 16$. Con 30 declaraciones necesitarías más de mil millones de filas, razón por la cual los lógicos buscan métodos más inteligentes.`,
            },
            {
              type: 'mcq',
              title: "Negar “y”",
              prompt: "¿Cuál es el opuesto (negación) de “Hace sol Y calor”?",
              choices: [
                { t: "No hace sol, O no hace calor", ok: true },
                { t: "No hace sol Y no hace calor", why: "Demasiado fuerte. Un día soleado y frío también hace que la afirmación original sea falsa." },
                { t: "esta nublado y frio", why: "Ésta es sólo una de las formas en que el original puede fallar." },
              ],
              hint: "Mira la columna \"y\" de la tabla de verdad: \"soleado y cálido\" es falso tan pronto como cualquiera de las partes sea falsa. Lo contrario debe abarcar todos esos casos.",
              explain: r`"Soleado y cálido" falla si **cualquier** parte falla. Esta es una de las **leyes de De Morgan**:
$$\text{no}(P \text{ y } Q) = (\text{no } P) \text{ or } (\text{no } Q)$$
y también, $\text{no}(P \text{ or } Q) = (\text{no } P) \text{ y } (\text{no } Q)$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Negar “todo”",
              prompt: "¿Cuál es la negación de “Todos los cisnes son blancos”?",
              choices: [
                { t: "Al menos un cisne no es blanco", ok: true },
                { t: "No todos los cisnes son blancos", why: "Eso dice que ningún cisne es blanco. Para refutar \"todos\", basta una excepción." },
                { t: "Algunos cisnes son blancos.", why: "Eso es consistente con la declaración original. No lo contradice." },
              ],
              hint: "¿Qué es lo mínimo que necesitarías encontrar para demostrar que \"todos los cisnes son blancos\" está equivocado?",
              explain: r`Para refutar "todos X son Y", solo necesita **un** contraejemplo. (Los europeos asumieron durante mucho tiempo que todos los cisnes eran blancos, hasta que se encontraron cisnes negros en Australia). De manera similar, la negación de "algo de X es Y" es "ningún X es Y".`,
            },
          ],
          recap: [
            "El “o” lógico es inclusivo. “Y” necesita que ambas partes sean verdaderas.",
            "De Morgan: no (P y Q) = no P o no Q, y al revés.",
            "Negar \"todos\" da como resultado \"al menos uno no lo es\".",
          ],
        },
        {
          id: 'if-then',
          title: "Si-entonces",
          summary: "Implicación y sus trampas",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Implicación",
              body: r`"Si P entonces Q" (escrito $P \Rightarrow Q$) es falso exactamente en un caso: P verdadero y Q falso.

Declaraciones relacionadas:
- **Conversar:** $Q \Rightarrow P$. ¡No es equivalente al original!
- **Contrapositivo:** $\text{no } Q \Rightarrow \text{no } P$. Siempre equivalente.

"Si llueve, el suelo está mojado" es cierto. Lo contrario ("si el suelo está mojado, está lloviendo") no lo es: tal vez haya un aspersor encendido. Su contrapositivo ("si el suelo está seco, no llueve") es verdadero.`,
            },
            {
              type: 'mcq',
              title: "Las cuatro cartas",
              body: r`Cada tarjeta tiene una letra en un lado y un número en el otro. La regla es: **"Si una carta tiene una vocal en un lado, entonces tiene un número par en el otro."**`,
              widget: cardFig(['E', 'K', '4', '7']),
              prompt: "¿Qué cartas debes voltear para comprobar si se infringe la regla?",
              cols: 2,
              choices: [
                { t: "E y 7", ok: true },
                { t: "E y 4", why: "El 4 no puede romper la regla: la regla no dice nada sobre lo que hay detrás de un número par. Pero una vocal detrás del 7 lo rompería." },
                { t: "solo mi", why: "El 7 también importa. Si tiene una vocal en la parte de atrás, se infringe la regla." },
                { t: "los cuatro", why: "K y 4 no pueden romper la regla, sin importar lo que tengan sobre sus espaldas." },
              ],
              hint: "La regla sólo se rompe con una tarjeta con una vocal en un lado y un número impar en el otro. Para cada tarjeta, pregunte: ¿podría su lado oculto convertirla en ese tipo de tarjeta?",
              explain: r`Sólo una vocal emparejada con un número impar infringe la regla. **E** puede ocultar un número impar y **7** puede ocultar una vocal. K y 4 no pueden romperlo. Esta es la famosa **tarea de selección de Wason**. Menos del 10% de las personas lo hacen bien en el primer intento.`,
            },
            {
              type: 'mcq',
              title: "¿Equivalente?",
              prompt: "\"Si un número es divisible por 6, entonces es par.\" ¿Qué afirmación es equivalente a ella?",
              choices: [
                { t: "Si un número es impar no es divisible por 6", ok: true },
                { t: "Si un número es par, es divisible por 6.", why: "Eso es lo contrario y es falso: 4 es par pero no divisible por 6." },
                { t: "Si un número no es divisible por 6, es impar", why: "Eso es lo inverso y es falso: 4 nuevamente." },
              ],
              explain: r`El **contrapositivo** (no Q ⇒ no P) siempre tiene el mismo valor de verdad que el original. "Impar ⇒ no divisible por 6" es el contrapositivo aquí.`,
            },
            {
              type: 'mcq',
              title: "¿Necesario o suficiente?",
              prompt: r`"Ser un cuadrado es ___ por ser un rectángulo." ¿Qué palabra encaja?`,
              cols: 2,
              choices: [
                { t: "suficiente", ok: true },
                { t: "necesario", why: "Un rectángulo no tiene por qué ser un cuadrado (piense en uno largo y delgado). Pero todo cuadrado es un rectángulo." },
              ],
              explain: r`"Cuadrado ⇒ rectángulo" es verdadero. En $P \Rightarrow Q$, $P$ es **suficiente** para $Q$ (lo garantiza), y $Q$ es **necesario** para $P$ (no puedes tener $P$ sin él). Entonces ser un rectángulo es necesario para ser un cuadrado.`,
            },
            {
              type: 'mcq',
              title: "Afirmando el consecuente",
              prompt: r`"Si llovió, el suelo está mojado. El suelo está mojado. Entonces llovió". ¿Qué hay de malo en este argumento?`,
              choices: [
                { t: r`El suelo podría estar mojado por otra razón: no se sigue lo contrario`, ok: true },
                { t: r`Nada: es válido`, why: r`Los aspersores, los derrames o el rocío podrían mojar el suelo sin lluvia.` },
                { t: r`La primera afirmación es falsa.`, why: r`La primera afirmación bien puede ser cierta; el razonamiento es el problema.` },
              ],
              explain: r`A partir de "si P, entonces Q" y Q, no se puede concluir P. Esta falacia, **afirmar el consecuente**, es común en los argumentos cotidianos: "La gente culpable está nerviosa; él está nervioso; por lo tanto, es culpable".`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una verdad vacía",
              prompt: "“Si 2 + 2 = 5, entonces la Luna está hecha de queso”. En lógica, ¿esta afirmación es verdadera o falsa?",
              cols: 2,
              choices: [
                { t: "Verdadero", ok: true },
                { t: "Falso", why: r`Una implicación es falsa sólo cuando la parte "si" es verdadera y la parte "entonces" es falsa. Aquí la parte "si" es falsa.` },
              ],
              explain: r`Con una parte falsa "si", una implicación es automáticamente ("vacuamente") verdadera: no hace ninguna afirmación sobre una situación que nunca sucede. De manera similar, "todos los unicornios pueden volar" es técnicamente cierto, porque no hay unicornios que lo refuten.`,
            },
          ],
          recap: [
            r`$P \Rightarrow Q$ es falso sólo cuando P es verdadero y Q es falso.`,
            "El contrapositivo es equivalente al original. Lo contrario no lo es.",
            "Al probar una regla, busque casos que puedan violarla.",
          ],
        },
        {
          id: 'knights-knaves',
          title: "Caballeros y bribones",
          summary: "Acertijos de lógica",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "La isla",
              body: r`En cierta isla, cada habitante es un **caballero**, que siempre dice la verdad, o un **bribón**, que siempre miente. (Estos acertijos se hicieron famosos gracias al lógico Raymond Smullyan).

La estrategia: **suponer** que alguien es un caballero y comprobar si su afirmación es coherente. Luego asuma que son unos bribones y vuelva a comprobarlo.`,
            },
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Soy un bribón",
              prompt: "¿Alguien en la isla podría decir: “Soy un bribón”?",
              choices: [
                { t: "No: un caballero no mentiría y un bribón no puede decir esa verdad.", ok: true },
                { t: "Si, un bribón", why: "Si un bribón dijera: \"Soy un bribón\", eso sería cierto, y los bribones nunca dicen la verdad." },
                { t: "Si, un caballero", why: "Un caballero que dijera \"Soy un bribón\" estaría mintiendo, lo que los caballeros nunca hacen." },
              ],
              explain: r`Un caballero no puede decirlo (sería mentira). Un bribón tampoco puede decirlo (sería verdad). Así que nadie en la isla puede hacer esa afirmación.`,
            },
            {
              type: 'mcq',
              title: "Dos isleños",
              body: r`A dice: "Los dos somos bribones".`,
              prompt: "¿Qué son A y B?",
              choices: [
                { t: "A es un bribón, B es un caballero", ok: true },
                { t: "ambos bribones", why: "Entonces la afirmación de A sería cierta, pero los bribones siempre mienten." },
                { t: "A es un caballero, B es un bribón", why: "Un caballero no puede pretender ser un bribón." },
                { t: "ambos caballeros", why: "Un caballero no diría que ambos son bribones." },
              ],
              explain: r`Si A fuera un caballero, la afirmación sería verdadera, lo que convertiría a A en un bribón: una contradicción. Entonces A es un **bribón** y la afirmación es falsa. "Ambos bribones" es falso, mientras que A es un bribón sólo si B **no** es un bribón. Entonces B es un caballero.`,
            },
            {
              type: 'mcq',
              title: "Mismo tipo",
              body: r`A dice: "B y yo somos del mismo tipo". B dice: "A y yo somos tipos diferentes".`,
              prompt: "¿Qué es B?",
              cols: 2,
              choices: [
                { t: "un caballero", ok: true },
                { t: "un bribón", why: "Si B fuera un bribón, la afirmación de B \"somos diferentes\" sería falsa, por lo que A también sería un bribón. Pero entonces la afirmación de A \"somos del mismo tipo\" sería cierta, y los bribones no pueden decir la verdad." },
                { t: "imposible decirlo", why: "Sus dos afirmaciones se contradicen, por lo que exactamente una de ellas miente. Consulta los casos." },
              ],
              explain: r`Comprueba los cuatro casos sistemáticamente:

| A | B | A dice "igual" | B dice "diferente" | ¿Funciona? |
|---|---|---|---|---|
| caballero | caballero | cierto ✓ | falso, pero un caballero no puede mentir ✗ | no |
| caballero | bribón | falso, pero un caballero no puede mentir ✗ | | no |
| bribón | caballero | falso ✓ | cierto ✓ | **sí** |
| bribón | bribón | cierto, pero un bribón no puede decir la verdad ✗ | | no |

Sólo sobrevive un caso: **A es un bribón y B es un caballero**. Cuando la intuición tambalea, una mesa la arregla.`,
            },
            {
              type: 'interactive',
              title: "Prueba cada caso",
              body: r`$A$ dice: "Ambos somos bribones". Los Caballeros siempre dicen la verdad; Los bribones siempre mienten. Establezca quién es qué y encuentre la única asignación coherente.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 40,
                params: { a: { min: 0, max: 1, step: 1, value: 1, label: "una es una", color: 'blue', format: (v) => (v ? "caballero" : "bribón") }, b: { min: 0, max: 1, step: 1, value: 1, label: "B es un", color: 'coral', format: (v) => (v ? "caballero" : "bribón") } },
                readout: (p) => { const stmt = !p.a && !p.b, ok = p.a ? stmt : !stmt; return `"Ambos somos bribones" es ${stmt ? 'true' : 'false'}; A es un ${p.a ? "caballero, que debe decir la verdad" : "bribón, que debe mentir"} → ${ok ? "**consistente** ✓" : "**contradicción**"}`; },
                goal: (p) => p.a === 0 && p.b === 1,
                hint: "Un caballero nunca podría decir que es un bribón.",
                solution: { a: 0, b: 1 },
              },
              explain: r`Si $A$ fuera un caballero, la afirmación sería cierta, lo que convertiría a $A$ en un bribón: imposible. Entonces $A$ es un bribón y la afirmación es falsa, por lo que **no** son ambos bribones: $B$ es un caballero. Verificar los cuatro casos es una tabla de verdad disfrazada.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La bifurcación en el camino",
              body: r`Llegas a una bifurcación en el camino. Un camino conduce al pueblo y el otro a un pantano. Allí se encuentra un solo isleño. No sabes si es un caballero o un bribón, y puedes hacer **una** pregunta de sí/no.`,
              prompt: "¿Qué pregunta te indica de forma fiable el camino al pueblo?",
              choices: [
                { t: "“Si te preguntara si el camino de la izquierda lleva al pueblo, ¿dirías que sí?”", ok: true },
                { t: "“¿El camino de la izquierda conduce al pueblo?”", why: "Un bribón mentiría y no se puede saber con qué clase de isleño estás hablando." },
                { t: "“¿Eres un caballero?”", why: "Tanto un caballero como un bribón responden \"sí\", por lo que esto no te dice nada." },
              ],
              explain: r`Un caballero responde con sinceridad sobre lo que dirían. Un bribón miente sobre lo que diría, y como mentiría en primer lugar, las dos mentiras se anulan. De cualquier manera, "sí" significa que el camino de la izquierda conduce al pueblo.`,
            },
          ],
          recap: [
            "Asuma un caso, siga las consecuencias y rechace los casos que conduzcan a contradicciones.",
            "Comprueba cada caso sistemáticamente: las corazonadas pueden estar equivocadas.",
            "Los dobles negativos (una mentira sobre una mentira) se cancelan.",
          ],
        },
        {
          id: 'sets',
          title: "Conjuntos y diagramas de Venn",
          summary: "Lógica que puedes dibujar",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Y, o, no como regiones",
              body: r`Un **conjunto** es una colección de cosas. Dibuja dos círculos superpuestos: uno para las personas a las que les gusta el té ($T$), otro para el café ($C$). La lógica se convierte en geometría:

- **y** es la superposición, la **intersección** $T \cap C$;
- **o** es todo lo que hay en cualquiera de los círculos, la **unión** $T \cup C$;
- **no** es todo lo que está fuera de un círculo, el **complemento**.

John Venn popularizó estos diagramas en 1880.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Té y café",
              prompt: r`En una clase, a 30 estudiantes les gusta el té y a 25 les gusta el café. A exactamente 45 estudiantes les gusta al menos uno de los dos. Ajusta la superposición para que coincida.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.6, xmax: 3.6, ymin: -2.2, ymax: 2.2, grid: false, axes: false, maxWidth: 520,
                params: { b: { min: 0, max: 25, step: 1, value: 5, label: "como ambos", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const u = plot.X(1) - plot.X(0), sep = 2.4 - 0.05 * p.b;
                  const t = (x, y, str, c) => s('text', { x: plot.X(x), y: plot.Y(y) + 7, class: 'lbl', 'text-anchor': 'middle', style: `font-size: 20px; fill: var(--${c})`, text: str });
                  return [
                    s('circle', { cx: plot.X(-sep / 2), cy: plot.Y(0), r: 1.8 * u, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3, opacity: 0.8 }),
                    s('circle', { cx: plot.X(sep / 2), cy: plot.Y(0), r: 1.8 * u, class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 3, opacity: 0.8 }),
                    t(-sep / 2 - 0.9, 0, String(30 - p.b), 'blue'), t(sep / 2 + 0.9, 0, String(25 - p.b), 'coral'), t(0, 0, String(p.b), 'violet'),
                    t(-sep / 2 - 0.9, 1.95, "té", 'blue'), t(sep / 2 + 0.9, 1.95, "cafe", 'coral'),
                  ];
                },
                readout: (p) => r`al menos uno: $${30 - p.b} + ${p.b} + ${25 - p.b} = ${55 - p.b}$`,
                goal: (p) => p.b === 10,
                hint: "Sumar 30 y 25 cuenta la superposición dos veces. ¿En cuánto supera 55 a 45?",
                solution: { b: 10 },
              },
              explain: r`$30 + 25 = 55$ cuenta el grupo "ambos" dos veces, por lo que $|T \cup C| = |T| + |C| - |T \cap C|$: $45 = 55 - 10$. A diez estudiantes les gustan ambos. Esta regla de **inclusión-exclusión** corrige el doble conteo.`,
            },
            {
              type: 'numeric',
              title: "Ninguno",
              prompt: r`La clase tiene 52 estudiantes. ¿A cuántos les gusta **ni** té ni café?`,
              answer: 7,
              wrong: [{ v: 17, why: "A 45 estudiantes les gusta al menos una bebida. Al resto no les gusta ninguna de las dos cosas: 52 − 45." }],
              explain: r`Los estudiantes de $52 - 45 = 7$ se sientan fuera de ambos círculos: el complemento de $T \cup C$.`,
            },
            {
              type: 'mcq',
              title: "De Morgan, dibujado",
              prompt: r`¿Qué región "no es (té o café)"?`,
              choices: [
                { t: "Fuera de ambos círculos: lo mismo que “ni té ni café”", ok: true },
                { t: "Fuera de al menos un círculo", why: "Eso es “ni té ni café”, que es el complemento de la superposición." },
                { t: "La superposición", why: "La superposición es \"té y café\"." },
              ],
              explain: r`Fuera de la unión está exactamente la región que está fuera de $T$ **y** fuera de $C$: la ley de De Morgan, ahora visible. Los diagramas de Venn convierten las leyes lógicas en imágenes que puedes comprobar de un vistazo.`,
            },
            {
              type: 'numeric',
              title: "Inclusión-exclusión",
              prompt: r`En una clase, 30 estudiantes juegan fútbol, 25 juegan tenis y 10 juegan ambos. ¿Cuántos juegan al menos uno de los dos?`,
              answer: 45,
              explain: r`$|A \cup B| = |A| + |B| - |A \cap B| = 30 + 25 - 10 = 45$. La superposición se contó dos veces, así que réstela una vez.`,
            },
            {
              type: 'explain',
              title: "Tres circulos",
              body: r`Con **tres** grupos, contar se vuelve más complicado. El objetivo: contar a cada estudiante exactamente **una vez**. Las etiquetas muestran cuántas veces se ha contado cada parte hasta el momento. Haga clic en **Siguiente paso**.`,
              widget: {
                kind: 'walk', label: "Contando tres grupos superpuestos",
                draw: ({ k }) => venn3([null, { a: 1, b: 1, c: 1, ab: 2, ac: 2, bc: 2, abc: 3 }, { a: 1, b: 1, c: 1, ab: 1, ac: 1, bc: 1, abc: 0 }, { a: 1, b: 1, c: 1, ab: 1, ac: 1, bc: 1, abc: 1 }][k]),
                steps: [
                  r`Tres clubes superpuestos. Algunos estudiantes están en dos clubes y otros en los tres.`,
                  r`**1. Sume los tres tamaños de clubes.** Los estudiantes de dos clubes se cuentan dos veces y los estudiantes de los tres clubes se cuentan **tres** veces.`,
                  r`**2. Resta cada par** (fútbol y teatro, fútbol y ajedrez, teatro y ajedrez). Los estudiantes de dos clubes ahora se cuentan una vez. Pero los tres estudiantes pertenecen a los tres pares, por lo que se restaron tres veces: ¡se contaron $3 - 3 = 0$ veces!`,
                  r`**3. Vuelve a agregar el grupo de los tres una vez.** Ahora todos cuentan exactamente una vez: $$\text{total} = (\text{clubes}) - (\text{pares}) + (\text{los tres})$$`,
                ],
              },
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tres clubes",
              prompt: r`En una escuela, 40 estudiantes juegan al fútbol, 30 hacen teatro y 20 juegan al ajedrez. 12 hacen fútbol y teatro, 8 fútbol y ajedrez, 6 teatro y ajedrez, y 3 hacen las tres. ¿Cuántos estudiantes realizan al menos una actividad?`,
              hint: "Siga los tres pasos: sume los tres palos, reste los tres pares y luego vuelva a sumar el grupo de los tres una vez.",
              answer: 67,
              wrong: [{ v: 90, why: "Eso cuenta a los estudiantes en dos actividades más de una vez. Resta las superposiciones por pares." }, { v: 64, why: "Después de restar los pares, los estudiantes de los tres han sido eliminados por completo. Vuelva a agregarlos una vez." }],
              explain: r`Inclusión-exclusión para tres conjuntos: $40 + 30 + 20 - 12 - 8 - 6 + 3 = 67$. Suma los individuales, resta los pares, vuelve a sumar el triple.`,
            },
          ],
          recap: [
            "Intersección = y, unión = o, complemento = no.",
            r`$|A \cup B| = |A| + |B| - |A \cap B|$ (inclusión-exclusión).`,
            "Los diagramas de Venn hacen visibles leyes lógicas como las de De Morgan.",
          ],
        },
        {
          id: 'fallacies',
          title: "Argumentos y falacias",
          summary: "Razonamiento válido y trampas comunes",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Argumentos válidos",
              body: r`Un argumento es **válido** si su conclusión debe ser verdadera **siempre que** sus premisas sean verdaderas. Dos patrones válidos:

- **Modus ponens:** Si P entonces Q. P. Por lo tanto Q.
- **Modus tollens:** Si P entonces Q. No Q. Por lo tanto no P.

La validez tiene que ver con la forma, no con el contenido. "Si es un gato, puede volar. Tom es un gato. Entonces Tom puede volar" es válido pero tiene una premisa falsa, por lo que no es **sonido**.`,
            },
            {
              type: 'mcq',
              title: "Afirmando el consecuente",
              prompt: r`"Si llovió, la calle está mojada. La calle está mojada. Entonces llovió". ¿Es esto válido?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: "Un camión de limpieza podría haber mojado la calle. Las premisas pueden ser verdaderas mientras que la conclusión es falsa." },
              ],
              explain: r`Esto es **afirmando el consecuente**: de $P \Rightarrow Q$ y $Q$, concluyendo $P$. Confunde una implicación con su inversa. Su primo, **negando el antecedente** (no $P$, por lo tanto no $Q$), también es inválido.`,
            },
            {
              type: 'multi',
              title: "¿Cuáles son válidos?",
              prompt: r`Cada argumento comienza con "Si un número termina en 0, es divisible por 5". Selecciona todas las conclusiones **válidas**.`,
              choices: [
                { t: "240 termina en 0, por lo que 240 es divisible por 5", ok: true },
                { t: "37 no es divisible por 5, por lo que 37 no termina en 0", ok: true },
                { t: "35 es divisible por 5, por lo que 35 termina en 0", why: "Afirmando el consecuente: 35 es divisible por 5 pero termina en 5." },
                { t: "42 no termina en 0, por lo que 42 no es divisible por 5", why: "Negar el antecedente. Su conclusión resulta ser cierta en este caso, pero el razonamiento también \"probaría\" que 45 no es divisible por 5." },
              ],
              explain: r`El primero es el modus ponens, el segundo el modus tollens. Las otras son las dos formas clásicas de invalidez. Tenga en cuenta que un argumento no válido aún puede tener una conclusión verdadera por suerte.`,
            },
            {
              type: 'mcq',
              title: "Correlación",
              prompt: r`Las ciudades con más camiones de bomberos en caso de incendio tienden a sufrir más daños. ¿El envío de camiones de bomberos causa daños?`,
              choices: [
                { t: "No: los incendios más grandes causan más daños y más motores", ok: true },
                { t: "Sí, los datos lo demuestran.", why: "Los datos muestran una correlación. Un tercer factor oculto (el tamaño del incendio) lo explica." },
              ],
              explain: r`**La correlación no es causalidad.** Una variable **confusora**, el tamaño del incendio, impulsa a ambos. La misma trampa aparece cuando las ventas de helados y los ahogamientos aumentan juntos (ambos causados ​​por el clima cálido).`,
            },
            {
              type: 'interactive',
              title: "Encuentra un contraejemplo",
              body: r`"Todos los gatos son mamíferos. Tom es un mamífero. Entonces Tom es un gato". Arrastra a Tom a un lugar que haga que ambas premisas sean verdaderas pero la conclusión sea falsa.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -3.5, ymax: 3.5, grid: false, axes: false, maxWidth: 480,
                params: { x: { min: -4.8, max: 4.8, step: 0.05, value: 4, slider: false }, y: { min: -3.3, max: 3.3, step: 0.05, value: 2.8, slider: false } },
                extra: ({ plot, s }) => [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(3) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }), s('circle', { cx: plot.X(-1), cy: plot.Y(0), r: plot.X(1.4) - plot.X(0), class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2 }), s('text', { x: plot.X(1.2), y: plot.Y(2.2), class: 'lbl', fill: 'var(--blue)', text: "mamíferos" }), s('text', { x: plot.X(-1), y: plot.Y(0) + 5, 'text-anchor': 'middle', class: 'lbl', fill: 'var(--coral)', text: "gatos" })],
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet' }],
                readout: (p) => { const mam = Math.hypot(p.x, p.y) < 3, cat = Math.hypot(p.x + 1, p.y) < 1.4; return `Tom es ${mam ? "un mamífero" : "no es un mamífero"} y ${cat ? "un gato" : "no un gato"}${mam && !cat ? ": premisas verdaderas, conclusión falsa ✓" : ''}`; },
                goal: (p) => Math.hypot(p.x, p.y) < 3 && Math.hypot(p.x + 1, p.y) >= 1.4,
                hint: "Tom debe estar dentro del círculo grande pero fuera del pequeño.",
                solution: { x: 1.8, y: 0 },
              },
              explain: r`Tom podría ser un perro: un mamífero que no es un gato. Un contraejemplo muestra que el argumento es **inválido**: las premisas pueden ser verdaderas mientras que la conclusión es falsa. Ésta es la falacia de **afirmar el consecuente**.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Nombra la falacia",
              prompt: r`"O prohibimos todos los coches en el centro de la ciudad o aceptamos para siempre la contaminación asfixiante." ¿Qué hay de malo en este argumento?`,
              choices: [
                { t: "Es un falso dilema: ignora otras opciones, como coches más limpios o tasas de congestión.", ok: true },
                { t: "Nada: es modus ponens", why: "No es de esa forma. Presenta dos opciones como si fueran las únicas." },
                { t: "Ataca a una persona en lugar de una discusión.", why: "Sería un acto ad hominem. Éste ofrece una elección falsa." },
              ],
              explain: r`Un **falso dilema** pretende que sólo existen dos opciones. Lógicamente, "P o Q" sólo es útil si es realmente cierto. Otras falacias informales famosas incluyen el **hombre de paja** (atacar una versión distorsionada de un argumento) y **ad hominem** (atacar al argumentador en lugar del argumento).`,
            },
          ],
          recap: [
            "Válido: modus ponens (P, entonces Q) y modus tollens (no Q, entonces no P).",
            "Inválido: afirmar el consecuente y negar el antecedente.",
            "Esté atento a la correlación ≠ causalidad y falsos dilemas.",
          ],
        },
      ],
    },
    {
      title: "Prueba",
      summary: "Tres técnicas poderosas.",
      lessons: [
        {
          id: 'contradiction',
          title: "Prueba por contradicción",
          summary: "√2 es irracional",
          icon: 'cross',
          steps: [
            {
              type: 'explain',
              title: "La idea",
              body: r`Para probar una afirmación, **suponga que es falsa** y demuestre que esto conduce a algo imposible. Si la suposición rompe la lógica, la afirmación debe ser cierta.

Ya has visto esto: la prueba de Euclides de una infinidad de números primos (en teoría de números) asumió que había un número finito y llegó a una contradicción.`,
            },
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Incluso cuadrados",
              prompt: r`Supongamos que $n^2$ es par. ¿Qué debe ser cierto con el $n$?`,
              cols: 2,
              choices: [
                { t: r`$n$ es par`, ok: true },
                { t: r`$n$ podría ser extraño`, why: r`Si $n$ fuera impar, $n = 2k + 1$, entonces $n^2 = 4k^2 + 4k + 1$ es impar.` },
              ],
              explain: r`Si $n$ fuera impar, $n^2$ también sería impar (impar × impar = impar). Entonces, un $n^2$ par obliga a $n$ a ser par. Usaremos este hecho a continuación.`,
            },
            {
              type: 'explain',
              title: "√2 es irracional",
              body: r`**Afirmación:** $\sqrt2$ no se puede escribir como una fracción $\frac{a}{b}$ de números enteros.

**Prueba:** Supongamos que sí, con la fracción en términos más bajos (por lo que $a$ y $b$ no tienen factor común). entonces
$$\sqrt2 = \frac{a}{b} \;\Rightarrow\; 2b^2 = a^2.$$
Entonces $a^2$ es par, lo que significa que $a$ es par: $a = 2c$. Sustituyendo, $2b^2 = 4c^2$, entonces $b^2 = 2c^2$. Eso hace que el $b^2$ esté parejo, por lo que el $b$ también lo está.

Pero entonces $a$ y $b$ son **ambos pares** y comparten un factor de 2, lo que contradice los "términos más bajos". Entonces la suposición era falsa: $\sqrt2$ es **irracional**. ∎

La leyenda dice que los antiguos pitagóricos estaban tan perturbados por este descubrimiento que intentaron mantenerlo en secreto.`,
            },
            {
              type: 'order',
              title: "Reconstruir la prueba",
              prompt: "Ordena los pasos de la prueba.",
              items: [
                r`Supongamos $\sqrt2 = a/b$ en términos más bajos`,
                r`Cuadrar ambos lados: $a^2 = 2b^2$, por lo que $a$ es par`,
                r`Escribe $a = 2c$, por lo que $b^2 = 2c^2$ y $b$ son pares.`,
                r`Ambos son pares, lo que contradice los términos más bajos.`,
              ],
              explain: r`Suponer, deducir, deducir, contradecir. Ésa es la forma de toda prueba por contradicción.`,
            },
            { /*anim:logic*/
              type: 'explain',
              kicker: "Explora",
              title: "Una prueba que puedes ver",
              body: r`Aquí hay una prueba fotográfica, encontrada por Stanley Tennenbaum en la década de 1950. Supongamos que √2 = $a/b$ con números enteros, entonces $a^2 = b^2 + b^2$: un cuadrado $a \times a$ tiene la misma área que **dos** cuadrados $b \times b$. Coloca ambos cuadrados pequeños en esquinas opuestas del grande.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.62, xmax: 0.62, ymin: -0.62, ymax: 0.62, grid: false, axes: false, maxWidth: 400, clipExtra: true,
                animate: { param: 't', speed: 0.5, max: 9, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const B = Math.SQRT1_2, ph = p.t % 3, sm = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
                  const slide = sm(ph / 0.9), zoom = sm((ph - 1.8) / 1.1), k = (1 / (Math.SQRT2 - 1)) ** zoom;
                  const sq = (x0, y0, x1, y1, o) => s('rect', { x: plot.X(k * x0), y: plot.Y(k * y1), width: plot.X(k * x1) - plot.X(k * x0), height: plot.Y(k * y0) - plot.Y(k * y1), ...o });
                  const els = [];
                  els.push(sq(-0.5, -0.5, 0.5, 0.5, { class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 }));
                  const off = (1 - slide) * 0.35;
                  els.push(sq(-0.5 - off, -0.5 - off, -0.5 + B - off, -0.5 + B - off, { class: 'fl-coral', opacity: 0.45, stroke: 'var(--coral)', 'stroke-width': 2 }));
                  els.push(sq(0.5 - B + off, 0.5 - B + off, 0.5 + off, 0.5 + off, { class: 'fl-coral', opacity: 0.45, stroke: 'var(--coral)', 'stroke-width': 2 }));
                  const T = (x, y, text, fill) => s('text', { x: plot.X(k * x), y: plot.Y(k * y) + 6, 'text-anchor': 'middle', class: 'lbl-math halo-text', style: `font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px));fill:${fill}`, text });
                  if (zoom < 0.05 && slide > 0.95) {
                    els.push(T(-0.5 + (1 - B) / 2, 0.5 - (1 - B) / 2, 'a − b', 'var(--teal)'));
                    els.push(T(0, 0, '2b − a', 'var(--coral)'));
                    els.push(T(-0.5 + B / 2, -0.5 + 0.08, 'b', 'var(--coral)'));
                  }
                  return els;
                },
                readout: (p) => { const ph = p.t % 3; return ph < 1.8 ? r`Los cuadrados se superponen. Área contada dos veces (centro oscuro) = área omitida (dos esquinas pálidas).` : r`Entonces $(2b - a)^2 = 2(a - b)^2$: un par de números enteros **más pequeño**. Acércate y sucede de nuevo.`; },
              },
              after: r`Debido a que los dos cuadrados $b$ constituyen exactamente el área del cuadrado $a$, el centro doblemente cubierto debe ser igual a las dos esquinas descubiertas. El medio es un cuadrado de lado $2b - a$; cada esquina es un cuadrado de lado $a - b$. Se trata de un par **nuevo y más pequeño** de números enteros con la misma propiedad. Repita y obtendrá números enteros cada vez más pequeños para siempre, lo cual es imposible: los números enteros no pueden seguir reduciéndose. Entonces la suposición inicial era falsa y √2 es irracional.`,
            },
            {
              type: 'interactive',
              title: "Cercanos, pero nunca iguales",
              body: r`Si $\sqrt2$ fuera una fracción $\frac pq$, entonces $p^2 = 2q^2$ exactamente. Intenta encontrar una fracción dentro de 0,001 de $\sqrt2 \approx 1.41421$ y observe $p^2$ frente a $2q^2$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 40,
                params: { p: { min: 1, max: 100, step: 1, value: 7, label: '$p$', color: 'blue' }, q: { min: 1, max: 70, step: 1, value: 5, label: '$q$', color: 'coral' } },
                readout: (p) => `$\\frac{${p.p}}{${p.q}} = ${(p.p / p.q).toFixed(5)}$ · $p^2 = ${p.p * p.p}$, $2q^2 = ${2 * p.q * p.q}$ · apagado por ${Math.abs(p.p / p.q - Math.SQRT2).toFixed(5)}`,
                goal: (p) => Math.abs(p.p / p.q - Math.SQRT2) < 0.001,
                hint: "Prueba 17/12, 41/29 o 99/70.",
                solution: { p: 41, q: 29 },
              },
              explain: r`Fracciones como $\frac{41}{29}$ se acercan mucho ($41^2 = 1681$ versus $2 \times 29^2 = 1682$), pero $p^2$ y $2q^2$ nunca coinciden: la prueba por contradicción muestra que no pueden, para **cualquier** número entero. La cercanía no es igualdad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "No más grande",
              prompt: "¿Qué argumento demuestra que no existe un número par mayor?",
              choices: [
                { t: "Supongamos que N es el número par más grande. Entonces N + 2 es par y mayor: una contradicción", ok: true },
                { t: "Los números pares continúan porque no podemos ver el final.", why: "No ver un final no es una prueba. Una prueba debe mostrar que un fin es imposible." },
                { t: "Comprueba el primer millón de números pares.", why: "Verificar ejemplos nunca puede probar una afirmación sobre una cantidad infinita de números." },
              ],
              explain: r`Supongamos que existe uno más grande y luego construya uno más grande. Esa es una contradicción, por lo que no existe un número par mayor. Limpio y hermético.`,
            },
          ],
          recap: [
            "Prueba por contradicción: suponer lo contrario y derivar algo imposible.",
            r`$\sqrt2$ es irracional: asumir $\frac{a}{b}$ en términos más bajos obliga a $a$ y $b$ a ser iguales.`,
            "Los ejemplos pueden refutar una afirmación general, pero nunca pueden probarla.",
          ],
        },
        {
          id: 'induction',
          title: "Inducción",
          summary: "Dominó cayendo",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Prueba por inducción",
              body: r`Para probar una afirmación $S(n)$ para cada $n \ge 1$:
1. **Caso base:** prueba $S(1)$.
2. **Paso inductivo:** demuestre que **si** $S(k)$ es verdadero, entonces $S(k + 1)$ es verdadero.

**Ejemplo:** $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$.
- Base: $1 = \frac{1 \cdot 2}{2}$. ✓
- Paso: supongamos que es válido para $k$. Añade $k + 1$ a ambos lados:
$$\frac{k(k+1)}{2} + (k + 1) = \frac{(k+1)(k+2)}{2}.$$
Esa es la fórmula para $k + 1$. ✓ Esto es válido para todos los $n$.`,
            },
            {
              type: 'mcq',
              title: "Dominó",
              body: r`Una línea infinita de fichas de dominó se encuentra en posición vertical.`,
              prompt: "¿Qué necesitas saber para estar seguro de que TODOS se caen?",
              choices: [
                { t: "La primera cae y cada ficha que cae derriba a la siguiente.", ok: true },
                { t: "El primero cae", why: "Si hay un gran hueco en alguna parte, la cadena se detiene allí." },
                { t: "Cada dominó derriba al siguiente", why: "Si ninguno de ellos empieza a caer, no pasa nada." },
              ],
              explain: r`Necesitas **ambos**: un comienzo (el primero cae) y una cadena (cada uno derriba al siguiente). Esto es **inducción matemática**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Los números impares forman cuadrados.",
              body: r`Suma los primeros números impares $n$: $1$, $1 + 3 = 4$, $1 + 3 + 5 = 9$,… ¡cuadrados cada vez! La imagen muestra por qué: cada número impar es una capa en forma de L que convierte un cuadrado $(n-1) \times (n-1)$ en un cuadrado $n \times n$. Ese es el paso inductivo, dibujado.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 8.3, ymin: -0.3, ymax: 8.3, grid: false, axes: false, maxWidth: 340,
                params: { n: { min: 1, max: 8, step: 1, value: 4, label: 'n', color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const cols = ['blue', 'coral', 'teal', 'amber', 'violet', 'pink', 'blue', 'coral'], els = [];
                  for (let i = 0; i < p.n; i++) for (let j = 0; j < p.n; j++) {
                    const layer = Math.max(i, j);
                    els.push(s('rect', { x: plot.X(i) + 1, y: plot.Y(j + 1) + 1, width: plot.X(1) - plot.X(0) - 2, height: plot.Y(0) - plot.Y(1) - 2, rx: 3, class: `fl-${cols[layer]}`, opacity: 0.75 }));
                  }
                  return els;
                },
                readout: (p) => r`$${Array.from({ length: p.n }, (_, i) => 2 * i + 1).join(' + ')} = ${p.n * p.n} = ${p.n}^2$`,
              },
              after: r`La inducción lo hace hermético. **Base:** $1 = 1^2$. **Paso:** si los primeros números impares $k$ suman $k^2$, sumando el siguiente, $2k + 1$, se obtiene $k^2 + 2k + 1 = (k + 1)^2$. Esto es válido para todos los $n$.`,
            },
            {
              type: 'mcq',
              title: "Encuentra el defecto",
              body: r`Una famosa "prueba" falsa de que todos los caballos son del mismo color:

*Base:* cualquier grupo de 1 caballo es todo de un color. ✓
*Paso:* toma un grupo de caballos $k + 1$. Retire un caballo: los otros $k$ son del mismo color (según se supone). Vuelve a colocarlo y quita un caballo diferente: esos $k$ también son del mismo color. Los dos grupos se superponen, por lo que todos los caballos $k + 1$ comparten un color.`,
              prompt: "¿Dónde falla?",
              choices: [
                { t: "El paso de 1 caballo a 2: los dos grupos más pequeños no se superponen", ok: true },
                { t: "El caso base es incorrecto", why: "Un solo caballo realmente es de un solo color." },
                { t: "La inducción no funciona para los caballos.", why: "La inducción está bien. Un paso específico está roto." },
              ],
              explain: r`Con los caballos $k + 1 = 2$, quitar uno deja a {caballo 1} y quitar el otro deja a {caballo 2}. Estos grupos no se superponen, por lo que nada vincula sus colores. La cadena se rompe entre la primera y la segunda ficha, y cada paso posterior depende de ese eslabón.`,
            },
            {
              type: 'numeric',
              title: "Suma hasta veinte",
              prompt: r`La inducción lo demuestra $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$. ¿Qué es $1 + 2 + \cdots + 20$?`,
              answer: 210,
              explain: r`$\frac{20 \times 21}{2} = 210$. Una vez probada por inducción, la fórmula funciona para todos los $n$ sin añadir nada.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Usa el patrón",
              body: r`Por inducción se puede demostrar que $1^3 + 2^3 + \cdots + n^3 = \left(\frac{n(n+1)}{2}\right)^2$.`,
              prompt: r`¿Qué es $1^3 + 2^3 + \cdots + 10^3$?`,
              answer: 3025,
              wrong: [{ v: 55, why: r`Ese es $1 + 2 + \cdots + 10$. Cuadralo.` }],
              explain: r`$\left(\frac{10 \cdot 11}{2}\right)^2 = 55^2 = 3025$. La suma de los primeros cubos $n$ es el cuadrado de la suma de los primeros números $n$.`,
            },
          ],
          recap: [
            "Inducción: demostrar un caso base y un paso inductivo (k ⇒ k + 1).",
            "Cada paso debe funcionar, incluido el primero (recuerda los caballos).",
            "La inducción prueba infinitas afirmaciones en un número finito de líneas.",
          ],
        },
        {
          id: 'pigeonhole',
          title: "El principio del palomar",
          summary: "Demasiadas palomas",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "El principio",
              body: r`::: key
Si las palomas $n + 1$ vuelan hacia los hoyos $n$, al menos un hoyo contiene dos o más palomas.
:::

Suena obvio, pero demuestra cosas sorprendentes, a menudo sin decirte **qué** hoyo está lleno.`,
            },
            {
              type: 'numeric',
              title: "Calcetines en la oscuridad",
              prompt: "Un cajón contiene calcetines blancos y negros. En la oscuridad, ¿cuántos calcetines debes sacar para estar seguro de conseguir un par que combine?",
              answer: 3,
              wrong: [{ v: 2, why: "Dos calcetines pueden ser uno negro y otro blanco." }, { v: 4, why: "Con 3 calcetines y sólo 2 colores, dos de ellos deben coincidir." }],
              explain: r`Con 3 calcetines y sólo 2 colores, al menos dos deben compartir un color.`,
            },
            {
              type: 'mcq',
              title: "Cabezas peludas",
              prompt: "Londres tiene alrededor de 9 millones de habitantes y ninguna cabeza humana tiene más de 200.000 cabellos. ¿Qué debe ser verdad?",
              choices: [
                { t: "Al menos dos londinenses tienen exactamente la misma cantidad de pelos", ok: true },
                { t: "No se puede decir nada sin contar.", why: "Hay más personas que pelos posibles, por lo que se aplica el principio de encasillamiento." },
                { t: "Cada uno tiene un número diferente de pelos.", why: "Sólo hay alrededor de 200.001 recuentos posibles para 9 millones de personas." },
              ],
              explain: r`Hay como máximo unos 200.001 posibles recuentos de pelos (los agujeros) y 9 millones de personas (las palomas). Mucha gente debe compartir un recuento. De hecho, algunos recuentos son compartidos por al menos $\lceil 9{,}000{,}000 / 200{,}001 \rceil = 45$ personas.`,
            },
            {
              type: 'numeric',
              title: "Meses de cumpleaños",
              prompt: "¿Cuál es el tamaño de grupo más pequeño que garantiza que al menos 3 personas compartan un mes de nacimiento?",
              answer: 25,
              wrong: [{ v: 13, why: "13 garantiza 2 personas compartiendo un mes. Para 3, llene cada mes con 2 personas primero." }, { v: 36, why: "Con 25: si ningún mes tuviera 3 personas, habría como máximo 2×12 = 24 personas." }],
              explain: r`Con 24 personas podrías tener exactamente 2 por mes. La persona número 25 debe hacer un tercero en algún mes. En general, las palomas $kn + 1$ garantizan que algún agujero obtenga $k + 1$.`,
            },
            {
              type: 'interactive',
              title: "El peor caso",
              body: r`Un cajón contiene calcetines de 3 colores. Dibuja calcetines en la oscuridad e imagina el sorteo **más desafortunado** posible. ¿Cuál es el número más pequeño que garantiza un par coincidente?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: 0, ymax: 4, grid: false, axes: false, height: 200,
                params: { n: { min: 1, max: 7, step: 1, value: 2, label: "calcetines dibujados", color: 'violet' } },
                extra: ({ plot, p, s }) => { const cnt = [0, 0, 0]; for (let i = 0; i < p.n; i++) cnt[i % 3]++; return cnt.flatMap((c, j) => Array.from({ length: c }, (_, k) => s('rect', { x: plot.X(0.5 + j * 1.1), y: plot.Y(0.9 + k * 0.9), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(0.7), rx: 6, class: ['fl-blue', 'fl-coral', 'fl-teal'][j] }))); },
                readout: (p) => (p.n <= 3 ? `peor caso: calcetín ${p.n}${p.n > 1 ? 's' : ''}, todos de diferentes colores, aún no hay par` : `incluso en el peor de los casos, dos calcetines comparten el mismo color ✓`),
                goal: (p) => p.n === 4,
                hint: "Tres calcetines podrían ser todos diferentes. ¿Qué hace el siguiente?",
                solution: { n: 4 },
              },
              explain: r`Tres calcetines pueden ser uno de cada color, pero el cuarto debe repetir un color: 4 calcetines, 3 colores (casilleros), por lo que a algún color le quedan dos. En general, los objetos $k + 1$ en cajas $k$ fuerzan una caja con al menos dos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Apretones de manos",
              prompt: "En una fiesta, algunas parejas de invitados se dan la mano. ¿Debieron dos invitados haberse dado la misma mano?",
              choices: [
                { t: "si, siempre", ok: true },
                { t: "No, depende del partido.", why: r`Con invitados $n$, los conteos van de 0 a $n - 1$. Pero 0 y $n - 1$ no pueden suceder al mismo tiempo. Eso deja huecos $n - 1$ para invitados $n$.` },
              ],
              explain: r`Con los invitados $n$, cada uno se da la mano entre 0 y $n - 1$. Pero si alguien estrechó la mano de todos ($n - 1$), nadie estrechó 0. Por lo tanto, solo $n - 1$ conteos diferentes son posibles para personas $n$, y dos deben coincidir.`,
            },
          ],
          recap: [
            "n + 1 palomas en n hoyos significa que algún hoyo tiene al menos 2.",
            "De manera más general, kn + 1 palomas garantizan que algún agujero tenga al menos k + 1.",
            "El truco consiste en elegir lo que cuenta como “palomas” y “agujeros”.",
          ],
        },
      ],
    },
  ],
};
