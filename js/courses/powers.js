import { fix } from '../lib/svg.js';

const r = String.raw;

const SCALE = [
  [-15, 'a proton'], [-10, "un átomo"], [-9, "una hélice de ADN (ancho)"], [-7, 'a virus'], [-6, 'a bacterium'], [-5, "un glóbulo rojo"], [-4, "un cabello humano (ancho)"],
  [-3, "un grano de sal"], [-2, 'a fingernail'], [-1, 'a mouse'], [0, "una persona"], [1, 'a house'], [2, "un campo de futbol"], [3, "un pequeño pueblo"],
  [4, 'a city'], [5, 'a country (small)'], [6, "un país grande"], [7, "la tierra"], [8, "la distancia Tierra-Luna"], [9, "el sol"], [11, "la distancia Tierra-Sol"],
  [13, "el sistema solar"], [16, "un año luz"], [21, "la vía láctea"], [26, "el universo observable"],
];
const nearest = (n) => SCALE.reduce((a, b) => (Math.abs(b[0] - n) < Math.abs(a[0] - n) ? b : a));

// Babylonian (Heron's) method for √50: replace a rectangle a × 50/a by one whose side is the average of a and 50/a
const HERON = (() => { const out = [5]; for (let i = 0; i < 4; i++) { const a = out[out.length - 1]; out.push((a + 50 / a) / 2); } return out; })();
const heronAt = (t) => { const k = Math.min(3, Math.floor(t / 3.2)), u = Math.min(1, Math.max(0, ((t - 3.2 * k) - 1.4) / 1.4)), e = u * u * (3 - 2 * u); return { k, a: HERON[k] + (HERON[k + 1] - HERON[k]) * e }; };

