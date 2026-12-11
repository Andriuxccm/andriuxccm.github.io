import { run } from '../widgets/turing-core.js';

const r = String.raw;

const INC = { A: { 0: ['1', 'N', 'H'], 1: ['0', 'L', 'A'], _: ['1', 'N', 'H'] } };
const FLIP = { A: { 0: ['0', 'R', 'A'], 1: ['1', 'R', 'A'], _: ['_', 'N', 'H'] } };
const ADD = { A: { 1: ['1', 'R', 'A'], _: ['_', 'R', 'B'] }, B: { 1: ['1', 'R', 'B'], _: ['_', 'L', 'C'] }, C: { 1: ['1', 'N', 'H'] } };
const PAR = { E: { 0: ['0', 'R', 'E'], 1: ['1', 'R', 'O'], _: ['0', 'N', 'H'] }, O: { 0: ['0', 'R', 'O'], 1: ['1', 'R', 'E'], _: ['1', 'N', 'H'] } };
const DEC = { A: { 0: ['0', 'L', 'A'], 1: ['1', 'N', 'H'] } };
const PRED = { A: { 1: ['1', 'R', 'A'], _: ['_', 'R', 'B'] }, B: { 1: ['_', 'N', 'H'] } };
const BB3 = { A: { 0: ['1', 'R', 'B'], 1: ['1', 'R', 'H'] }, B: { 0: ['0', 'R', 'C'], 1: ['1', 'R', 'B'] }, C: { 0: ['1', 'L', 'C'], 1: ['1', 'L', 'A'] } };
const BB2 = { A: { 0: ['1', 'R', 'B'], 1: ['1', 'L', 'B'] }, B: { 0: ['1', 'L', 'A'], 1: ['1', 'R', 'H'] } };

const passes2 = (rules, tests) => tests.every(([input, out]) => {
  const m = run({ start: 'A', halt: ['H'], head: input.length - 1, maxSteps: 200 }, rules, input);
  return m.halted && m.output === out;
});
const passes = (rules, tests) => tests.every(([input, out]) => {
  const m = run({ start: 'A', halt: ['H'], head: 0, maxSteps: 200 }, rules, input);
  return m.halted && m.output === out;
});

