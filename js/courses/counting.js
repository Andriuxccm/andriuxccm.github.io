import * as Dw from '../lib/draw.js';
const r = String.raw;
const C = (n, k) => { if (k < 0 || k > n) return 0; let x = 1; for (let i = 1; i <= k; i++) x = (x * (n - k + i)) / i; return Math.round(x); };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));

// derangements: D(n) = n! Σ (−1)^k / k!
const derange = (n) => { let d = 1; for (let i = 1; i <= n; i++) d = i * d + (i % 2 ? -1 : 1); return d; };

// a Galton board with 8 rows: ball k goes right at row r when bit r of its random number is 1
const GALTON_BITS = (() => { let a = 987654321; return Array.from({ length: 256 }, () => { a = (a * 1103515245 + 12345) % 2147483648; return a >>> 8; }); })();
const galtonRights = (k, rows) => { let n = 0; for (let r = 0; r < rows; r++) n += (GALTON_BITS[k] >> r) & 1; return n; };

export default {
  id: 'counting',
  subject: 'math',
  title: "Recuento y combinatoria",
  level: "Intermedio",
  cover: 'counting',
  tagline: "Arreglos, selecciones, triángulo de Pascal, superposiciones y casilleros: contar sin enumerar.",
  description: r`¿Cuántas contraseñas? ¿Cuántas manos de póquer? ¿Cuántas formas de repartir dulces? Aprenda el principio de multiplicación, las permutaciones y combinaciones, los patrones ocultos del triángulo de Pascal, la inclusión-exclusión (y por qué aparece 1/e en Secret Santa) y el principio del casillero.`,
  chapters: [
    {
      title: "Principios de conteo",
      summary: "Multiplica opciones, organiza las cosas en orden.",
      lessons: [
        {
          id: 'multiply',
          title: "El principio de multiplicación",
          summary: "Las opciones se multiplican",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "El principio de multiplicación",
              body: r`::: key
Si se puede hacer una elección de manera $a$ y, para cada una de ellas, se puede hacer una segunda elección de manera $b$, entonces juntas hay formas $a \times b$.
:::

Imagínese un árbol: 3 ramas, cada una dividida en 4, cada una dividida en 2, dan 24 hojas.`,
            },
            {
              type: 'numeric',
              title: "Trajes",
              prompt: "Tienes 3 camisas, 4 pares de pantalones y 2 pares de zapatos. ¿Cuántos conjuntos diferentes puedes hacer?",
              answer: 24,
              wrong: [{ v: 9, why: r`La suma cuenta los elementos, no las combinaciones. Cada camisa combina con cada pantalón: multiplica.` }],
              explain: r`Cada una de las 3 camisas combina con cada uno de los 4 pantalones (12 combinaciones), y cada una de ellas con cada uno de los 2 zapatos: $3 \times 4 \times 2 = 24$.`,
            },
            {
              type: 'numeric',
              title: "Placas de matrícula",
              prompt: "Una matrícula tiene 3 letras (A–Z) seguidas de 3 dígitos (0–9). ¿Cuántas placas diferentes son posibles?",
              answer: 26 ** 3 * 1000,
              wrong: [{ v: 26 * 3 + 30, why: "Multiplica las opciones para cada posición: 26 × 26 × 26 × 10 × 10 × 10." }, { v: 78 * 30, why: "Cada posición es su propia elección. Multiplica los seis." }],
              explain: r`$26^3 \times 10^3 = 17{,}576 \times 1000 = 17{,}576{,}000$.`,
            },
            {
              type: 'mcq',
              title: "O no y",
              prompt: r`Una cafetería ofrece 3 sopas **o** 4 ensaladas como entrante (tú eliges un entrante). ¿Cuántas opciones de entrante hay?`,
              cols: 2,
              choices: [
                { t: '7', ok: true },
                { t: '12', why: "Multiplica cuando hagas una elección **y** otra. Aquí eliges una sopa **o** una ensalada, así que agrega." },
              ],
              explain: r`Las elecciones realizadas **en secuencia** se multiplican; alternativas que **se excluyen entre sí** agregan: $3 + 4 = 7$. Ese es el **principio de la suma**, el compañero del principio de la multiplicación.`,
            },
            {
              type: 'numeric',
              title: "Postre opcional",
              prompt: r`La cafetería también cuenta con 4 platos principales y 2 postres, siendo el postre opcional. Una comida consta de un entrante, un plato principal y un postre o ningún postre. ¿Cuántas comidas diferentes hay?`,
              answer: 7 * 4 * 3,
              wrong: [{ v: 7 * 4 * 2, why: "“Sin postre” es una tercera opción para el plato de postres." }],
              explain: r`Entrada: 7, plato principal: 4, postre: 2 + 1 ("ninguno") = 3. Total $7 \times 4 \times 3 = 84$. Tratar "nada" como una opción es un truco útil.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un billón de contraseñas",
              prompt: r`Una contraseña utiliza sólo letras minúsculas (26 opciones por carácter). Encuentra la longitud **más corta** que proporcione al menos un billón ($10^{12}$) de contraseñas posibles.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 14, ymin: 0, ymax: 20, grid: 1, gridY: 2, height: 260, axes: { xlabel: "longitud de la contraseña", ylabel: "log₁₀(número de contraseñas)" },
                params: { L: { min: 1, max: 14, step: 1, value: 4, slider: false } },
                curves: [{ f: (x) => x * Math.log10(26), color: 'violet', width: 3 }, { f: () => 12, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.L, y: (p) => p.L * Math.log10(26), drag: { x: 'L' }, color: 'coral' }],
                readout: (p) => r`longitud ${p.L}: contraseñas $26^{${p.L}} \approx ${(26 ** p.L).toExponential(2).replace('e+', '\\times 10^{') + '}'}$`,
                goal: (p) => 26 ** p.L >= 1e12 && 26 ** (p.L - 1) < 1e12,
                hint: r`$26^8 \approx 2 \times 10^{11}$. Una letra más se multiplica por 26.`,
                solution: { L: 9 },
              },
              explain: r`$26^9 \approx 5.4 \times 10^{12}$, mientras que $26^8 \approx 2.1 \times 10^{11}$ se queda corto. Cada carácter adicional multiplica el recuento por 26, razón por la cual la longitud es más importante que la complejidad para la seguridad de la contraseña.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Seguridad de la contraseña",
              prompt: r`¿Cuántas veces más contraseñas de 8 caracteres hay si cada carácter puede tener cualquiera de los 62 símbolos (a–z, A–Z, 0–9), en comparación con letras minúsculas únicamente? Da la respuesta redondeada al número entero más cercano.`,
              answer: Math.round((62 / 26) ** 8),
              tol: 1,
              wrong: [{ v: Math.round(62 / 26), why: r`Cada una de las 8 posiciones gana opciones, por lo que la relación es $(62/26)^8$.` }],
              explain: r`$\frac{62^8}{26^8} = \left(\frac{62}{26}\right)^8 \approx 2.385^8 \approx 1046$. Mezclar mayúsculas y minúsculas hace que una contraseña de 8 caracteres sea mil veces más difícil de forzar por fuerza bruta.`,
            },
          ],
          recap: [
            "Las opciones independientes se multiplican.",
            r`Las posiciones $k$ con opciones $n$ ofrecen posibilidades $n^k$.`,
            "Los pequeños aumentos por puesto se agravan enormemente.",
          ],
        },
        {
          id: 'permutations',
          title: "Arreglos",
          summary: "Permutaciones y factoriales",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Factoriales",
              body: r`El número de formas de organizar $n$ cosas distintas en una fila es
$$n! = n \times (n-1) \times \cdots \times 2 \times 1$$
(lea "factorial $n$"). Por convención, $0! = 1$.

Los factoriales crecen sorprendentemente rápido: $10! = 3{,}628{,}800$, y una baraja de cartas barajada tiene $52! \approx 8 \times 10^{67}$ órdenes posibles. Es casi seguro que nunca en la historia dos mazos bien barajados han estado en el mismo orden.`,
            },
            {
              type: 'numeric',
              title: "Alinearlos",
              prompt: "¿En cuántos órdenes diferentes pueden hacer fila 4 amigos para tomar una foto?",
              answer: 24,
              wrong: [{ v: 16, why: r`No es $4 \times 4$: una vez que alguien es colocado, no puede ser elegido nuevamente. $4 \times 3 \times 2 \times 1$.` }, { v: 4, why: "Cada puesto tiene la opción de elegir las personas restantes." }],
              explain: r`4 opciones para el primer lugar, luego 3, luego 2, luego 1: $4 \times 3 \times 2 \times 1 = 24$.`,
            },
            {
              type: 'numeric',
              title: "Podio",
              body: r`Cuando solo organizas $k$ a partir de cosas $n$, hay formas $n \times (n-1) \times \cdots$ (factores $k$) y $= \frac{n!}{(n-k)!}$.`,
              prompt: "Ocho corredores corren. ¿De cuántas maneras diferentes se pueden otorgar las medallas de oro, plata y bronce?",
              answer: 336,
              wrong: [{ v: 512, why: r`Un mismo corredor no puede ganar dos medallas: $8 \times 7 \times 6$.` }, { v: 56, why: r`El orden importa aquí (oro ≠ plata), por lo que es $8 \times 7 \times 6$, no $\binom{8}{3}$.` }],
              explain: r`$8 \times 7 \times 6 = 336$.`,
            },
            {
              type: 'numeric',
              title: "Pegados juntos",
              prompt: r`¿De cuántas maneras se pueden colocar 5 libros diferentes en un estante si dos libros en particular deben estar uno al lado del otro?`,
              answer: 48,
              wrong: [{ v: 24, why: "Pega el par en un bloque (¡4 arreglos!), pero el par en sí puede estar en 2 órdenes." }, { v: 120, why: "Esos son todos los arreglos, sin restricciones." }],
              explain: r`Trate el par como un bloque: $4! = 24$ arreglos de las 4 unidades, multiplicados por 2 órdenes dentro del bloque: $48$.`,
            },
            {
              type: 'numeric',
              title: "Alrededor de la mesa",
              prompt: r`¿De cuántas maneras pueden sentarse 6 personas alrededor de una mesa redonda, si solo importa quién se sienta al lado de quién (rotar a todos cuenta como el mismo asiento)?`,
              answer: 120,
              wrong: [{ v: 720, why: "Eso cuenta cada asiento 6 veces, una por cada rotación." }],
              explain: r`$\frac{6!}{6} = 5! = 120$. De manera equivalente, arregle el asiento de una persona y coloque las otras cinco a su alrededor.`,
            },
            {
              type: 'interactive',
              title: "Un millón de asientos",
              body: r`Con personas $n$ hay $n!$ formas de alinearlas, pero solo $(n-1)!$ diferentes asientos en la mesa redonda, porque al rotar a todos se obtienen los mismos asientos. Encuentra la fiesta **más pequeña** con más de un millón de mesas redondas diferentes.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.5, xmax: 1.5, ymin: -1.5, ymax: 1.5, grid: false, axes: false, maxWidth: 320,
                params: { n: { min: 3, max: 13, step: 1, value: 6, label: "gente", color: 'violet' } },
                extra: ({ plot, p, s }) => { const out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(0.75) - plot.X(0), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2 })]; for (let i = 0; i < p.n; i++) { const a = Math.PI / 2 - (2 * Math.PI * i) / p.n, x = 1.08 * Math.cos(a), y = 1.08 * Math.sin(a); out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 15, class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 2 }), s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink)', text: String.fromCharCode(65 + i) })); } return out; },
                readout: (p) => { let f = 1; for (let k = 2; k < p.n; k++) f *= k; return `en una fila: ${(f * p.n).toLocaleString('es-ES')} · alrededor de la mesa: **${f.toLocaleString('es-ES')}**`; },
                goal: (p) => p.n === 11,
                hint: "¡Necesitas el primer n con (n − 1)! por encima de 1.000.000.",
                solution: { n: 11 },
              },
              explain: r`Con 10 personas hay asientos $9! = 362{,}880$; con **11** hay $10! = 3{,}628{,}800$. Cada asiento de la mesa redonda corresponde exactamente a las alineaciones $n$ (corta el círculo en cualquiera de los asientos $n$), por lo que dividimos $n!$ entre $n$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Letras repetidas",
              prompt: "¿Cuántos arreglos diferentes hay de las letras en BANANA?",
              answer: 60,
              wrong: [{ v: 720, why: r`$6! = 720$ trata las tres A (y las dos N) como diferentes. Al intercambiar letras idénticas se obtiene la misma palabra.` }, { v: 120, why: r`Divide por $3!$ para las A ** y ** por $2!$ para las N.` }],
              explain: r`$\frac{6!}{3!\,2!} = \frac{720}{6 \times 2} = 60$. Divide los reordenamientos de letras idénticas.`,
            },
          ],
          recap: [
            r`$n!$ formas de organizar $n$ elementos distintos en una fila.`,
            r`Disposición de $k$ de $n$: $\frac{n!}{(n-k)!}$.`,
            "Dividir por los factoriales de ítems repetidos.",
          ],
        },
      ],
    },
    {
      title: "Eligiendo",
      summary: "Combinaciones y triángulo de Pascal.",
      lessons: [
        {
          id: 'combinations',
          title: "Combinaciones",
          summary: "Cuando el orden no importa",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "n elige k",
              body: r`La cantidad de formas de elegir artículos $k$ de $n$, cuando el orden no importa, es
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$$
lea "$n$ elija $k$". Es el recuento ordenado dividido por los pedidos $k!$ de cada grupo.`,
            },
            {
              type: 'mcq',
              title: "¿Ordenar o no?",
              prompt: "Elegir un comité de 3 personas entre 8 personas. ¿Se diferencia escoger (Ana, Ben, Cy) de escoger (Cy, Ana, Ben)?",
              cols: 2,
              choices: [
                { t: "No: es el mismo comité", ok: true },
                { t: "si", why: "Un comité es sólo un grupo: el orden en que los elegiste no importa." },
              ],
              explain: r`Es el mismo grupo. El conteo de selecciones ordenadas ($8 \times 7 \times 6 = 336$) cuenta cada comité $3! = 6$ veces, una vez por cada pedido. Entonces existen los comités $336 / 6 = 56$.`,
            },
            {
              type: 'numeric',
              title: "Lotería",
              prompt: r`En una lotería se sortean 6 números del 1 al 49 y el orden no importa. ¿Cuántas entradas posibles hay?`,
              answer: C(49, 6),
              wrong: [{ v: 49 * 48 * 47 * 46 * 45 * 44, why: r`Eso cuenta los empates ordenados. Dividir por $6!$.` }],
              explain: r`$\binom{49}{6} = \frac{49 \times 48 \times 47 \times 46 \times 45 \times 44}{720} = 13{,}983{,}816$. La probabilidad con un billete es de aproximadamente 1 entre 14 millones.`,
            },
            {
              type: 'numeric',
              title: "Apretones de manos",
              prompt: "Diez personas se dan la mano cada una de ellas exactamente una vez. ¿Cuántos apretones de manos ocurren?",
              answer: 45,
              wrong: [{ v: 90, why: r`Cada apretón de manos involucra a 2 personas, por lo que $10 \times 9$ cuenta cada uno dos veces.` }, { v: 100, why: "La gente no se da la mano y cada apretón de manos no debe contarse dos veces." }],
              explain: r`Cada apretón de manos es un par de personas: $\binom{10}{2} = \frac{10 \times 9}{2} = 45$.`,
            },
            {
              type: 'interactive',
              title: "Todos conocen a todos",
              body: r`Cada línea es un apretón de manos. Con las personas $n$, cada uno le da la mano a $n - 1$, y cada apretón de manos involucra a dos personas, por lo que existen $\binom{n}{2} = \frac{n(n-1)}{2}$. Encuentra el grupo que hace exactamente **66** apretones de manos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 320,
                params: { n: { min: 2, max: 16, step: 1, value: 5, label: "gente", color: 'teal' } },
                extra: ({ plot, p, s }) => { const pt = (i) => { const a = Math.PI / 2 - (2 * Math.PI * i) / p.n; return [Math.cos(a), Math.sin(a)]; }; const out = []; for (let i = 0; i < p.n; i++) for (let j = i + 1; j < p.n; j++) { const [x1, y1] = pt(i), [x2, y2] = pt(j); out.push(s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: 'var(--teal)', 'stroke-width': 1.2, opacity: 0.6 })); } for (let i = 0; i < p.n; i++) { const [x, y] = pt(i); out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 7, class: 'fl-coral' })); } return out; },
                readout: (p) => `Personas ${p.n} · cada uno da la mano a ${p.n - 1} · **apretones de manos ${(p.n * (p.n - 1)) / 2}**`,
                goal: (p) => p.n === 12,
                hint: "Resuelva n(n − 1)/2 = 66, entonces n(n − 1) = 132.",
                solution: { n: 12 },
              },
              explain: r`$12 \times 11 / 2 = 66$. Contar los apretones de manos de cada persona da $12 \times 11 = 132$, pero eso cuenta cada apretón de manos dos veces, una desde cada extremo. Dividir por el exceso es el corazón de $\binom{n}{k}$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Póquer",
              prompt: "¿Cuántas manos de póquer de 5 cartas se pueden repartir con una baraja estándar de 52 cartas?",
              answer: C(52, 5),
              wrong: [{ v: 52 * 51 * 50 * 49 * 48, why: r`Las manos están desordenadas. Dividir por $5! = 120$.` }],
              explain: r`$\binom{52}{5} = 2{,}598{,}960$. De ellas, sólo 4 son escaleras reales, por lo que la probabilidad de recibir una es de aproximadamente 1 entre 650.000.`,
            },
          ],
          recap: [
            r`$\binom{n}{k} = \frac{n!}{k!(n-k)!}$ cuenta selecciones desordenadas.`,
            "Pregunte \"¿importa el orden?\" Si no, divida los pedidos.",
            r`$\binom{n}{2} = \frac{n(n-1)}{2}$ cuenta pares.`,
          ],
        },
        {
          id: 'pascal',
          title: "El triángulo de Pascal",
          summary: "Un triángulo lleno de patrones.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Construye el triangulo",
              body: r`Comience con un 1 en la parte superior. Cada número es la suma de los dos números que están encima de él. La entrada que $k$ coloca a lo largo de la fila $n$ es exactamente $\binom{n}{k}$.`,
              widget: {
                kind: 'graph', xmin: -9, xmax: 9, ymin: -9.5, ymax: 0.8, grid: false, axes: false, height: 400,
                params: { n: { min: 1, max: 9, step: 1, value: 5, label: "filas", color: 'violet', format: (v) => `${v + 1}` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let n = 0; n <= p.n; n++) {
                    for (let k = 0; k <= n; k++) {
                      const x = -n + 2 * k, y = -n;
                      const v = C(n, k);
                      els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 16, class: n === p.n ? 'fl-violet-soft' : 'fl-card', stroke: n === p.n ? 'var(--violet)' : 'var(--line-2)', 'stroke-width': 1.5 }));
                      els.push(s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', class: 'lbl', style: `font-size:max(calc(${v > 99 ? 11 : 13}px * var(--fs, 1)), var(--fmin, 0px))`, text: String(v) }));
                    }
                  }
                  return els;
                },
                readout: (p) => r`la fila ${p.n} suma $2^{${p.n}} = ${2 ** p.n}$`,
              },
              after: r`Cada fila suma una potencia de 2. ¿Por qué? Elegir cualquier subconjunto de elementos $n$ significa decidir dentro o fuera de cada uno: formas $2^n$.`,
            },
            {
              type: 'mcq',
              title: "Por qué funcionan las sumas",
              prompt: r`¿Por qué $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (cada entrada es la suma de las dos anteriores)?`,
              choices: [
                { t: "Elige un elemento especial: o está en su grupo (elija k-1 otros) o no lo está (elija k del resto)", ok: true },
                { t: "Es sólo una coincidencia que se aplica a números pequeños.", why: "Se cumple para cada n y k, y hay una hermosa razón." },
                { t: "Porque los factoriales siempre suman así", why: "Se puede demostrar con factoriales, pero hay una razón de conteo más clara." },
              ],
              explain: r`Arreglar un elemento en particular. Los grupos de tamaño $k$ lo incluyen (luego elige $k - 1$ más del otro $n - 1$) o lo excluyen (luego elige todos los $k$ del otro $n - 1$). Estos dos casos no se superponen y lo cubren todo.`,
            },
            { /*anim:counting*/
              type: 'explain',
              kicker: "Explora",
              title: "Un tablero de clavijas",
              body: r`Las bolas caen a través de 8 filas de clavijas, rebotando hacia la izquierda o hacia la derecha con las mismas posibilidades en cada una. Los números en las clavijas son el triángulo de Pascal. Mira dónde terminan 256 bolas.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: -7.2, ymax: 9.4, grid: false, axes: false, height: 440, maxWidth: 520,
                animate: { param: 't', speed: 1, max: 31, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const rows = 8, per = 0.1, els = [], C = (n, k) => { let v = 1; for (let i = 0; i < k; i++) v = (v * (n - i)) / (i + 1); return v; };
                  const pegY = (r) => 8.6 - r, pegX = (r, j) => (j - r / 2) * 0.95;
                  for (let r = 0; r < rows; r++) for (let j = 0; j <= r; j++) {
                    els.push(s('circle', { cx: plot.X(pegX(r, j)), cy: plot.Y(pegY(r)), r: 11, class: 'fl-surface', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                    els.push(s('text', { x: plot.X(pegX(r, j)), y: plot.Y(pegY(r)) + 4, 'text-anchor': 'middle', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-2)', text: String(C(r, j)) }));
                  }
                  const counts = new Array(rows + 1).fill(0), launched = Math.min(256, Math.floor(p.t / per) + 1);
                  for (let k = 0; k < launched; k++) {
                    const age = (p.t - k * per) * 4; // rows fallen
                    if (age >= rows + 1.6) { counts[galtonRights(k, rows)]++; continue; }
                    const r = Math.max(0, Math.floor(age)), f = Math.max(0, age - r), done = galtonRights(k, Math.min(r, rows)), next = r < rows ? (GALTON_BITS[k] >> r) & 1 : 0;
                    const x = (done - r / 2) * 0.95 + (next - 0.5) * 0.475 * Math.min(1, f * 2) * (r < rows ? 1 : 0), y = pegY(0) + 0.6 - age;
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: 'fl-coral' }));
                  }
                  const bw = plot.X(0.8) - plot.X(0), base = plot.Y(-7), unit = (plot.Y(-7) - plot.Y(-0.5)) / 75;
                  counts.forEach((n, j) => {
                    const x = plot.X((j - rows / 2) * 0.95);
                    els.push(s('rect', { x: x - bw / 2, y: base - n * unit, width: bw, height: n * unit, class: 'fl-coral', opacity: 0.6 }));
                    els.push(s('rect', { x: x - bw / 2, y: base - C(rows, j) * unit, width: bw, height: 2, class: 'fl-ink' }));
                    els.push(s('text', { x, y: base + 16, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: String(C(rows, j)) }));
                  });
                  return els;
                },
                readout: (p) => `bolas caídas: ${Math.min(256, Math.floor(p.t / 0.1) + 1)} de 256 · ticks negros: fila 8 de Pascal (de 256)`,
              },
              after: r`Para alcanzar una clavija, una pelota necesita una cierta cantidad de rebotes hacia la derecha, en cualquier orden. El número de rutas diferentes a cada clavija es exactamente su número Pascal, porque cada ruta llega desde una de las dos clavijas situadas encima de ella. Con 8 filas, hay $2^8 = 256$ rutas igualmente probables en total, por lo que de 256 bolas esperas aproximadamente 1, 8, 28, 56, 70, 56, 28, 8, 1 en los contenedores. Añade más filas y el montón tomará la forma de la famosa **curva de campana**.`,
            },
            {
              type: 'explain',
              title: "El teorema del binomio",
              body: r`El triángulo de Pascal también da los coeficientes cuando expandes potencias:
$$(a + b)^n = \sum_{k=0}^n \binom{n}{k} a^{n-k} b^k$$
Por ejemplo, $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, usando la fila 3: 1, 3, 3, 1. Cada término cuenta las formas de seleccionar $b$ de $k$ de los corchetes $n$.`,
            },
            {
              type: 'numeric',
              title: "Expandir",
              prompt: r`¿Cuál es el coeficiente de $x^2$ en $(1 + x)^5$?`,
              answer: 10,
              wrong: [{ v: 5, why: r`Ese es el coeficiente de $x$. Para $x^2$ utilice $\binom52$.` }, { v: 25, why: r`$\binom{5}{2} = \frac{5 \times 4}{2} = 10$.` }],
              explain: r`$\binom{5}{2} = 10$. La fila 5 es 1, 5, 10, 10, 5, 1, entonces $(1 + x)^5 = 1 + 5x + 10x^2 + 10x^3 + 5x^4 + x^5$.`,
            },
            {
              type: 'numeric',
              title: "Lee el triangulo",
              prompt: r`La entrada en la fila 10, posición 3 del triángulo de Pascal (contando desde 0) es $\binom{10}{3}$. ¿Qué es?`,
              answer: 120,
              explain: r`$\binom{10}{3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$: el número de formas de elegir 3 cosas entre 10 y el coeficiente de $x^3$ en $(1 + x)^{10}$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Rutas de cuadrícula",
              body: r`Caminas desde la esquina inferior izquierda de una cuadrícula hasta la esquina superior derecha, moviéndote solo hacia la derecha o hacia arriba a lo largo de las líneas de la cuadrícula.`,
              widget: {
                kind: 'figure', h: 260, label: "Una cuadrícula de 4 por 3 con una ruta más corta desde la esquina inferior izquierda hasta la esquina superior derecha", maxWidth: 440,
                draw: () => {
                  const u = 60, x0 = 180, y0 = 220, P = (i, j) => [x0 + i * u, y0 - j * u], els = [];
                  for (let i = 0; i <= 4; i++) els.push(Dw.seg(P(i, 0), P(i, 3), { color: 'ink-3', width: 2 }));
                  for (let j = 0; j <= 3; j++) els.push(Dw.seg(P(0, j), P(4, j), { color: 'ink-3', width: 2 }));
                  const route = [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2], [4, 2], [4, 3]].map(([i, j]) => P(i, j));
                  return [...els, Dw.curve(route, { color: 'coral', width: 5 }), ...Dw.point(P(0, 0), 'start', { dx: -10, dy: 20, anchor: 'end' }), ...Dw.point(P(4, 3), 'end', { dx: 10, dy: -8, anchor: 'start' }),
                    Dw.label(x0 + 2 * u, y0 + 30, "una ruta: R U R R U R U", { size: 14, color: 'coral' })];
                },
              },
              prompt: "¿Cuántas rutas más cortas diferentes hay en una cuadrícula de 4 × 3 (4 pasos hacia la derecha, 3 pasos hacia arriba)?",
              answer: C(7, 3),
              wrong: [{ v: 12, why: r`Cada ruta es una secuencia de 7 movimientos, 3 de ellos "arriba". Elige cuál 3: $\binom{7}{3}$.` }, { v: 5040, why: r`$7!$ trata cada movimiento como diferente. Los movimientos correctos son idénticos entre sí, al igual que los movimientos ascendentes.` }],
              explain: r`Cada ruta más corta es una cadena de 4 R y 3 U en algún orden. Elige posiciones para las 3 U entre 7: $\binom{7}{3} = 35$. Esa también es una entrada en el triángulo de Pascal, y por una buena razón: para llegar a cualquier esquina, debes venir desde la esquina de la izquierda o desde la esquina de abajo, y sumas esas cuentas, tal como la regla del triángulo.`,
            },
          ],
          recap: [
            r`Triángulo de Pascal: cada entrada es la suma de las dos anteriores y las entradas son $\binom{n}{k}$.`,
            r`La fila $n$ suma $2^n$. El teorema del binomio utiliza las filas como coeficientes.`,
            r`Rutas de cuadrícula: $\binom{\text{pasos totales}}{\text{pasos ascendentes}}$.`,
          ],
        },
        {
          id: 'stars-bars',
          title: "Estrellas y barras",
          summary: "Compartiendo cosas",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Estrellas y barras",
              body: r`Para dividir elementos idénticos $n$ entre personas $k$ (cualquier número cada uno, incluido el cero), organice las estrellas $n$ y las barras $k - 1$ en una fila:
$$\binom{n + k - 1}{k - 1}$$
Si todos deben recibir al menos uno, reparta uno a cada uno primero y luego reparta el $n - k$ restante.`,
            },
            {
              type: 'numeric',
              title: "Dulces",
              prompt: "¿De cuántas maneras puedes darle 5 dulces idénticos a 3 niños (es posible que algunos niños no reciban ninguno)?",
              answer: 21,
              wrong: [{ v: 243, why: r`$3^5$ trata los dulces como diferentes. Son idénticos: sólo importa cuántos recibe cada niño.` }, { v: 10, why: r`Prueba la idea de estrellas y barras en la siguiente pantalla. La respuesta es $\binom{7}{2}$.` }],
              hint: "Alinea los 5 dulces y coloca 2 divisores para dividirlos en 3 grupos.",
              explain: r`Alinea 5 estrellas (dulces) y 2 barras (divisores): por ejemplo ★★|★|★★ significa 2, 1, 2. Cada disposición de 5 estrellas y 2 barras es una forma de repartirlas. Elige posiciones para las 2 barras entre 7 puntos: $\binom{7}{2} = 21$.`,
            },
            {
              type: 'numeric',
              title: "Al menos uno cada uno",
              prompt: "¿De cuántas maneras puedes compartir 10 monedas idénticas entre 4 personas para que cada persona reciba al menos una?",
              answer: C(9, 3),
              wrong: [{ v: C(13, 3), why: "Eso permite que la gente obtenga cero. Primero entregue una moneda a cada persona y luego reparta las 6 restantes." }],
              explain: r`Dale 1 a cada persona (4 monedas), dejando 6 para compartir libremente entre 4: $\binom{6 + 3}{3} = \binom{9}{3} = 84$.`,
            },
            {
              type: 'numeric',
              title: "Bolas de helado",
              prompt: r`Un cono contiene 3 bolas, elegidas entre 5 sabores; Se permiten repeticiones y el orden de las primicias no importa. ¿Cuántos conos diferentes hay?`,
              answer: C(7, 3),
              wrong: [{ v: 125, why: r`$5^3$ considera importante el orden de las primicias.` }, { v: C(5, 3), why: "Eso prohíbe repetir sabores." }],
              hint: "Piensa en repartir 3 bolas idénticas entre 5 sabores.",
              explain: r`Elegir 3 bolas con repetición de 5 sabores es compartir 3 estrellas entre 5 sabores: $\binom{3 + 4}{4} = 35$.`,
            },
            {
              type: 'mcq',
              title: "¿Cuándo se aplica?",
              prompt: r`¿Qué problema **no** es un problema de estrellas y barras?`,
              choices: [
                { t: "Entregar 5 premios diferentes a 3 personas.", ok: true },
                { t: "Repartir 5 dulces iguales entre 3 niños", why: "Este es el clásico problema de las barras y las estrellas." },
                { t: "Contar soluciones de a + b + c = 5 en números enteros ≥ 0", why: "Esto equivale a compartir 5 dulces idénticos." },
              ],
              explain: r`Las estrellas y barras necesitan elementos **idénticos**. Cada uno de los diferentes premios puede recaer en cualquiera de las 3 personas de forma independiente: $3^5 = 243$ formas, según el principio de multiplicación.`,
            },
            {
              type: 'interactive',
              title: "Colocar las barras",
              body: r`Siete dulces idénticos van a parar a tres niños. Dos barras cortan la fila de estrellas en tres grupos: las estrellas antes de la primera barra van a Ana, entre las barras a Ben, después de la segunda barra a Cat. Coloca las barras de modo que **Ana obtenga 2, Ben obtenga 0 y Cat obtenga 5**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 9, ymin: 0, ymax: 2, grid: false, axes: false, maxWidth: 520, height: 140,
                params: { b1: { min: 0, max: 7, step: 1, value: 3, label: "primer compás", color: 'ink', format: (v) => `después de las estrellas ${v}` }, b2: { min: 0, max: 7, step: 1, value: 5, label: "segunda barra", color: 'ink', format: (v) => `después de las estrellas ${v}` } },
                extra: ({ plot, p, s }) => { const lo = Math.min(p.b1, p.b2), hi = Math.max(p.b1, p.b2), seq = []; for (let k = 0; k < 7; k++) { if (k === lo) seq.push('|'); if (k === hi) seq.push('|'); seq.push(k < lo ? 'coral' : k < hi ? 'teal' : 'violet'); } while (seq.length < 9) seq.push('|'); return seq.map((c, i) => c === '|' ? s('line', { x1: plot.X(i + 0.5), x2: plot.X(i + 0.5), y1: plot.Y(0.3), y2: plot.Y(1.7), stroke: 'var(--ink)', 'stroke-width': 5, 'stroke-linecap': 'round' }) : s('text', { x: plot.X(i + 0.5), y: plot.Y(1) + 14, 'text-anchor': 'middle', style: 'font-size:40px', fill: `var(--${c})`, text: '★' })); },
                readout: (p) => { const lo = Math.min(p.b1, p.b2), hi = Math.max(p.b1, p.b2); return `Ana **${lo}** · Ben **${hi - lo}** · Gato **${7 - hi}**`; },
                goal: (p) => Math.min(p.b1, p.b2) === 2 && Math.max(p.b1, p.b2) === 2,
                hint: "Ben no recibe nada, por lo que las dos barras deben estar una al lado de la otra.",
                solution: { b1: 2, b2: 2 },
              },
              explain: r`Dos barras una al lado de la otra no le dan nada a Ben. Cada fila de 7 estrellas y 2 barras es una forma de compartir los dulces, y cada compartir es una fila, por lo que el conteo es el número de formas de elegir dónde van las 2 barras entre 9 lugares: $\binom{9}{2} = 36$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sumas de dados",
              prompt: r`¿Cuántas soluciones en números enteros no negativos tiene $x + y + z = 10$?`,
              answer: C(12, 2),
              wrong: [{ v: C(10, 2), why: r`Estrellas y barras: 10 estrellas y 2 barras forman 12 posiciones, entonces $\binom{12}{2}$.` }],
              explain: r`10 estrellas y 2 barras: soluciones $\binom{12}{2} = 66$.`,
            },
          ],
          recap: [
            r`Artículos idénticos $n$ entre personas $k$: $\binom{n+k-1}{k-1}$.`,
            "Para “al menos uno para cada uno”, dé uno a cada uno primero.",
            "Muchos problemas de conteo se convierten en \"ordenar algunos símbolos en una fila\".",
          ],
        },
      ],
    },
    {
      title: "Conteo inteligente",
      summary: "Superposiciones y garantías.",
      lessons: [
        {
          id: 'inclusion',
          title: "Inclusión-Exclusión",
          summary: "Corrección de superposiciones",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "No cuentes dos veces",
              body: r`¿Cuántos números del 1 al 100 son divisibles por 2 **o** 3? Hay 50 múltiplos de 2 y 33 de 3, pero $50 + 33$ cuenta los múltiplos de 6 dos veces. Réstalos una vez:
$$|A \cup B| = |A| + |B| - |A \cap B|$$
Este es el **principio de inclusión-exclusión**.`,
              widget: {
                kind: 'figure', w: 420, h: 200, maxWidth: 380, label: "Dos conjuntos superpuestos",
                draw: ({ s }) => [
                  s('circle', { cx: 160, cy: 100, r: 80, class: 'fl-blue', opacity: 0.35 }),
                  s('circle', { cx: 260, cy: 100, r: 80, class: 'fl-coral', opacity: 0.35 }),
                  s('text', { x: 120, y: 105, 'text-anchor': 'middle', class: 'lbl', text: "un solo" }),
                  s('text', { x: 300, y: 105, 'text-anchor': 'middle', class: 'lbl', text: "solo B" }),
                  s('text', { x: 210, y: 105, 'text-anchor': 'middle', class: 'lbl', text: "ambos" }),
                ],
              },
            },
            {
              type: 'numeric',
              title: "Dos o tres",
              prompt: r`¿Cuántos números enteros del 1 al 100 son divisibles por 2 o por 3?`,
              answer: 67,
              wrong: [{ v: 83, why: "Eso cuenta los múltiplos de 6 dos veces. Resta los 16 múltiplos de 6." }],
              explain: r`$50 + 33 - 16 = 67$.`,
            },
            {
              type: 'explain',
              title: "Tres juegos",
              body: r`Con tres conjuntos, suma los individuales, resta los pares, luego vuelve a sumar la triple superposición, que se sumó tres veces y se restó tres veces:
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$$
El patrón de signos alternos continúa para cualquier número de conjuntos.`,
            },
            {
              type: 'numeric',
              title: "Dos, tres o cinco",
              prompt: r`¿Cuántos números del 1 al 100 son divisibles por 2, 3 o 5?`,
              answer: 74,
              wrong: [{ v: 103, why: "Resta los pares (múltiplos de 6, 10 y 15) y vuelve a sumar los múltiplos de 30." }, { v: 71, why: "No olvides volver a sumar los 3 múltiplos de 30." }],
              explain: r`$50 + 33 + 20 - 16 - 10 - 6 + 3 = 74$. Entonces, 26 números hasta 100 no comparten ningún factor con 30. (Ésta es la idea detrás de la función totient de Euler).`,
            },
            {
              type: 'explain',
              title: "Papá Noel secreto",
              body: r`Todos en una fiesta ponen su nombre en un sombrero y dibujan uno. Un **trastorno** es un sorteo en el que **nadie** obtiene su propio nombre. La inclusión-exclusión los cuenta:
$$D(n) = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \cdots \pm \frac{1}{n!}\right)$$
Para 3 personas: $D(3) = 6\left(1 - 1 + \frac12 - \frac16\right) = 2$.`,
            },
            {
              type: 'numeric',
              title: "Cuatro amigos",
              prompt: r`¿De cuántas maneras pueden 4 amigos sacar nombres para que ninguno saque el suyo?`,
              answer: 9,
              wrong: [{ v: 24, why: "Eso cuenta todos los sorteos, incluidos aquellos en los que alguien obtiene su propio nombre." }, { v: 6, why: r`$D(4) = 24\left(1 - 1 + \frac12 - \frac16 + \frac1{24}\right)$.` }],
              explain: r`Trastornos $24\left(\frac12 - \frac16 + \frac{1}{24}\right) = 12 - 4 + 1 = 9$ de 24 sorteos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Acercándose a 1/e",
              prompt: r`La probabilidad de que un sorteo aleatorio sea un trastorno es $D(n)/n!$. Encuentra el tamaño de grupo **más pequeño** para el cual esta probabilidad esté dentro de 0,001 de $\frac1e \approx 0.36788$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 0.6, grid: 1, gridY: 0.1, height: 260, axes: { xlabel: "numero de personas", ylabel: "P (nadie tiene su propio nombre)" },
                params: { n: { min: 2, max: 12, step: 1, value: 2, slider: false } },
                curves: [{ f: () => 1 / Math.E, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.n, y: (p) => derange(p.n) / fact(p.n), drag: { x: 'n' }, color: 'violet' }],
                extra: ({ plot, s }) => Array.from({ length: 11 }, (_, i) => i + 2).map((n) => s('circle', { cx: plot.X(n), cy: plot.Y(derange(n) / fact(n)), r: 4, class: 'fl-ink' })),
                readout: (p) => r`$n = ${p.n}$: $\frac{D(${p.n})}{${p.n}!} = \frac{${derange(p.n)}}{${fact(p.n)}} = ${(derange(p.n) / fact(p.n)).toFixed(5)}$`,
                goal: (p) => Math.abs(derange(p.n) / fact(p.n) - 1 / Math.E) < 0.001 && Math.abs(derange(p.n - 1) / fact(p.n - 1) - 1 / Math.E) >= 0.001,
                hint: "Los valores zigzaguean alrededor de la línea discontinua, acercándose cada vez.",
                solution: { n: 6 },
              },
              explain: r`En $n = 6$: $\frac{265}{720} \approx 0.36806$, dentro de 0,0002 de $\frac1e$. La serie en la fórmula es exactamente la serie para $e^{-1}$, por lo que la respuesta apenas depende del tamaño del grupo: alrededor del 37% de las veces, nadie empata.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Alguien consigue lo suyo",
              prompt: r`En un gran Papá Noel Secreto, ¿cuál es la probabilidad (como porcentaje, número entero más cercano) de que **al menos una** persona saque su propio nombre?`,
              unit: '%',
              answer: 63,
              tol: 0.6,
              wrong: [{ v: 37, why: "Esa es la posibilidad de que nadie lo haga. Toma el complemento." }, { v: 100, why: "Es probable, pero no seguro: alrededor del 37% de los empates son trastornos." }],
              explain: r`$1 - \frac1e \approx 0.632$: alrededor del 63%, por lo que los redibujos son comunes. Sorprendentemente, esto apenas cambia si hay 10 personas o 10.000.`,
            },
          ],
          recap: [
            r`$|A \cup B| = |A| + |B| - |A \cap B|$; con más conjuntos, los signos se alternan.`,
            r`Trastornos: $D(n) = n!\sum_k (-1)^k/k!$.`,
            r`La posibilidad de un trastorno se acerca a $1/e \approx 37\%$.`,
          ],
        },
        {
          id: 'pigeonhole',
          title: "El principio del casillero",
          summary: "Garantías de contar",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Demasiadas palomas",
              body: r`Si coloca más de $k$ palomas en los agujeros $k$, algún agujero debe contener al menos dos. De manera más general, palomas $n$ en hoyos $k$ significan que algún hoyo contiene al menos $\left\lceil \frac{n}{k} \right\rceil$ (redondeado hacia arriba).

Suena obvio, pero este **principio de encasillamiento** demuestra hechos sorprendentes, sin encontrar el ejemplo real.`,
            },
            {
              type: 'numeric',
              title: "Calcetines en la oscuridad",
              prompt: r`Un cajón contiene muchos calcetines negros, blancos y grises. En la oscuridad, ¿cuántos debes sacar para estar **seguro** de un par que coincida?`,
              answer: 4,
              wrong: [{ v: 3, why: "Es posible que obtenga uno de cada color. Un calcetín más debe coincidir con uno de ellos." }, { v: 2, why: "Dos calcetines pueden ser de diferentes colores." }],
              explain: r`3 colores son los agujeros. Con 3 calcetines podrías conseguir uno de cada; el 4º debe coincidir con uno de ellos.`,
            },
            {
              type: 'numeric',
              title: "Cumpleaños compartidos",
              prompt: r`¿Cuántas personas deben haber en una habitación para **garantizar** que dos cumplan años (contando el 29 de febrero)?`,
              answer: 367,
              wrong: [{ v: 366, why: "Con 366 personas, cada uno podría tener un día diferente, el 29 de febrero incluido." }, { v: 23, why: "Eso da un 50% de posibilidades. Una garantía necesita 367." }],
              explain: r`366 cumpleaños posibles, por lo que 367 personas garantizan una coincidencia. Compárese con el problema del cumpleaños: sólo 23 personas hacen una coincidencia **probable**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Tres en un mes",
              prompt: r`Encuentra el tamaño de grupo **más pequeño** que garantice que al menos 3 personas nacieron en el mismo mes.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 5, grid: 4, gridY: 1, height: 240, axes: { xlabel: "gente", ylabel: "garantizado en el mes más ocupado" },
                params: { n: { min: 1, max: 40, step: 1, value: 13, slider: false } },
                curves: [{ f: (x) => Math.ceil(Math.max(1, Math.round(x)) / 12), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.n, y: (p) => Math.ceil(p.n / 12), drag: { x: 'n' }, color: 'coral' }],
                readout: (p) => r`Personas ${p.n}: algún mes tiene al menos $\lceil ${p.n}/12 \rceil = ${Math.ceil(p.n / 12)}$`,
                goal: (p) => Math.ceil(p.n / 12) >= 3 && Math.ceil((p.n - 1) / 12) < 3,
                hint: "Con 24 personas, cada mes podría tener exactamente 2.",
                solution: { n: 25 },
              },
              explain: r`24 personas se podrían repartir exactamente 2 por mes, pero el día 25 debe hacer algún mes 3: $\left\lceil \frac{25}{12} \right\rceil = 3$.`,
            },
            {
              type: 'mcq',
              title: "Pelos en la cabeza",
              prompt: r`Una cabeza humana tiene como máximo unos 150.000 cabellos y Londres tiene unos 9 millones de habitantes. ¿Qué podemos concluir?`,
              choices: [
                { t: "Al menos dos londinenses tienen exactamente la misma cantidad de pelos; de hecho, al menos 60 lo hacen", ok: true },
                { t: "Nada: habría que contar los pelos de todos", why: "El principio del casillero lo garantiza sin contar a nadie." },
                { t: "Es probable pero no seguro", why: "Es cierto: hay mucha más gente que el número posible de cabellos." },
              ],
              explain: r`Alrededor de 150.001 conteos posibles (0 a 150.000) son los agujeros; 9 millones de personas son las palomas. Algunos recuentos son compartidos por al menos $\left\lceil \frac{9{,}000{,}000}{150{,}001} \right\rceil = 60$ personas. Sabemos que es verdad sin saber quién.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Puntos en un cuadrado",
              widget: {
                kind: 'figure', h: 260, label: "Un cuadrado unitario dividido en cuatro cuadrados más pequeños, con cinco puntos.", maxWidth: 420,
                draw: () => {
                  const s = 200, x0 = 200, y0 = 25, pts = [[0.2, 0.25], [0.8, 0.2], [0.3, 0.8], [0.62, 0.66], [0.88, 0.9]];
                  return [Dw.box(x0, y0, s, s, 'blue', { soft: true, stroke: 'ink', rx: 0 }), Dw.seg([x0 + s / 2, y0], [x0 + s / 2, y0 + s], { dash: '6 5', width: 2 }), Dw.seg([x0, y0 + s / 2], [x0 + s, y0 + s / 2], { dash: '6 5', width: 2 }),
                    ...pts.map(([a, b]) => Dw.dot(x0 + a * s, y0 + b * s, 'coral', 7)), Dw.label(x0 + s / 2, y0 + s + 24, '1', { size: 15 }), Dw.label(x0 + s / 4, y0 - 6, '½', { size: 14, color: 'ink-2' })];
                },
              },
              prompt: r`Se colocan cinco puntos en cualquier lugar de un cuadrado $1 \times 1$. Divide el cuadrado en cuatro cuadrados $\frac12 \times \frac12$: dos puntos deben compartir uno. ¿Cuál es la distancia más grande que podrían entonces estar separados? (3 decimales).`,
              hint: r`Dos puntos en el mismo cuadrado pequeño pueden estar como máximo tan separados como la diagonal de ese cuadrado.`,
              answer: Math.SQRT2 / 2,
              tol: 0.001,
              wrong: [{ v: 0.5, why: "Dos puntos en un cuadrado pequeño pueden estar en esquinas opuestas: su diagonal." }, { v: Math.SQRT2, tol: 0.001, why: "Esa es la diagonal de todo el cuadrado. Los dos puntos comparten un pequeño cuadrado." }],
              explain: r`La diagonal de un cuadrado $\frac12 \times \frac12$ es $\frac{\sqrt2}{2} \approx 0.707$. Entonces, entre cinco puntos cualesquiera en un cuadrado unitario, algunos dos están separados como máximo por 0,707, cualquiera que sea la disposición.`,
            },
          ],
          recap: [
            r`Artículos $n$ en cajas $k$: alguna caja tiene al menos $\lceil n/k \rceil$.`,
            "Garantiza que las cosas existen sin encontrarlas.",
            "Elige inteligentemente los “agujeros”: colores, meses, cuadritos.",
          ],
        },
      ],
    },
  ],
};