export default {
  id: 'powers',
  subject: 'math',
  title: "Potencias y raíces",
  level: "Básico",
  cover: 'powers',
  tagline: "Reglas de exponentes, duplicación, raíces, notación científica, potencias de diez y estimaciones de Fermi.",
  description: r`Las potencias nos permiten escribir números enormes y diminutos de forma compacta, desde el ancho de un átomo hasta el tamaño del universo. Domina las reglas de los exponentes, siente el poder explosivo de la duplicación, encuentra sentido a las raíces y estímalas, usa la notación científica con fluidez, recorre el universo en potencias de diez y aprende a estimar casi cualquier cosa con un margen de factor de diez.`,
  chapters: [
    {
      title: "Exponentes",
      summary: "La multiplicación repetida, sus reglas y su poder.",
      lessons: [
        {
          id: 'exponent-rules',
          title: "Reglas de exponente",
          summary: "Por qué funcionan las reglas",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Las reglas",
              body: r`$a^n$ significa copias $n$ de $a$ multiplicadas. Contar copias da todas las reglas:

| regla | Ejemplo | ¿Por qué? |
|---|---|---|
| $a^m \cdot a^n = a^{m+n}$ | $10^2 \cdot 10^3 = 10^5$ | las copias se suman |
| $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{3^5}{3^2} = 3^3$ | copias cancelar |
| $(a^m)^n = a^{mn}$ | $(2^3)^2 = 2^6$ | Grupos $n$ de copias $m$ |
| $(ab)^n = a^n b^n$ | $(2 \cdot 5)^3 = 2^3 \cdot 5^3$ | reorganizar las copias |
| $a^0 = 1$ | $7^0 = 1$ | $\dfrac{a^n}{a^n} = 1$ |
| $a^{-n} = \dfrac{1}{a^n}$ | $2^{-3} = \dfrac18$ | sigue dividiendo por $a$ |`,
            },
            {
              type: 'numeric',
              title: "Multiplicar poderes",
              prompt: r`¿Qué es $2^3 \times 2^4$, escrito como una potencia de 2? Ingrese el exponente.`,
              lhs: r`$2^{?}$, $\; ? =$`,
              answer: 7,
              wrong: [{ v: 12, why: r`Escríbalo: $(2 \cdot 2 \cdot 2) \times (2 \cdot 2 \cdot 2 \cdot 2)$. Son siete 2 multiplicados, por lo que los exponentes se suman.` }],
              explain: r`$2^3 \times 2^4 = (2 \cdot 2 \cdot 2)(2 \cdot 2 \cdot 2 \cdot 2) = 2^7$. Cuenta los 2: los exponentes **suma**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Bajando los poderes",
              body: r`Cada paso hacia la izquierda se divide por 2. Mueve el exponente por debajo de cero y observa lo que sucede.`,
              widget: {
                kind: 'graph', xmin: -4.6, xmax: 5.6, ymin: 0, ymax: 34, grid: false, axes: false, height: 240,
                params: { n: { min: -4, max: 5, step: 1, value: 3, label: "exponente sustantivo, masculino—", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let k = -4; k <= 5; k++) {
                    const v = 2 ** k, on = k === p.n;
                    els.push(s('rect', { x: plot.X(k - 0.38), y: plot.Y(v), width: plot.X(k + 0.38) - plot.X(k - 0.38), height: Math.max(1.5, plot.Y(0) - plot.Y(v)), rx: 3, class: on ? 'fl-violet' : 'fl-violet-soft' }));
                    els.push(s('text', { x: plot.X(k), y: plot.Y(0) + 18, class: 'tick', 'text-anchor': 'middle', text: String(k) }));
                  }
                  return els;
                },
                readout: (p) => (p.n >= 0 ? r`$2^{${p.n}} = ${2 ** p.n}$` : r`$2^{${p.n}} = \dfrac{1}{2^{${-p.n}}} = \dfrac{1}{${2 ** -p.n}} = ${fix(2 ** p.n, 4)}$`),
              },
              after: r`El patrón nunca llega a cero ni se vuelve negativo: sigue reduciéndose a la mitad. $2^0 = 1$, $2^{-1} = \tfrac12$, $2^{-2} = \tfrac14$,… Un exponente negativo significa "dividir", no "negativo".`,
            },
            {
              type: 'mcq',
              title: "Poder cero",
              prompt: r`¿Por qué $5^0 = 1$ (en lugar de 0)?`,
              choices: [
                { t: r`Porque $5^0 = \frac{5^3}{5^3} = 1$: el patrón de dividir por 5 cada paso lleva a 1`, ok: true },
                { t: "Es una convención arbitraria", why: "No es arbitrario: es el único valor que mantiene funcionando las reglas de los exponentes." },
                { t: "Realmente debería ser 0", why: r`Sigue el patrón $125, 25, 5, \ldots$: cada paso se divide entre 5 y $5 \div 5 = 1$.` },
              ],
              explain: r`Camine hacia abajo: $5^3 = 125$, $5^2 = 25$, $5^1 = 5$, y cada paso se divide por 5. Un paso más da $5^0 = 1$ y el siguiente da $5^{-1} = \tfrac15$.`,
            },
            {
              type: 'numeric',
              title: "Poderes negativos",
              prompt: r`¿Qué es $2^{-3}$? (Dé un decimal o una fracción).`,
              answer: 0.125,
              wrong: [{ v: -8, why: r`Un exponente negativo significa un número recíproco, no negativo: $2^{-3} = \frac{1}{2^3}$.` }, { v: -6, why: r`$2^{-3} = \frac{1}{8}$.` }],
              explain: r`$2^{-3} = \frac{1}{2^3} = \frac18 = 0.125$.`,
            },
            {
              type: 'numeric',
              title: "Productos inteligentes",
              prompt: r`Sin calculadora: ¿qué es $2^5 \times 5^5$?`,
              answer: 100000,
              wrong: [{ v: 1e10, relTol: 0.01, why: r`Utiliza $(ab)^n = a^n b^n$ al revés: $2^5 \times 5^5 = (2 \times 5)^5$.` }],
              explain: r`$2^5 \times 5^5 = (2 \times 5)^5 = 10^5 = 100{,}000$. Emparejar números de 2 con 5 para formar 10 es un poderoso truco de cálculo mental.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Simplificar",
              prompt: r`Simplifica $\dfrac{(2^5)^2 \times 2^{-3}}{2^4}$ a una sola potencia de 2. ¿Cuál es el exponente?`,
              answer: 3,
              wrong: [{ v: 0, why: r`$(2^5)^2 = 2^{10}$. Entonces $10 - 3 - 4$.` }, { v: 10, why: "Esa es sólo la primera parte del numerador. Incluya los otros factores." }],
              explain: r`$(2^5)^2 = 2^{10}$. Luego $2^{10} \times 2^{-3} = 2^7$ y $2^7 / 2^4 = 2^3$. Entonces el exponente es 3.`,
            },
          ],
          recap: [
            r`La multiplicación suma exponentes. Al dividirlos se restan. Un poder de un poder los multiplica.`,
            r`$a^0 = 1$ y $a^{-n} = 1/a^n$ se derivan del patrón de reducción a la mitad (o división).`,
            "En caso de duda, escriba las copias.",
          ],
        },
        {
          id: 'doubling',
          title: "El poder de duplicar",
          summary: "Exponencial supera a todo",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Granos en un tablero de ajedrez",
              body: r`Una antigua leyenda habla de un inventor inteligente que pidió al rey una modesta recompensa: un grano de arroz en la primera casilla de un tablero de ajedrez, dos en la segunda, cuatro en la tercera, doblándose cada vez para las 64 casillas.

El rey se rió y estuvo de acuerdo. Square $n$ obtiene granos $2^{n-1}$. La primera fila no es nada especial: el octavo cuadrado tiene sólo 128 granos. Pero doblar tiene una forma de huir.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un millón de granos",
              prompt: r`¿En qué cuadrado la pila alcanza por primera vez **más de un millón** de granos? Muévete por el tablero.`,
              widget: {
                kind: 'graph', xmin: 0.5, xmax: 30.5, ymin: 0, ymax: 9.6, grid: false, height: 260, padL: 52,
                axes: { xlabel: "cuadrado", ylabel: "granos", yfmt: (v) => (Number.isInteger(v) && v % 3 === 0 ? `10${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'][v]}` : ''), xticks: 5, xAt: 0.5 },
                params: { n: { min: 1, max: 30, step: 1, value: 8, label: "cuadrado", color: 'amber' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let k = 1; k <= 30; k++) {
                    const lg = Math.log10(2 ** (k - 1));
                    els.push(s('rect', { x: plot.X(k - 0.38), y: plot.Y(lg), width: plot.X(k + 0.38) - plot.X(k - 0.38), height: Math.max(1, plot.Y(0) - plot.Y(lg)), rx: 2, class: k === p.n ? 'fl-amber' : k < p.n ? 'fl-amber-soft' : 'fl-surface' }));
                  }
                  els.push(s('line', { x1: plot.X(0.5), x2: plot.X(30.5), y1: plot.Y(6), y2: plot.Y(6), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  els.push(s('text', { x: plot.X(1), y: plot.Y(6) - 6, class: 'tick', text: "un millón" }));
                  return els;
                },
                readout: (p) => r`cuadrado ${p.n}: granos $2^{${p.n - 1}} = ${(2 ** (p.n - 1)).toLocaleString('es-ES').replace(/,/g, '{,}')}$`,
                goal: (p) => p.n === 21,
                hint: r`$2^{10} = 1024 \approx 1000$, entonces $2^{20} \approx 1000 \times 1000$. ¿Qué cuadrado tiene granos $2^{20}$?`,
                solution: { n: 21 },
              },
              explain: r`El cuadrado 21 contiene granos $2^{20} = 1{,}048{,}576$. (El eje vertical es logarítmico: cada paso hacia arriba es diez veces más). El hecho práctico $2^{10} = 1024 \approx 10^3$ significa que cada 10 duplicaciones se multiplica por aproximadamente mil.`,
            },
            {
              type: 'numeric',
              title: "Diez duplicaciones, mil",
              prompt: r`Desde $2^{10} = 1024 \approx 10^3$, treinta duplicaciones se multiplican por aproximadamente $10^{?}$. ¿Cuál es el poder que falta?`,
              answer: 9,
              explain: r`$2^{30} = (2^{10})^3 \approx (10^3)^3 = 10^9$: mil millones. Este truco de "diez duplicaciones ≈ mil" hace que el crecimiento exponencial sea fácil de estimar mentalmente.`,
            },
            {
              type: 'numeric',
              title: "La ultima plaza",
              prompt: r`Usando $2^{10} \approx 10^3$, ¿cuántos granos aproximadamente van en el cuadrado 64, $2^{63}$? Da la potencia de diez.`,
              lhs: r`$\approx 10^{?}$, $\; ? =$`,
              hint: r`Divide las 63 duplicaciones en seis lotes de diez, más 3 más: $2^{63} = 2^3 \times (2^{10})^6$. Cada $2^{10}$ se trata de $10^3$.`,
              answer: 19,
              tol: 0.5,
              wrong: [{ v: 63, why: r`$2^{63}$ no es $10^{63}$. Cada $2^{10}$ se trata de $10^3$: $2^{63} = 2^3 \times (2^{10})^6 \approx 8 \times 10^{18}$.` }, { v: 18, why: r`$2^{63} \approx 8 \times 10^{18} \approx 10^{19}$ a la potencia más cercana.` }],
              explain: r`$2^{63} = 2^3 \times (2^{10})^6 \approx 8 \times 10^{18}$, sobre granos $10^{19}$. El valor exacto es $9.2 \times 10^{18}$. Aproximadamente 25 mg por grano, son más de 200 mil millones de toneladas de arroz, cientos de años de la cosecha total del mundo.`,
            },
            {
              type: 'mcq',
              title: "Hojas de lirio",
              prompt: r`Los nenúfares cubren un estanque y duplican su área cada día. El estanque queda completamente cubierto el día 30. ¿En qué día quedó medio cubierto?`,
              choices: [
                { t: "Día 29", ok: true },
                { t: "Día 15", why: "La mitad del tiempo no significa la mitad del área. Dado que el área se duplica diariamente, la mitad de la cobertura llega justo un día antes de que sea total." },
                { t: "Día 20", why: "Trabaje al revés: lleno el día 30, así que medio lleno el día 29." },
              ],
              explain: r`Día 29: una duplicación antes de llenarse. El día 25 solo estaba cubierto $\frac{1}{32}$, apenas perceptible. El crecimiento exponencial parece inofensivo hasta el final, razón por la cual es tan fácil subestimarlo.`,
            },
            { /*anim:powers*/
              type: 'explain',
              kicker: "Explora",
              title: "Más que todo el resto",
              body: r`Aquí están los cuadrados dibujados a escala, uno tras otro. A la derecha, el {amber:stack} acumula todos los cuadrados hasta el momento. Observa cómo llega cada {coral:new square} y compárelo con la pila.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 23.6, ymin: -0.12, ymax: 1.12, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 0.6, max: 20, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const N = Math.floor(p.t), f = p.t - N;
                  const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
                  const a = ease(f / 0.45), b = ease((f - 0.5) / 0.45);
                  const ymax = 2 ** (N - 1 + a);
                  const H = (v) => plot.Y(0) - plot.Y(Math.min(1.05, v / ymax));
                  const els = [s('line', { x1: plot.X(0.3), x2: plot.X(23.4), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.6 })];
                  const bar = (x, v, cls) => s('rect', { x: plot.X(x - 0.38), y: plot.Y(0) - H(v), width: plot.X(0.76) - plot.X(0), height: H(v), class: cls, rx: 2 });
                  for (let k = 1; k <= N; k++) if (k <= 20) els.push(bar(k, 2 ** (k - 1), k === N && a < 0.5 ? 'fl-coral' : 'fl-blue-soft'));
                  if (N + 1 <= 20 && b > 0) els.push(bar(N + 1, 2 ** N * b, 'fl-coral'));
                  // the stack: squares 1..N-1 in full, square N sliding in during the first half
                  let y0 = plot.Y(0);
                  for (let k = 1; k <= N; k++) {
                    const v = k < N ? 2 ** (k - 1) : 2 ** (k - 1) * a, sx = 22.6;
                    const hpx = (plot.Y(0) - plot.Y(v / ymax));
                    if (hpx > 0.4) els.push(s('rect', { x: plot.X(sx - 0.38), y: y0 - hpx, width: plot.X(0.76) - plot.X(0), height: hpx, class: k % 2 ? 'fl-amber' : 'fl-amber-soft' }));
                    y0 -= hpx;
                  }
                  const T = (x, y, text, o = {}) => s('text', { x, y, 'text-anchor': o.a || 'middle', class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));${o.fill ? 'fill:' + o.fill : ''}`, text });
                  if (N) els.push(T(plot.X(22.6), plot.Y(0) + 18, `1 a ${N}`, { fill: 'var(--amber)' }));
                  if (N + 1 <= 20 && b > 0) els.push(T(plot.X(N + 1), plot.Y(0) + 18, `#${N + 1}`, { fill: 'var(--coral)' }));
                  if (N + 1 <= 20 && b > 0) els.push(s('line', { x1: plot.X(N + 1.5), x2: plot.X(22.2), y1: plot.Y(0) - H(2 ** N - 1), y2: plot.Y(0) - H(2 ** N - 1), stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  if (N + 1 <= 20 && b > 0) els.push(T(plot.X(N + 1), plot.Y(Math.min(1.05, (2 ** N * b) / ymax)) - 8, "nueva", { fill: 'var(--coral)' }));
                  return els;
                },
                readout: (p) => { const N = Math.min(19, Math.floor(p.t)); return N ? `cuadrado ${N + 1}: granos ${(2 ** N).toLocaleString('es-ES')} · cuadrados 1 a ${N} juntos: ${(2 ** N - 1).toLocaleString('es-ES')}` : "cuadrado 1: 1 grano"; },
              },
              after: r`Cada nuevo cuadrado contiene **un grano más que todos los cuadrados anteriores juntos**: $1 + 2 + 4 + \dots + 2^{n-1} = 2^n - 1$. Cada vez, los cuadrados antiguos se reducen a la mitad de la altura de la imagen y el más nuevo la llena. El panorama nunca cambia, sólo cambian los números. Por eso, un día antes del final, los nenúfares cubren la mitad del estanque: en el crecimiento exponencial, el último paso es siempre tan grande como toda la historia.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Reducir a la mitad",
              prompt: r`La duplicación también funciona al revés. La cantidad de medicamento en el cuerpo se reduce a la mitad cada 6 horas. ¿Qué fracción queda después de 24 horas?`,
              answer: 1 / 16,
              tol: 0.001,
              wrong: [{ v: 0.25, why: "24 horas son cuatro mitades, no dos." }, { v: 0.5 / 4, tol: 0.001, why: r`Reducir a la mitad cuatro veces multiplica por $\left(\frac12\right)^4$.` }],
              explain: r`Reducciones a la mitad de $= 4$ de 24 horas: $\left(\frac12\right)^4 = 2^{-4} = \frac{1}{16}$. Las mismas matemáticas rigen la desintegración radiactiva y el enfriamiento de bebidas calientes.`,
            },
          ],
          recap: [
            r`Duplicar $n$ multiplica por $2^n$; Comienza lentamente y luego explota.`,
            r`$2^{10} \approx 10^3$: cada 10 duplicaciones es aproximadamente mil veces.`,
            r`Reducir a la mitad $n$ multiplica por $2^{-n}$.`,
          ],
        },
        {
          id: 'roots',
          title: "Raíces",
          summary: "Deshacer poderes",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Raíces como potencias fraccionarias",
              body: r`La **raíz cuadrada** $\sqrt{a}$ es el número no negativo cuyo cuadrado es $a$. La **raíz cúbica** $\sqrt[3]{a}$ se convierte en cubos a $a$.

Las raíces encajan en las reglas de los exponentes como potencias fraccionarias:
$$\sqrt{a} = a^{1/2}, \qquad \sqrt[3]{a} = a^{1/3}$$
¿Por qué? Porque $(a^{1/2})^2 = a^{1/2 \cdot 2} = a^1 = a$.

Una potencia como $a^{2/3}$ combina ambas: la parte inferior de la fracción es la raíz, la parte superior es la potencia. Saca la raíz cúbica y luego eleva al cuadrado: $27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9$.

Regla útil: $\sqrt{ab} = \sqrt a \sqrt b$, entonces $\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt2$. Para simplificar una raíz, busca el **número cuadrado** más grande (4, 9, 16, 25, 36,…) que la divide.`,
            },
            {
              type: 'numeric',
              title: "Lado de un cuadrado",
              prompt: "Un cuadrado tiene una superficie de 49 m². ¿Cuánto mide cada lado?",
              unit: 'm',
              answer: 7,
              wrong: [{ v: 24.5, why: "Área = lado × lado, no 2 × lado. ¿Qué número multiplicado por sí mismo da 49?" }, { v: 12.25, why: "Eso es 49 ÷ 4. Necesitas el número que, elevado al cuadrado, da 49." }],
              explain: r`$\sqrt{49} = 7$, porque $7 \times 7 = 49$. La raíz cuadrada deshace la elevación al cuadrado.`,
            },
            {
              type: 'numeric',
              title: "Un cubo",
              prompt: r`Un tanque de agua en forma de cubo contiene $8\text{ m}^3$. ¿Cuánto mide cada borde?`,
              unit: 'm',
              answer: 2,
              wrong: [{ v: 2.83, tol: 0.01, why: r`Ese es $\sqrt8$. El volumen de un cubo es arista³, así que saca la raíz cúbica.` }, { v: 8 / 3, tol: 0.01, why: r`El volumen es borde × borde × borde, no 3 × borde.` }],
              explain: r`$\sqrt[3]{8} = 2$, porque $2 \times 2 \times 2 = 8$. Un depósito de 1000 litros (1 m³) tiene bordes de 1 m; para contener 8 veces más, solo es necesario doblar los bordes.`,
            },
            {
              type: 'numeric',
              title: "Poder fraccionario",
              prompt: r`¿Qué es $8^{2/3}$?`,
              answer: 4,
              wrong: [{ v: 5.33, tol: 0.01, why: r`$8^{2/3}$ significa raíz cúbica primero (2), luego cuadrado: $2^2$.` }, { v: 16, why: r`$8^{2/3} = (8^{1/3})^2 = 2^2$.` }],
              explain: r`$8^{2/3} = \left(8^{1/3}\right)^2 = 2^2 = 4$.`,
            },
            {
              type: 'mcq',
              title: "Simplificar una raíz",
              prompt: r`¿Qué expresión es igual a $\sqrt{72}$ y tiene el radical completamente simplificado?`,
              cols: 2,
              choices: [
                { t: r`$6\sqrt2$`, ok: true },
                { t: r`$36\sqrt2$`, why: r`$\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36}\sqrt2 = 6\sqrt2$.` },
                { t: r`$8\sqrt9$`, why: r`$8\sqrt9 = 24$ y $24^2 = 576$, no 72.` },
                { t: r`$2\sqrt{18}$`, why: r`Eso es igual a $\sqrt{72}$, pero no está completamente simplificado: $\sqrt{18} = 3\sqrt2$.` },
              ],
              explain: r`Encuentra el factor cuadrado más grande: $72 = 36 \times 2$, entonces $\sqrt{72} = 6\sqrt2 \approx 8.49$. ($2\sqrt{18}$ también es correcto, pero no está completamente simplificado).`,
            },
            {
              type: 'interactive',
              title: "Un cuadrado de área 50",
              body: r`Arrastra la esquina para formar un cuadrado con un área de exactamente 50 unidades cuadradas. ¿Cuánto mide su lado?`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 10, ymin: -0.5, ymax: 10, grid: 1, maxWidth: 400, axes: { xticks: 1, yticks: 1 },
                params: { a: { min: 1, max: 9.5, step: 0.01, value: 5, slider: false } },
                extra: ({ plot, p, s }) => [s('rect', { x: plot.X(0), y: plot.Y(p.a), width: plot.X(p.a) - plot.X(0), height: plot.Y(0) - plot.Y(p.a), class: Math.abs(p.a * p.a - 50) < 0.15 ? 'fl-teal-soft' : 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 2.5 })],
                points: [{ x: (p) => p.a, y: (p) => p.a, drag: { fn: (x, y) => ({ a: Math.max(1, Math.min(9.5, (x + y) / 2)) }), key: 'a' }, color: 'coral' }],
                readout: (p) => `lado ${p.a.toFixed(2)} · área **${(p.a * p.a).toFixed(2)}**`,
                goal: (p) => Math.abs(p.a * p.a - 50) < 0.15,
                hint: "7² = 49, por lo que el lado es un poco más que 7.",
                solution: { a: 7.07 },
              },
              explain: r`El lado es $\sqrt{50} \approx 7.07$: poco más de 7, porque $7^2 = 49$. Nunca sale exactamente: $\sqrt{50} = 5\sqrt2$ es irracional, por lo que sus decimales continúan para siempre sin repetirse.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un desliz común",
              prompt: r`¿Es $\sqrt{9 + 16} = \sqrt9 + \sqrt{16}$?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: r`Comprueba: $\sqrt{25} = 5$, pero $3 + 4 = 7$.` },
              ],
              explain: r`$\sqrt{9 + 16} = \sqrt{25} = 5$, mientras que $\sqrt9 + \sqrt{16} = 7$. Las raíces se dividen en **multiplicación** ($\sqrt{ab} = \sqrt a\sqrt b$), pero no en **suma**. (Es exactamente por eso que el $c = \sqrt{a^2 + b^2}$ de Pitágoras no es solo el $a + b$).`,
            },
          ],
          recap: [
            r`$\sqrt{a} = a^{1/2}$ y $\sqrt[n]{a} = a^{1/n}$; las raíces cúbicas deshacen la cúbicación.`,
            r`$\sqrt{ab} = \sqrt a \sqrt b$: saca factores cuadrados para simplificar.`,
            "Las raíces no se dividen por la suma.",
          ],
        },
        {
          id: 'estimate-roots',
          title: "Estimación de raíces",
          summary: "Entre los cuadrados perfectos",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "La mayoría de las raíces nunca terminan",
              body: r`$\sqrt{49} = 7$ exactamente, pero $\sqrt{50}$ no es un número entero, ni siquiera una fracción. Su expansión decimal $7.0710678\ldots$ continúa eternamente sin repetirse: es **irracional**. Los antiguos griegos lo demostraron para $\sqrt2$, supuestamente para consternación de los seguidores de Pitágoras.

Entonces estimamos. Desde $7^2 = 49$ y $8^2 = 64$, $\sqrt{50}$ se encuentra entre 7 y 8, y muy cerca de 7.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Coloca la raíz",
              prompt: r`Arrastra el punto a $\sqrt{50}$ en la recta numérica, a la centésima más cercana. La lectura muestra el cuadrado de dónde se encuentra.`,
              widget: {
                kind: 'graph', xmin: 6.8, xmax: 8.2, ymin: -0.5, ymax: 0.6, grid: false, axes: false, height: 150,
                params: { x: { min: 7, max: 8, step: 0.01, value: 7.5, slider: false } },
                points: [{ x: (p) => p.x, y: () => 0, drag: { x: 'x' }, color: 'coral' }],
                extra: ({ plot, s }) => {
                  const els = [s('line', { x1: plot.X(7), x2: plot.X(8), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 })];
                  for (let i = 0; i <= 10; i++) {
                    const x = 7 + i / 10;
                    els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(i % 5 ? 0.1 : 0.2), y2: plot.Y(i % 5 ? -0.1 : -0.2), stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                  }
                  els.push(s('text', { x: plot.X(7), y: plot.Y(-0.42), class: 'lbl', 'text-anchor': 'middle', text: '7' }), s('text', { x: plot.X(7.5), y: plot.Y(-0.42), class: 'lbl', 'text-anchor': 'middle', text: '7.5' }), s('text', { x: plot.X(8), y: plot.Y(-0.42), class: 'lbl', 'text-anchor': 'middle', text: '8' }));
                  return els;
                },
                readout: (p) => r`$${p.x.toFixed(2)}^2 = ${(p.x * p.x).toFixed(4)}$`,
                goal: (p) => Math.abs(p.x - 7.07) < 0.005,
                hint: r`50 es sólo 1 más que 49, mientras que 64 es 15 más. Entonces $\sqrt{50}$ está muy cerca de 7.`,
                solution: { x: 7.07 },
              },
              explain: r`$7.07^2 = 49.98$ y $7.08^2 = 50.13$, entonces $\sqrt{50} \approx 7.07$. Un truco rápido: $\sqrt{49 + 1} \approx 7 + \frac{1}{2 \times 7} = 7.071$. Agregar un poco a un cuadrado agrega aproximadamente "ese poco dividido por el doble de la raíz".`,
            },
            {
              type: 'numeric',
              title: "Usando una raíz conocida",
              prompt: r`Dado $\sqrt2 \approx 1.414$, estime $\sqrt{200}$. (2 decimales.)`,
              answer: Math.sqrt(200),
              tol: 0.01,
              wrong: [{ v: 141.4, tol: 0.1, why: r`$\sqrt{200} = \sqrt{100}\sqrt{2} = 10\sqrt2$, no $100\sqrt2$.` }, { v: 1.414, tol: 0.001, why: "Ese es el propio √2. Saca el cuadrado factor 100." }],
              explain: r`$\sqrt{200} = \sqrt{100 \times 2} = 10\sqrt2 \approx 14.14$. Comprueba: $14^2 = 196$, entonces es poco más de 14 ✓.`,
            },
            {
              type: 'numeric',
              title: "Raíz de 50",
              prompt: r`Desde $\sqrt{49} = 7$, una buena estimación es $\sqrt{50} \approx 7 + \frac{1}{2 \times 7}$. ¿Qué aporta eso? (3 decimales).`,
              answer: 7 + 1 / 14,
              tol: 0.001,
              explain: r`$7 + \frac{1}{14} \approx 7.071$, y el valor verdadero es $7.0711$. Empujar la raíz hacia arriba con un pequeño $\epsilon$ eleva el cuadrado aproximadamente $2 \times 7 \times \epsilon$: $(7 + \epsilon)^2 \approx 49 + 14\epsilon$, por lo tanto $\epsilon \approx \frac{1}{14}$.`,
            },
            { /*anim2:powers*/
              type: 'explain',
              kicker: "Explora",
              title: "Cuadrando el rectángulo",
              body: r`Un método de la antigua Babilonia. Comience con cualquier rectángulo de área 50, digamos $5 \times 10$. No es un cuadrado: un lado es demasiado corto y el otro demasiado largo. Así que crea un nuevo rectángulo cuyo ancho sea el **promedio** de los dos lados y cuya altura mantenga el área en 50. Repita.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.6, xmax: 11, ymin: -0.8, ymax: 10.6, grid: false, axes: false, maxWidth: 380,
                animate: { param: 't', speed: 1, max: 13.5, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { a } = heronAt(p.t), h = 50 / a, r = Math.sqrt(50), els = [];
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(r), width: plot.X(r) - plot.X(0), height: plot.Y(0) - plot.Y(r), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(h), width: plot.X(a) - plot.X(0), height: plot.Y(0) - plot.Y(h), class: 'fl-blue', opacity: 0.35, stroke: 'var(--blue)', 'stroke-width': 2.5 }));
                  els.push(s('text', { x: plot.X(a / 2), y: plot.Y(0) + 17, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--blue)', text: fix(a, 4) }));
                  els.push(s('text', { x: plot.X(a) + 6, y: plot.Y(h / 2) + 4, class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--blue)', text: fix(h, 4) }));
                  return els;
                },
                readout: (p) => { const { k, a } = heronAt(p.t); return `paso ${k + 1}: ${fix(a, 5)} × ${fix(50 / a, 5)} · apuntando a $\\sqrt{50} = ${fix(Math.sqrt(50), 5)}\\ldots$`; },
              },
              after: r`Cada nuevo lado, $\frac12\left(a + \frac{50}{a}\right)$, se encuentra entre el ancho y el alto anteriores, y el rectángulo se ajusta hacia un cuadrado sorprendentemente rápido: $5$, luego $7.5$, $7.0833$, $7.07108$, y después de cuatro pasos llega a 9 decimales. (En su lugar, comience desde $7$, y el primer paso le dará $\frac{7 + 50/7}{2} = 7 + \frac{1}{14}$: la estimación de la última pregunta). El número de dígitos correctos aproximadamente **duplica** cada paso, razón por la cual las calculadoras todavía usan esta idea.`,
            },
            {
              type: 'numeric',
              title: "Una raíz cúbica",
              prompt: r`Desde $3^3 = 27$, una buena estimación es $\sqrt[3]{30} \approx 3 + \frac{30 - 27}{3 \times 3^2}$. ¿Qué aporta eso? (3 decimales).`,
              answer: 3 + 3 / 27,
              tol: 0.001,
              explain: r`$3 + \frac{3}{27} \approx 3.111$; el valor verdadero es 3,107. El mismo truco que para las raíces cuadradas: el cubo crece aproximadamente $3a^2$ por cada aumento de unidad cerca de $a$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Cuál es mayor?",
              prompt: r`¿Cuál es más grande: $\sqrt{10} + \sqrt{11}$ o $2\sqrt{10.5}$?`,
              cols: 2,
              choices: [
                { t: r`$2\sqrt{10.5}$`, ok: true },
                { t: r`$\sqrt{10} + \sqrt{11}$`, why: r`Cuadre ambos: $(\sqrt{10} + \sqrt{11})^2 = 21 + 2\sqrt{110}$, mientras que $(2\sqrt{10.5})^2 = 42 = 21 + 2\sqrt{110.25}$.` },
                { t: "Son iguales", why: "Extremadamente cercanos, pero no iguales: compara cuadrados." },
              ],
              hint: r`Ambos números son positivos, por lo que el que tenga el cuadrado más grande es más grande. Cuadre cada uno: $(\sqrt{10} + \sqrt{11})^2 = 10 + 11 + 2\sqrt{10}\sqrt{11}$ y $(2\sqrt{10.5})^2 = 4 \times 10.5$.`,
              explain: r`Cuadratura: $(\sqrt{10} + \sqrt{11})^2 = 21 + 2\sqrt{110}$ y $(2\sqrt{10.5})^2 = 21 + 2\sqrt{110.25}$. El segundo es mucho más grande (6,4807 frente a 6,4789). La curva de la raíz cuadrada se curva hacia abajo, por lo que la raíz de un promedio supera al promedio de las raíces.`,
            },
          ],
          recap: [
            "La mayoría de las raíces cuadradas son irracionales: decimales infinitos y sin repetición.",
            "Atrape una raíz entre cuadrados perfectos y luego refine.",
            r`$\sqrt{n^2 + d} \approx n + \frac{d}{2n}$ para $d$ pequeño.`,
          ],
        },
      ],
    },
    {
      title: "Grandes y pequeños",
      summary: "Notación científica, escala y estimación.",
      lessons: [
        {
          id: 'scientific',
          title: "Notación científica",
          summary: "Escribir números grandes y pequeños",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Potencias de diez",
              body: r`La notación científica escribe cualquier número como $a \times 10^n$ con $1 \le a < 10$:
- Masa de la Tierra: $5.97 \times 10^{24}$ kg
- Un glóbulo rojo: $8 \times 10^{-6}$ m de ancho
- Un átomo de hidrógeno: aproximadamente $10^{-10}$ m

Multiplicar es fácil: multiplica los números anteriores y suma los exponentes.
$$(3 \times 10^4)(2 \times 10^5) = 6 \times 10^9$$`,
            },
            {
              type: 'mcq',
              title: "Contar los ceros",
              prompt: "El Sol está a unos 150.000.000 km de distancia. ¿Cómo se escribe eso en notación científica?",
              cols: 2,
              choices: [
                { t: r`$1.5 \times 10^8$ kilómetros`, ok: true },
                { t: r`$15 \times 10^7$ kilómetros`, why: r`Ese es el valor correcto, pero la notación científica mantiene el primer número entre 1 y 10.` },
                { t: r`$1.5 \times 10^7$ kilómetros`, why: r`$10^7$ son 10 millones. 150 millones es $1.5 \times 10^8$.` },
                { t: r`$1.5 \times 10^9$ kilómetros`, why: r`Serían 1.500 millones de kilómetros, diez veces más.` },
              ],
              explain: r`$150{,}000{,}000 = 1.5 \times 100{,}000{,}000 = 1.5 \times 10^8$. La notación científica es un número de 1 a 10 veces una potencia de diez.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Números pequeños",
              prompt: r`Una bacteria mide 0,0000042 m de largo. Elige el exponente $n$ para que $4.2 \times 10^n$ sea igual a esta longitud.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2, grid: false, axes: false, height: 110,
                params: { n: { min: -9, max: 3, step: 1, value: -2, label: "exponente sustantivo, masculino—", color: 'teal' } },
                extra: ({ plot, p, s }) => {
                  const val = 4.2 * 10 ** p.n;
                  const str = p.n >= 0 ? String(Math.round(val * 10) / 10) : val.toFixed(-p.n + 1);
                  // the written-out decimal is the lesson here, so its length is meant to change
                  return [s('text', { x: plot.X(5), y: plot.Y(0.85), class: 'lbl', 'text-anchor': 'middle', style: 'font-size: 30px; fill: var(--ink)', 'data-free-digits': '', text: `${str} m` })];
                },
                readout: (p) => r`$4.2 \times 10^{${p.n}}$`,
                goal: (p) => p.n === -6,
                hint: "Cuenta cuántos lugares se mueve el punto decimal para pasar de 0,0000042 a 4,2.",
                solution: { n: -6 },
              },
              explain: r`El punto decimal se mueve 6 lugares a la derecha para obtener 4,2, por lo que la longitud es $4.2 \times 10^{-6}$ m: 4,2 micrómetros. Un exponente negativo significa que el número es menor que 1.`,
            },
            {
              type: 'numeric',
              title: "Multiplicar",
              prompt: r`¿Qué es $(4 \times 10^3) \times (5 \times 10^6)$, escrito como $2 \times 10^{n}$? Ingrese $n$.`,
              lhs: r`$n =$`,
              answer: 10,
              wrong: [{ v: 9, why: r`$4 \times 5 = 20 = 2 \times 10^1$, que suma una potencia más de diez: $10^{3+6+1}$.` }, { v: 18, why: "Suma los exponentes, no los multipliques." }],
              explain: r`$4 \times 5 = 20$ y $10^3 \times 10^6 = 10^9$, dando $20 \times 10^9 = 2 \times 10^{10}$.`,
            },
            {
              type: 'numeric',
              title: "Luz del sol",
              prompt: r`La luz viaja a $3 \times 10^8$ m/s. El Sol está a $1.5 \times 10^{11}$ m de distancia. ¿Cuántos segundos tarda la luz del sol en llegar hasta nosotros?`,
              unit: 's',
              answer: 500,
              wrong: [{ v: 4.5e19, relTol: 0.01, why: "Tiempo = distancia ÷ velocidad. Divide, no multipliques." }, { v: 50, why: r`$\frac{1.5}{3} = 0.5$ y $10^{11-8} = 10^3$, entonces $0.5 \times 10^3$.` }],
              explain: r`$\frac{1.5 \times 10^{11}}{3 \times 10^8} = 0.5 \times 10^3 = 500$ s, unos 8 minutos 20 segundos. Cuando ves el Sol, lo estás viendo como era hace 8 minutos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Átomos en un grano",
              prompt: r`Un grano de arena tiene una masa de aproximadamente $10^{-5}$ kg y un átomo de silicio tiene una masa de aproximadamente $5 \times 10^{-26}$ kg. ¿Cuántos átomos hay aproximadamente en el grano? Da la potencia de diez (la respuesta es $2 \times 10^{n}$).`,
              lhs: r`$n =$`,
              answer: 20,
              wrong: [{ v: 21, why: r`$\frac{10^{-5}}{5 \times 10^{-26}} = 0.2 \times 10^{21} = 2 \times 10^{20}$.` }, { v: -31, why: "Divide las masas, no las multipliques." }],
              explain: r`Átomos $\frac{10^{-5}}{5 \times 10^{-26}} = 0.2 \times 10^{21} = 2 \times 10^{20}$: doscientos mil millones de millones en un solo grano. (La arena es dióxido de silicio, pero la estimación se mantiene dentro de un factor de unos pocos).`,
            },
          ],
          recap: [
            r`Notación científica: $a \times 10^n$ con $1 \le a < 10$; $n$ negativo para números inferiores a 1.`,
            "Para multiplicar, multiplica los números anteriores y suma los exponentes; dividir, dividir y restar.",
            "Luego ordene para que el número del frente esté entre 1 y 10.",
          ],
        },
        {
          id: 'powers-of-ten',
          title: "Potencias de diez",
          summary: "Un recorrido a escala",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Zoom a través del universo",
              body: r`Cada paso multiplica el tamaño por 10. Acérquese desde el corazón de un átomo hasta el borde del universo observable.`,
              widget: {
                kind: 'graph', xmin: -15.5, xmax: 26.5, ymin: -1, ymax: 1.2, grid: false, axes: false, height: 140,
                params: { n: { min: -15, max: 26, step: 1, value: 0, label: "tamaño", color: 'violet', format: (v) => `$10^{${v}}$ m` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('line', { x1: plot.X(-15), x2: plot.X(26), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  for (const [k] of SCALE) els.push(s('circle', { cx: plot.X(k), cy: plot.Y(0), r: 4, class: 'fl-ink' }));
                  els.push(s('circle', { cx: plot.X(p.n), cy: plot.Y(0), r: 10, class: 'fl-violet' }));
                  for (const k of [-15, -10, -5, 0, 5, 10, 15, 20, 25]) els.push(s('text', { x: plot.X(k), y: plot.Y(-0.7), class: 'tick', 'text-anchor': 'middle', text: String(k) }));
                  return els;
                },
                readout: (p) => {
                  const [k, name] = nearest(p.n);
                  return k === p.n ? r`$10^{${p.n}}$ m: aproximadamente del tamaño de **${name}**` : r`$10^{${p.n}}$ m: entre cosas (más cercano: ${name}, $10^{${k}}$ m)`;
                },
              },
              after: r`El universo abarca alrededor de 41 potencias de diez, desde los protones ($10^{-15}$ m) hasta el universo observable ($10^{26}$ m). Los humanos, a aproximadamente 1 m, se sientan en algún punto intermedio. En una regla ordinaria, todo menos una astilla sería invisible; en una **escala logarítmica**, pasos iguales significan multiplicaciones iguales.`,
            },
            {
              type: 'numeric',
              title: "Órdenes de magnitud",
              prompt: r`Un átomo mide aproximadamente $10^{-10}$ m de ancho y una persona aproximadamente $1$ m de altura. ¿A cuántos órdenes de magnitud (potencias de diez) están separados?`,
              answer: 10,
              wrong: [{ v: -10, why: "Cuenta los pasos entre ellos: desde 10⁻¹⁰ hasta 10⁰ son 10 pasos." }],
              explain: r`De $10^{-10}$ a $10^0$ hay 10 órdenes de magnitud: una persona es diez mil millones de veces más alta que el ancho de un átomo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Escala logarítmica",
              prompt: r`En esta recta numérica logarítmica, los ticks son 1, 10, 100,…, 1.000.000. Arrastra el punto al que pertenece **1000**.`,
              widget: {
                kind: 'graph', xmin: -0.4, xmax: 6.4, ymin: -0.6, ymax: 0.6, grid: false, axes: false, height: 140,
                params: { x: { min: 0, max: 6, step: 0.25, value: 4.5, slider: false } },
                points: [{ x: (p) => p.x, y: () => 0, drag: { x: 'x' }, color: 'coral' }],
                extra: ({ plot, s }) => {
                  const els = [s('line', { x1: plot.X(0), x2: plot.X(6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 })];
                  ['1', '10', '100', '1k', '10k', '100k', '1M'].forEach((t, i) => {
                    els.push(s('line', { x1: plot.X(i), x2: plot.X(i), y1: plot.Y(0.15), y2: plot.Y(-0.15), stroke: 'var(--ink)', 'stroke-width': 2 }));
                    els.push(s('text', { x: plot.X(i), y: plot.Y(-0.45), class: 'tick', 'text-anchor': 'middle', text: i === 3 ? '?' : t }));
                  });
                  return els;
                },
                readout: (p) => r`este punto representa $10^{${fix(p.x, 2)}} \approx ${Math.round(10 ** p.x).toLocaleString('es-ES').replace(/,/g, '{,}')}$`,
                goal: (p) => Math.abs(p.x - 3) < 1e-9,
                hint: "En una escala logarítmica, 1000 tiene tres ceros, por lo que está a tres pasos del 1.",
                solution: { x: 3 },
              },
              explain: r`1000 $= 10^3$ se encuentra en el paso 3: exactamente a medio camino entre 1 y un millón en esta escala, porque es el punto medio **geométrico** ($\sqrt{1 \times 10^6} = 1000$). Las magnitudes de los terremotos, los decibeles y el brillo de las estrellas utilizan escalas logarítmicas.`,
            },
            {
              type: 'numeric',
              title: "Del protón al universo",
              prompt: r`Un protón tiene aproximadamente $10^{-15}$ m de diámetro; el universo observable mide aproximadamente $10^{26}$ m. ¿Cuántas potencias de diez los separan?`,
              unit: "potencias de 10",
              answer: 41,
              wrong: [{ v: 11, why: r`Resta los exponentes: $26 - (-15)$.` }],
              explain: r`$26 - (-15) = 41$ órdenes de magnitud. Charles y Ray Eames llevaron a los espectadores a un viaje como este en su película de 1977 *Powers of Ten*, alejándose de un picnic hasta el borde del universo conocido y regresando a un átomo.`,
            },
            {
              type: 'numeric',
              title: "Segundos en un año",
              prompt: r`Un año son aproximadamente $3.16 \times 10^7$ segundos. En esta notación científica, ¿cuál es la potencia de diez?`,
              answer: 7,
              explain: r`El exponente es 7: un año son unas pocas decenas de millones de segundos. Una coincidencia útil para las estimaciones: un año equivale aproximadamente a $\pi \times 10^7$ segundos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿En medio del universo?",
              prompt: r`En una escala logarítmica que va desde un protón ($10^{-15}$ m) hasta el universo observable ($10^{26}$ m), ¿qué tamaño se encuentra en el punto medio?`,
              hint: r`En una escala logarítmica, pasos iguales son potencias iguales de diez. Entonces el punto medio se encuentra a medio camino entre los dos exponentes.`,
              choices: [
                { t: r`Aproximadamente $10^{5.5}$ m: unos cientos de kilómetros`, ok: true },
                { t: r`Acerca de $10^{25.7}$ m: la mitad del universo`, why: "Ese es el punto medio en una escala ordinaria. En una escala logarítmica, promedia los exponentes." },
                { t: r`1 metro: un humano`, why: r`Casi en una escala cósmica, pero el promedio de $-15$ y $26$ es $5.5$.` },
              ],
              explain: r`Promedie los exponentes: $\frac{-15 + 26}{2} = 5.5$, es decir, aproximadamente $3 \times 10^5$ m, aproximadamente el tamaño de un país pequeño. En toda la escala de escalas, los humanos están un poco más cerca del extremo pequeño que del grande.`,
            },
          ],
          recap: [
            "Cada orden de magnitud es un factor de 10; el universo abarca alrededor de 41 de ellos.",
            "Escalas logarítmicas espacian números por multiplicación: 1, 10, 100,… igualmente espaciados.",
            "El punto medio de la escala logarítmica es la media geométrica.",
          ],
        },
        {
          id: 'fermi',
          title: "Estimaciones de Fermi",
          summary: "Estimando casi cualquier cosa",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "El método Fermi",
              body: r`El físico Enrico Fermi era famoso por sus estimaciones rápidas y sorprendentemente precisas. (Estimó la energía de la primera prueba de la bomba atómica observando hasta dónde volaron los trozos de papel).

1. Divide la pregunta en factores que puedas adivinar.
2. Estima cada uno con un factor de unos pocos.
3. Multiplicar, manteniendo la cuenta de potencias de diez.

Los errores tienden a anularse: algunas conjeturas son demasiado altas, otras demasiado bajas. La respuesta suele estar dentro de un factor de 10 de la verdad.`,
            },
            {
              type: 'mcq',
              title: "Latidos del corazón",
              prompt: "¿Aproximadamente cuántas veces late un corazón humano en una vida de 80 años?",
              cols: 2,
              choices: [
                { t: "Alrededor de 3 mil millones", ok: true },
                { t: "alrededor de 3 millones", why: r`Aproximadamente 70 latidos por minuto, eso es más de 100.000 por día: $10^5 \times 365 \times 80 \approx 3 \times 10^9$.` },
                { t: "Alrededor de 3 billones", why: "Eso es mil veces demasiado." },
              ],
              explain: r`Aproximadamente 70 latidos/min × 60 × 24 ≈ 100.000 latidos al día. Veces 365 días × 80 años ≈ $3 \times 10^9$. Eso son alrededor de 3 mil millones de latidos, calculados a partir de cosas que ya sabes.`,
            },
            {
              type: 'mcq',
              title: "Afinadores de pianos",
              body: r`La clásica pregunta de Fermi: ¿cuántos afinadores de pianos trabajan en una ciudad de 4 millones de habitantes? Supongamos que hay 1 piano por cada 20 personas, cada piano se afina una vez al año, una afinación tarda 2 horas y un afinador trabaja 2000 horas al año.`,
              prompt: "¿Aproximadamente cuántos afinadores de pianos?",
              cols: 2,
              choices: [
                { t: "Alrededor de 200", ok: true },
                { t: "alrededor de 20", why: r`200.000 pianos × 2 horas = 400.000 horas al año. Divide por 2000 horas por sintonizador.` },
                { t: "Alrededor de 20.000", why: "Demasiados. Cada afinador manipula unos 1.000 pianos al año." },
              ],
              explain: r`Pianos: $4{,}000{,}000 / 20 = 200{,}000$. Horas de sintonización: $200{,}000 \times 2 = 400{,}000$ por año. Sintonizadores: $400{,}000 / 2{,}000 = 200$. El número real estaría en ese estadio, no 2 ni 20.000.`,
            },
            {
              type: 'numeric',
              title: "Palabras en un año",
              prompt: r`Calcula el número de palabras que dice una persona en un año: digamos 16.000 palabras al día. Da la potencia de diez más cercana.`,
              lhs: r`$10^{?}$, $\; ? =$`,
              answer: 7,
              tol: 0.5,
              wrong: [{ v: 6, why: r`$16{,}000 \times 365 \approx 5.8 \times 10^6$, que se redondea a $10^7$ en una escala logarítmica ($10^{6.8}$).` }],
              explain: r`$1.6 \times 10^4 \times 365 \approx 5.8 \times 10^6 \approx 10^{6.8}$, el más cercano a $10^7$: alrededor de seis millones de palabras al año. (Los estudios del habla diaria han encontrado promedios cercanos a las 16.000 palabras, con una enorme variación entre las personas).`,
            },
            {
              type: 'mcq',
              title: "¿Por qué se cancelan los errores?",
              prompt: r`Una estimación de Fermi multiplica cinco factores, cada uno de los cuales se estima dentro de un factor de 2 en cualquier sentido. ¿Por qué la respuesta final suele estar dentro de un factor de 10, en lugar de $2^5 = 32$?`,
              choices: [
                { t: "Algunas conjeturas son altas y otras bajas, por lo que los errores se cancelan parcialmente.", ok: true },
                { t: "Cada factor es realmente exacto.", why: "Son conjeturas. La cuestión es que los errores independientes rara vez van todos en el mismo sentido." },
                { t: "Multiplicar reduce los errores", why: "La multiplicación combina errores. Es la combinación aleatoria de sobreestimaciones y subestimaciones lo que te salva." },
              ],
              explain: r`El peor de los casos (los cinco demasiado altos) es un factor de 32, pero es poco probable. Normalmente, los errores se cancelan aproximadamente, como pasos en un paseo aleatorio, dando un error combinado de varias veces los errores individuales en lugar de su producto completo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Construye su propia estimación",
              body: r`Aquí está la estimación del famoso afinador de pianos de Fermi para una ciudad como Chicago. Cambia cualquier factor según su propia suposición y vea cómo se mueve la respuesta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 60,
                params: {
                  pop: { min: 1, max: 6, step: 0.5, value: 3, label: "personas (millones)", color: 'blue', format: (v) => `${fix(v, 1)} M` },
                  per: { min: 2, max: 4, step: 0.5, value: 2.5, label: "personas por hogar", color: 'teal', format: (v) => v.toFixed(1) },
                  frac: { min: 0.02, max: 0.3, step: 0.01, value: 0.1, label: "hogares con piano", color: 'violet', format: (v) => `${Math.round(v * 100)}%` },
                  tune: { min: 0.5, max: 2, step: 0.5, value: 1, label: "afinaciones por piano al año", color: 'amber', format: (v) => v.toFixed(1) },
                  cap: { min: 500, max: 1500, step: 100, value: 1000, label: "afinaciones por sintonizador por año", color: 'coral', format: (v) => `${v}` },
                },
                readout: (p) => { const n = (p.pop * 1e6 / p.per) * p.frac * p.tune / p.cap; return `pianos: ${Math.round((p.pop * 1e6 / p.per) * p.frac).toLocaleString('es-ES')} · afinaciones necesarias por año: ${Math.round((p.pop * 1e6 / p.per) * p.frac * p.tune).toLocaleString('es-ES')} · **afinadores de piano ≈ ${Math.round(n)}**`; },
              },
              after: r`Con estas suposiciones, obtienes alrededor de 120 sintonizadores, el orden de magnitud correcto: los directorios reales de Chicago enumeran entre cien y trescientos. Cada factor podría fácilmente tener un error del 50%, pero la respuesta rara vez falla por más de un factor de 2 o 3: algunas conjeturas son demasiado altas y otras demasiado bajas, y sus errores se cancelan parcialmente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Agua en toda la vida",
              prompt: "¿Aproximadamente cuántos litros de agua bebe una persona en 80 años, aproximadamente 2 litros por día? Da la potencia de diez más cercana (por ejemplo, 4 por 10 000).",
              lhs: r`$10^{?}$, $\; ? =$`,
              answer: 5,
              tol: 0.5,
              wrong: [{ v: 4, why: r`$2 \times 365 \times 80 \approx 58{,}000$ litros. En una escala de potencias de diez, se trata de $10^{4.8}$, más cerca de $10^5$ que de $10^4$.` }, { v: 3, why: r`$2 \times 365 \times 80 \approx 58{,}000$ litros.` }],
              explain: r`$2 \times 365 \times 80 \approx 58{,}000 \approx 6 \times 10^4$ litros, el más cercano a $10^5$. Eso es suficiente para llenar una gran piscina en el patio trasero.`,
            },
          ],
          recap: [
            "Divide las estimaciones concretas en factores sencillos y multiplíquelos.",
            "Lleve un registro de las potencias de diez. Trate de estar dentro de un factor de 10.",
            "Las sobreestimaciones y subestimaciones tienden a cancelarse.",
          ],
        },
      ],
    },
  ],
};