// finite automaton reading a binary number left to right; state = remainder so far
const DFA3 = [[0, 1], [2, 0], [1, 2]];
const bin = (n) => n.toString(2);
const dfaRun = (T, n, k) => { let st = 0; const b = bin(n); for (let i = 0; i < Math.min(k, b.length); i++) st = T[st][+b[i]]; return st; };
const DPOS = [[-1.6, -0.9], [1.6, -0.9], [0, 1.5]];
// draw a 3-state automaton: states as circles, transitions as labelled arrows
const dfaDraw = ({ plot, s }, T, active) => {
  const els = [], R = 0.42, X = (q) => plot.X(q[0]), Y = (q) => plot.Y(q[1]);
  const head = (x, y, ux, uy, col) => s('path', { d: `M${x} ${y}L${x - 11 * ux - 6 * uy} ${y - 11 * uy + 6 * ux}L${x - 11 * ux + 6 * uy} ${y - 11 * uy - 6 * ux}Z`, fill: col });
  for (let a = 0; a < 3; a++) for (const bit of [0, 1]) {
    const b = T[a][bit], both = a !== b && T[a][0] === T[a][1];
    if (both && bit) continue; // both digits lead to the same state: one arrow labelled "0, 1"
    const col = both ? 'var(--ink-2)' : bit ? 'var(--coral)' : 'var(--blue)';
    const [ax, ay] = DPOS[a];
    if (a === b) {
      const dir = Math.atan2(ay + 0.1, ax) + (bit ? 0.5 : -0.5), cx = ax + 0.68 * Math.cos(dir), cy = ay + 0.68 * Math.sin(dir), rr = 0.3;
      els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: plot.X(rr) - plot.X(0), fill: 'none', stroke: col, 'stroke-width': 2.5 }));
      els.push(s('text', { x: plot.X(cx + 0.45 * Math.cos(dir)), y: plot.Y(cy + 0.45 * Math.sin(dir)) + 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:23px;font-weight:700', fill: col, text: String(bit) }));
      continue;
    }
    const [bx, by] = DPOS[b], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, off = 0.32;
    const sx = ax + ux * R + nx * off * 0.5, sy = ay + uy * R + ny * off * 0.5, ex = bx - ux * R + nx * off * 0.5, ey = by - uy * R + ny * off * 0.5;
    const mx = (ax + bx) / 2 + nx * off * 1.6, my = (ay + by) / 2 + ny * off * 1.6;
    els.push(s('path', { d: `M${plot.X(sx)} ${plot.Y(sy)}Q${plot.X(mx)} ${plot.Y(my)} ${plot.X(ex)} ${plot.Y(ey)}`, fill: 'none', stroke: col, 'stroke-width': 2.5 }));
    const tx = ex - mx, ty = ey - my, tl = Math.hypot(tx, ty);
    els.push(head(plot.X(ex), plot.Y(ey), tx / tl, -ty / tl, col));
    els.push(s('text', { x: plot.X((ax + bx) / 2 + nx * off * 1.25), y: plot.Y((ay + by) / 2 + ny * off * 1.25) + 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:23px;font-weight:700', fill: col, text: both ? '0, 1' : String(bit) }));
  }
  DPOS.forEach(([x, y], i) => {
    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: plot.X(R) - plot.X(0), class: i === active ? 'fl-amber-soft' : 'fl-card', stroke: i === active ? 'var(--amber)' : 'var(--ink-3)', 'stroke-width': i === active ? 4 : 2 }));
    if (i === 0) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: plot.X(R - 0.08) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
    els.push(s('text', { x: plot.X(x), y: plot.Y(y) + 7, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:22px;font-weight:700', text: `R${i}` }));
  });
  const sa = (2 * Math.PI) / 3, ux0 = Math.cos(sa), uy0 = Math.sin(sa);
  els.push(s('path', { d: `M${plot.X(-1.6 + 1.1 * ux0)} ${plot.Y(-0.9 + 1.1 * uy0)}L${plot.X(-1.6 + (R + 0.04) * ux0)} ${plot.Y(-0.9 + (R + 0.04) * uy0)}`, stroke: 'var(--ink)', 'stroke-width': 2.5 }), head(plot.X(-1.6 + (R + 0.02) * ux0), plot.Y(-0.9 + (R + 0.02) * uy0), -ux0, uy0, 'var(--ink)'));
  return els;
};
const digitsShown = (n, k) => { const b = bin(n); return b.split('').map((c, i) => (i < k ? `**${c}**` : c)).join(' '); };

// an imagined table: does program i halt when given program j as its input? (1 = halts, 0 = loops)
const HALT_TABLE = [[1, 0, 1, 1, 0, 1], [0, 0, 1, 0, 1, 1], [1, 1, 1, 0, 0, 0], [0, 1, 0, 1, 1, 0], [1, 1, 0, 0, 0, 1], [0, 0, 1, 1, 1, 1]];
const haltPhase = (t) => (t < 1 ? { stage: 0, k: -1 } : t < 8.2 ? { stage: 1, k: Math.min(5, Math.floor((t - 1) / 1.2)) } : { stage: 2, k: Math.min(5, Math.floor((t - 8.2) / 1.3)) });

export default {
  id: 'computability',
  subject: 'math',
  title: "Computabilidad",
  level: "Avanzado",
  cover: 'computability',
  tagline: "Programe la computadora más simple posible, construya autómatas y descubra preguntas que ninguna computadora podrá responder.",
  description: r`En 1936, Alan Turing imaginó una máquina que lee y escribe símbolos en una cinta y demostró que puede realizar cualquier cálculo. Programe usted mismo las máquinas de Turing, conozca la máquina universal detrás de cada computadora y siga la prueba de Turing de que algunos problemas, como predecir si un programa se detendrá alguna vez, son imposibles de resolver. Luego diseñe un autómata finito y juegue un rompecabezas de dominó que ningún algoritmo puede resolver en general.`,
  prereq: "Algoritmos",
  chapters: [
    {
      title: "Máquinas de Turing",
      summary: "La computadora más simple.",
      lessons: [
        {
          id: 'machines',
          title: "¿Qué es la computación?",
          summary: "Cinta, cabeza y reglas.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "El desafío de Hilbert",
              body: r`En 1928, David Hilbert solicitó un **procedimiento mecánico** que pudiera decidir si un enunciado matemático es demostrable. Para responder, primero había que decir exactamente qué es un "procedimiento mecánico".

En 1936, Alan Turing, de 23 años, lo hizo imaginando a una persona siguiendo instrucciones con lápiz y papel, y luego reduciéndolas al mínimo indispensable:

- Una **cinta** interminable dividida en celdas, cada una con un símbolo (o en blanco).
- Una **cabeza** que lee la celda debajo.
- Un **estado** actual y una tabla de **reglas**: *en el estado A, leyendo el símbolo s: escribe esto, muévete hacia la izquierda o hacia la derecha, cambia al estado B*.

Esa es una **máquina de Turing**. Se detiene cuando alcanza el estado especial **detención**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Agregando uno",
              body: r`Esta máquina suma 1 a un número binario. Comienza en el dígito más a la derecha. Pulsa **Paso** para seguir una regla a la vez; la fila resaltada es la regla que está a punto de usarse.`,
              widget: {
                kind: 'turing', rules: INC, tape: '1011', head: (t) => t.length - 1, start: 'A', halt: ['H'], speed: 600,
                readout: (m) => `paso **${m.steps}**${m.state === 'H' ? " · detenido" : ''}`,
              },
              after: r`Es exactamente como se suma 1 a mano: convierte los 1 finales en 0 (llevando), luego convierte el primer 0 (o en blanco) en un 1. $1011 + 1 = 1100$.`,
            },
            {
              type: 'numeric',
              title: "Ejecútalo en tu cabeza",
              prompt: r`La misma máquina comienza con el dígito más a la derecha de $0111$. Cuando se detiene, ¿qué número (en decimal) hay en la cinta?`,
              hint: r`La máquina suma 1. ¿Qué es $0111_2$ en decimal? Agrégale 1.`,
              answer: 8,
              wrong: [{ v: 7, why: "Esa es la entrada, 0111. La máquina agrega uno." }, { v: 1000, why: "La cinta lee 1000 en binario. En decimal eso es 8." }],
              explain: r`Convierte los tres 1 finales en 0 y luego el 0 en un 1: $1000_2 = 8$. De hecho $7 + 1 = 8$.`,
            },
            {
              type: 'numeric',
              title: "Contando pasos",
              prompt: r`La máquina de sumar uno comienza en el dígito más a la derecha de $1111$. ¿Cuántos pasos da antes de detenerse?`,
              hint: r`Cada 1 final toma un paso para convertirse en un 0 (moviéndose hacia la izquierda), y un paso más escribe el 1 final en el espacio en blanco. Cuenta los 1 en $1111$.`,
              unit: "pasos",
              answer: 5,
              wrong: [{ v: 4, why: "Cuatro pasos convierten los 1 en 0. Un paso más escribe el 1 final en la celda en blanco." }],
              explain: r`Cuatro pasos cambian $1111$ a $0000$ mientras se mueve hacia la izquierda, y un quinto escribe un 1 en el espacio en blanco: $10000_2 = 16$. Un número compuesto por $n$ toma pasos $n + 1$, por lo que el peor de los casos crece con la longitud de la entrada.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Los estados son memoria.",
              body: r`Esta máquina tiene dos estados de funcionamiento, **E** y **O**. Lee un número binario de izquierda a derecha sin cambiarlo y escribe un dígito adicional al final. Ejecútelo en la entrada y averigüe qué significan los estados.`,
              widget: {
                kind: 'turing', rules: PAR, tape: '1101', head: 0, start: 'E', halt: ['H'], speed: 550,
                readout: (m) => `paso **${m.steps}** · estado **${m.state}**${m.state === 'H' ? " · detenido" : ''}`,
              },
              after: r`El estado cambia cada vez que la cabeza lee un 1 y permanece en un 0. Entonces el estado **recuerda** un bit de información sobre todo lo leído hasta el momento. Una máquina con estados $k$ puede recordar una de las posibilidades $k$; para algo más grande, tiene que escribir notas en la cinta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué computa?",
              prompt: r`La máquina E/O se detiene después de escribir un 0 o un 1 al final de la entrada. ¿Qué te dice ese último dígito?`,
              choices: [
                { t: "Si la entrada contiene un número impar de unos (1 = impar)", ok: true },
                { t: "Si el número de entrada es impar", why: "El último dígito ya te lo dice. La máquina cuenta cada 1 que lee." },
                { t: "cuantos unos hay", why: "Un dígito no puede contener una cuenta. Solo rastrea si el conteo es par o impar." },
              ],
              explain: r`E significa "número par de unos hasta ahora" y O significa "impar". En $1101$ (tres unos) termina en O y escribe 1. Este **bit de paridad** se usa en hardware real: agréguelo a los datos y cualquier bit invertido se detecta porque la paridad ya no coincide.`,
            },
          ],
          recap: [
            "Una máquina de Turing tiene una cinta, un cabezal, un estado y una tabla de reglas.",
            "Cada regla dice qué escribir, en qué dirección moverse y el siguiente estado.",
            "Las reglas simples pueden realizar aritmética.",
          ],
        },
        {
          id: 'programming',
          title: "Programando una máquina",
          summary: "Escribe tus propias reglas",
          icon: 'pencil',
          steps: [
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Invertir cada bit",
              prompt: r`Corrija las celdas discontinuas para que la máquina **voltee cada bit** de su entrada (0 ↔ 1), moviéndose hacia la derecha hasta llegar a un espacio en blanco. Haga clic en una celda discontinua para cambiarla y luego presione Ejecutar para probar.`,
              widget: {
                kind: 'turing', rules: FLIP, tape: '1011', head: 0, start: 'A', halt: ['H'], speed: 400,
                edit: [['A', '0', 0], ['A', '1', 0]], symbols: ['0', '1', '_'],
                goal: (rules) => passes(rules, [['1011', '0100'], ['0011', '1100'], ['1', '0']]) || { ok: false, msg: "Prueba 1011: debería convertirse en 0100. Verifica lo que escribe cada regla." },
                hint: "Al leer 0 se debe escribir 1 y al leer 1 se debe escribir 0.",
                solution: [['A', '0', 0, '1'], ['A', '1', 0, '0']],
              },
              explain: r`Dos reglas, un estado. La máquina gira hacia la derecha, gira a medida que avanza y se detiene en el primer espacio en blanco. Funciona con entradas de cualquier longitud, porque a las reglas no les importa la longitud de la cinta.`,
            },
            {
              type: 'explain',
              title: "Contando en unario",
              body: r`Las máquinas de Turing suelen utilizar notación **unaria**: el número $n$ se escribe como $n$. Entonces $3 + 2$ se parece a $\texttt{111\_11}$ (un espacio en blanco separa los números) y la respuesta debería ser $\texttt{11111}$.

Un plan: llenar el vacío con un 1 (ahora hay seis 1), correr hasta el final y luego borrar el último 1.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una maquina de sumar",
              prompt: r`Dos celdas de escritura están equivocadas. Arréglelos para que la máquina convierta $\texttt{111\_11}$ en $\texttt{11111}$.`,
              widget: {
                kind: 'turing', rules: ADD, tape: '111_11', head: 0, start: 'A', halt: ['H'], speed: 350,
                edit: [['A', '_', 0], ['C', '1', 0]], symbols: ['1', '_'],
                goal: (rules) => passes(rules, [['111_11', '11111'], ['1_1', '11'], ['11_111', '11111']]) || { ok: false, msg: "Ejecútelo en 111_11 y cuente los que están al final: debería haber exactamente cinco." },
                hint: "El Estado A debería llenar el vacío con un 1. El Estado C, situado en el último 1, debería borrarlo.",
                solution: [['A', '_', 0, '1'], ['C', '1', 0, '_']],
              },
              explain: r`El Estado A camina hacia la derecha y llena el vacío; el estado B camina hasta el final y retrocede; el estado C borra un 1 para compensar el agregado. Torpe en comparación con una calculadora, pero muestra que la suma es simplemente una mezcla de símbolos, algo que una máquina puede hacer.`,
            },
            {
              type: 'interactive',
              title: "Restar uno",
              prompt: r`Esta máquina debe **restar 1** de un número binario (mayor que cero), comenzando por el dígito más a la derecha. Arregle sus dos celdas de escritura discontinuas.`,
              widget: {
                kind: 'turing', rules: DEC, tape: '1000', head: (t) => t.length - 1, start: 'A', halt: ['H'], speed: 450,
                edit: [['A', '0', 0], ['A', '1', 0]], symbols: ['0', '1', '_'],
                goal: (rules) => passes2(rules, [['1000', '0111'], ['1011', '1010'], ['110', '101']]) || { ok: false, msg: "Prueba 1000: debería convertirse en 0111. Restar es sumar al revés: ¿qué pasa con los 0 finales?" },
                hint: "Los 0 finales se convierten en 1 (préstamo) y el primer 1 se convierte en 0.",
                solution: [['A', '0', 0, '1'], ['A', '1', 0, '0']],
              },
              explain: r`Es la máquina de sumar uno en un espejo: los 0 finales se convierten en 1 a medida que el préstamo se mueve hacia la izquierda, y el primer 1 se convierte en 0. $1000 - 1 = 0111$, es decir, $8 - 1 = 7$.`,
            },
            {
              type: 'interactive',
              title: "¿De qué manera?",
              prompt: r`Esta máquina debe **restar 1 en unario**: comenzando con el primero, camine hasta el final de la entrada, retroceda y borre el último 1. Un movimiento es incorrecto. Arregle la celda de movimiento discontinua.`,
              widget: {
                kind: 'turing', rules: PRED, tape: '1111', head: 0, start: 'A', halt: ['H'], speed: 450,
                edit: [['A', '_', 1]], symbols: ['1', '_'],
                goal: (rules) => passes(rules, [['1111', '111'], ['11', '1'], ['111111', '11111']]) || { ok: false, msg: "Ejecútelo: después de llegar al espacio en blanco, la cabeza debe volver al último 1. ¿En qué dirección es esa?" },
                hint: "Al llegar al espacio en blanco más allá del final, muévase hacia la izquierda (L) para pararse en el último 1.",
                solution: [['A', '_', 1, 'L']],
              },
              explain: r`Al leer un espacio en blanco, la máquina debe moverse **a la izquierda** para aterrizar en el último 1, cuyo estado B luego borra. Con un movimiento equivocado se desvía hacia la derecha, no encuentra nada para lo que tenga una regla y se queda atascado. Los movimientos son tan parte del programa como los símbolos escritos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sincronizando el sumador",
              prompt: r`La máquina sumadora que funcionaba antes calcula $4 + 3$ a partir de la cinta $\texttt{1111\_111}$, comenzando por el extremo izquierdo 1. ¿Cuántos pasos se necesitan?`,
              unit: "pasos",
              answer: 10,
              wrong: [{ v: 8, why: "Esa es la cuenta para 3 + 2. Cuenta nuevamente para 1111_111." }, { v: 7, why: "Caminar sobre los 1 requiere 7 pasos, pero llenar el espacio, retroceder y borrar también requiere pasos." }],
              hint: "El Estado A pasa por encima de cuatro 1 y luego llena el vacío. El Estado B camina sobre tres 1 y luego da media vuelta. El estado C borra.",
              explain: r`4 pasos sobre el primer número, 1 para llenar el espacio, 3 sobre el segundo número, 1 para retroceder y 1 para borrar: **10**. En general, pasos $m + n + 3$ para $m + n$. Las máquinas de Turing son lentas, pero para la computabilidad sólo importan "un número finito de pasos".`,
            },
          ],
          recap: [
            "Programar una máquina de Turing significa diseñar su tabla de reglas.",
            "Las mismas reglas funcionan para entradas de cualquier longitud.",
            "La aritmética unaria es fácil de implementar con unos pocos estados.",
          ],
        },
      ],
    },
    {
      title: "Los límites de la computación",
      summary: "Máquinas universales y problemas irresolubles.",
      lessons: [
        {
          id: 'universal',
          title: "Máquinas universales",
          summary: "Una máquina para ejecutarlos todos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Reglas como datos",
              body: r`La tabla de reglas de una máquina de Turing es sólo una lista de símbolos, por lo que se puede escribir en una cinta. En el mismo artículo de 1936, Turing describió una **máquina universal**: una máquina fija que lee la descripción de *cualquier* otra máquina, más la entrada de esa máquina, y la simula paso a paso.

Esa es la idea detrás de cada computadora: una pieza de hardware que ejecuta cualquier programa que cargues en ella. Turing había imaginado la computadora con programas almacenados más de una década antes de que se construyera una.`,
            },
            {
              type: 'mcq',
              title: "La tesis de Church-Turing",
              prompt: r`Alonzo Church (con cálculo lambda) y Turing (con máquinas) definieron independientemente "computable" de maneras muy diferentes en 1936. ¿Qué encontraron?`,
              choices: [
                { t: "Las dos definiciones describen exactamente el mismo conjunto de funciones computables.", ok: true },
                { t: "El cálculo lambda puede calcular más que las máquinas de Turing", why: "Turing demostró que calculan exactamente las mismas funciones." },
                { t: "Las máquinas de Turing pueden calcular más porque tienen una cinta.", why: "Son equivalentes: cada uno puede simular al otro." },
              ],
              explain: r`Todos los modelos razonables de computación propuestos desde entonces (lenguajes de programación modernos, autómatas celulares como la Regla 110 y el Juego de la Vida, incluso la computación del ADN) resultan calcular exactamente las mismas funciones. La **tesis de Church-Turing** es la afirmación de que esta clase captura todo lo que puede calcularse mediante cualquier procedimiento mecánico. No se puede demostrar, ya que el "procedimiento mecánico" es informal, pero nunca nada lo ha contradicho.`,
            },
            {
              type: 'multi',
              title: "Accidentalmente universal",
              prompt: r`Un sistema está **Turing completo** si puede simular cualquier máquina de Turing (con suficiente memoria). ¿Cuáles de estos son Turing completo? Seleccionar todo.`,
              choices: [
                { t: "El juego de la vida de Conway", ok: true },
                { t: "El juego de cartas Magic: The Gathering", ok: true },
                { t: "El lenguaje de programación Python", ok: true },
                { t: "Una calculadora de bolsillo básica de cuatro funciones", why: "Tiene una memoria pequeña y fija y no tiene forma de realizar bucles o bifurcaciones, por lo que no puede simular una máquina arbitraria." },
              ],
              explain: r`Python fue diseñado para ser universal, pero Game of Life (patrones que actúan como puertas lógicas) y Magic: The Gathering (una prueba de 2019 construyó una máquina de Turing con cartas) llegaron allí por accidente. Es sorprendentemente fácil tropezar con la universalidad: todo lo que se necesita es una memoria que pueda crecer y una forma de tomar decisiones que dependan de ella.`,
            },
            {
              type: 'mcq',
              title: "Los programas son contables.",
              prompt: r`Cada programa es una cadena finita de símbolos, por lo que los programas se pueden enumerar en orden: 1º, 2º, 3º,…. Pero hay **incontables** muchos problemas de sí/no sobre números enteros (uno para cada conjunto de números). ¿Qué sigue?`,
              choices: [
                { t: "La mayoría de los problemas de sí/no no pueden resolverse con ningún programa", ok: true },
                { t: "Cada problema tiene un programa, si es lo suficientemente largo", why: "Una lista contable de programas no puede cubrir una colección incontable de problemas." },
                { t: "Nada: las dos clases de infinito son iguales", why: "El argumento diagonal de Cantor muestra que no son iguales. Ver el curso Infinity." },
              ],
              explain: r`Sólo hay una cantidad contable de programas, pero una cantidad incontable de problemas, por lo que casi todos los problemas son **insolubles** mediante computadoras. Sin embargo, ese argumento no nombra a ninguno. El logro de Turing fue encontrar uno específico y natural: el problema de la detención.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un patrón universal",
              body: r`Un autómata celular elemental actualiza una fila de celdas usando una regla que observa solo cada celda y sus dos vecinas. Los 8 posibles barrios dan reglas $2^8 = 256$. A partir de una celda negra, cada nueva fila es la siguiente generación. Prueba las reglas 30, 90 y **110**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 101, ymin: -60, ymax: 0, grid: false, axes: false, maxWidth: 600, height: 360,
                params: { rule: { min: 0, max: 255, step: 1, value: 110, label: "regla", color: 'violet' } },
                extra: ({ plot, p, s }) => { const W = 101; let row = new Uint8Array(W); row[80] = 1; let d = ''; const cw = plot.X(1) - plot.X(0), ch = plot.Y(-1) - plot.Y(0); for (let g = 0; g < 60; g++) { for (let i = 0; i < W; i++) if (row[i]) d += `M${plot.X(i).toFixed(1)} ${plot.Y(-g).toFixed(1)}h${cw.toFixed(2)}v${ch.toFixed(2)}h${(-cw).toFixed(2)}Z`; const nx = new Uint8Array(W); for (let i = 0; i < W; i++) { const k = ((i > 0 ? row[i - 1] : 0) << 2) | (row[i] << 1) | (i < W - 1 ? row[i + 1] : 0); nx[i] = (p.rule >> k) & 1; } row = nx; } return [s('path', { d, class: 'fl-violet' })]; },
                readout: (p) => `regla ${p.rule} = ${p.rule.toString(2).padStart(8, '0')} en binario: la nueva celda para los barrios 111, 110,…, 000${{ 30: " · **caótico**: utilizado como generador de números aleatorios", 90: " · **Triángulo de Sierpiński**", 110: " · **Turing completo**: puede simular cualquier computadora", 184: " · un modelo de **flujo de tráfico**" }[p.rule] || ''}`,
              },
              after: r`La regla 110 parece una maraña de triángulos en colisión, pero en 2004 Matthew Cook demostró que esas estructuras móviles pueden disponerse para simular cualquier máquina de Turing. Una regla que puedes escribir en 8 bits es una computadora universal: la universalidad es barata y aparece casi por accidente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Más rápido, no más fuerte",
              prompt: r`Su computadora portátil realiza miles de millones de operaciones por segundo; una máquina de Turing mueve una celda a la vez. ¿Qué afirmación es verdadera?`,
              choices: [
                { t: "Con suficiente tiempo y cinta, una máquina de Turing puede calcular cualquier cosa que pueda hacer su computadora portátil", ok: true },
                { t: "Su computadora portátil puede resolver problemas que ninguna máquina de Turing puede resolver", why: "La velocidad no es poder. Todo lo que computa una computadora portátil, una máquina de Turing también puede hacerlo, solo que mucho más lentamente." },
                { t: "Una máquina de Turing es más poderosa porque su cinta es infinita", why: "En la práctica, una computadora portátil está limitada por la memoria, pero con almacenamiento adicional es igual de poderosa. Ninguno escapa a los límites de la computabilidad." },
              ],
              explain: r`La computabilidad se trata de lo que se puede calcular **en absoluto**, no de qué tan rápido. La eficiencia es una cuestión aparte, estudiada en la teoría de la complejidad (P versus NP). Y como veremos a continuación, algunos problemas están fuera del alcance de cualquier computadora, por rápida que sea.`,
            },
          ],
          recap: [
            "Una máquina de Turing universal puede simular cualquier otra máquina de Turing.",
            "Éste es el principio de la computadora con programas almacenados.",
            "Tesis de Church-Turing: las máquinas de Turing capturan todo lo que se puede calcular.",
          ],
        },
        {
          id: 'halting',
          title: "El problema de la detención",
          summary: "Una pregunta que ningún programa puede responder",
          icon: 'cross',
          steps: [
            {
              type: 'explain',
              title: "¿Se detendrá alguna vez?",
              body: r`Algunos programas terminan; otros hacen un bucle para siempre. Sería enormemente útil tener un programa **HALTS(P, x)** que analice cualquier programa $P$ e ingrese $x$ y responda correctamente "se detiene" o "bucle para siempre", siempre en un tiempo finito.

Turing demostró que **no puede existir tal programa**. La prueba es una contradicción al estilo de la paradoja del mentiroso ("esta frase es falsa").`,
            },
            {
              type: 'multi',
              title: "¿Se detendrán estos?",
              prompt: r`¿Cuál de estos pequeños programas finalmente se detiene? Selecciona todo lo que se detenga.`,
              choices: [
                { t: r`$n \leftarrow 7$; mientras que $n \ne 1$: $n \leftarrow n - 2$`, ok: true },
                { t: r`$n \leftarrow 8$; mientras que $n \ne 1$: $n \leftarrow n - 2$`, why: r`8, 6, 4, 2, 0, −2,…: salta 1 y se ejecuta para siempre.` },
                { t: r`$n \leftarrow 27$; mientras que $n \ne 1$: si $n$ es par, divídelo a la mitad, de lo contrario $n \leftarrow 3n + 1$`, ok: true },
                { t: r`$n \leftarrow 1$; mientras que $n > 0$: $n \leftarrow n + 1$`, why: "n sólo crece, por lo que la condición n > 0 siempre es cierta." },
              ],
              explain: r`La primera se detiene después de 3 rondas. El tercero es el proceso de Collatz: desde 27 se eleva hasta 9232 antes de llegar a 1 después de 111 pasos. Nadie sabe si **todos** los números iniciales se detienen. Para algunos programas, decidir es fácil; para otros, es un problema abierto; Turing demostró que ningún método único puede resolverlos todos.`,
            },
            {
              type: 'order',
              title: "La prueba de Turing",
              prompt: "Ordena los pasos de la prueba.",
              items: [
                "Supongamos que un programa HALTS(P, x) siempre decide correctamente si el programa P se detiene en la entrada x.",
                "Cree un programa D que tome cualquier programa P, pregunte a HALTS si P se detiene cuando se le proporciona su propio código y luego hace lo contrario: realiza un bucle indefinido si la respuesta es \"se detiene\" y se detiene si la respuesta es \"bucles\".",
                "Ahora ejecute D en su propio código: D(D).",
                "Si D(D) se detiene, HALTS debe haber dicho que se repite; si D(D) se repite, HALTS debe haber dicho que se detiene. De cualquier manera, HALTS estaba equivocado.",
                "Por lo tanto, no puede existir ningún programa HALTS.",
              ],
              explain: r`El programa D está construido para contradecir todo lo que HALTS predice sobre él. Dado que se supone que HALTS tiene razón respecto de **todos** los programas, incluido D, la suposición debe ser falsa. El problema de la detención es **indecidible**. Como corolario, Turing demostró que el problema de decisión de Hilbert tampoco tiene solución.`,
            },
            { /*anim:computability*/
              type: 'explain',
              kicker: "Explora",
              title: "La trampa diagonal",
              body: r`Supongamos que HALTS existiera. Entonces podríamos completar esta tabla para cada programa: fila $i$, columna $j$ dice si el programa $P_i$ se detiene ({teal:✓}) o bucles para siempre ({coral:∞}) cuando se alimenta el programa $P_j$ como entrada. Ahora construye un nuevo programa. $D$: dado $P_j$, le pregunta a HALTS sobre $P_j$ se ejecuta sobre sí mismo, entonces el **opuesto**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 6.2, ymin: -1.6, ymax: 6.4, grid: false, axes: false, maxWidth: 420,
                animate: { param: 't', speed: 1, max: 17, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { stage, k } = haltPhase(p.t), els = [], W = plot.X(1) - plot.X(0) - 4;
                  const T = (x, y, text, col, wt = 400) => s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', class: 'halo-text', style: `font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:${wt};fill:var(--${col})`, text });
                  const cell = (i, j, v, hl, row) => {
                    const cx = j + 0.5, cy = 5.5 - i;
                    els.push(s('rect', { x: plot.X(j) + 2, y: plot.Y(6 - i) + 2, width: W, height: W, rx: 4, class: hl ? 'fl-amber' : 'fl-card', opacity: hl ? 0.65 : 1, stroke: row ? 'var(--violet)' : 'var(--line-2)', 'stroke-width': row ? 2 : 1 }));
                    if (v != null) els.push(T(cx, cy, v ? '✓' : '∞', v ? 'teal' : 'coral', 700));
                  };
                  for (let j = 0; j < 6; j++) els.push(T(j + 0.5, 6.15, `P${j + 1}`, 'ink-3'));
                  for (let i = 0; i < 6; i++) {
                    els.push(T(-0.6, 5.5 - i, `P${i + 1}`, 'ink-3'));
                    for (let j = 0; j < 6; j++) cell(i, j, HALT_TABLE[i][j], (stage === 1 && i === j && j <= k) || (stage === 2 && i === k && j === k), stage === 2 && i === k);
                  }
                  // D's row underneath
                  els.push(T(-0.6, -0.9, 'D', 'violet', 700));
                  for (let j = 0; j < 6; j++) {
                    const known = stage === 2 || (stage === 1 && j <= k);
                    els.push(s('rect', { x: plot.X(j) + 2, y: plot.Y(-0.4) + 2, width: W, height: W, rx: 4, class: stage === 2 && j === k ? 'fl-amber' : 'fl-violet-soft', opacity: stage === 2 && j === k ? 0.65 : 1, stroke: 'var(--violet)' }));
                    if (known) els.push(T(j + 0.5, -0.9, HALT_TABLE[j][j] ? '∞' : '✓', HALT_TABLE[j][j] ? 'coral' : 'teal', 700));
                  }
                  return els;
                },
                readout: (p) => { const { stage, k } = haltPhase(p.t); return stage === 0 ? "la tabla de cada programa en cada entrada" : stage === 1 ? `$D$ sobre $P_${k + 1}$: la diagonal dice $P_${k + 1}$ ${HALT_TABLE[k][k] ? "se detiene" : "bucles"} sobre sí misma, por lo que $D$ ${HALT_TABLE[k][k] ? "bucles" : "se detiene"}` : `¿$D$ es lo mismo que $P_${k + 1}$? No: no están de acuerdo con la entrada $P_${k + 1}$`; },
              },
              after: r`$D$ es un programa perfectamente bueno (si existe HALTS), por lo que debe ser una de las filas. Pero no puede ser la fila $i$ para ningún $i$: por construcción, $D$ no está de acuerdo con $P_i$ en la entrada $P_i$, el cuadrado diagonal. Entonces $D$ no está en ninguna parte de una tabla que enumere todos los programas. La única salida es que HALTS no pueda existir. Es el mismo truco diagonal que usó Cantor para mostrar que los números reales no se pueden enumerar.`,
            },
            {
              type: 'mcq',
              title: "Lo que significa",
              prompt: r`¿Cuál de estos implica el teorema de la detención?`,
              choices: [
                { t: "Ningún programa puede detectar perfectamente, para cada programa, si alguna vez se queda atrapado en un bucle infinito.", ok: true },
                { t: "Es imposible saber si algún programa en particular se detiene.", why: "Para muchos programas específicos es fácil. Lo que es imposible es un método que funcione para todos los programas." },
                { t: "Las computadoras eventualmente serán lo suficientemente rápidas para resolverlo", why: "La velocidad no ayuda. La prueba muestra que ningún programa puede hacerlo." },
              ],
              explain: r`La indecidibilidad significa que no existe un método **general**. Las herramientas que comprueban los programas en busca de errores pueden ser muy buenas, pero nunca perfectas: el teorema de Rice amplía el resultado de Turing para mostrar que cualquier pregunta no trivial sobre lo que hace un programa (¿imprimirá alguna vez "hola"? ¿es un virus?) es indecidible en general.`,
            },
            {
              type: 'explain',
              title: "La sombra de Gödel",
              body: r`Cinco años antes de Turing, en 1931, Kurt Gödel demostró su **teorema de incompletitud**: cualquier conjunto consistente de axiomas lo suficientemente sólidos para la aritmética contiene afirmaciones verdaderas que no puede probar.

El problema de la detención ofrece una ruta rápida hacia una versión del mismo. Si algunos axiomas pudieran demostrar, para cada programa, "se detiene" o "se ejecuta para siempre" (y sólo cosas verdaderas), entonces una computadora podría buscar entre todas las pruebas hasta encontrar una, resolviendo el problema de la detención. Como eso es imposible, algunas afirmaciones verdaderas del tipo "el programa $P$ nunca se detiene" deben ser **no demostrables**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Llegará a 1?",
              body: r`La regla de Collatz: si $n$ es par, divídelo a la mitad; si es impar, tome $3n + 1$. Cada número que alguien ha probado llega finalmente a 1, pero nadie puede demostrar que siempre será así. Elige un comienzo (alturas en una escala logarítmica).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 180, ymin: 0, ymax: 5.6, grid: false, height: 260, axes: { xlabel: "paso", ylabel: "valor (potencia de 10)", xticks: 30, yticks: 1 },
                params: { n: { min: 1, max: 1000, step: 1, value: 27, label: "empezar", color: 'coral' } },
                extra: ({ plot, p, s }) => { let n = p.n, k = 0, d = `M${plot.X(0)} ${plot.Y(Math.log10(n))}`; while (n !== 1 && k < 400) { n = n % 2 ? 3 * n + 1 : n / 2; k++; d += `L${plot.X(k).toFixed(1)} ${plot.Y(Math.log10(n)).toFixed(1)}`; } return [s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2 })]; },
                readout: (p) => { let n = p.n, k = 0, top = n; while (n !== 1) { n = n % 2 ? 3 * n + 1 : n / 2; k++; top = Math.max(top, n); } return `${p.n} llega a 1 después de **${k} pasos**, subiendo hasta **${top.toLocaleString('es-ES')}**`; },
              },
              after: r`A partir de 27, la secuencia recorre 111 pasos y sube hasta 9232 antes de caer a 1. Un programa que ejecuta esta regla y se detiene en 1 es pequeño, pero nadie sabe si se detiene con cada entrada. El problema de la detención dice que ningún método general puede resolver estas cuestiones para todos los programas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un oráculo vacilante para las matemáticas",
              prompt: r`Escribe un programa que verifique 4, 6, 8, 10,… por turno y se **detenga** si encuentra un número par que no sea la suma de dos primos. Si una caja mágica pudiera decirte si este programa se detiene, ¿qué aprenderías?`,
              choices: [
                { t: "Si la conjetura de Goldbach es cierta, sin comprobar una infinidad de números", ok: true },
                { t: "Sólo si el programa tiene un error.", why: "El programa se detiene exactamente cuando existe un contraejemplo de Goldbach." },
                { t: "Nada, ya que el programa obviamente se ejecuta para siempre.", why: "Eso sólo es obvio si ya sabes que la conjetura de Goldbach es cierta, y nadie lo sabe." },
              ],
              explain: r`El programa se detiene **si y sólo si** la conjetura de Goldbach es falsa. Un oráculo vacilante resolvería Goldbach, la hipótesis de Riemann y muchos otros problemas abiertos que pueden formularse como búsquedas. Ésa es una señal de lo poderoso (e imposible) que sería un decisor vacilante.`,
            },
          ],
          recap: [
            "El problema de la detención pregunta si un programa se detendrá alguna vez.",
            "Turing demostró (1936) que ningún programa puede resolverlo para todos los programas.",
            "Muchas preguntas sobre el comportamiento del programa son indecidibles en general.",
          ],
        },
        {
          id: 'beaver',
          title: "Castores ocupados",
          summary: "La función de más rápido crecimiento",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "Una competencia",
              body: r`En 1962, Tibor Radó planteó un juego. Entre todas las máquinas de Turing con estados $n$ (más parada), que utilizan los símbolos 0 y 1 en una cinta de todos 0, ¿qué máquina funciona **más tiempo antes de detenerse**? Las máquinas que nunca se detienen quedan descalificadas. El ganador es el **castor ocupado** del estado $n$. Aquí está el campeón con 2 estados.`,
              widget: {
                kind: 'turing', rules: BB2, tape: '', head: 0, start: 'A', halt: ['H'], blank: '0', speed: 700, cells: 9,
                readout: (m) => `paso **${m.steps}** · los de la cinta: **${[...m.tape.values()].filter((v) => v === '1').length}**${m.state === 'H' ? " · detenido" : ''}`,
              },
              after: r`Ejecútelo hasta el final y observe cómo se mueve hacia adelante y hacia atrás, depositando 1s.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto tiempo?",
              prompt: r`¿Cuántos pasos da el castor de 2 estados antes de detenerse?`,
              unit: "pasos",
              answer: 6,
              wrong: [{ v: 4, why: "Deja cuatro 1 en la cinta, pero requiere más pasos que eso. Cuenta los pasos." }],
              explain: r`Se detiene después de **6 pasos**, dejando cuatro unos. Ninguna máquina de 2 estados funciona más tiempo y se detiene.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tres estados",
              body: r`Con tres estados las máquinas se vuelven más inventivas. Éste escribe la mayor cantidad de 1 de cualquier máquina de 3 estados que se detenga. Ejecútelo y cuente.`,
              widget: {
                kind: 'turing', rules: BB3, tape: '', head: 0, start: 'A', halt: ['H'], blank: '0', speed: 450, cells: 11,
                readout: (m) => `paso **${m.steps}** · los de la cinta: **${[...m.tape.values()].filter((v) => v === '1').length}**${m.state === 'H' ? " · detenido" : ''}`,
              },
              after: r`Se detiene después de 14 pasos con **seis** unos, el récord para 3 estados. (Una máquina diferente de 3 estados tiene el récord de tiempo de ejecución: 21 pasos). Observa el estado B: salta un 0 sin escribir, que es como la máquina deja espacio para regresar.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos concursantes?",
              prompt: r`Cada regla de una máquina de estados $n$ elige un símbolo para escribir (2 opciones), una dirección (2 opciones) y un estado siguiente (estados $n$ o detener: opciones $n + 1$). Hay reglas $2n$ (cada estado, lectura 0 o 1). ¿Cuántas máquinas diferentes de 2 estados hay?`,
              answer: 20736,
              wrong: [{ v: 1728, why: r`Cada máquina de 2 estados tiene reglas $2 \times 2 = 4$, no 3.` }, { v: 48, why: r`Ese es $12 \times 4$. Las opciones se multiplican: $12^4$.` }],
              hint: r`Cada regla tiene opciones $2 \times 2 \times 3 = 12$ y hay 4 reglas.`,
              explain: r`$12^4 = 20{,}736$. Para 5 estados es $24^{10} \approx 6 \times 10^{13}$, razón por la cual la prueba de 2024 tuvo que agrupar las máquinas de manera inteligente en lugar de ejecutar cada una de ellas. La parte difícil es demostrar que una máquina que no se detiene **nunca** se detiene.`,
            },
            {
              type: 'explain',
              title: "Inimaginablemente grande",
              body: r`El número récord de pasos crece explosivamente:

| Estados | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| La mayoría de los pasos | 1 | 6 | 21 | 107 | 47,176,870 |

El valor de los 5 estados no se confirmó hasta 2024, mediante una colaboración en línea (el Busy Beaver Challenge) que clasificó millones de máquinas, respaldada por una prueba verificada por computadora. En 6 estados, se sabe que el campeón corre por más de una torre de quince 10s apilados como exponentes.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué no podemos calcularlo?",
              prompt: r`Supongamos que tiene un programa que calcula el recuento de pasos del castor ocupado $S(n)$ para cualquier $n$. ¿Por qué resolvería eso el problema de la detención (para máquinas iniciadas en una cinta en blanco)?`,
              choices: [
                { t: "Ejecute cualquier máquina de n estados durante S(n) pasos: si no se ha detenido para entonces, nunca lo hará", ok: true },
                { t: "No lo haría: los dos problemas no están relacionados", why: "Conocer S(n) da una fecha límite. Cualquier máquina de n estados que siga funcionando debe funcionar para siempre." },
                { t: "Porque S(n) es siempre par", why: "No es (S(3) = 21). La conexión es que S(n) es una fecha límite para detenerse." },
              ],
              explain: r`Dado que el problema de la detención es indecidible, $S(n)$ no puede ser computable. De hecho, crece más rápido que **cualquier** función computable. Es un número concreto para cada $n$, pero más allá de valores pequeños ningún algoritmo puede encontrarlo.`,
            },
          ],
          recap: [
            "El castor ocupado de n estados es la máquina de n estados detenida de mayor duración.",
            "Registros de pasos: 1, 6, 21, 107, 47,176,870 (probado en 2024).",
            "La función de castor ocupado no es computable: crece más rápido que cualquier función computable.",
          ],
        },
      ],
    },
    {
      title: "Máquinas más débiles, rompecabezas más difíciles",
      summary: "Autómatas finitos y dominós indecidibles.",
      lessons: [
        {
          id: 'automata',
          title: "Autómatas de memoria finita",
          summary: "Autómatas finitos",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Una máquina de Turing sin cinta",
              body: r`Quite la capacidad de escritura de la cinta y haga que la cabeza se mueva solo hacia la derecha. Lo que queda es un **autómata finito**: un puñado de estados y flechas que indican a qué estado ir después de leer cada símbolo. Cuando se agota la entrada, la máquina **acepta** si está en un estado de aceptación especial.

Los autómatas finitos están en todas partes: en las máquinas expendedoras, en los semáforos, en el cuadro de búsqueda que encuentra una palabra en un documento y en los circuitos que verifican los datos de la red.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Divisible por tres?",
              body: r`Este autómata lee un número binario de izquierda a derecha, comenzando en el estado R0 (flechas azules para 0, coral para 1). Elige un número y recorra sus dígitos. Acepta si termina en el doble círculo, R0.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.9, xmax: 2.6, ymin: -1.9, ymax: 2.4, grid: false, axes: false, maxWidth: 440,
                params: {
                  n: { min: 1, max: 63, step: 1, value: 21, label: "numero", color: 'violet', format: (v) => `${v} = ${bin(v)}₂` },
                  k: { min: 0, max: 6, step: 1, value: 0, label: "dígitos leídos", color: 'amber' },
                },
                extra: (ctx) => dfaDraw(ctx, DFA3, dfaRun(DFA3, ctx.p.n, ctx.p.k)),
                readout: (p) => { const L = bin(p.n).length, k = Math.min(p.k, L), st = dfaRun(DFA3, p.n, k); return `Leer ${digitsShown(p.n, k)} → estado **R${st}**` + (k === L ? (st === 0 ? `: aceptado, y ${p.n} = 3 × ${p.n / 3} ✓` : `: rechazado (${p.n} deja el resto ${p.n % 3})`) : ''); },
              },
              after: r`El estado es el **resto** de los dígitos leídos hasta el momento cuando se divide por 3. La lectura de un dígito duplica el número hasta el momento y suma el dígito, por lo que el resto $r$ se convierte en $2r + \text{dígito}$, mod reducido 3. Tres estados son toda la memoria que necesita, sin importar la longitud del número.`,
            },
            {
              type: 'numeric',
              title: "Sigue las flechas",
              prompt: r`Alimente al autómata con el número binario $1011$. ¿En qué estado termina? (Ingrese 0, 1 o 2.)`,
              hint: r`El estado es el resto de dividir por 3 los dígitos leídos hasta ahora. $1011$ en binario es $8 + 2 + 1 = 11$.`,
              lhs: 'R',
              answer: 2,
              wrong: [{ v: 0, why: r`$1011_2 = 11$, que no es múltiplo de 3.` }, { v: 1, why: r`Seguimiento: R0 → R1 → R2 → R2 → R2. O: $11 = 3 \times 3 + 2$.` }],
              explain: r`R0 →(1) R1 →(0) R2 →(1) R2 →(1) R2. Comprueba: $1011_2 = 11 = 3 \times 3 + 2$, resto 2, por lo que se rechaza.`,
            },
            {
              type: 'interactive',
              title: "Constrúyelo tú mismo",
              body: r`Las flechas que salen de R0 están hechas, pero las flechas de R1 y R2 están revueltas. Establece dónde apunta cada uno para que el autómata acepte **exactamente** los múltiplos de 3. Se verifica en cada número del 1 al 63.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.9, xmax: 2.6, ymin: -1.9, ymax: 2.4, grid: false, axes: false, maxWidth: 440,
                params: Object.fromEntries([['a', "R1 en 0", 1], ['b', "R1 en 1", 1], ['c', "R2 en 0", 2], ['d', "R2 en 1", 0]].map(([k, label, v]) => [k, { min: 0, max: 2, step: 1, value: v, label, color: k === 'a' || k === 'c' ? 'blue' : 'coral', format: (x) => `→ R${x}` }])),
                extra: (ctx) => dfaDraw(ctx, [[0, 1], [ctx.p.a, ctx.p.b], [ctx.p.c, ctx.p.d]], -1),
                readout: (p) => { const T = [[0, 1], [p.a, p.b], [p.c, p.d]]; const bad = []; for (let n = 1; n <= 63; n++) if ((dfaRun(T, n, 9) === 0) !== (n % 3 === 0)) bad.push(n); return bad.length ? `Incorrecto en los números ${bad.length}, p. **${bad[0]}** = ${bin(bad[0])}₂` : "Correcto en los 63 números ✓"; },
                goal: (p) => { const T = [[0, 1], [p.a, p.b], [p.c, p.d]]; for (let n = 1; n <= 63; n++) if ((dfaRun(T, n, 9) === 0) !== (n % 3 === 0)) return false; return true; },
                hint: "Estado Rr significa \"r restante hasta el momento\". La lectura del dígito d conduce al resto 2r + d, mod 3 reducido.",
                solution: { a: 2, b: 0, c: 1, d: 2 },
              },
              explain: r`Desde R1: la lectura 0 da $2 \cdot 1 + 0 = 2$, la lectura 1 da $3 \equiv 0$. Desde R2: la lectura 0 da $4 \equiv 1$, la lectura 1 da $5 \equiv 2$. El mismo truco construye un autómata para la divisibilidad por cualquier número $m$, con estados $m$.`,
            },
            {
              type: 'mcq',
              title: "Lo que no pueden hacer",
              prompt: r`¿Puede un autómata finito comprobar si una cadena de corchetes como $\texttt{(()(()))}$ está **equilibrada**?`,
              choices: [
                { t: "No: necesitaría contar un número ilimitado de corchetes abiertos, pero solo tiene un número finito de estados.", ok: true },
                { t: "Sí, con un estado para cada grupo.", why: "El número de estados se fija de antemano, pero las entradas pueden tener cualquier longitud." },
                { t: "Sí, pero sólo si se lee de derecha a izquierda.", why: "La dirección no ayuda. El problema es la cantidad fija de memoria." },
              ],
              explain: r`Digamos que el autómata tiene estados $k$. Aliméntelo $k + 1$ con diferentes números de corchetes abiertos: según el **principio de casillero**, dos conteos diferentes $i \ne j$ aterrizan en el mismo estado. A partir de entonces no puede distinguirlos, por lo que trata a $\texttt{(}^i\texttt{)}^i$ y $\texttt{(}^j\texttt{)}^i$ por igual, aceptando uno incorrecto o rechazando uno correcto. Para comprobar los corchetes se necesita una **pila**, por lo que los analizadores de lenguajes de programación utilizan máquinas más potentes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Múltiplos de cuatro",
              prompt: r`¿Cuál es el número **más pequeño** de estados que un autómata finito necesita para aceptar exactamente los números binarios divisibles por 4 (leyendo de izquierda a derecha)?`,
              unit: "estados",
              answer: 3,
              wrong: [{ v: 4, why: "Cuatro restos funcionan, pero los restos 1 y 3 se comportan de manera idéntica a partir de ese momento: después de cualquier dígito adicional conducen al mismo estado. Fusionarlos." }, { v: 2, why: "Dos estados pueden rastrear solo el último dígito. La divisibilidad por 4 depende de los dos últimos." }],
              hint: "Un número binario es divisible por 4 cuando termina en 00. ¿Qué necesitas recordar sobre los dígitos leídos hasta ahora?",
              explain: r`Sólo necesita recordar los dos últimos dígitos, y sólo importan tres situaciones: "termina en 00" (aceptar), "termina en 10" (un 0 más lo haría divisible) y "termina en 1" (necesita dos 0 más). Entonces **3 estados**. Los restos 1 y 3 se fusionan, ya que al duplicar cualquiera de ellos se obtiene 2 mod 4.`,
            },
          ],
          recap: [
            "Un autómata finito lee la entrada una vez, de izquierda a derecha, con un número fijo de estados.",
            "Los restos forman buenos estados: la divisibilidad por m necesita m estados (o menos).",
            "La memoria finita no puede contar sin límite, por lo que los soportes equilibrados están fuera de nuestro alcance.",
          ],
        },
        {
          id: 'dominoes',
          title: "Dominó indecidible",
          summary: "El problema de la correspondencia postal",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Un rompecabezas sin algoritmo",
              body: r`En 1946, Emil Post inventó un rompecabezas. Te dan algunos tipos de dominó, cada uno con una cuerda arriba y otra abajo. Usando tantas copias de cada uno como quieras, en cualquier orden, alinéalas de modo que la **fila superior se lea exactamente igual que la fila inferior**.

Suena como un juego de niños, pero Post demostró que es **indecidible**: ningún algoritmo puede observar un conjunto arbitrario de fichas de dominó y decir siempre si existe una coincidencia.`,
            },
            {
              type: 'interactive',
              title: "Hacer una combinación",
              body: r`Haz clic en las fichas de dominó para agregarlas a la fila. Las letras sombreadas en verde azulado están de acuerdo; una letra roja significa que las filas ya no están de acuerdo. Encuentra una secuencia en la que ambas filas lean lo mismo.`,
              widget: {
                kind: 'pcp', dominoes: [['b', 'ca'], ['a', 'ab'], ['ca', 'a'], ['abc', 'c']], solution: [1, 0, 2, 1, 3],
                hint: "La primera ficha de dominó debe comenzar con la misma letra arriba y abajo. Sólo una ficha de dominó hace eso.",
              },
              explain: r`Las fichas de dominó 2, 1, 3, 2, 4 deletrean $\texttt{abcaaabc}$ en ambas filas. Fíjate en la estrategia: cada ficha de dominó tiene que reparar el saliente dejado por la anterior, por lo que tus elecciones son forzadas la mayor parte del tiempo.`,
            },
            {
              type: 'interactive',
              title: "Un conjunto más duro",
              body: r`Aquí hay otro conjunto. Esta vez la fila inferior tiende a correr hacia adelante y tienes que alcanzar la fila superior.`,
              widget: {
                kind: 'pcp', dominoes: [['a', 'baa'], ['ab', 'aa'], ['bba', 'bb']], solution: [2, 1, 2, 0],
                hint: "Domino 1 comienza con a arriba pero b abajo, por lo que no puede ir primero. Intenta comenzar con dominó 3.",
              },
              explain: r`Las fichas de dominó 3, 2, 3, 1 dan $\texttt{bbaabbbaa}$ en ambas filas. Eran cortos, pero las longitudes pueden explotar: el conjunto de aspecto inocente $\tfrac{\texttt{a}}{\texttt{b}}, \tfrac{\texttt{b}}{\texttt{ab}}, \tfrac{\texttt{abb}}{\texttt{a}}$ tiene una combinación, pero el más corto usa **30 fichas de dominó**.`,
            },
            {
              type: 'mcq',
              title: "Detectar un callejón sin salida",
              prompt: r`¿Por qué el conjunto $\tfrac{\texttt{ab}}{\texttt{a}}, \tfrac{\texttt{ba}}{\texttt{b}}, \tfrac{\texttt{aab}}{\texttt{aa}}$ **no** coincide en absoluto?`,
              choices: [
                { t: "Cada cadena superior es más larga que la inferior, por lo que la fila superior siempre es más larga", ok: true },
                { t: "No existe ningún dominó cuya parte superior e inferior comiencen con la misma letra.", why: "Los tres sí: ab/a, ba/b y aab/aa comienzan con letras coincidentes." },
                { t: "Sólo hay tres fichas de dominó.", why: "Los dos acertijos que resolviste tenían tres o cuatro fichas de dominó." },
              ],
              explain: r`Cada dominó agrega una letra más en la parte superior que en la inferior, por lo que después del dominó $k$, la parte superior tiene $k$ letras más largas: nunca pueden ser iguales. Argumentos simples como este descartan muchos conjuntos, pero el teorema de Post dice que ninguna colección de trucos puede manejar **todos** los conjuntos.`,
            },
            {
              type: 'explain',
              title: "Dominó que calcula",
              body: r`¿Por qué es indecidible? Dada cualquier máquina de Turing, se pueden diseñar fichas de dominó que escriban el recorrido de la máquina, una configuración (cinta, posición del cabezal y estado) tras otra. La fila inferior siempre corre una configuración **por delante** de la superior, y las fichas de dominó están diseñadas para que la superior pueda alcanzarla solo una vez que la máquina llega a su estado detenido.

Entonces las fichas de dominó coinciden **exactamente cuando la máquina se detiene**. Por tanto, un algoritmo de resolución de dominó resolvería el problema de la detención, lo cual es imposible. Esta técnica, que convierte un problema en otro, se llama **reducción**, y así es como se demuestra que la mayoría de los problemas son indecidibles.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¡Solo busca!",
              prompt: r`Una computadora prueba cada secuencia de 1 dominó, luego cada secuencia de 2, luego 3, y así sucesivamente. ¿Qué sale mal?`,
              choices: [
                { t: "Si existe una coincidencia, la encontrará, pero si no existe ninguna, la busca para siempre y nunca sabe cuándo darse por vencido.", ok: true },
                { t: "Podría perderse un partido", why: "Probar cada secuencia en orden de longitud garantiza llegar a cualquier coincidencia eventualmente." },
                { t: "Nada: eso soluciona el problema", why: "Sólo responde \"sí\". Para conjuntos sin coincidencias, nunca produce una respuesta." },
              ],
              explain: r`La búsqueda confirma cada "sí" pero nunca puede confirmar un "no". Problemas como este se denominan **semidecidibles**, y el problema de la detención también lo es: simplemente ejecute el programa y espere. La indecidibilidad significa que ningún programa puede saber nunca, en general, cuándo dejar de esperar.`,
            },
          ],
          recap: [
            "El problema de la correspondencia del Post: alinear las fichas de dominó de manera que coincidan la parte superior y la inferior.",
            "Es indecidible: el dominó puede simular cualquier máquina de Turing.",
            "La búsqueda encuentra todas las coincidencias que existen, pero nunca puede probar que no exista ninguna.",
          ],
        },
      ],
    },
  ],
};
