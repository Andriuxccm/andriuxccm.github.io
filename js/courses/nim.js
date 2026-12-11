const r = String.raw;
const START = [3, 4, 5];
const bin = (n) => n.toString(2).padStart(3, '0');

// minimax: Max picks a branch, then Min picks a leaf
const TREE = [[3, 12], [2, 8], [14, 1]];
// Wythoff's game: losing positions (⌊kφ⌋, ⌊kφ⌋ + k) and their mirror images
const PHI = (1 + Math.sqrt(5)) / 2;
const WYTHOFF_L = new Set();
for (let k = 0; k < 12; k++) { const a = Math.floor(k * PHI), b = a + k; WYTHOFF_L.add(`${a},${b}`); WYTHOFF_L.add(`${b},${a}`); }
const Q0 = [9, 6];
const legalQueen = (x, y) => (x < Q0[0] && y === Q0[1]) || (x === Q0[0] && y < Q0[1]) || (Q0[0] - x === Q0[1] - y && x < Q0[0]);

export default {
  id: 'nim',
  subject: 'math',
  title: "El nim y los juegos de estrategia",
  level: "Intermedio",
  cover: 'nim',
  tagline: "Posiciones ganadoras y perdedoras, el truco XOR, robo de estrategia, minimax y un juego de proporción áurea.",
  description: r`Algunos juegos se pueden resolver completamente con matemáticas. Aprenda a clasificar las posiciones ganadoras y perdedoras, venza a cualquiera en Nim usando aritmética binaria, vea cómo un argumento inteligente demuestra que el primer jugador gana sin decir cómo, descubra que cada uno de esos juegos es secretamente Nim, busque árboles de juegos con minimax y encuentre la proporción áurea escondida en el juego de Wythoff.`,
  prereq: "Sistema binario e información",
  chapters: [
    {
      title: "Juegos de resolución",
      summary: "Posiciones ganadoras y Nim.",
      lessons: [
        {
          id: 'positions',
          title: "Posiciones ganadoras y perdedoras",
          summary: "Trabajar hacia atrás desde el final.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Dos tipos de posición",
              body: r`Considera juegos con dos jugadores, sin suerte y sin información oculta, donde ambos jugadores tienen los mismos movimientos y **quien haga el último movimiento gana**. Cada posición es de dos tipos:
- una **posición perdedora** (L): quien debe moverse desde aquí pierde, si el oponente juega bien;
- una **posición ganadora** (W): el jugador que se mueve puede ganar.

Las reglas para diferenciarlos:
- Una posición es **W** si **algún** movimiento conduce a una posición L.
- Una posición es **L** si **cada** movimiento conduce a una posición W (incluido no tener ningún movimiento).`,
            },
            {
              type: 'numeric',
              title: "Toma uno o dos",
              prompt: r`Hay un montón de monedas y en cada turno un jugador toma 1 o 2. Si toma la última moneda, gana. 0 monedas es L (sin movimiento). Trabajando hacia arriba: 1 y 2 son W (toma todo), 3 es L (ambos movimientos dejan una posición W). ¿Cuál es la siguiente posición L después de 3?`,
              unit: "monedas",
              answer: 6,
              wrong: [{ v: 4, why: "Del 4 puedes tomar 1 y dejar 3, una posición L, por lo que 4 es W." }, { v: 5, why: "Del 5 puedes tomar 2 y dejar 3, una posición L, por lo que 5 es W." }],
              explain: r`4 y 5 son W (mover a 3), y desde 6 cada movimiento lleva a 5 o 4, ambos W, por lo que 6 es **L**. Las posiciones perdedoras son múltiplos de 3. Si la pila no es múltiplo de 3, toma lo suficiente para convertirla en uno y ganarás.`,
            },
            {
              type: 'mcq',
              title: "¿Quién debería ir primero?",
              prompt: r`En el mismo juego (toma 1 o 2), la pila comienza con 20 monedas. ¿Deberías elegir ir primero o segundo?`,
              cols: 2,
              choices: [
                { t: "Primero, tomando 2 monedas.", ok: true },
                { t: "segundo", why: "20 no es múltiplo de 3, por lo que es una posición ganadora para que el jugador se mueva." },
              ],
              explain: r`20 es una posición W: toma 2 para dejar 18, un múltiplo de 3. Luego, lo que sea que tome tu oponente (1 o 2), tomas el resto de un grupo de 3, manteniendo la pila en un múltiplo de 3 hasta que tomes la última moneda.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Veintiuno",
              prompt: r`Una pila tiene 21 fichas. Los jugadores toman 1, 2 o 3 por turno, y quien tome la última ficha gana. Es tu decisión: ¿cuántos deberías tomar?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 11, ymin: -0.6, ymax: 2.4, grid: false, axes: false, height: 150,
                params: { t: { min: 1, max: 3, step: 1, value: 3, label: "llevar", color: 'coral' } },
                extra: ({ plot, p, s }) => Array.from({ length: 21 }, (_, i) => {
                  const x = 0.5 + (i % 11), y = i < 11 ? 1.6 : 0.4;
                  return s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 13, class: i >= 21 - p.t ? 'fl-card' : 'fl-blue', stroke: i >= 21 - p.t ? 'var(--line-2)' : 'var(--card)', 'stroke-width': 2, 'stroke-dasharray': i >= 21 - p.t ? '4 4' : null });
                }),
                readout: (p) => `tomar ${p.t}: deja **${21 - p.t}** contrarresta ${(21 - p.t) % 4 === 0 ? "(¡una posición perdedora para tu oponente!)" : ''}`,
                goal: (p) => (21 - p.t) % 4 === 0,
                hint: "Con movimientos del 1 al 3, las posiciones perdedoras son 0, 4, 8, 12,…",
                solution: { t: 1 },
              },
              explain: r`Toma **1**, dejando 20, un múltiplo de 4. Lo que sea que tome tu oponente ($k$), tú tomas $4 - k$, manteniendo la pila en un múltiplo de 4 hasta que tomes la última ficha. Este juego apareció en el programa de televisión *Survivor* como "21 banderas".`,
            },
            {
              type: 'mcq',
              title: "La regla general",
              prompt: r`Si cada movimiento requiere entre 1 y $k$ fichas, ¿qué tamaños de pila están perdiendo posiciones?`,
              choices: [
                { t: r`Múltiplos de $k + 1$`, ok: true },
                { t: r`Múltiplos de $k$`, why: r`Comprueba $k = 2$: las posiciones perdedoras son 0, 3, 6,…, múltiplos de 3.` },
                { t: "números impares", why: "Con k = 3, la pila de 4 pierde pero 5 gana." },
              ],
              explain: r`De un múltiplo de $k + 1$, cualquier movimiento de $j$ deja un no múltiplo, y el oponente responde con $k + 1 - j$ para restaurarlo.`,
            },
          ],
          recap: [
            "Las posiciones W tienen un movimiento a una posición L. Las posiciones L sólo conducen a posiciones W.",
            "Trabaja hacia atrás desde el final para clasificar posiciones.",
            "Ganar significa moverse siempre a una posición L.",
          ],
        },
        {
          id: 'nim',
          title: 'Nim',
          summary: "El secreto binario",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "El juego de Nim.",
              body: r`**Nim** tiene varios montones de contadores. En tu turno, toma **cualquier cantidad** de contadores (al menos uno) de **un** montón. Gana quien tome la última ficha.

En 1901, Charles Bouton encontró la solución completa. Escribe cada tamaño de montón en **binario** y agréguelos **sin llevar**: en cada columna, un número impar de unos da 1 y un número par da 0. Esta es la **nim-sum**, también conocida como XOR, escrita $\oplus$.

::: key
Una posición está **perdiendo** para que el jugador se mueva exactamente cuando su nim-sum es **0**.
:::`,
            },
            {
              type: 'numeric',
              title: "Calcular una nim-sum",
              prompt: r`Montones de 3, 4 y 5: en binario, $011$, $100$ y $101$. ¿Qué es $3 \oplus 4 \oplus 5$, en decimal?`,
              answer: 2,
              wrong: [{ v: 12, why: "Esa es la suma ordinaria. Nim-sum agrega cada columna binaria sin llevar." }, { v: 0, why: r`Marca cada columna: la columna de los 4 tiene dos 1 (0), la columna de los 2 tiene un 1 (1) y la columna de los 1 tiene dos 1 (0). Entonces $010_2$.` }],
              explain: r`Columna por columna: 4s: $0 + 1 + 1$, par, entonces 0. 2s: $1 + 0 + 0$, impar, entonces 1. 1s: $1 + 0 + 1$, par, entonces 0. La suma nim es $010_2 = 2$. No es 0, por lo que el jugador que mueva puede ganar.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Haz el movimiento ganador",
              prompt: r`Es tu movimiento con los montones 3, 4, 5. Reduce **un** montón para que el nim-sum se convierta en **0**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: -0.8, ymax: 5.6, grid: false, axes: false, height: 340,
                params: Object.fromEntries(START.map((n, i) => [`h${i}`, { min: 0, max: n, step: 1, value: n, label: `montón ${i + 1}`, color: ['blue', 'coral', 'teal'][i], format: (v) => `${v}` }])),
                extra: ({ plot, p, s }) => START.flatMap((n, i) => {
                  const cx = 1 + i * 2, els = [];
                  for (let k = 0; k < n; k++) els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(0.45 + k), r: 15, class: k < p[`h${i}`] ? `fl-${['blue', 'coral', 'teal'][i]}` : 'fl-card', stroke: k < p[`h${i}`] ? 'var(--card)' : 'var(--line-2)', 'stroke-width': 2, 'stroke-dasharray': k < p[`h${i}`] ? null : '4 4' }));
                  els.push(s('text', { x: plot.X(cx), y: plot.Y(-0.45), 'text-anchor': 'middle', style: 'font-family:var(--font-mono);font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px));font-weight:600', text: bin(p[`h${i}`]) }));
                  return els;
                }),
                readout: (p) => {
                  const x = p.h0 ^ p.h1 ^ p.h2;
                  const changed = START.filter((n, i) => p[`h${i}`] !== n).length;
                  return `nim-suma = ${bin(p.h0)} ⊕ ${bin(p.h1)} ⊕ ${bin(p.h2)} = **${bin(x)}** (${x})${changed > 1 ? " · ¡Solo puedes tomar de un montón!" : ''}`;
                },
                goal: (p) => (p.h0 ^ p.h1 ^ p.h2) === 0 && START.filter((n, i) => p[`h${i}`] !== n).length === 1,
                hint: "El nim-sum es 010. ¿Qué montón puede perder su bit 2 (o invertir bits para cancelarlo) al hacerse más pequeño?",
                solution: { h0: 1 },
              },
              explain: r`Reducir el montón de 3 a **1**: $1 \oplus 4 \oplus 5 = 001 \oplus 100 \oplus 101 = 000$ ✓. Cualquier cosa que haga tu oponente a continuación romperá el cero y siempre podrás restaurarlo. Finalmente tomas el último contador.`,
            },
            {
              type: 'numeric',
              title: "¿Ganar o perder?",
              prompt: r`Montones de 7, 5 y 3. ¿Cuál es el nim-sum? (Si es 0, el jugador que mueve pierde).`,
              answer: 1,
              wrong: [{ v: 15, why: "Esa es la suma ordinaria. XOR los dígitos binarios: 111 ⊕ 101 ⊕ 011." }, { v: 0, why: "Revisa la columna de los 1: 1 + 1 + 1 es impar." }],
              explain: r`$111 \oplus 101 \oplus 011 = 001$: nim-sum 1, una posición ganadora. Un movimiento ganador: reducir 7 a 6, haciendo $110 \oplus 101 \oplus 011 = 000$.`,
            },
            {
              type: 'mcq',
              title: 'Misère Nim',
              prompt: r`En **misère** Nim, quien tome la última ficha **pierde**. ¿Cómo cambia la estrategia ganadora?`,
              choices: [
                { t: "Juega a Nim normal hasta que tu movimiento deje solo montones de tamaño 1; luego deja un numero impar de ellos", ok: true },
                { t: "Haz exactamente lo contrario que Nim normal durante todo el juego.", why: "Sorprendentemente, la estrategia normal funciona hasta el final." },
                { t: "No hay estrategia para la misère Nim", why: "Lo hay, y es casi igual que el Nim normal." },
              ],
              explain: r`Casi todo el juego es idéntico. Solo cuando cada montón esté a punto de ser de tamaño 1 o 0, cambias: deja un número **impar** de contadores individuales, para que tu oponente tome el último. Charles Bouton incluyó este giro en su artículo de 1901 que resolvió por primera vez a Nim.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Por que funciona",
              prompt: r`¿Por qué un jugador que se enfrenta a nim-sum 0 nunca puede moverse a otra posición de nim-sum-0?`,
              choices: [
                { t: "Cambiar un montón cambia al menos uno de sus dígitos binarios, lo que hace que el recuento de esa columna sea impar", ok: true },
                { t: "Porque los montones sólo pueden encogerse", why: "La reducción es importante, pero la clave es que cualquier cambio en un montón cambia la paridad de al menos una columna." },
                { t: "Puede, si toman suficientes contadores.", why: "Cambiar un único montón siempre invierte al menos un bit, por lo que el nim-sum no puede permanecer en 0." },
              ],
              explain: r`Con nim-sum 0, cada columna tiene un número par de unos. Un movimiento cambia solo un montón, por lo que invierte al menos un bit en ese montón, haciendo que alguna columna sea extraña: el nim-sum se vuelve distinto de cero. Y desde cualquier nim-sum distinto de cero siempre hay un movimiento de regreso a 0. Entonces, las posiciones cero son exactamente las posiciones L.`,
            },
          ],
          recap: [
            "Nim-sum: suma los tamaños del montón en binario sin llevar (XOR).",
            "Nim-sum 0 significa una posición perdedora para que el jugador se mueva.",
            "Estrategia ganadora: pasar siempre a nim-sum 0.",
          ],
        },
      ],
    },
    {
      title: "Argumentos inteligentes",
      summary: "Robo de estrategias y números de Grundy.",
      lessons: [
        {
          id: 'stealing',
          title: "Robo de estrategia",
          summary: "Demostrar una victoria sin encontrarla",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Morder",
              body: r`**Chomp** se juega en una barra de chocolate rectangular cuyo cuadrado inferior izquierdo está envenenado. Los jugadores se turnan para elegir un cuadrado y comérselo junto con todos los cuadrados que están encima y a su derecha. Quien se vea obligado a comerse el cuadrado envenenado pierde.

Para la mayoría de los tamaños de barras, nadie conoce una estrategia ganadora. Sin embargo, podemos **probar** que el primer jugador siempre tiene uno.`,
            },
            {
              type: 'mcq',
              title: "El argumento",
              prompt: r`Supongamos que el **segundo** jugador tuviera una estrategia ganadora. El primer jugador se come sólo el cuadrado superior derecho. ¿Por qué esto conduce a una contradicción?`,
              choices: [
                { t: "Cualquiera que sea la respuesta ganadora que dé el segundo jugador, el primer jugador podría haber hecho ese movimiento desde el principio.", ok: true },
                { t: "Comer el cuadrado superior derecho siempre gana", why: "¡Puede que no! El argumento no dice qué gana, sólo que algo gana." },
                { t: "Chomp siempre termina en empate", why: "No se puede morder: alguien eventualmente come el veneno." },
              ],
              explain: r`La respuesta ganadora del segundo jugador de "comerse el cuadrado superior derecho" deja cierta posición $P$. Pero esa respuesta devora el cuadrado superior derecho de todos modos (cada movimiento lo hace), por lo que el primer jugador podría haberse movido directamente a $P$ en el turno uno y **robar** la estrategia ganadora. Eso contradice la suposición, por lo que el primer jugador debe ser el que pueda ganar. El argumento demuestra que existe una victoria sin revelarla.`,
            },
            {
              type: 'mcq',
              title: "Mordisco cuadrado",
              prompt: r`En una barra de Chomp **cuadrada** (digamos 6 × 6), hay un primer movimiento ganador conocido. ¿Qué es?`,
              choices: [
                { t: "Come el cuadrado en diagonal al lado del veneno, dejando una forma de L con dos brazos iguales; luego copia cada movimiento del oponente en el otro brazo", ok: true },
                { t: "Cómete el cuadrado superior derecho", why: "El robo de estrategias dice que algo gana, pero este movimiento específico no es conocido." },
                { t: "Come una fila entera", why: "Eso deja un rectángulo, cuya estrategia se desconoce en general." },
              ],
              explain: r`Después de comerse el cuadrado en (2, 2), solo quedan la fila inferior y la columna izquierda, de igual longitud. Lo que el oponente come de un brazo, tú comes la misma cantidad del otro. Al final deberán tomar el veneno. Estrategias de simetría como esta surgen en muchos juegos.`,
            },
            {
              type: 'numeric',
              title: "Un mordisco de una fila",
              prompt: r`Muerde una sola fila de 10 cuadrados, con el cuadrado envenenado en el extremo izquierdo: los jugadores toman cualquier cuadrado y todo lo que esté a su derecha; Quien deba tomar la casilla envenenada pierde. ¿Cuántas casillas debe ocupar el primer jugador en el primer movimiento?`,
              unit: "cuadrados",
              answer: 9,
              explain: r`Toma los 9 cuadrados seguros a la vez, dejando solo el envenenado: el oponente debe comérselo. En rectángulos más grandes, el argumento del robo de estrategia demuestra que el primer jugador siempre puede ganar, sin decirle a nadie cómo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Dónde están los bocados ganadores?",
              body: r`El robo de estrategias demuestra que el primer jugador siempre puede ganar el Chomp rectangular, pero no **cómo**. Un ordenador puede buscar en tableros pequeños: los cuadrados verdes son los primeros bocados ganadores (el cuadrado envenenado está abajo a la izquierda). Prueba diferentes tamaños.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 7, ymin: 0, ymax: 4.6, grid: false, axes: false, maxWidth: 460,
                params: { r: { min: 2, max: 4, step: 1, value: 2, label: "filas", color: 'blue' }, c: { min: 2, max: 7, step: 1, value: 4, label: "columnas", color: 'blue' } },
                extra: ({ plot, p, s }) => { const memo = new Map(); const win = (st) => { const key = st.join(','); if (memo.has(key)) return memo.get(key); let w = false; for (let r = 0; r < st.length && !w; r++) for (let c = 0; c < st[r] && !w; c++) { if (r === 0 && c === 0) continue; const nx = st.map((L, i) => (i >= r ? Math.min(L, c) : L)); if (!win(nx)) w = true; } memo.set(key, w); return w; }; const start = Array(p.r).fill(p.c), out = []; for (let r = 0; r < p.r; r++) for (let c = 0; c < p.c; c++) { let cls = 'fl-amber-soft'; if (r === 0 && c === 0) cls = 'fl-coral'; else if (!win(start.map((L, i) => (i >= r ? Math.min(L, c) : L)))) cls = 'fl-teal'; out.push(s('rect', { x: plot.X(c + 0.06), y: plot.Y(r + 0.94), width: plot.X(0.88) - plot.X(0), height: plot.Y(0) - plot.Y(0.88), rx: 6, class: cls, stroke: 'var(--line-2)' })); } return out; },
                readout: (p) => { const memo = new Map(); const win = (st) => { const key = st.join(','); if (memo.has(key)) return memo.get(key); let w = false; for (let r = 0; r < st.length && !w; r++) for (let c = 0; c < st[r] && !w; c++) { if (r === 0 && c === 0) continue; const nx = st.map((L, i) => (i >= r ? Math.min(L, c) : L)); if (!win(nx)) w = true; } memo.set(key, w); return w; }; const start = Array(p.r).fill(p.c); let n = 0; for (let r = 0; r < p.r; r++) for (let c = 0; c < p.c; c++) if ((r || c) && !win(start.map((L, i) => (i >= r ? Math.min(L, c) : L)))) n++; return `Tablero ${p.r} × ${p.c}: **${n} gana el primer bocado${n === 1 ? '' : 's'}** (verde)`; },
              },
              after: r`Siempre hay al menos un cuadrado verde, exactamente como promete el robo de estrategia; para un tablero cuadrado es la mordida la que deja forma de L. Pero en la mayoría de los foros nadie conoce una regla sencilla para encontrarlo: la prueba muestra que existe una ganancia sin decir dónde está.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El juego del maleficio",
              prompt: r`En Hex, los jugadores se turnan para colocar piedras en un tablero de hexágonos en forma de diamante, cada uno tratando de conectar sus dos lados. Un empate es imposible y una piedra extra nunca viene mal. ¿Qué muestra el robo de estrategias?`,
              choices: [
                { t: "El primer jugador tiene una estrategia ganadora.", ok: true },
                { t: "El segundo jugador gana", why: "Si el segundo jugador tuviera una estrategia ganadora, el primer jugador podría robarla usando una piedra extra, lo que nunca está de más." },
                { t: "El juego es un empate con juego perfecto.", why: "El maleficio nunca puede terminar en empate: alguien siempre conecta." },
              ],
              explain: r`John Nash (famoso por la teoría de juegos) utilizó este argumento alrededor de 1949: el primer jugador coloca cualquier piedra, luego finge ser el segundo jugador y sigue la supuesta estrategia ganadora, y la piedra extra sólo puede ayudar. Entonces el primer jugador gana. Para tableros grandes, nadie sabe **cómo**. Para mantener las cosas justas, los juegos reales suelen utilizar una "regla de intercambio".`,
            },
          ],
          recap: [
            "El robo de estrategias demuestra que existe una estrategia ganadora sin encontrarla.",
            "El primer jugador gana Chomp y Hex con un juego perfecto.",
            "La prueba funciona porque un movimiento extra nunca viene mal.",
          ],
        },
        {
          id: 'grundy',
          title: "Todo es nim",
          summary: "El teorema de Sprague-Grundy",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Números de Grundy",
              body: r`En la década de 1930, Roland Sprague y Patrick Grundy demostraron de forma independiente algo notable: cada juego de este tipo (dos jugadores, los mismos movimientos para ambos, el último movimiento gana) se comporta exactamente como un **único montón de Nim** de cierto tamaño, su **número de Grundy**.

Para calcularlo: una posición sin movimientos tiene el número Grundy 0. De lo contrario, tome el **número no negativo más pequeño que no esté entre** los números Grundy de las posiciones a las que puede moverse (el "mex", valor mínimo excluido).

Una posición pierde exactamente cuando su número de Grundy es 0. Y una suma de varios juegos se resuelve tomando la suma de Nim (XOR bit a bit) de sus números de Grundy.`,
            },
            {
              type: 'numeric',
              title: "Toma uno o dos, otra vez",
              prompt: r`En "tomar 1 o 2 monedas", los números de Grundy van 0, 1, 2, 0, 1, 2,… para montones de 0, 1, 2, 3, 4, 5,… ¿Cuál es el número de Grundy de un montón de 7?`,
              answer: 1,
              wrong: [{ v: 0, why: r`El patrón se repite cada 3: 7 deja el resto 1 cuando se divide entre 3.` }, { v: 7, why: "En Nim, un montón de 7 tiene Grundy número 7, pero este juego sólo permite tomar 1 o 2." }],
              explain: r`Del 7 se puede llegar al 6 (Grundy 0) y al 5 (Grundy 2). El número más pequeño que no está en $\{0, 2\}$ es **1**. En general, el número de Grundy es $n \bmod 3$.`,
            },
            {
              type: 'numeric',
              title: "Calcular un mex",
              prompt: r`Desde alguna posición, las posiciones alcanzables tienen números de Grundy 0, 1 y 3. ¿Cuál es el número de Grundy de esta posición?`,
              answer: 2,
              wrong: [{ v: 4, why: "Mex es el número más pequeño **no** del conjunto, ni uno más que el más grande." }, { v: 0, why: "0 está en el conjunto." }],
              explain: r`El entero no negativo más pequeño que falta en $\{0, 1, 3\}$ es **2**. Entonces esta posición se comporta exactamente como un montón de Nim de 2.`,
            },
            {
              type: 'numeric',
              title: "Toma uno, tres o cuatro",
              prompt: r`En un juego en el que puedes tomar 1, 3 o 4 fichas, los números de Grundy para las pilas del 0 al 6 son 0, 1, 0, 1, 2, 3, 2. ¿Cuál es el número de Grundy de una pila de 7?`,
              answer: 0,
              wrong: [{ v: 1, why: "Del 7 se llega al 6, 4 y 3, con los números Grundy 2, 2 y 1. El mex de {1, 2} es 0." }],
              explain: r`Los movimientos del 7 llegan al 6, 4 y 3, con los números Grundy 2, 2, 1. El número más pequeño que falta es **0**, por lo que 7 es una posición perdedora. Luego, el patrón se repite con el período 7.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Patrones en números Grundy",
              body: r`Para un juego de resta (tome cualquier cantidad de un conjunto permitido), cada tamaño de montón obtiene un número de Grundy: el mex de los valores a los que puede moverse. Los montones con valor 0 (coral) están perdiendo para que el jugador los mueva. Elige una regla y busca patrones.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 30.5, ymin: 0, ymax: 4.5, grid: false, height: 240, axes: { xlabel: "tamaño del montón", ylabel: "número sucio", xticks: 5, yticks: 1, xAt: 0, yAt: -0.5 },
                params: { set: { min: 0, max: 3, step: 1, value: 1, label: "movimientos permitidos", color: 'violet', format: (v) => ["toma 1 o 2", "toma 1, 3 o 4", "toma 2 o 5", "toma 1, 2 o 4"][v] } },
                extra: ({ plot, p, s }) => { const S = [[1, 2], [1, 3, 4], [2, 5], [1, 2, 4]][p.set], g = []; for (let n = 0; n <= 30; n++) { const seen = new Set(S.filter((k) => k <= n).map((k) => g[n - k])); let m = 0; while (seen.has(m)) m++; g.push(m); } return g.map((v, n) => v === 0 ? s('circle', { cx: plot.X(n), cy: plot.Y(0.12), r: 5, class: 'fl-coral' }) : s('rect', { x: plot.X(n - 0.35), y: plot.Y(v), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(v), rx: 2, class: 'fl-violet' })); },
                readout: (p) => { const S = [[1, 2], [1, 3, 4], [2, 5], [1, 2, 4]][p.set], g = []; for (let n = 0; n <= 30; n++) { const seen = new Set(S.filter((k) => k <= n).map((k) => g[n - k])); let m = 0; while (seen.has(m)) m++; g.push(m); } return `Números Grundy: ${g.slice(0, 15).join(' ')}… · montones perdidos: **${g.map((v, n) => (v ? null : n)).filter((n) => n !== null).slice(0, 7).join(', ')}, …**`; },
              },
              after: r`Cada juego de resta con un conjunto de movimientos finito eventualmente repite sus números de Grundy en un ciclo: período 3 para "tomar 1 o 2", período 7 para "tomar 1, 3 o 4". Una vez que hayas identificado el ciclo, puedes reproducir perfectamente un montón de cualquier tamaño y, según el teorema de Sprague-Grundy, puedes combinar varios montones aplicando XOR a sus valores, exactamente como en Nim.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Jugar dos juegos a la vez",
              prompt: r`Juegas dos pilas de tomar 1 o 2 una al lado de la otra, con 7 y 4 monedas. En cada turno te mueves en **una** de las pilas. Tomar la última moneda en general gana. ¿Tú, el jugador que debe moverse, estás ganando?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: r`Números Grundy: $7 \bmod 3 = 1$, $4 \bmod 3 = 1$ y $1 \oplus 1 = 0$, por lo que es una posición perdedora.` },
              ],
              explain: r`Ambas pilas tienen Grundy número 1 y $1 \oplus 1 = 0$: una posición **perdedora** para que el jugador se mueva. Tu oponente puede imitarte, manteniendo iguales los dos números de Grundy. El teorema de Sprague-Grundy convierte juegos combinados complicados en aritmética de Nim simple.`,
            },
          ],
          recap: [
            "Cada juego imparcial equivale a un montón de Nim de tamaño igual a su número de Grundy.",
            "Número Grundy = mex de los números Grundy de las posiciones que puedes alcanzar.",
            "Para juegos combinados, tome la suma mínima de los números de Grundy.",
          ],
        },
      ],
    },
    {
      title: "Más juegos",
      summary: "Árboles de juego y una reina en una cuadrícula.",
      lessons: [
        {
          id: 'minimax',
          title: "Árboles de juego y Minimax",
          summary: "Asume que tu oponente es inteligente",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Mirando hacia adelante",
              body: r`Para juegos con puntuaciones (o ganar/empatar/perder), dibuja un **árbol de juego**: cada rama es un movimiento, cada hoja un resultado final. Un jugador (Max) quiere un resultado alto, el otro (Min) lo quiere bajo.

**Minimax**: trabajar desde las hojas. En los turnos de Min, toma el valor **más pequeño** a continuación; en los turnos de Max, el **más grande**. El valor en la cima es lo que Max puede garantizar contra un oponente perfecto.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige una sucursal",
              prompt: r`Eres Max (eligiendo en la parte superior). Después de su elección, Min elige una de las dos hojas debajo. Elige la sucursal que le garantice el resultado **más alto**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 6, grid: false, axes: false, height: 260,
                params: { k: { min: 0, max: 2, step: 1, value: 2, label: "tu sucursal", color: 'violet', format: (v) => ['left', 'middle', 'right'][v] } },
                extra: ({ plot, p, s }) => {
                  const els = [], root = [6, 5.2];
                  TREE.forEach((leaves, i) => {
                    const m = [2 + 4 * i, 3], chosen = i === p.k, mn = Math.min(...leaves);
                    els.push(s('line', { x1: plot.X(root[0]), y1: plot.Y(root[1]), x2: plot.X(m[0]), y2: plot.Y(m[1]), stroke: chosen ? 'var(--violet)' : 'var(--line-2)', 'stroke-width': chosen ? 5 : 3 }));
                    leaves.forEach((v, j) => {
                      const L = [m[0] - 1 + 2 * j, 0.8], minPick = chosen && v === mn;
                      els.push(s('line', { x1: plot.X(m[0]), y1: plot.Y(m[1]), x2: plot.X(L[0]), y2: plot.Y(L[1]), stroke: minPick ? 'var(--coral)' : 'var(--line-2)', 'stroke-width': minPick ? 5 : 3 }));
                      els.push(s('rect', { x: plot.X(L[0]) - 18, y: plot.Y(L[1]) - 16, width: 36, height: 32, rx: 6, class: minPick ? 'fl-coral' : 'fl-card', stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                      els.push(s('text', { x: plot.X(L[0]), y: plot.Y(L[1]) + 6, 'text-anchor': 'middle', style: 'font-weight:700;font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px))', text: String(v) }));
                    });
                    els.push(s('circle', { cx: plot.X(m[0]), cy: plot.Y(m[1]), r: 16, class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 2 }));
                    els.push(s('text', { x: plot.X(m[0]), y: plot.Y(m[1]) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "mín." }));
                  });
                  els.push(s('circle', { cx: plot.X(root[0]), cy: plot.Y(root[1]), r: 18, class: 'fl-violet-soft', stroke: 'var(--ink)', 'stroke-width': 2 }));
                  els.push(s('text', { x: plot.X(root[0]), y: plot.Y(root[1]) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "máx." }));
                  return els;
                },
                readout: (p) => `Tú eliges ${['left', 'middle', 'right'][p.k]}; Min responde con **${Math.min(...TREE[p.k])}**.`,
                goal: (p) => p.k === 0,
                hint: "Para cada rama, suponga que Min elige la peor hoja para usted.",
                solution: { k: 0 },
              },
              explain: r`Las respuestas de Min dan 3, 2 y 1, por lo que la rama izquierda garantiza **3**. La rama derecha es tentadora (¡contiene 14!), pero un Min inteligente responde con 1. Minimax asume que el oponente juega lo mejor que puede y se protege contra ello.`,
            },
            {
              type: 'numeric',
              title: "Ceros y cruces",
              prompt: r`En el tres en raya, X tiene 9 primeros movimientos posibles, luego O tiene 8 respuestas. ¿Cuántas posiciones diferentes por secuencia de movimientos hay después de los dos primeros movimientos?`,
              answer: 72,
              wrong: [{ v: 17, why: "Cada uno de los 9 primeros movimientos puede ir seguido de cualquiera de las 8 respuestas: multiplicar." }, { v: 81, why: "O no puede jugar en el cuadrado que acaba de ocupar X." }],
              explain: r`$9 \times 8 = 72$. Continuando, hay como máximo secuencias de movimientos $9! = 362{,}880$; Dado que muchos juegos terminan antes de tiempo, el número real de juegos completos es 255.168, pocos suficientes para que una computadora realice una búsqueda completa.`,
            },
            {
              type: 'mcq',
              title: "Resuelto",
              prompt: r`La búsqueda en todo el árbol de juego del tres en raya con minimax da el valor de la posición inicial. ¿Qué es?`,
              choices: [
                { t: "Empate: con juego perfecto de ambos lados nadie gana", ok: true },
                { t: "X gana", why: "X tiene ventaja, pero O siempre puede defender." },
                { t: "O gana", why: "Ir segundo nunca es una ventaja en el tres en raya." },
              ],
              explain: r`Por eso los partidos entre jugadores experimentados siempre empatan. Las damas también se resolvieron como empate en 2007, después de casi dos décadas de cómputo por parte del equipo de Jonathan Schaeffer.`,
            },
            {
              type: 'numeric',
              title: "Podando el arbol",
              prompt: r`La poda alfa-beta, con un buen ordenamiento de movimientos, examina solo las posiciones $b^{d/2}$ en lugar de $b^d$. Para un factor de ramificación 30 y una profundidad 4, ¿cuánto es eso?`,
              answer: 900,
              explain: r`$30^2 = 900$ en lugar de $30^4 = 810{,}000$. La poda efectivamente duplica la profundidad que un programa puede buscar al mismo tiempo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Demasiado grande para minimax",
              prompt: r`Claude Shannon estimó que el ajedrez tiene alrededor de $10^{120}$ juegos posibles, mientras que el universo observable contiene alrededor de $10^{80}$ átomos. ¿Cuántos órdenes de magnitud (potencias de 10) más juegos hay que átomos?`,
              answer: 40,
              wrong: [{ v: 1.5, tol: 0.01, why: "Eso es 120 ÷ 80. Resta de órdenes de magnitud: 120 − 80." }, { v: 200, why: "Al dividir potencias de 10 se restan los exponentes." }],
              explain: r`$\frac{10^{120}}{10^{80}} = 10^{40}$. Los programas de ajedrez no pueden buscarlo todo, por lo que analizan un número limitado de movimientos por delante, estiman las posiciones resultantes y podan las ramas desesperadas ("poda alfa-beta"). Los motores modernos añaden redes neuronales entrenadas mediante el autojuego.`,
            },
          ],
          recap: [
            "Minimax: Min toma el más pequeño, Max el más grande, comenzando desde las hojas.",
            "Encuentra el mejor resultado garantizado contra un oponente perfecto.",
            "Se resuelven pequeños juegos (tic-tac-toe, damas); el ajedrez es demasiado grande.",
          ],
        },
        {
          id: 'wythoff',
          title: "La reina de Wythoff",
          summary: "Perder posiciones y la proporción áurea",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Una reina regresando a casa",
              body: r`Una reina de ajedrez se encuentra sobre una cuadrícula. Los jugadores se turnan para moverlo a cualquier distancia **izquierda**, **abajo** o **diagonalmente abajo-izquierda**. Quien lo mueva a la esquina (0, 0) gana. (Este es el juego de Wythoff, de 1907, disfrazado: dos montones, donde puedes tomar de un montón o la misma cantidad de ambos.)

Las posiciones perdedoras, como siempre, son aquellas a partir de las cuales en cada movimiento se llega a una posición ganadora.`,
            },
            {
              type: 'numeric',
              title: "Al lado de la esquina",
              prompt: r`(0, 0) está perdiendo (sin movimientos: el jugador anterior ganó). Cualquier cuadrado de la fila inferior, de la columna izquierda o de la diagonal principal puede llegar a (0, 0) en un solo movimiento, por lo que está ganando. Las siguientes posiciones perdedoras son (1, 2) y su imagen especular. ¿Cuál es la suma de las coordenadas de (1, 2)?`,
              answer: 3,
              wrong: [{ v: 2, why: '1 + 2 = 3.' }],
              explain: r`Desde (1, 2) la reina puede llegar a (0, 2), (1, 1), (1, 0) o (0, 1), y cada uno de ellos puede llegar a la esquina. Entonces (1, 2) está perdiendo. Los siguientes son (3, 5), (4, 7), (6, 10), (8, 13)…`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Haz el movimiento ganador",
              prompt: r`La reina está en (9, 6). Muévelo (izquierda, abajo o diagonalmente abajo-izquierda) a una posición **perdedora** para tu oponente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.6, xmax: 11.6, ymin: -0.6, ymax: 8.6, grid: 1, axes: false, maxWidth: 520,
                params: { x: { min: 0, max: 11, step: 1, value: 9, slider: false }, y: { min: 0, max: 8, step: 1, value: 6, slider: false } },
                extra: ({ plot, s }) => {
                  const [qx, qy] = Q0, els = [];
                  els.push(s('line', { x1: plot.X(0), y1: plot.Y(qy), x2: plot.X(qx), y2: plot.Y(qy), stroke: 'var(--violet)', 'stroke-width': 3, opacity: 0.3 }));
                  els.push(s('line', { x1: plot.X(qx), y1: plot.Y(0), x2: plot.X(qx), y2: plot.Y(qy), stroke: 'var(--violet)', 'stroke-width': 3, opacity: 0.3 }));
                  els.push(s('line', { x1: plot.X(qx - qy), y1: plot.Y(0), x2: plot.X(qx), y2: plot.Y(qy), stroke: 'var(--violet)', 'stroke-width': 3, opacity: 0.3 }));
                  els.push(s('rect', { x: plot.X(-0.4), y: plot.Y(0.4), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(0.8), class: 'fl-teal-soft' }));
                  els.push(s('text', { x: plot.X(qx), y: plot.Y(qy) - 16, 'text-anchor': 'middle', style: 'font-size:22px', text: '♛' }));
                  for (let i = 0; i <= 11; i++) els.push(s('text', { x: plot.X(i), y: plot.Y(-0.5) + 4, 'text-anchor': 'middle', class: 'tick', text: String(i) }));
                  return els;
                },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral', r: 9 }],
                readout: (p) => (p.x === Q0[0] && p.y === Q0[1] ? "Arrastra el punto de coral hacia donde debería ir la reina." : legalQueen(p.x, p.y) ? `(${p.x}, ${p.y}): un movimiento legal${WYTHOFF_L.has(`${p.x},${p.y}`) ? "¡Y una **posición perdedora** para tu oponente!" : ", pero tu oponente puede ganar desde ahí."}` : `(${p.x}, ${p.y}) no es un movimiento de reina legal desde (9, 6).`),
                goal: (p) => legalQueen(p.x, p.y) && WYTHOFF_L.has(`${p.x},${p.y}`),
                hint: "Las posiciones perdedoras incluyen (1, 2), (3, 5), (4, 7) y sus imágenes especulares. ¿A cuál puedes llegar?",
                solution: { x: 7, y: 4 },
              },
              explain: r`Muévete en diagonal hasta **(7, 4)**, la imagen especular de la posición perdedora (4, 7). A partir de ahí, cada movimiento de la reina te llevará a una posición ganadora.`,
            },
            { /*anim:nim*/
              type: 'explain',
              kicker: "Explora",
              title: "Tamizando las casillas perdedoras",
              body: r`Encuentra cada casilla perdedora en un tablero de 21 × 21 a la vez. Empieza desde la esquina $(0, 0)$, que va perdiendo. Cada casilla que puede llegar a una casilla perdedora en un movimiento de reina (a lo largo de su fila, su columna o su diagonal) es **ganadora**: sombreala. Entonces el cuadrado más cercano aún sin sombrear también debe estar perdiendo. Repetir.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.7, xmax: 21.2, ymin: -0.7, ymax: 21.2, grid: false, axes: false, maxWidth: 440,
                animate: { param: 't', speed: 0.8, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const P = [[0, 0], [1, 2], [3, 5], [4, 7], [6, 10], [8, 13], [9, 15], [11, 18], [12, 20]], N = 21, els = [];
                  const k = Math.min(P.length, Math.floor(p.t) + 1), f = Math.min(1, p.t - Math.floor(p.t));
                  const lost = new Set(), win = new Set();
                  const cell = (x, y, cls, o = {}) => s('rect', { x: plot.X(x - 0.45), y: plot.Y(y + 0.45), width: plot.X(0.9) - plot.X(0), height: plot.Y(0) - plot.Y(0.9), rx: 2, class: cls, ...o });
                  for (let i = 0; i < k; i++) {
                    for (const [a, b] of i ? [P[i], [P[i][1], P[i][0]]] : [P[0]]) {
                      lost.add(`${a},${b}`);
                      const reach = i === k - 1 ? f * N : N;
                      for (let d = 1; d <= reach; d++) for (const [x, y] of [[a + d, b], [a, b + d], [a + d, b + d]]) if (x < N && y < N) win.add(`${x},${y}`);
                    }
                  }
                  for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) {
                    const key = `${x},${y}`;
                    els.push(cell(x, y, lost.has(key) ? 'fl-coral' : win.has(key) ? 'fl-blue-soft' : 'fl-surface'));
                  }
                  if (p.t >= P.length) {
                    const phi = (1 + Math.sqrt(5)) / 2;
                    for (const m of [phi, 1 / phi]) els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(m > 1 ? 21 / m : 21), y2: plot.Y(m > 1 ? 21 : 21 * m), stroke: 'var(--ink)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }));
                  }
                  return els;
                },
                readout: (p) => { const P = ['(0, 0)', '(1, 2)', '(3, 5)', '(4, 7)', '(6, 10)', '(8, 13)', '(9, 15)', '(11, 18)', '(12, 20)'], k = Math.min(P.length, Math.floor(p.t) + 1); return `perdiendo casillas hasta ahora: ${P.slice(0, k).join(', ')}${p.t >= P.length ? " (y sus imágenes especulares)" : ''}`; },
              },
              after: r`Cada cuadrado perdedor elimina toda su fila, columna y diagonal, por lo que el siguiente cuadrado perdedor debe ubicarse en una nueva fila y una nueva columna, y en una nueva diagonal. Eso obliga a que los espacios $b - a$ pasen a ser $0, 1, 2, 3, \dots$, mientras que $a$ toma el número más pequeño que aún no se ha utilizado. Las casillas perdedoras terminan abrazando dos líneas rectas que pasan por la esquina, con pendientes $\varphi$ y $1/\varphi$ (discontinuas).`,
            },
            {
              type: 'explain',
              title: "Aparece la proporción áurea",
              body: r`Las posiciones perdedoras $(a_k, b_k)$ son
$$(0, 0),\ (1, 2),\ (3, 5),\ (4, 7),\ (6, 10),\ (8, 13),\ (9, 15),\ \dots$$
Cada $b_k = a_k + k$, y sorprendentemente, $a_k = \lfloor k\varphi \rfloor$ y $b_k = \lfloor k\varphi^2 \rfloor$, donde $\varphi = \frac{1 + \sqrt5}{2} \approx 1.618$ es la **proporción áurea**. Cada número entero positivo aparece exactamente una vez en las dos listas combinadas.`,
            },
            {
              type: 'numeric',
              title: "Predecir el siguiente",
              prompt: r`Usando $a_k = \lfloor k\varphi \rfloor$ (redondeando hacia abajo), encuentre $a_7$. ($7\varphi \approx 11.33$.)`,
              answer: 11,
              wrong: [{ v: 12, why: "Redondea hacia abajo, no al más cercano." }],
              explain: r`$\lfloor 11.33 \rfloor = 11$ y $b_7 = 11 + 7 = 18$. Entonces (11, 18) es la siguiente posición perdedora después de (9, 15).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "No como nim",
              prompt: r`¿Por qué no se puede resolver el juego de Wythoff con la simple regla de Nim-sum para dos montones?`,
              choices: [
                { t: "Tomar la misma cantidad de ambos montones es un tipo de movimiento adicional que Nim no permite.", ok: true },
                { t: "Porque se juega en una grilla", why: "La cuadrícula es solo una imagen de dos tamaños de montón." },
                { t: "Puede: (a, a) perder posiciones", why: "En Wythoff, (5, 5) está ganando: muévase en diagonal hasta (0, 0)." },
              ],
              explain: r`En Nim de dos montones, las posiciones perdedoras son montones iguales $(a, a)$. El movimiento diagonal destruye eso, y las posiciones perdedoras son separadas por el espaciamiento de la proporción áurea. (Sprague-Grundy todavía se aplica, pero los números de Grundy de Wythoff son notoriamente irregulares).`,
            },
          ],
          recap: [
            "El juego de Wythoff: mueve una reina hacia la izquierda, hacia abajo o en diagonal hacia la esquina.",
            r`Perdiendo posiciones: $(\lfloor k\varphi \rfloor, \lfloor k\varphi^2 \rfloor)$ y sus espejos.`,
            "Un solo tipo de movimiento adicional puede cambiar completamente la estructura de un juego.",
          ],
        },
        {
          id: 'fibonacci-nim',
          title: "Nim Fibonacci",
          summary: "Un juego resuelto por Zeckendorf",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Toma hasta el doble",
              body: r`Un montón de piedras. El primer jugador toma cualquier número excepto el montón completo. Después de eso, cada jugador puede tomar al menos 1 piedra y **como máximo el doble** de lo que acaba de tomar el oponente. Gana quien coge la última piedra.

La estrategia ganadora utiliza un hermoso hecho descubierto por Édouard Zeckendorf: cada número entero positivo se puede escribir exactamente de una manera como una suma de números de Fibonacci **no consecutivos** (1, 2, 3, 5, 8, 13, 21,…). Por ejemplo, $20 = 13 + 5 + 2$.`,
            },
            {
              type: 'numeric',
              title: "Escríbelo en Fibonacci",
              prompt: r`Escribe 30 como suma de números de Fibonacci no consecutivos, tomando siempre el mayor que encaje. ¿Cuántos términos necesitas?`,
              answer: 3,
              explain: r`$30 = 21 + 8 + 1$: tres términos. Tomar el número de Fibonacci más grande cada vez automáticamente evita los consecutivos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Movimientos ganadores",
              prompt: r`La regla: si la pila es un número de Fibonacci, el primer jugador pierde (contra el juego perfecto). De lo contrario, tome el término **más pequeño** de su suma Zeckendorf. Encuentra la pila más pequeña **mayor que 20** en la que pierde el primer jugador.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 3, grid: false, axes: false, maxWidth: 560, height: 160,
                params: { n: { min: 2, max: 100, step: 1, value: 20, label: "piedras", color: 'violet' } },
                extra: ({ plot, p, s }) => { const F = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89], parts = []; let m = p.n; for (let i = F.length - 1; i >= 0; i--) if (F[i] <= m) { parts.push(F[i]); m -= F[i]; } const out = [], W = 9.4 / p.n; let x = 0.3; parts.forEach((v, i) => { out.push(s('rect', { x: plot.X(x), y: plot.Y(2.2), width: plot.X(v * W) - plot.X(0) - 2, height: plot.Y(0) - plot.Y(1.4), rx: 4, class: i === parts.length - 1 && parts.length > 1 ? 'fl-coral' : 'fl-violet-soft', stroke: 'var(--violet)' }), s('text', { x: plot.X(x + (v * W) / 2), y: plot.Y(1.5) + 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(15px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink)', text: String(v) })); x += v * W; }); return out; },
                readout: (p) => { const F = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89], parts = []; let m = p.n; for (let i = F.length - 1; i >= 0; i--) if (F[i] <= m) { parts.push(F[i]); m -= F[i]; } return parts.length === 1 ? `${p.n} es un número de Fibonacci: **el primer jugador pierde**` : `${p.n} = ${parts.join(' + ')} · movimiento ganador: **tomar ${parts[parts.length - 1]}**`; },
                goal: (p) => p.n === 21,
                hint: "Las pilas perdedoras son números de Fibonacci. ¿Cuál viene después del 13?",
                solution: { n: 21 },
              },
              explain: r`**21** es el siguiente número de Fibonacci, por lo que el primer jugador pierde: haga lo que haga, el oponente puede responder con un movimiento ganador. En todos los demás montones, gana el término de Zeckendorf más pequeño.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué el término más pequeño?",
              prompt: r`Digamos que la pila es $20 = 13 + 5 + 2$ y tomas 2, dejando $18 = 13 + 5$. Tu oponente ahora puede tomar hasta 4. ¿Por qué no puede usar el mismo truco contigo?`,
              choices: [
                { t: "El término más pequeño que queda es 5, más del doble de 2, por lo que no pueden tomarlo.", ok: true },
                { t: "Porque 18 es un número de Fibonacci", why: "18 no es Fibonacci. La cuestión es que el término restante más pequeño es demasiado grande para aceptarlo." },
                { t: "Pueden: el primer jugador no tiene ninguna ventaja real", why: "No pueden. Los términos de Fibonacci no consecutivos siempre son más del doble del siguiente más pequeño." },
              ],
              explain: r`Como los términos de Zeckendorf nunca son consecutivos, cada término es más del doble del siguiente más pequeño. Después de tomar el término más pequeño, el oponente no puede tomar el nuevo término más pequeño y, sea lo que sea que tome, puedes tomar nuevamente el término más pequeño de lo que queda. Al final coges la última piedra.`,
            },
            {
              type: 'numeric',
              title: "Cien piedras",
              prompt: r`La pila tiene 100 piedras y tú te mueves primero. ¿Cuántos deberías tomar?`,
              answer: 3,
              wrong: [{ v: 89, why: r`Toma el término **más pequeño** de $100 = 89 + 8 + 3$.` }],
              explain: r`$100 = 89 + 8 + 3$, así que toma **3**, dejando $89 + 8$. Tu oponente puede tomar como máximo 6, lo que no puede eliminar el bloque 8.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Perder pilas",
              prompt: r`¿Para cuántos tamaños de pila del 2 al 100 pierde el primer jugador contra el juego perfecto?`,
              answer: 9,
              wrong: [{ v: 10, why: "Cuenta los números de Fibonacci del 2 al 100: 2, 3, 5, 8, 13, 21, 34, 55, 89." }],
              explain: r`Las pilas perdedoras son los números de Fibonacci 2, 3, 5, 8, 13, 21, 34, 55, 89: **9** de ellos. En los otros 90 tamaños, el primer jugador siempre puede ganar.`,
            },
          ],
          recap: [
            "Cada movimiento requiere como máximo el doble del movimiento anterior.",
            "Cada número es una suma única de números de Fibonacci no consecutivos (Zeckendorf).",
            "Las pilas de Fibonacci pierden; en caso contrario, tome el término de Zeckendorf más pequeño.",
          ],
        },
      ],
    },
  ],
};
