import { fix } from '../lib/svg.js';

const r = String.raw;
const D = Math.PI / 180;
const S2 = Math.SQRT1_2;
const H = ([a, b]) => [(a + b) * S2, (a - b) * S2];
// amplitudes keep a fixed 3 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 3);

// draw a qubit state on the unit circle (horizontal = amplitude of |0⟩, vertical = amplitude of |1⟩), plus probability bars
const qubitPicture = ({ plot, s, arrow }, [a, b], extra = []) => {
  const u = plot.X(1) - plot.X(0);
  const bar = (x, pr, label, cls) => [
    s('rect', { x: plot.X(x - 0.22), y: plot.Y(-1.05 + 2.1 * pr), width: plot.X(x + 0.22) - plot.X(x - 0.22), height: Math.max(0, plot.Y(-1.05) - plot.Y(-1.05 + 2.1 * pr)), rx: 4, class: cls }),
    s('rect', { x: plot.X(x - 0.22), y: plot.Y(1.05), width: plot.X(x + 0.22) - plot.X(x - 0.22), height: plot.Y(-1.05) - plot.Y(1.05), rx: 4, fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 }),
    s('text', { x: plot.X(x), y: plot.Y(-1.05) + 22, class: 'lbl', 'text-anchor': 'middle', text: label }),
    s('text', { x: plot.X(x), y: plot.Y(1.05) - 8, class: 'tick', 'text-anchor': 'middle', text: `${Math.round(pr * 100)}%` }),
  ];
  return [
    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: u, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
    s('line', { x1: plot.X(-1.15), x2: plot.X(1.15), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--line-2)', 'stroke-width': 1.5 }),
    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.15), y2: plot.Y(1.15), stroke: 'var(--line-2)', 'stroke-width': 1.5 }),
    s('text', { x: plot.X(1.08), y: plot.Y(0) + 20, class: 'lbl', text: '|0⟩' }),
    s('text', { x: plot.X(0) + 8, y: plot.Y(1.12), class: 'lbl', text: '|1⟩' }),
    ...extra,
    arrow(plot.X(0), plot.Y(0), plot.X(a), plot.Y(b), { color: 'var(--violet)', width: 4 }),
    ...bar(2.0, a * a, 'P(0)', 'fl-blue'),
    ...bar(2.75, b * b, 'P(1)', 'fl-coral'),
  ];
};

const X = ([a, b]) => [b, a];
const Zg = ([a, b]) => [a, -b];
const MIDGATES = [["nada", (v) => v], ['X', X], ['Z', Zg]];
const seeded = (seed) => { let a = seed >>> 0; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; };
// BB84: 24 photons with random bits and bases; Eve (optionally) measures each in a random basis and resends
const bb84 = (seed, eve) => { const u = seeded(seed * 7 + 1), rows = []; for (let i = 0; i < 24; i++) { const bit = u() < 0.5 ? 0 : 1, aB = u() < 0.5 ? '+' : '×', bB = u() < 0.5 ? '+' : '×', eB = u() < 0.5 ? '+' : '×'; let sent = bit, basis = aB; if (eve) { const eBit = eB === aB ? bit : u() < 0.5 ? 0 : 1; sent = eBit; basis = eB; } const got = bB === basis ? sent : u() < 0.5 ? 0 : 1; rows.push({ bit, aB, bB, got, keep: aB === bB }); } return rows; };

// 16 items, item 11 is marked. Each Grover round: flip the marked amplitude's sign, then reflect every amplitude about the mean.
const GROVER = (() => {
  const st = [new Array(16).fill(0.25)];
  for (let r = 0; r < 3; r++) {
    const f = st[st.length - 1].slice(); f[11] = -f[11];
    const m = f.reduce((a, b) => a + b, 0) / 16;
    st.push(f, f.map((a) => 2 * m - a));
  }
  return st; // [start, flipped 1, after 1, flipped 2, after 2, flipped 3, after 3]
})();
const groverAt = (t) => {
  const r = Math.min(3, Math.floor(t / 4.2)), u = t - 4.2 * r;
  if (r >= 3) return { amps: GROVER[6], mean: null, round: 3, stage: 'done' };
  const a = GROVER[2 * r], f = GROVER[2 * r + 1], b = GROVER[2 * r + 2], m = f.reduce((x, y) => x + y, 0) / 16, mix = (x, y, e) => x.map((v, i) => v + (y[i] - v) * e);
  const e = (lo, hi) => { const q = Math.min(1, Math.max(0, (u - lo) / (hi - lo))); return q * q * (3 - 2 * q); };
  if (u < 2.1) return { amps: mix(a, f, e(0.6, 1.4)), mean: u > 1.6 ? m : null, round: r, stage: "voltear" };
  return { amps: mix(f, b, e(2.4, 3.4)), mean: m, round: r, stage: 'reflect' };
};

export default {
  id: 'quantumcomp',
  subject: 'physics',
  title: "Computación cuántica",
  level: "Avanzado",
  cover: 'quantumcomp',
  tagline: "Qubits, interferencias, entrelazamientos, claves irrompibles y corrección de errores.",
  description: r`Una computadora cuántica almacena información en qubits, que pueden estar en superposiciones de 0 y 1. Aprenda cómo los qubits se describen por amplitudes, cómo las puertas giran y las reflejan, cómo la interferencia hace que las respuestas incorrectas se cancelen, por qué el entrelazamiento hace que los estados cuánticos sean tan difíciles de simular, qué prometen realmente los algoritmos de Grover y Shor, cómo la física cuántica atrapa a los espías y cómo los frágiles qubits se protegen de los errores.`,
  prereq: "Física cuántica",
  chapters: [
    {
      title: 'Qubits',
      summary: "Amplitudes y medida.",
      lessons: [
        {
          id: 'qubit',
          title: "El qubit",
          summary: "Superposición y medición",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Mas que un poco",
              body: r`Un bit ordinario es 0 o 1. Un **qubit** (bit cuántico) puede estar en una **superposición** de ambos:
$$|\psi\rangle = \alpha\,|0\rangle + \beta\,|1\rangle$$
Los números $\alpha$ y $\beta$ se llaman **amplitudes**. Cuando mides el qubit, obtienes 0 con probabilidad $|\alpha|^2$ y 1 con probabilidad $|\beta|^2$, y luego el qubit **es** lo que hayas medido. Dado que las probabilidades suman 1:
$$|\alpha|^2 + |\beta|^2 = 1$$
En general, las amplitudes son números complejos, pero las amplitudes reales (¡que pueden ser negativas!) ya muestran las ideas clave.`,
            },
            {
              type: 'numeric',
              title: "Medición",
              prompt: r`Un qubit está en el estado $0.6\,|0\rangle + 0.8\,|1\rangle$. ¿Cuál es la probabilidad de medir 1?`,
              hint: r`La probabilidad de un resultado es el cuadrado de su amplitud: $0.8^2$.`,
              answer: 0.64,
              tol: 0.001,
              wrong: [{ v: 0.8, tol: 0.001, why: r`Esa es la amplitud. La probabilidad es su cuadrado.` }, { v: 0.36, tol: 0.001, why: r`Eso es $0.6^2$, la probabilidad de medir **0**.` }],
              explain: r`$0.8^2 = 0.64$. Y $0.6^2 + 0.8^2 = 0.36 + 0.64 = 1$ ✓.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El círculo de qubits",
              prompt: r`Con amplitudes reales, un qubit es un punto en un círculo: $\alpha = \cos\theta$, $\beta = \sin\theta$. Arrastra la flecha a un estado que dé 1 con probabilidad **75%**.`,
              widget: {
                kind: 'graph', xmin: -1.4, xmax: 3.2, ymin: -1.35, ymax: 1.35, grid: false, axes: false, equal: true, maxWidth: 560,
                params: { th: { min: 0, max: 359, step: 1, value: 0, slider: false } },
                points: [{ x: (p) => Math.cos(p.th * D), y: (p) => Math.sin(p.th * D), color: 'violet', drag: { key: 'th', fn: (x, y) => { let a = Math.round(Math.atan2(y, x) / D); if (a < 0) a += 360; return { th: a % 360 }; } }, ariaLabel: "Rotar el estado del qubit" }],
                extra: (ctx) => qubitPicture(ctx, [Math.cos(ctx.p.th * D), Math.sin(ctx.p.th * D)]),
                readout: (p) => r`$\theta = ${p.th}°$: $\;|\psi\rangle = ${f2(Math.cos(p.th * D))}\,|0\rangle ${Math.sin(p.th * D) < 0 ? '-' : '+'} ${f2(Math.abs(Math.sin(p.th * D)))}\,|1\rangle$`,
                goal: (p) => Math.abs(Math.sin(p.th * D) ** 2 - 0.75) < 0.01,
                hint: r`Necesitas $\sin^2\theta = 0.75$, entonces $\sin\theta = \pm\frac{\sqrt3}{2}$.`,
                solution: { th: 60 },
              },
              explain: r`$\theta = 60°$ da $\frac12|0\rangle + \frac{\sqrt3}{2}|1\rangle$, con $P(1) = \frac34$. También lo hacen $120°$, $240°$ y $300°$: los estados con diferentes signos dan las **mismas** probabilidades. Esos signos son invisibles para una sola medición, pero tienen una enorme importancia cuando se combinan las amplitudes, como verá.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Midiendo muchas copias",
              body: r`Una medición da un solo 0 o 1. Para conocer las probabilidades, prepara muchas copias idénticas y mide cada una. Elige un estado y vea los resultados de 200 mediciones.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 10, grid: false, axes: false, height: 220,
                params: { th: { min: 0, max: 90, step: 5, value: 30, label: 'θ', color: 'violet', format: (v) => `${v}°` }, seed: { min: 1, max: 20, step: 1, value: 1, label: "nuevo lote", color: 'blue', format: (v) => `#${v}` } },
                extra: ({ plot, p, s }) => { const u = seeded(p.seed * 31 + p.th), P1 = Math.sin(p.th * D) ** 2, els = []; for (let i = 0; i < 200; i++) { const one = u() < P1; els.push(s('rect', { x: plot.X(i % 20) + 2, y: plot.Y(10 - Math.floor(i / 20)) + 2, width: plot.X(1) - plot.X(0) - 4, height: plot.Y(0) - plot.Y(1) - 4, rx: 3, class: one ? 'fl-coral' : 'fl-blue' })); } return els; },
                readout: (p) => { const u = seeded(p.seed * 31 + p.th), P1 = Math.sin(p.th * D) ** 2; let n1 = 0; for (let i = 0; i < 200; i++) if (u() < P1) n1++; return `medido 1 (coral): **${n1}** de 200 = ${(n1 / 2).toFixed(1)}% · previsto $\\sin^2\\theta$ = ${(100 * P1).toFixed(1)}%`; },
              },
              after: r`Cada resultado es aleatorio, pero las fracciones se estabilizan cerca de $\sin^2\theta$, con la oscilación estadística habitual de un pequeño porcentaje. Después de una medición, el qubit **es** el resultado: mida el mismo qubit nuevamente y obtendrá la misma respuesta cada vez.`,
            },
            {
              type: 'numeric',
              title: "Amplitudes para diez qubits",
              prompt: r`Para describir los qubits $n$ se necesitan amplitudes $2^n$, una para cada cadena de bits. ¿Cuántas amplitudes describen 10 qubits?`,
              answer: 1024,
              explain: r`$2^{10} = 1{,}024$. Para 300 qubits se necesitarían más amplitudes que átomos en el universo observable, razón por la cual las computadoras cuánticas no se pueden simular fácilmente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Medir dos veces",
              prompt: r`Se mide un qubit en el estado $\frac{1}{\sqrt2}(|0\rangle + |1\rangle)$ y da 1. Se vuelve a medir inmediatamente. ¿Qué ocurre?`,
              choices: [
                { t: "Da nuevamente 1, con certeza: la primera medición lo dejó en |1⟩", ok: true },
                { t: "Da 0 o 1 con igual probabilidad nuevamente.", why: "La superposición ha desaparecido. La medición deja el qubit en el estado observado." },
                { t: "Da 0, para equilibrar", why: "No hay equilibrio. El qubit ahora es simplemente |1⟩." },
              ],
              explain: r`La medición **colapsa** la superposición: el qubit queda en $|1\rangle$. Por eso un ordenador cuántico debe evitar medir (o dejar que su entorno "mida") sus qubits en mitad del cálculo: cualquier fuga de información destruye la superposición. Mantener los qubits aislados es el desafío central de la ingeniería.`,
            },
          ],
          recap: [
            r`Un qubit es $\alpha|0\rangle + \beta|1\rangle$, con $|\alpha|^2 + |\beta|^2 = 1$.`,
            "La medición da 0 o 1 con probabilidades iguales a las amplitudes al cuadrado.",
            "Las amplitudes pueden ser negativas; los signos no cambian las probabilidades directamente.",
          ],
        },
        {
          id: 'gates',
          title: "Puertas e interferencia",
          summary: "Amplitudes que se cancelan",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Puertas cuánticas",
              body: r`Los programas cuánticos se construyen a partir de **puertas** que transforman amplitudes. La **puerta X** es un NO cuántico: intercambia $|0\rangle$ y $|1\rangle$. La **puerta Hadamard** $H$ crea superposiciones:
$$H|0\rangle = \tfrac{1}{\sqrt2}\big(|0\rangle + |1\rangle\big), \qquad H|1\rangle = \tfrac{1}{\sqrt2}\big(|0\rangle - |1\rangle\big)$$
En el círculo del qubit, $H$ es un **reflejo** a través de la línea discontinua en $22.5°$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Hadamard dos veces",
              body: r`Elige un estado inicial y aplique $H$ cero, una o dos veces.`,
              widget: {
                kind: 'graph', xmin: -1.4, xmax: 3.2, ymin: -1.35, ymax: 1.35, grid: false, axes: false, equal: true, maxWidth: 560,
                params: {
                  start: { min: 0, max: 1, step: 1, value: 0, label: "empezar en", color: 'violet', format: (v) => (v ? '$|1\\rangle$' : '$|0\\rangle$') },
                  n: { min: 0, max: 2, step: 1, value: 0, label: "Puertas H aplicadas", color: 'teal' },
                },
                extra: (ctx) => {
                  const { plot, p, s } = ctx;
                  let st = p.start ? [0, 1] : [1, 0];
                  for (let i = 0; i < p.n; i++) st = H(st);
                  const c = Math.cos(22.5 * D), sn = Math.sin(22.5 * D);
                  const line = s('line', { x1: plot.X(-1.2 * c), y1: plot.Y(-1.2 * sn), x2: plot.X(1.2 * c), y2: plot.Y(1.2 * sn), stroke: 'var(--teal)', 'stroke-width': 2, 'stroke-dasharray': '6 5' });
                  return qubitPicture(ctx, st, [line]);
                },
                readout: (p) => {
                  let st = p.start ? [0, 1] : [1, 0];
                  for (let i = 0; i < p.n; i++) st = H(st);
                  return r`estado: $${f2(st[0])}\,|0\rangle ${st[1] < -1e-9 ? '-' : '+'} ${f2(Math.abs(st[1]))}\,|1\rangle$`;
                },
              },
              after: r`Un $H$ da una superposición de 50–50. Un segundo $H$ lo lleva **de vuelta** a donde comenzó, con certeza. Una moneda lanzada dos veces seguiría siendo aleatoria; un qubit no lo es.`,
            },
            {
              type: 'mcq',
              title: "¿A dónde se fue la aleatoriedad?",
              prompt: r`A partir de $|0\rangle$, aplique $H$ dos veces. Escribiendo el segundo paso: $H\Big(\tfrac{1}{\sqrt2}|0\rangle + \tfrac{1}{\sqrt2}|1\rangle\Big) = \tfrac12\big(|0\rangle + |1\rangle\big) + \tfrac12\big(|0\rangle - |1\rangle\big)$. ¿Por qué el resultado es exactamente $|0\rangle$?`,
              choices: [
                { t: "Las dos amplitudes |1⟩, +½ y −½, se cancelan, mientras que las amplitudes |0⟩ suman 1", ok: true },
                { t: "El qubit estuvo secretamente en 0 todo el tiempo", why: "A partir de |1⟩, dos puertas H dan |1⟩. El resultado proviene de una interferencia, no de un valor oculto." },
                { t: "Medir en el medio lo restablece", why: "Aquí no hay medida. Si midieras en el medio, el resultado sería aleatorio." },
              ],
              explain: r`Esto es **interferencia**: las amplitudes, a diferencia de las probabilidades, pueden ser negativas y cancelarse. Cada algoritmo cuántico es una interferencia coreografiada, que dispone que las amplitudes de las respuestas incorrectas se cancelen y las respuestas correctas se sumen. (Mide entre las dos puertas y destruirá la superposición: entonces el resultado final es 50–50).`,
            },
            {
              type: 'interactive',
              title: "Sandwich una puerta",
              body: r`Comience en $|0\rangle$, aplique $H$, luego una puerta intermedia de su elección y luego $H$ nuevamente. La **puerta Z** invierte el signo de la amplitud $|1\rangle$, un cambio que ninguna medición puede ver por sí sola. Elige la puerta del medio para que la salida sea $|1\rangle$ con certeza.`,
              widget: {
                kind: 'graph', xmin: -1.4, xmax: 3.2, ymin: -1.35, ymax: 1.35, grid: false, axes: false, equal: true, maxWidth: 560,
                params: { g: { min: 0, max: 2, step: 1, value: 0, label: "puerta del medio", color: 'violet', format: (v) => MIDGATES[v][0] } },
                extra: (ctx) => qubitPicture(ctx, H(MIDGATES[ctx.p.g][1](H([1, 0])))),
                readout: (p) => { const mid = MIDGATES[p.g][1](H([1, 0])), out = H(mid); return `después de H: $${f2(H([1, 0])[0])}|0\\rangle + ${f2(H([1, 0])[1])}|1\\rangle$ · después de ${MIDGATES[p.g][0]}: $${f2(mid[0])}|0\\rangle ${mid[1] < 0 ? '-' : '+'} ${f2(Math.abs(mid[1]))}|1\\rangle$ · salida: $${f2(out[0])}|0\\rangle ${out[1] < -1e-9 ? '-' : '+'} ${f2(Math.abs(out[1]))}|1\\rangle$`; },
                goal: (p) => p.g === 2,
                hint: "X no hace nada con una superposición igual. Prueba la puerta que gira un cartel.",
                solution: { g: 2 },
              },
              explain: r`Con Z en el medio, $H Z H$ convierte $|0\rangle$ en $|1\rangle$: el cambio de signo oculto se convierte, por interferencia, en un cambio de bit definido. ($HZH = X$.) Sorprendentemente, la X en el medio **no hace nada**: $\frac{1}{\sqrt2}(|0\rangle + |1\rangle)$ no cambia al intercambiar. Los signos ocultos (**fases**) son donde los algoritmos cuánticos hacen su trabajo.`,
            },
            {
              type: 'mcq',
              title: "Fases que importan",
              prompt: r`La puerta Z invierte el signo de la amplitud $|1\rangle$. Aplicado a un qubit y luego medido inmediatamente, nunca cambia las probabilidades. Entonces, ¿por qué es útil?`,
              choices: [
                { t: r`Los cambios de signo afectan la forma en que las amplitudes interfieren en puertas posteriores, como Hadamard.`, ok: true },
                { t: r`No lo es: no hace nada`, why: r`H·Z·H es igual a X, un poco invertido: el cambio de signo se hace visible después de la interferencia.` },
                { t: r`Acelera la medición`, why: r`La velocidad de medición no tiene nada que ver con eso.` },
              ],
              explain: r`Las probabilidades son cuadrados de amplitudes, por lo que los signos son invisibles para la medición inmediata. Pero cuando posteriormente se combinan las amplitudes, los signos deciden si se suman o se cancelan. Dirigir estos signos es todo el arte de los algoritmos cuánticos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tres Hadamards",
              prompt: r`Comience en $|0\rangle$ y aplique $H$ tres veces, luego mida. ¿Cuál es la probabilidad de obtener 1?`,
              hint: r`Dos Hadamards se anulan mutuamente. Entonces tres actúan como uno solo.`,
              answer: 0.5,
              tol: 0.001,
              wrong: [{ v: 0, why: "Dos H se cancelan, pero hay tres: el resultado es el mismo que el de una H." }, { v: 1, why: r`$HHH = H$, que da una superposición igual.` }],
              explain: r`$HH$ es la identidad, entonces $HHH = H$: el resultado es $\frac{1}{\sqrt2}(|0\rangle + |1\rangle)$ y $P(1) = \frac12$. Las puertas se componen como movimientos en el círculo: dos reflejos en la misma línea se deshacen entre sí.`,
            },
          ],
          recap: [
            "Las puertas transforman amplitudes; H crea y deshace superposiciones.",
            r`Identidad $HH = $: las amplitudes interfieren.`,
            "Los algoritmos cuánticos organizan la cancelación de las respuestas incorrectas.",
          ],
        },
      ],
    },
    {
      title: "Muchos cúbits",
      summary: "Entrelazamiento y algoritmos.",
      lessons: [
        {
          id: 'entangle',
          title: "Entrelazamiento",
          summary: "Estados que no se pueden dividir",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Dos qubits",
              body: r`Dos qubits tienen cuatro estados básicos, $|00\rangle, |01\rangle, |10\rangle, |11\rangle$, y un estado general tiene una amplitud para cada uno. Un ejemplo famoso es el **estado Bell**:
$$\tfrac{1}{\sqrt2}\big(|00\rangle + |11\rangle\big)$$
Mide cualquiera de los qubits y obtendrá 0 o 1 con la misma probabilidad, pero los dos resultados siempre **concuerdan**. Este estado no se puede escribir como "el qubit A está en algún estado y el qubit B está en algún estado": los qubits están **entrelazados**.`,
            },
            {
              type: 'mcq',
              title: "¿Escalofriante?",
              prompt: r`Alice y Bob comparten un par de Bell y viajan muy separados. Alice mide su qubit y obtiene 1. ¿Puede usar esto para enviarle un mensaje a Bob al instante?`,
              choices: [
                { t: "No: ahora es seguro que el resultado de Bob será 1, pero solo ve un resultado aleatorio y no puede decir que sucedió nada.", ok: true },
                { t: "Sí: elegir medir envía una señal más rápido que la luz", why: "Alice no puede elegir su resultado y los resultados de Bob parecen aleatorios de cualquier manera. La correlación sólo se muestra cuando comparan notas por medios ordinarios." },
                { t: "Sí, si mide lo suficientemente rápido", why: "La velocidad no importa. El entrelazamiento crea correlaciones, no un canal de comunicación." },
              ],
              explain: r`El entrelazamiento proporciona correlaciones más fuertes que las que cualquier sistema clásico puede producir (como lo muestra el teorema de Bell y lo confirmaron los experimentos, lo que le valió el Premio Nobel de Física de 2022), pero nunca transmite información más rápido que la luz. Aún así, es un recurso: tanto la teletransportación cuántica como la criptografía cuántica dependen de él.`,
            },
            {
              type: 'interactive',
              title: "Detectores inclinados",
              body: r`Alice y Bob miden las dos mitades de un par Bell con detectores girados hacia los ángulos $a$ y $b$. Para este estado entrelazado, sus resultados concuerdan con la probabilidad $\cos^2(a - b)$. Configura el detector de Bob para que coincidan exactamente **75%** del tiempo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: 0, ymax: 1.05, grid: false, height: 260, axes: { xlabel: "ángulo entre detectores (°)", ylabel: "P(de acuerdo)", xticks: 15, yticks: 0.25 },
                params: { b: { min: 0, max: 90, step: 0.5, value: 10, label: "El ángulo de Bob", color: 'coral', format: (v) => `${fix(v, 1)}°` } },
                curves: [{ f: (x) => Math.cos(x * D) ** 2, color: 'violet', width: 3 }, { f: (x) => 1 - x / 90, color: 'muted', dash: true }, { f: () => 0.75, color: 'teal', dash: true }],
                points: [{ x: (p) => p.b, y: (p) => Math.cos(p.b * D) ** 2, color: 'coral' }],
                readout: (p) => `Alice en 0°, Bob en ${fix(p.b, 1)}°: están de acuerdo **${(100 * Math.cos(p.b * D) ** 2).toFixed(1)}%** del tiempo`,
                goal: (p) => Math.abs(Math.cos(p.b * D) ** 2 - 0.75) < 0.004,
                hint: r`Resuelve $\cos^2 b = \frac34$.`,
                solution: { b: 30 },
              },
              explain: r`En $30°$ están de acuerdo el 75% de las veces. La línea recta discontinua es lo que predice un modelo simple de **variable local oculta** (respuestas preestablecidas que lleva cada partícula). La curva cuántica sobresale por encima de ella, y en 1964 John Bell demostró que ninguna teoría de ese tipo, por inteligente que sea, puede reproducir las correlaciones cuánticas en todos los ángulos. Los experimentos de Clauser, Aspect y Zeilinger confirmaron la predicción cuántica.`,
            },
            {
              type: 'numeric',
              title: "Rompiendo el límite de Bell",
              prompt: r`En la versión CHSH de la prueba de Bell, cualquier teoría local de variables ocultas da una puntuación $S \le 2$. La mecánica cuántica predice un máximo de $2\sqrt 2$. ¿Qué es eso? (3 decimales).`,
              lhs: r`$S =$`,
              answer: 2 * Math.SQRT2,
              tol: 0.001,
              wrong: [{ v: Math.SQRT2, tol: 0.001, why: r`Multiplica por 2: $2\sqrt2$.` }],
              explain: r`$2\sqrt2 \approx 2.828$, aproximadamente un 41% por encima del límite clásico. Los experimentos realizados desde 1982 han medido valores cercanos a 2,7-2,8, y las pruebas "libres de lagunas" realizadas en 2015 cerraron las últimas rutas de escape. La naturaleza no es localmente realista.`,
            },
            {
              type: 'numeric',
              title: "Sesenta grados de diferencia",
              prompt: r`Alice y Bob comparten un par de Bell y distinguen sus detectores $60°$. Sus resultados concuerdan con la probabilidad $\cos^2(a - b)$. ¿Con qué frecuencia coinciden? (Dé un decimal).`,
              answer: 0.25,
              tol: 0.001,
              wrong: [{ v: 0.5, tol: 0.001, why: r`Ese es $\cos 60°$. Cuadrado: $\cos^2 60° = \frac14$.` }],
              explain: r`$\cos^2 60° = \frac14$: están de acuerdo sólo una cuarta parte de las veces. En $0°$ siempre están de acuerdo, en $90°$ nunca y en $30°$ tres veces de cada cuatro. Son estos números específicos, comparados desde varios ángulos, los que ninguna "instrucciones ocultas" preestablecidas puede reproducir: el corazón del teorema de Bell.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Simulando 50 qubits",
              prompt: r`Para simular 50 qubits en una computadora normal, almacenaría amplitudes $2^{50}$ de 16 bytes cada una. ¿Cuántos **petabytes** son eso? (1 PB $= 10^{15}$ bytes; 1 decimal).`,
              hint: r`Amplitudes $2^{50} \approx 1.126 \times 10^{15}$, multiplicadas por 16 bytes cada una. Dividir por $10^{15}$.`,
              unit: 'PB',
              answer: (2 ** 50 * 16) / 1e15,
              tol: 0.06,
              wrong: [{ v: (2 ** 50) / 1e15, tol: 0.01, why: "Cada amplitud ocupa 16 bytes. Multiplica por 16." }],
              explain: r`$2^{50} \times 16 \approx 1.8 \times 10^{16}$ bytes $\approx 18$ PB, sobre el almacenamiento de un gran centro de datos. Con 300 qubits, habría más amplitudes que átomos en el universo observable. Por eso Richard Feynman sugirió en 1981 que para simular sistemas cuánticos se necesitan ordenadores cuánticos.`,
            },
          ],
          recap: [
            "Los qubits entrelazados tienen resultados correlacionados y no se pueden describir por separado.",
            "El entrelazamiento no permite una comunicación más rápida que la luz.",
            r`Los qubits $n$ necesitan amplitudes $2^n$, lo que rápidamente abruma a las computadoras clásicas.`,
          ],
        },
        {
          id: 'algorithms',
          title: "Algoritmos cuánticos",
          summary: "Para qué sirven las computadoras cuánticas",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              title: "Un mito común",
              hint: "Recuerda la primera lección: ¿qué obtienes cuando mides un qubit en una superposición? ¿Ves todas las respuestas o solo una?",
              prompt: r`Una afirmación popular: "Una computadora cuántica intenta todas las respuestas a la vez, por lo que es exponencialmente más rápida en todo". ¿Qué tiene de malo?`,
              choices: [
                { t: "La medición da sólo un resultado aleatorio; Las aceleraciones sólo se producen cuando se puede organizar la interferencia para favorecer la respuesta correcta, lo que sólo funciona para problemas especiales.", ok: true },
                { t: "Nada: es exactamente correcto", why: "Es fácil hacer una superposición de todas las respuestas, pero al medirla se obtiene una respuesta aleatoria. Eso por sí solo no es mejor que adivinar." },
                { t: "Las computadoras cuánticas son en realidad más lentas en todo", why: "Para algunos problemas, como factorizar y simular moléculas, se espera que sean dramáticamente más rápidos." },
              ],
              explain: r`La superposición por sí sola es inútil: la medición elige un resultado al azar. El arte consiste en diseñar interferencias para que las respuestas incorrectas se cancelen. Esto sólo es posible para problemas con estructuras especiales, por lo que las computadoras cuánticas serán aceleradores especializados, no aceleradores universales.`,
            },
            {
              type: 'numeric',
              title: "La búsqueda de Grover",
              prompt: r`Para encontrar un elemento marcado entre los elementos no clasificados $N$, una búsqueda clásica necesita unas comprobaciones $N/2$ en promedio. El algoritmo cuántico de Lov Grover (1996) necesita aproximadamente $\frac{\pi}{4}\sqrt N$. ¿Cuántos pasos para $N = 1{,}000{,}000$? (Número entero más cercano).`,
              unit: "pasos",
              answer: Math.round((Math.PI / 4) * 1000),
              tol: 2,
              wrong: [{ v: 500000, why: "Ese es el promedio clásico. Grover necesita aproximadamente (π/4)√N." }, { v: 1000, why: r`Ese es $\sqrt N$. Multiplica por $\frac{\pi}{4}$.` }],
              explain: r`$\frac{\pi}{4} \times \sqrt{10^6} = \frac{\pi}{4} \times 1000 \approx 785$, en comparación con los 500.000 clásicos. Una aceleración **cuadrática**: impresionante, pero no exponencial. Y está demostrado que ningún algoritmo cuántico puede realizar búsquedas no estructuradas mucho más rápido.`,
            },
            {
              type: 'interactive',
              title: "La rotación de Grover",
              body: r`El algoritmo de Grover mantiene el estado en un plano: el eje horizontal son "todas las respuestas incorrectas", el eje vertical es "la respuesta correcta". A partir de una superposición igual de elementos $N = 16$, cada iteración de Grover gira el estado en el mismo ángulo hacia la respuesta. Elige cuántas iteraciones dan la **mayor** probabilidad de éxito.`,
              widget: {
                kind: 'graph', xmin: -1.4, xmax: 3.2, ymin: -1.35, ymax: 1.35, grid: false, axes: false, equal: true, maxWidth: 560,
                params: { k: { min: 0, max: 6, step: 1, value: 1, label: "iteraciones", color: 'violet' } },
                extra: (ctx) => { const t0 = Math.asin(1 / 4), a = (2 * ctx.p.k + 1) * t0; return qubitPicture(ctx, [Math.cos(a), Math.sin(a)]); },
                readout: (p) => { const t0 = Math.asin(1 / 4), a = (2 * p.k + 1) * t0; return `Iteración ${p.k}${p.k === 1 ? '' : 's'}: ángulo ${((a * 180) / Math.PI).toFixed(1)}° · probabilidad de encontrar el elemento marcado **${(100 * Math.sin(a) ** 2).toFixed(1)}%**`; },
                goal: (p) => p.k === 3,
                hint: "Esté atento al momento en que la flecha pasa la vertical.",
                solution: { k: 3 },
              },
              explain: r`Después de **3** iteraciones, la flecha se ubica justo después de la vertical: un 96 % de posibilidades de éxito, en comparación con $\frac1{16}$ para una suposición aleatoria. Continúe y se excede: 4 iteraciones caen al 58%. El recuento óptimo es aproximadamente $\frac{\pi}{4}\sqrt{N}$, aquí $\approx 3.1$, porque cada paso gira aproximadamente $\frac{2}{\sqrt N}$ radianes.`,
            },
            { /*anim:quantumcomp*/
              type: 'explain',
              kicker: "Explora",
              title: "Grover, bar a bar",
              body: r`Dieciséis respuestas posibles comienzan con amplitudes iguales (barras). Una respuesta es {coral:marked}. Cada ronda tiene dos movimientos: el oráculo **invierte el signo** de la amplitud marcada, luego cada amplitud se **refleja sobre el promedio** (la línea discontinua {violet:}).`,
              widget: {
                kind: 'graph', xmin: -0.8, xmax: 16, ymin: -0.45, ymax: 1.05, grid: false, height: 300, axes: false,
                animate: { param: 't', speed: 1, max: 16, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { amps, mean } = groverAt(p.t), els = [];
                  amps.forEach((a, i) => {
                    const y0 = plot.Y(Math.max(0, a)), y1 = plot.Y(Math.min(0, a));
                    els.push(s('rect', { x: plot.X(i - 0.35 + 0.2), y: y0, width: plot.X(0.7) - plot.X(0), height: Math.max(0.5, y1 - y0), class: i === 11 ? 'fl-coral' : 'fl-blue', opacity: 0.8 }));
                  });
                  els.push(s('line', { x1: plot.X(-0.6), x2: plot.X(15.8), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.3 }));
                  if (mean != null) els.push(s('line', { x1: plot.X(-0.6), x2: plot.X(15.8), y1: plot.Y(mean), y2: plot.Y(mean), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
                  return els;
                },
                readout: (p) => { const { amps, round, stage } = groverAt(p.t); return `${stage === 'done' ? "después de 3 rondas" : `redondo ${round + 1}, ${stage === 'flip' ? "voltear el letrero marcado" : "reflexionar sobre el promedio"}`} · probabilidad de medir la respuesta marcada: ${fix(100 * amps[11] ** 2, 1)}%`; },
              },
              after: r`Voltear hace que la barra marcada sobresalga por debajo del promedio; reflexionar sobre el promedio lo arroja muy por encima, mientras que los demás se encogen un poco. Cada ronda es una vuelta del mismo ángulo fijo en la imagen de rotación anterior, por lo que después de aproximadamente $\frac{\pi}{4}\sqrt{N}$ rondas (aquí 3, para $N = 16$) es casi seguro que se medirá: 96%. Una búsqueda clásica necesitaría unas 8 conjeturas en promedio. Sin embargo, una ronda de más y la amplitud comienza a caer nuevamente.`,
            },
            {
              type: 'numeric',
              title: "Grover contra una llave",
              prompt: r`Adivinar una clave de cifrado de 128 bits significa buscar posibilidades $N = 2^{128}$. El algoritmo de Grover necesita alrededor de pasos $\sqrt N$ (ignorando el $\frac{\pi}{4}$). ¿Esos son los pasos de $2^k$ para qué $k$?`,
              answer: 64,
              wrong: [{ v: 127, why: r`Ese es el promedio clásico, $N/2 = 2^{127}$. Grover necesita sobre $\sqrt{N}$.` }],
              explain: r`$\sqrt{2^{128}} = 2^{64}$: Grover efectivamente reduce a la mitad la longitud de una clave. Los lentos pasos cuánticos de $2^{64}$ siguen siendo un trabajo enorme, y el cambio a claves de 256 bits restaura $2^{128}$, razón por la cual los cifrados simétricos como AES se consideran seguros contra las computadoras cuánticas.`,
            },
            {
              type: 'mcq',
              title: "¿Qué se rompe?",
              prompt: r`¿Qué tipo de cifrado sería más amenazador para una gran computadora cuántica?`,
              choices: [
                { t: r`Sistemas de clave pública como RSA y curvas elípticas, que el algoritmo de Shor rompe`, ok: true },
                { t: r`Cifrados simétricos como AES-256`, why: r`El algoritmo de Grover sólo reduce a la mitad la longitud efectiva de la clave; AES-256 se mantiene muy fuerte.` },
                { t: r`Almohadillas de un solo uso`, why: r`Las libretas de un solo uso son, en teoría, seguras para la información, sean o no computadoras cuánticas.` },
              ],
              explain: r`El algoritmo de Shor facilita la factorización y los logaritmos discretos, rompiendo el RSA y la criptografía de curva elíptica. Es por eso que ahora se están estandarizando e implementando algoritmos de clave pública "postcuánticos".`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Algoritmo de Shor",
              prompt: r`En 1994, Peter Shor encontró un algoritmo cuántico que factoriza números grandes de manera eficiente, exponencialmente más rápido que los métodos clásicos más conocidos. ¿Por qué esto importa?`,
              choices: [
                { t: "Gran parte de la seguridad de Internet actual (RSA y sistemas relacionados) depende de que el factoring y problemas similares sean difíciles.", ok: true },
                { t: "Hace que todo el cifrado sea rompible", why: "No todos: la plataforma de un solo uso es irrompible y se cree que los nuevos esquemas “postcuánticos” resisten los ataques cuánticos." },
                { t: "Ya ha roto RSA", why: "Todavía no. Las computadoras cuánticas actuales son demasiado pequeñas y propensas a errores; los números más grandes factorizados con el algoritmo de Shor son pequeños." },
              ],
              explain: r`El algoritmo de Shor utiliza interferencias para encontrar el período de una función, lo que revela los factores. Para ejecutarlo con claves RSA reales se necesitarían grandes computadoras cuánticas con corrección de errores, con estimaciones que oscilan entre aproximadamente un millón y decenas de millones de qubits físicos. Anticipándose a esto, los organismos de normalización publicaron estándares de cifrado **poscuánticos** en 2024, basados ​​en problemas que no se sabe que las computadoras cuánticas aceleren.`,
            },
          ],
          recap: [
            "Las aceleraciones cuánticas provienen de interferencias y sólo para problemas especiales.",
            r`Grover: busca en aproximadamente pasos $\frac{\pi}{4}\sqrt N$ (aceleración cuadrática).`,
            "Short: factoring eficiente, que amenaza al RSA y motiva la criptografía poscuántica.",
          ],
        },
      ],
    },
    {
      title: "Tecnología cuántica",
      summary: "Claves irrompibles y qubits frágiles.",
      lessons: [
        {
          id: 'bb84',
          title: "Criptografía cuántica",
          summary: "Atrapar a un espía",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Dos tipos de medición",
              body: r`En 1984, Charles Bennett y Gilles Brassard propusieron una manera de compartir una clave secreta que la propia física protege (**BB84**). Alice envía fotones individuales, cada uno de los cuales codifica un bit en una de dos **bases**: "+" (polarización vertical/horizontal) o "×" (diagonal). Bob mide cada fotón elegido al azar.

Si la base de Bob coincide con la de Alice, lee su parte correctamente. Si no, su resultado es un lanzamiento de moneda. Luego anuncian (públicamente) **qué bases** usaron, nunca los bits, y conservan solo los fotones donde coincidían las bases.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto sobrevive?",
              prompt: r`Si Alice y Bob eligen cada uno su base al azar, ¿qué fracción de los fotones se quedan?`,
              answer: 0.5,
              tol: 0.001,
              wrong: [{ v: 0.25, why: "Cualquiera que sea la elección de Alice, Bob la iguala con probabilidad ½." }, { v: 1, why: "Sólo se conservan los fotones con bases coincidentes." }],
              explain: r`La elección aleatoria de Bob coincide con la de Alice la mitad de las veces, por lo que aproximadamente **la mitad** de los fotones se convierten en bits clave. El resto se descarta, un precio que vale la pena pagar por la seguridad.`,
            },
            {
              type: 'interactive',
              title: "Entra Eva",
              body: r`Cada columna es un fotón. Las columnas sombreadas son las que conservan Alice y Bob (bases coincidentes). Coral marca un fragmento guardado donde el resultado de Bob **no concuerda** con el fragmento de Alice. Enciende a Eve, que mide cada fotón de forma aleatoria y reenvía lo que vio. Luego busque errores.`,
              widget: {
                kind: 'graph', xmin: -2.5, xmax: 24, ymin: -0.2, ymax: 4.4, grid: false, axes: false, height: 200,
                params: { eve: { min: 0, max: 1, step: 1, value: 0, label: "espía", color: 'coral', format: (v) => (v ? "Eva escuchando" : "sin Eva") }, seed: { min: 1, max: 30, step: 1, value: 1, label: "nuevos fotones", color: 'blue', format: (v) => `#${v}` } },
                extra: ({ plot, p, s }) => { const rows = bb84(p.seed, p.eve), els = [], lab = ["Bit de Alice", "Base de Alice", "Base de Bob", "Bit de Bob"]; lab.forEach((t, j) => els.push(s('text', { x: plot.X(-0.3), y: plot.Y(3.6 - j) + 5, 'text-anchor': 'end', class: 'tick', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', text: t }))); rows.forEach((r0, i) => { const bad = r0.keep && r0.got !== r0.bit; els.push(s('rect', { x: plot.X(i + 0.06), y: plot.Y(4.1), width: plot.X(0.88) - plot.X(0), height: plot.Y(0) - plot.Y(4), rx: 3, class: bad ? 'fl-coral-soft' : r0.keep ? 'fl-teal-soft' : 'fl-card', stroke: bad ? 'var(--coral)' : 'none' })); [r0.bit, r0.aB, r0.bB, r0.got].forEach((v, j) => els.push(s('text', { x: plot.X(i + 0.5), y: plot.Y(3.6 - j) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: String(v) }))); }); return els; },
                readout: (p) => { const rows = bb84(p.seed, p.eve).filter((r0) => r0.keep), bad = rows.filter((r0) => r0.got !== r0.bit).length; return `bits ${rows.length} mantenidos · errores en los bits guardados: **${bad}** (${rows.length ? Math.round((100 * bad) / rows.length) : 0}%)`; },
                goal: (p) => p.eve === 1,
                hint: "Encienda el espía y compare los recuentos de errores.",
                solution: { eve: 1 },
              },
              explain: r`Sin Eva, las partes guardadas combinan perfectamente. Con Eve, aparecen errores: cada vez que adivina la base incorrecta (la mitad de las veces), le envía a Bob un fotón con la base incorrecta y él obtiene un resultado aleatorio. Alice y Bob sacrifican una muestra de su clave, la comparan públicamente y, si la tasa de error es demasiado alta, saben que alguien estaba escuchando.`,
            },
            {
              type: 'numeric',
              title: "La huella de Eva",
              prompt: r`Eve elige la base equivocada con probabilidad $\frac12$. Cuando lo hace, el resultado de Bob (en las posiciones mantenidas) es incorrecto con probabilidad $\frac12$. ¿Qué fracción de los bits guardados contendrá errores?`,
              answer: 0.25,
              tol: 0.001,
              wrong: [{ v: 0.5, why: "Los errores necesitan ambos eventos: la base equivocada de Eva (½) y luego el resultado desafortunado de Bob (½)." }],
              explain: r`$\frac12 \times \frac12 = \frac14$: un ataque de interceptación y reenvío provoca alrededor del **25%** de errores, imposibles de pasar por alto. Los ataques más inteligentes causan menos errores, pero ninguno puede evitar perturbar los fotones, porque la medición de un estado cuántico desconocido inevitablemente lo cambia.`,
            },
            {
              type: 'numeric',
              title: "Atrapando a Eva",
              prompt: r`Si Eve intercepta cada fotón, cada bit que comparan Alice y Bob muestra un error con probabilidad $\frac14$. ¿Cuántos bits deben comparar para que la probabilidad de ver **ningún** error (falta Eva) caiga por debajo del 1%?`,
              hint: r`Cada bit comparado no muestra ningún error con probabilidad $\frac34$. Necesitas $\left(\frac34\right)^n < 0.01$: prueba $n = 15, 16, 17$.`,
              answer: 17,
              explain: r`Necesitan $\left(\frac34\right)^k < 0.01$: $k = 16$ da 1,0%, $k = 17$ da 0,75%. Sacrificar unas pocas docenas de bits hace que las escuchas no detectadas sean astronómicamente improbables.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué Eva no puede copiar?",
              prompt: r`¿Por qué Eva no hace simplemente una copia perfecta de cada fotón, conserva la copia y envía el original intacto?`,
              choices: [
                { t: "El teorema de la no clonación: ningún proceso puede copiar un estado cuántico desconocido", ok: true },
                { t: "Los fotones son demasiado rápidos para copiarlos.", why: "La velocidad no es el problema. Las matemáticas de la mecánica cuántica prohíben la copia." },
                { t: "Ella puede, pero es ilegal.", why: "Es físicamente imposible, como se demostró en 1982 (Wootters, Zurek y Dieks)." },
              ],
              explain: r`El **teorema de no clonación** se deriva directamente de la linealidad de la mecánica cuántica: una máquina que copiara perfectamente $|0\rangle$ y $|1\rangle$ convertiría una superposición en un estado entrelazado, no en dos copias. Eso es lo que hace que la distribución de claves cuánticas sea segura y también la razón por la que la corrección de errores cuánticos no puede limitarse a realizar copias de seguridad.`,
            },
          ],
          recap: [
            "BB84: bits codificados en bases aleatorias; mantenga solo los fotones donde coincidan las bases.",
            "Un espía que intercepta y reenvía provoca aproximadamente un 25% de errores en la clave guardada.",
            "El teorema de no clonación hace imposible la copia no detectada.",
          ],
        },
        {
          id: 'errors',
          title: "Corrección de errores en cúbits",
          summary: "Corrección de errores cuánticos",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "Ruido por todas partes",
              body: r`Los qubits reales se ven perturbados por el calor, los campos perdidos y las puertas imperfectas. Los mejores qubits actuales cometen un error aproximadamente una vez cada mil operaciones, pero los algoritmos útiles necesitan miles de millones de operaciones. La solución es **corrección de errores**: distribuir un qubit "lógico" entre muchos qubits físicos, para que los errores se puedan detectar y deshacer.`,
            },
            {
              type: 'interactive',
              title: "Tres son más seguros que uno.",
              body: r`El código más simple almacena 0 como $|000\rangle$ y 1 como $|111\rangle$ (entrelazándolo, no copiándolo). Si **un** qubit cambia, una mayoría de votos recupera el bit; dos o más lanzamientos lo engañan. Si cada qubit cambia con probabilidad $p$, el código falla con probabilidad $3p^2 - 2p^3$. Encuentra la tasa de error por encima de la cual el código **empeora las cosas**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: false, height: 280, axes: { xlabel: "tasa de error físico p", ylabel: "probabilidad de falla", xticks: 0.25, yticks: 0.25 },
                params: { p: { min: 0, max: 1, step: 0.01, value: 0.2, label: '$p$', color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => x, color: 'muted', dash: true }, { f: (x) => 3 * x * x - 2 * x ** 3, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.p, y: (p) => 3 * p.p ** 2 - 2 * p.p ** 3, color: 'coral' }],
                readout: (p) => { const L = 3 * p.p ** 2 - 2 * p.p ** 3; return `un qubit falla ${(100 * p.p).toFixed(0)}% de las veces · el código de 3 qubit falla **${(100 * L).toFixed(1)}%** · ${L < p.p - 1e-9 ? "el código ayuda" : L > p.p + 1e-9 ? "el código duele" : 'break-even'}`; },
                goal: (p) => Math.abs(p.p - 0.5) < 1e-9,
                hint: "Encuentra dónde la curva violeta cruza la línea discontinua y = p (que no sea en 0 y 1).",
                solution: { p: 0.5 },
              },
              explain: r`Las curvas se cruzan en $p = \frac12$. Por debajo de eso, la redundancia ayuda, y dramáticamente para los $p$ pequeños: la tasa de fallas cae de $p$ a aproximadamente $3p^2$. Este cruce es un ejemplo simple de un **umbral de error**: si los qubits físicos son lo suficientemente buenos, agregar más hace que el qubit lógico sea mejor.`,
            },
            {
              type: 'numeric',
              title: "Una gran mejora",
              prompt: r`Con $p = 0.01$, ¿cuál es la probabilidad de falla del código de 3 qubits $3p^2 - 2p^3$? (Dé un decimal; el término $2p^3$ es pequeño).`,
              answer: 3e-4 - 2e-6,
              relTol: 0.03,
              wrong: [{ v: 0.01, why: "Esa es la tasa de error sin protección." }, { v: 3e-3, relTol: 0.03, why: r`Cuadrado $p$: $0.01^2 = 0.0001$, entonces $3p^2 = 0.0003$.` }],
              explain: r`$3 \times 10^{-4} - 2 \times 10^{-6} = 0.000298$: aproximadamente 34 veces mejor que un solo qubit. Apilar códigos dentro de códigos (o usar códigos más grandes) reduce los errores exponencialmente, siempre que $p$ se mantenga por debajo del umbral.`,
            },
            {
              type: 'mcq',
              title: "Comprobando sin mirar",
              prompt: r`Medir un qubit destruye su superposición. ¿Cómo puede un código saber qué qubit se volteó sin arruinar la información almacenada?`,
              choices: [
                { t: "Solo mide si los qubits vecinos concuerdan (paridad), lo que revela el error pero nada sobre el valor almacenado.", ok: true },
                { t: "Mide cada qubit y reconstruye el estado.", why: "Medir cada qubit colapsaría la superposición y destruiría la información." },
                { t: "No puede: los errores cuánticos no se pueden corregir", why: "Peter Shor demostró en 1995 que podían, lo que supuso un punto de inflexión para el campo." },
              ],
              explain: r`Preguntar "¿están de acuerdo los qubits 1 y 2?" y "¿están de acuerdo los qubits 2 y 3?" señala un solo giro sin decir nada sobre si el qubit lógico es 0, 1 o una superposición. Estas **mediciones de síndrome** son el corazón de todo código cuántico de corrección de errores.`,
            },
            {
              type: 'mcq',
              title: "Los gastos generales",
              prompt: r`Los principales diseños actuales (códigos de superficie) protegen un qubit "lógico" distribuyéndolo entre muchos qubits físicos. ¿Aproximadamente cuántos podría necesitar un qubit lógico útil?`,
              choices: [
                { t: r`De cientos a mil qubits físicos`, ok: true },
                { t: r`exactamente tres`, why: r`Tres son suficientes para el código simple de inversión de bits, pero se necesita mucho más para una protección total contra todos los errores.` },
                { t: r`Uno: los qubits lógicos y físicos son iguales`, why: r`Sin codificación, un solo qubit físico es demasiado propenso a errores para cálculos largos.` },
              ],
              explain: r`Las estimaciones de cientos a alrededor de mil qubits físicos por qubit lógico, dependiendo de las tasas de error, significan que romper RSA podría necesitar millones de qubits físicos. Las tasas de error más bajas reducen drásticamente los gastos generales.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Por debajo del umbral",
              prompt: r`En 2024, Google informó que al hacer su código de superficie más grande (de cuadrículas de qubits de 3 × 3 a 5 × 5 a 7 × 7) **redujo a la mitad** la tasa de error lógico en cada paso. ¿Por qué fue eso un hito?`,
              choices: [
                { t: "Mostró que sus qubits estaban por debajo del umbral: agregar qubits hizo que el qubit lógico fuera mejor, no peor", ok: true },
                { t: "Significaba que la computadora podría romper RSA", why: "Eso necesita millones de qubits físicos. Este era un qubit lógico." },
                { t: "Demostró que la corrección de errores es innecesaria", why: "Lo contrario: mostró que la corrección de errores funciona como predice la teoría." },
              ],
              explain: r`Por encima del umbral, los qubits adicionales generan errores adicionales y el código empeora a medida que crece. Ver cómo la tasa de error lógico disminuye con el tamaño es la señal de estar por debajo del umbral, el primer paso esencial hacia computadoras cuánticas grandes y tolerantes a fallas.`,
            },
          ],
          recap: [
            "La corrección de errores distribuye un qubit lógico entre muchos qubits físicos.",
            r`Un código de 3 qubit convierte la tasa de error $p$ en aproximadamente $3p^2$, si es $p < \frac12$.`,
            "Las mediciones de paridad (síndrome) encuentran errores sin leer los datos.",
          ],
        },
        {
          id: 'shor',
          title: "Factorización por períodos",
          summary: "La idea detrás del algoritmo de Shor",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "De los factores a los ritmos",
              body: r`El algoritmo de Shor factoriza un número $N$ convirtiendo la factorización en un **punto**. Elige un número $a$ que no comparta ningún factor con $N$ y observe las potencias
$$a^0, a^1, a^2, \dots \pmod N.$$
Repiten con algún punto $r$. Si $r$ es par, entonces $a^r - 1 = (a^{r/2} - 1)(a^{r/2} + 1)$ es un múltiplo de $N$ y, por lo general, $\gcd(a^{r/2} \pm 1, N)$ da un factor.

Encontrar $r$ es difícil para las computadoras clásicas cuando $N$ es enorme. Una computadora cuántica lo encuentra eficientemente usando interferencia (la transformada cuántica de Fourier).`,
            },
            {
              type: 'numeric',
              title: "Potencias de 7",
              prompt: r`Calcula $7^x \bmod 15$ para $x = 0, 1, 2, \dots$: $1, 7, 4, 13, 1, \dots$ ¿Cuál es el período $r$?`,
              answer: 4,
              explain: r`$7^4 = 2401 = 160 \times 15 + 1$, por lo que el patrón $1, 7, 4, 13$ se repite cada **4** pasos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige una base",
              prompt: r`Para $N = 15$, las barras muestran $a^x \bmod 15$. Cambia $a$ y observa el ritmo. Encuentra una base cuyo período sea **2**.`,
              widget: {
                kind: 'graph', xmin: -0.6, xmax: 11.6, ymin: 0, ymax: 15, grid: false, height: 240, axes: { xlabel: 'x', ylabel: 'aˣ mod 15', xticks: 1, yticks: 5, xAt: -0.6 },
                params: { a: { min: 2, max: 14, step: 1, value: 7, label: "base una", color: 'violet' } },
                extra: ({ plot, p, s }) => { const out = []; let v = 1; for (let x = 0; x < 12; x++) { out.push(s('rect', { x: plot.X(x - 0.35), y: plot.Y(v), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(v), rx: 2, class: v === 1 ? 'fl-coral' : 'fl-violet' })); v = (v * p.a) % 15; } return out; },
                readout: (p) => { const g = (x, y) => (y ? g(y, x % y) : x); if (g(p.a, 15) > 1) return `${p.a} comparte el factor **${g(p.a, 15)}** con 15: ¡por suerte, no se necesita una computadora cuántica!`; let r = 1, v = p.a % 15; while (v !== 1) { v = (v * p.a) % 15; r++; } let m = 1; for (let i = 0; i < r / 2; i++) m = (m * p.a) % 15; return `período **r = ${r}**${r % 2 === 0 ? ` · a^(r/2) mod 15 = ${m} · mcd(${m} − 1, 15) = ${g(Math.abs(m - 1), 15)}, mcd(${m} + 1, 15) = ${g(m + 1, 15)}` : " (extraño: prueba con otra a)"}`; },
                goal: (p) => [4, 11, 14].includes(p.a),
                hint: r`Necesitas $a^2 \equiv 1 \pmod{15}$: prueba $a = 4$.`,
                solution: { a: 4 },
              },
              explain: r`$a = 4$, $11$ o $14$ dan el periodo 2 (por ejemplo $4^2 = 16 \equiv 1$). Con $a = 4$: $\gcd(4 - 1, 15) = 3$ y $\gcd(4 + 1, 15) = 5$, los dos factores. ($a = 14$ falla, ya que $14 + 1 = 15$: ocasionalmente una base solo proporciona factores triviales y usted elige nuevamente).`,
            },
            {
              type: 'numeric',
              title: "Extraer el factor",
              prompt: r`Con $a = 7$ y el período $r = 4$, calcule $\gcd(7^2 - 1, 15)$.`,
              hint: r`$7^2 - 1 = 48$. El máximo común divisor de 48 y 15 es el mayor número que divide a ambos.`,
              answer: 3,
              explain: r`$7^2 - 1 = 48$ y $\gcd(48, 15) = 3$. También $\gcd(7^2 + 1, 15) = \gcd(50, 15) = 5$. Entonces $15 = 3 \times 5$.`,
            },
            {
              type: 'mcq',
              title: "¿Dónde está la parte cuántica?",
              prompt: r`¿Qué paso del algoritmo de Shor necesita una computadora cuántica?`,
              choices: [
                { t: "Encontrar el período r de aˣ mod N", ok: true },
                { t: "Calculando el mcd", why: "El algoritmo de Euclid calcula los mcd rápidamente en cualquier computadora." },
                { t: "Elegir un", why: "Elegir una base aleatoria es trivial." },
              ],
              explain: r`Todo, excepto la búsqueda del período, es rápido de forma clásica. Para un número RSA de 2048 bits, el período podría ser astronómicamente largo, pero una computadora cuántica coloca todos los valores $x$ en superposición y utiliza la transformada cuántica de Fourier para resaltar el período. Es por eso que las grandes computadoras cuánticas con corrección de errores amenazarían el cifrado de clave pública actual.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: 'Factor 21',
              prompt: r`Para $N = 21$ y $a = 2$, los poderes mod 21 son $1, 2, 4, 8, 16, 11, 1, \dots$ (período 6). Calcula $\gcd(2^3 - 1, 21)$ para encontrar un factor de 21.`,
              answer: 7,
              wrong: [{ v: 3, why: r`$2^3 - 1 = 7$ y $\gcd(7, 21) = 7$. (El otro factor, 3, proviene de $\gcd(2^3 + 1, 21) = \gcd(9, 21)$).` }],
              explain: r`$2^3 - 1 = 7$ y $\gcd(7, 21) = 7$; también $\gcd(9, 21) = 3$. Entonces $21 = 3 \times 7$. En 2012, una computadora cuántica ejecutó una versión del algoritmo de Shor exactamente con este número.`,
            },
          ],
          recap: [
            "El algoritmo de Shor reduce la factorización de N a encontrar el período de aˣ mod N.",
            r`Con un período par $r$, $\gcd(a^{r/2} \pm 1, N)$ suele dar los factores.`,
            "Sólo el hallazgo del período necesita una computadora cuántica.",
          ],
        },
      ],
    },
  ],
};
