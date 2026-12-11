import { fix } from '../lib/svg.js';
import { label, wire, resistor, cell, ring, pointer, dot, box, terminal } from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);

// battery with emf 12 V and internal resistance 2 Ω driving a load R
const loadPower = (R) => (144 * R) / (R + 2) ** 2;
// voltage divider from 5 V with R1 = 10 kΩ
const vdiv = (R2) => (5 * R2) / (10 + R2);

// ---- drawings for the step-by-step worked examples (walk widget) ----
// Ohm's law triangle: cover the quantity you want
const ohmWalk = ({ k }) => {
  const cx = 190, top = 40, base = 250, half = 130, mid = 165;
  const want = [null, 'V', 'I', 'R'][k];
  const cover = { V: [cx - 40, 80, 80, 66], I: [cx - 92, 182, 78, 60], R: [cx + 14, 182, 78, 60] };
  const res = { V: ['V = I × R', '= 2 × 3 = 6 V'], I: ['I = V ÷ R', '= 6 ÷ 3 = 2 A'], R: ['R = V ÷ I', '= 6 ÷ 2 = 3 Ω'] };
  const els = [
    wire(`M${cx} ${top} L${cx + half} ${base} L${cx - half} ${base} Z`, { color: 'ink-2', width: 3 }),
    wire(`M${cx - 66} ${mid} L${cx + 66} ${mid}`, { color: 'ink-2', width: 3 }),
    wire(`M${cx} ${mid} L${cx} ${base}`, { color: 'ink-2', width: 3 }),
    want === 'V' ? null : label(cx, 136, 'V', { size: 34, color: 'amber', halo: false }),
    want === 'I' ? null : label(cx - 52, 225, 'I', { size: 34, color: 'blue', halo: false }),
    want === 'R' ? null : label(cx + 52, 225, 'R', { size: 34, color: 'coral', halo: false }),
  ];
  if (!want) els.push(label(430, 140, "V arriba,", { size: 18, anchor: 'start', weight: 600 }), label(430, 170, 'I × R underneath', { size: 18, anchor: 'start', weight: 600 }));
  else {
    const [x, y, w, h] = cover[want];
    els.push(box(x, y, w, h, 'card', { rx: 10, stroke: 'ink-3' }), label(x + w / 2, y + h / 2 + 11, '?', { size: 30, color: 'ink-3', halo: false }));
    els.push(label(400, 140, res[want][0], { size: 22, anchor: 'start' }), label(400, 176, res[want][1], { size: 18, anchor: 'start', weight: 600, color: 'ink-2' }));
  }
  return els;
};

// series loop: 9 V battery, R1 = 1 Ω, R2 = 2 Ω
const seriesWalk = ({ k }) => {
  const L = 90, R = 510, T = 100, B = 250, by = 175, x1 = 200, x2 = 400;
  const els = [
    wire(`M${L} ${by - 40} L${L} ${T} L${R} ${T} L${R} ${B} L${L} ${B} L${L} ${by + 40}`), cell(L, by), label(L - 40, by + 6, '9 V', { anchor: 'end' }),
    resistor(x1, T, { color: 'teal', lit: k === 1 || k === 3 }), resistor(x2, T, { color: 'violet', lit: k === 1 || k === 4 }),
    label(x1, T - 32, 'R₁ = 1 Ω', { color: 'teal' }), label(x2, T - 32, 'R₂ = 2 Ω', { color: 'violet' }),
  ];
  if (k === 1) els.push(label((x1 + x2) / 2, T - 66, "uno tras otro: 1 Ω + 2 Ω = 3 Ω"));
  if (k >= 2) els.push(
    pointer(110, T, 150, T), label(130, T - 14, '3 A', { color: 'blue', size: 14 }),
    pointer(R, 152, R, 204), label(R + 14, 184, '3 A', { color: 'blue', size: 14, anchor: 'start' }),
    pointer(330, B, 270, B), label(300, B + 28, '3 A', { color: 'blue', size: 14 }));
  if (k >= 3) els.push(label(x1, T + 52, 'V₁ = 3 × 1 = 3 V', { color: 'teal', size: 14, weight: k === 3 ? 700 : 600 }));
  if (k >= 4) els.push(label(x2, T + 52, 'V₂ = 3 × 2 = 6 V', { color: 'violet', size: 14, weight: k === 4 ? 700 : 600 }));
  if (k >= 5) els.push(box(160, 174, 100, 30, 'teal', { soft: true, stroke: 'teal' }), box(260, 174, 200, 30, 'violet', { soft: true, stroke: 'violet' }),
    label(210, 195, '3 V', { size: 14 }), label(360, 195, '6 V', { size: 14 }), label(310, 230, "3 V + 6 V = 9 V, toda la batería", { size: 14, weight: 600 }));
  return els;
};

// parallel branches: 12 V battery, R1 = 4 Ω, R2 = 12 Ω
const parallelWalk = ({ k }) => {
  const L = 90, T = 70, B = 260, by = 165, x1 = 300, x2 = 470;
  const els = [
    wire(`M${L} ${by - 40} L${L} ${T} L${x2} ${T} L${x2} ${B} L${L} ${B} L${L} ${by + 40}`), wire(`M${x1} ${T} L${x1} ${B}`),
    dot(x1, T), dot(x1, B), cell(L, by), label(L - 40, by + 6, '12 V', { anchor: 'end' }),
    resistor(x1, by, { vertical: true, color: 'teal', lit: k === 1 || k === 2 }), resistor(x2, by, { vertical: true, color: 'violet', lit: k === 1 || k === 2 }),
    label(x1 + 26, by - 6, 'R₁ = 4 Ω', { color: 'teal', anchor: 'start', size: 14 }), label(x2 + 26, by - 6, 'R₂ = 12 Ω', { color: 'violet', anchor: 'start', size: 14 }),
  ];
  if (k >= 1) els.push(label(x1 + 26, by + 18, "obtiene 12 V", { anchor: 'start', size: 13, weight: 600, color: 'ink-2' }), label(x2 + 26, by + 18, "obtiene 12 V", { anchor: 'start', size: 13, weight: 600, color: 'ink-2' }));
  if (k >= 2) els.push(
    pointer(x1, T + 10, x1, T + 52), label(x1 - 12, T + 40, '3 A', { color: 'blue', size: 14, anchor: 'end' }),
    pointer(x2, T + 10, x2, T + 52), label(x2 - 12, T + 40, '1 A', { color: 'blue', size: 14, anchor: 'end' }));
  if (k >= 3) els.push(pointer(140, T, 200, T, 'blue', 4), label(170, T - 14, '4 A', { color: 'blue', size: 15 }));
  if (k === 3) els.push(label(330, 34, "3 A + 1 A = 4 A de la batería", { weight: 600 }));
  if (k >= 4) els.push(label(195, B + 30, "la batería ve 12 V ÷ 4 A = 3 Ω", { size: 14, weight: 600 }));
  return els;
};

// power: one heater on a battery
const powerWalk = ({ k }) => {
  const L = 110, R = 490, T = 80, B = 250, by = 165;
  const ex = [
    { V: 'V', I: 'I', R: 'R', P: 'P = V × I' },
    { V: 'V', I: 'I', R: 'R', P: 'P = I × R × I = I²R' },
    { V: 'V', I: 'I', R: 'R', P: 'P = V × V ÷ R = V²/R' },
    { V: '', I: '2 A', R: '6 Ω', P: 'P = I²R = 2² × 6 = 24 W' },
    { V: '120 V', I: '', R: '240 Ω', P: 'P = V²/R = 120² ÷ 240 = 60 W' },
    { V: '120 V', I: '', R: 'R = ?', P: '60 W  →  R = 120² ÷ 60 = 240 Ω' },
  ][k];
  const els = [wire(`M${L} ${by - 40} L${L} ${T} L${R} ${T} L${R} ${B} L${L} ${B} L${L} ${by + 40}`), cell(L, by), label(L - 40, by + 6, ex.V, { anchor: 'end', color: 'amber' }),
    resistor(300, T, { lit: k >= 3 }), label(300, T - 34, ex.R, { color: 'coral' })];
  if (ex.I) els.push(pointer(R, 130, R, 190), label(R + 14, 166, ex.I, { anchor: 'start', color: 'blue' }));
  els.push(label(300, 180, ex.P, { size: 18 }));
  return els;
};

// a real battery: ideal EMF plus internal resistance r, driving a load
const batteryWalk = ({ k }) => {
  const L = 110, R = 470, T = 50, B = 270, cy = 112, ry = 205;
  const I = [0, 4, 4, 4, 8, 24][k], lost = I * 0.5, V = 12 - lost;
  const els = [];
  els.push(
    box(36, 70, 214, 188, 'surface-2', { rx: 16 }),
    wire(`M${L} ${cy - 40} L${L} ${T} L${R} ${T} L${R} ${k === 5 ? T : B} M${R} ${B} L${L} ${B} L${L} ${ry + 40} M${L} ${cy + 40} L${L} ${ry - 40}`),
    cell(L, cy), resistor(L, ry, { vertical: true, color: 'coral', lit: k === 2 || k === 5 }),
    label(160, 92, "caja de batería", { size: 12, anchor: 'start', color: 'ink-3', weight: 600, halo: false }),
    label(L + 30, cy + 16, 'ε = 12 V', { anchor: 'start', size: 14, color: 'amber' }),
    label(L + 30, ry + 6, 'r = 0.5 Ω', { anchor: 'start', size: 14, color: 'coral' }),
    dot(250, T, 'ink', 7), dot(250, B, 'ink', 7));
  if (k === 5) els.push(wire(`M${R} ${T} L${R} ${B}`, { color: 'ink', width: 5 }), label(R + 14, 165, "alambre desnudo", { anchor: 'start', size: 14 }));
  else els.push(resistor(R, 160, { vertical: true, color: 'violet' }), label(R + 26, 165, "cargar", { anchor: 'start', size: 14, color: 'violet' }));
  if (k >= 1) els.push(pointer(300, T, 360, T), label(330, T - 14, `${I} A`, { color: 'blue', size: 14 }));
  if (k >= 2) els.push(label(L - 16, ry + 6, `${lost} V perdido`, { anchor: 'end', size: 13, color: 'coral', weight: 700 }));
  if (k >= 3) els.push(pointer(300, T + 30, 300, B - 30, 'amber', 3), pointer(300, B - 30, 300, T + 30, 'amber', 3), label(314, 166, `V = ${V} V`, { anchor: 'start', color: 'amber', size: 16 }));
  return els;
};

// voltage divider: 9 V across R1 = 2 kΩ (top) and R2 = 1 kΩ (bottom), output across R2
const dividerWalk = ({ k }) => {
  const L = 90, X = 320, T = 40, B = 280, by = 160, y1 = 100, y2 = 220, mid = 160, out = 470;
  const els = [
    wire(`M${L} ${by - 40} L${L} ${T} L${X} ${T} L${X} ${B} L${L} ${B} L${L} ${by + 40}`), cell(L, by), label(L - 40, by + 6, '9 V', { anchor: 'end' }),
    wire(`M${X} ${mid} L${out} ${mid} M${X} ${B} L${out} ${B}`, { color: 'ink-2', width: 3 }), dot(X, mid), dot(X, B),
    terminal(out, mid), terminal(out, B),
    resistor(X, y1, { vertical: true, color: 'teal', lit: k === 1 }), resistor(X, y2, { vertical: true, color: 'violet', lit: k >= 2 }),
    label(X - 26, y1 + 5, 'R₁ = 2 kΩ', { anchor: 'end', color: 'teal', size: 14 }), label(X - 26, y2 + 5, 'R₂ = 1 kΩ', { anchor: 'end', color: 'violet', size: 14 }),
    label(out + 14, (mid + B) / 2 + 6, k >= 2 ? "Salida V = 3 V" : "V fuera", { anchor: 'start', size: 15, color: k >= 2 ? 'violet' : 'ink' }),
  ];
  if (k >= 1) els.push(pointer(X + 30, y1 - 26, X + 30, y1 + 14), label(X + 40, y1 + 2, '3 mA', { anchor: 'start', color: 'blue', size: 13 }));
  return els;
};

export default {
  id: 'electricity',
  subject: 'physics',
  title: "Electricidad y circuitos",
  level: "Intermedio",
  cover: 'circuits',
  tagline: "Carga, corriente, voltaje y resistencia: construye circuitos, bombillas, baterías y divisores de voltaje.",
  description: r`¿Qué fluye realmente a través de un cable? Descubra la corriente, el voltaje y la resistencia, domine la ley de Ohm y construya circuitos en serie y paralelo para ver por qué su casa está conectada como está. Luego conozca las baterías reales, las leyes de Kirchhoff y los divisores de voltaje dentro de cada sensor.`,
  prereq: "Energía",
  chapters: [
    {
      title: "Los conceptos básicos",
      summary: "Carga, corriente, voltaje y resistencia.",
      lessons: [
        {
          id: 'current',
          title: "Carga y corriente",
          summary: "Lo que fluye en un alambre",
          icon: 'bolt',
          steps: [
            { /*anim:electricity*/
              type: 'explain',
              kicker: "Explora",
              title: "Una pipa ya llena",
              body: r`El cable está lleno de electrones libres en todo su perímetro, moviéndose aleatoriamente. Observa lo que sucede cuando se cierra el interruptor y siga el electrón marcado {coral:}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 10.5, ymin: -0.6, ymax: 5.6, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 1, max: 16, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const on = p.t >= 3, L = 30, els = [];
                  // the loop: a rectangle 10 × 5, measured by distance u along it
                  const at = (u) => { u = ((u % L) + L) % L; return u < 10 ? [u, 0] : u < 15 ? [10, u - 10] : u < 25 ? [25 - u, 5] : [0, 30 - u]; };
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(5), width: plot.X(10) - plot.X(0), height: plot.Y(0) - plot.Y(5), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 14, 'stroke-linejoin': 'round' }));
                  if (!on) els.push(s('rect', { x: plot.X(9.6), y: plot.Y(3.0), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(1.0), class: 'fl-surface' })); // the gap at the open switch
                  // battery on the left side, bulb on the top, switch on the right
                  els.push(s('rect', { x: plot.X(-0.35), y: plot.Y(3.2), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(1.4), rx: 4, class: 'fl-ink' }));
                  els.push(s('circle', { cx: plot.X(5), cy: plot.Y(5), r: plot.X(0.55) - plot.X(0), class: on ? 'fl-amber' : 'fl-surface', stroke: 'var(--ink)', 'stroke-width': 2 }));
                  if (on) els.push(s('circle', { cx: plot.X(5), cy: plot.Y(5), r: plot.X(1.0) - plot.X(0), class: 'fl-amber', opacity: 0.25 }));
                  els.push(s('line', { x1: plot.X(10), y1: plot.Y(2.0), x2: on ? plot.X(10) : plot.X(10.6), y2: on ? plot.Y(3.0) : plot.Y(2.8), stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  const drift = on ? 0.25 * (p.t - 3) : 0;
                  for (let k = 0; k < 75; k++) {
                    const u0 = (k * L) / 75, j = 0.12 * Math.sin(7.3 * p.t + k * 2.1), [x, y] = at(u0 + drift + j);
                    if (Math.abs(x - 10) < 0.01 && y > 1.8 && y < 3.2 && !on) continue;
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: k === 0 ? 6 : 3.5, class: k === 0 ? 'fl-coral' : 'fl-blue' }));
                  }
                  return els;
                },
                readout: (p) => (p.t < 3 ? "interruptor abierto: los electrones sólo se mueven en el acto" : `interruptor cerrado: la bombilla se encendió de inmediato · el electrón marcado se ha desplazado ${(0.25 * (p.t - 3) * 3.3).toFixed(1)} cm (ampliado: en realidad alrededor de ${((p.t - 3) * 0.1).toFixed(1)} mm)`),
              },
              after: r`Al cerrar el interruptor se crea un campo eléctrico alrededor del circuito casi instantáneamente (cerca de la velocidad de la luz), por lo que **cada** electrón, incluidos los que ya están dentro del filamento de la bombilla, comienza a desviarse en el mismo momento. La bombilla se enciende de inmediato, aunque cada electrón avanza a sólo una décima de milímetro por segundo, mucho más lento que un caracol. Es como una manguera que ya está llena de agua: abres el grifo y el agua sale por el otro extremo al mismo tiempo.`,
            },
            {
              type: 'mcq',
              title: "Activa el interruptor",
              body: r`Activas un interruptor de luz y la bombilla, a varios metros de cable de distancia, se enciende casi instantáneamente.`,
              prompt: "¿A qué velocidad se mueven realmente los electrones en el cable?",
              choices: [
                { t: "Muy lentamente: alrededor de un milímetro por segundo o menos", ok: true },
                { t: "Cerca de la velocidad de la luz", why: "La *señal* viaja a una velocidad cercana a la de la luz, pero cada electrón solo se arrastra." },
                { t: "Sobre la velocidad del sonido", why: "Mucho más lento que eso. Los electrones se desplazan a través de un cable a menos de un milímetro por segundo." },
              ],
              explain: r`El cable ya está lleno de electrones. Cerrar el interruptor hace que todas empiecen a fluir a la vez, como agua en una manguera llena: abre el grifo y el agua sale por el otro extremo inmediatamente, aunque ninguna gota haya recorrido todo el camino. La **velocidad de deriva** de cada electrón suele estar muy por debajo de 1 mm/s.`,
            },
            {
              type: 'explain',
              title: "Cargar",
              body: r`La materia está formada por átomos, con protones positivos y electrones negativos. **La carga** se mide en **culombios** (C). Un solo electrón lleva una carga pequeña, $-1.6 \times 10^{-19}$ C, por lo que un culombio equivale aproximadamente a electrones $6 \times 10^{18}$.

En los metales, algunos electrones pueden viajar libremente entre los átomos. Estos electrones libres transportan corriente eléctrica.`,
            },
            {
              type: 'explain',
              title: "Actual",
              body: r`**Corriente** es la velocidad a la que la carga fluye más allá de un punto:
$$I = \frac{Q}{t}$$
Se mide en **amperios** (A). Un amperio es un culombio por segundo.

Al darle la vuelta te dice cuanta carga pasa: $Q = I \times t$. Por ejemplo, 3 A durante 5 segundos mueve $3 \times 5 = 15$ culombios.

Observa los puntos en movimiento: representan la corriente. Cuanto mayor es la corriente, más rápido fluyen.`,
              widget: { kind: 'circuit', layout: 'single', loads: 'bulb', params: { V: { min: 1, max: 12, step: 1, value: 6, label: '$V$' } }, R1: 6, readout: ({ I }) => r`Actual $I = ${f2(I)}$ A $= ${f2(I)}$ culombios cada segundo`, ready: true },
              after: r`Por convención, la corriente fluye desde el terminal **+** de la batería hasta su terminal **-**. En realidad, los electrones se desplazan en sentido contrario. Esta convención se eligió mucho antes de que se descubrieran los electrones y se mantuvo.`,
            },
            {
              type: 'numeric',
              title: "Contar el cargo",
              prompt: "Una corriente de 2 A fluye durante 10 segundos. ¿Cuánta carga pasa por el cable?",
              hint: r`Cada segundo pasan 2 culombios. Utilice $Q = I \times t$.`,
              unit: 'C',
              answer: 20,
              wrong: [{ v: 5, why: r`$Q = I \times t$: multiplica, no dividas.` }, { v: 0.2, why: r`$Q = It = 2 \times 10$.` }],
              explain: r`$Q = It = 2 \times 10 = 20$ C. Se trata de electrones $1.2 \times 10^{20}$.`,
            },
            {
              type: 'mcq',
              title: "¿Agotado?",
              body: r`La corriente fluye a través de una bombilla en un bucle simple.`,
              prompt: "¿Cómo se compara la corriente que sale de la bombilla con la corriente que entra?",
              choices: [
                { t: "es lo mismo", ok: true },
                { t: "Es más pequeña: la bombilla consume algo", why: "La bombilla consume *energía*, no carga. Cada electrón que entra también sale." },
                { t: "es mas grande", why: "No se puede crear carga dentro de la bombilla." },
              ],
              explain: r`La carga nunca se agota. En un solo bucle, la corriente es la misma en todas partes. Lo que la bombilla toma es **energía** de cada carga que pasa, que convierte en luz y calor. Esa energía se describe mediante **voltaje**, que aparece a continuación.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Carga telefonica",
              body: r`La batería de un teléfono tiene una potencia nominal de 3000 mAh (miliamperios-hora): puede entregar 3000 mA durante 1 hora.`,
              prompt: "¿Cuánta carga es eso, en culombios?",
              hint: r`Primero cambie a amperios y segundos: 3000 mA = 3 A y 1 hora = 3600 s. Entonces $Q = I \times t$.`,
              unit: 'C',
              answer: 10800,
              wrong: [
                { v: 3000, why: r`Convertir: 3000 mA son 3 A y 1 h son 3600 s.` },
                { v: 3, why: "Esa es la corriente en amperios. Multiplica por el tiempo en segundos." },
              ],
              explain: r`$Q = It = 3 \text{ A} \times 3600 \text{ s} = 10{,}800$ C.`,
            },
          ],
          recap: [
            "La corriente es carga por segundo: I = Q/t, medida en amperios (1 A = 1 C/s).",
            "Los electrones se desplazan lentamente, pero todo el cable comienza a moverse a la vez.",
            "En un solo bucle, la corriente es la misma en todas partes. La carga nunca se agota.",
          ],
        },
        {
          id: 'ohms-law',
          title: "Voltaje y ley de Ohm",
          summary: "Empuje, flujo y resistencia",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Empujar y resistir",
              body: r`Cambia el **voltaje** de la batería y la **resistencia** de la bombilla. Observa la corriente y el resplandor.`,
              widget: {
                kind: 'circuit', layout: 'single', loads: 'bulb', maxPower: 20,
                params: { V: { min: 1, max: 12, step: 1, value: 6, label: '$V$' }, R1: { min: 1, max: 12, step: 1, value: 3, label: '$R$' } },
                readout: ({ I, V, R1 }) => r`$I = ${f2(I)}$ A`,
                ready: true,
              },
              after: "Más voltaje significa más corriente. Más resistencia significa menos corriente.",
            },
            {
              type: 'explain',
              title: "Voltaje",
              body: r`**Voltaje** (diferencia de potencial, medida en **voltios**, V) es la energía que cada culombio de carga gana o pierde:
$$1 \text{ voltio} = 1 \text{ julio por culombio}$$
Una batería de 6 V proporciona a cada culombio que pasa por ella 6 J de energía. Luego, la carga libera esa energía en la bombilla.

Una imagen útil es el agua en las tuberías: el voltaje es como la **presión** (o la altura a la que una bomba eleva el agua), la corriente es el **caudal** y la resistencia es cuán **estrecha** es la tubería.`,
            },
            {
              type: 'explain',
              title: "Ley de ohm",
              body: r`Para muchos materiales, la corriente es proporcional al voltaje. La constante de proporcionalidad define la **resistencia** $R$, medida en **ohmios** (Ω):
$$V = I R$$
Duplica el voltaje y duplicarás la corriente. Duplica la resistencia y la reducirás a la mitad. La misma ley responde a tres preguntas diferentes. Haga clic en **Siguiente paso** para ver cómo.`,
              widget: {
                kind: 'walk', h: 290, label: "triángulo de la ley de ohm",
                draw: ohmWalk,
                steps: [
                  r`Empaque $V = I \times R$ en un triángulo: $V$ en la parte superior, $I$ y $R$ uno al lado del otro debajo.`,
                  r`**¿Quieres el voltaje?** Cubierta $V$. Lo que queda es $I \times R$. Ejemplo: 2 A a 3 Ω necesitan $V = 2 \times 3 = 6$ V.`,
                  r`**¿Quieres la actual?** Funda $I$. Lo que queda es $V$ sobre $R$, entonces $I = \dfrac{V}{R}$. Ejemplo: 6 V a través de 3 Ω acciona $I = \dfrac{6}{3} = 2$ A.`,
                  r`**¿Quieres la resistencia?** Funda $R$: $R = \dfrac{V}{I}$. Ejemplo: 6 V empujan 2 A a través de una lámpara, por lo que la lámpara tiene $R = \dfrac{6}{2} = 3$ Ω.`,
                ],
              },
            },
            {
              type: 'numeric',
              title: "Encuentra la corriente",
              prompt: "Una batería de 12 V está conectada a una resistencia de 4 Ω. ¿Qué corriente fluye?",
              widget: { kind: 'circuit', layout: 'single', loads: 'resistor', V: 12, R1: 4, tags: { V: '12 V', R1: '4 Ω   I = ?' }, readout: false },
              hint: r`Cubra $I$ en el triángulo: $I = \dfrac{V}{R}$.`,
              unit: 'A',
              answer: 3,
              wrong: [{ v: 48, why: r`$I = V/R$, no $V \times R$.` }, { v: 0.33, tol: 0.01, why: r`$I = V/R = 12/4$, no $4/12$.` }],
              explain: r`$I = \frac{V}{R} = \frac{12}{4} = 3$ A.`,
            },
            {
              type: 'interactive',
              title: "Establecer la corriente",
              body: r`La bombilla tiene una resistencia de 4 Ω. Elige un voltaje de batería que haga que fluya exactamente **1,5 A**.`,
              widget: {
                kind: 'circuit', layout: 'single', loads: 'bulb', R1: 4,
                params: { V: { min: 1, max: 12, step: 1, value: 2, label: '$V$' } },
                readout: ({ I }) => r`$I = ${f2(I)}$ A`,
                goal: (p, res) => Math.abs(res.I - 1.5) < 1e-9,
                hint: r`Utiliza $V = IR$.`,
                solution: { V: 6 },
              },
              explain: r`$V = IR = 1.5 \times 4 = 6$ V.`,
            },
            {
              type: 'numeric',
              title: "Encuentra la resistencia",
              prompt: "La bombilla de una linterna consume 0,5 A de una batería de 3 V. ¿Cuál es su resistencia?",
              hint: r`Cubra $R$ en el triángulo: $R = \dfrac{V}{I}$.`,
              unit: 'Ω',
              answer: 6,
              wrong: [{ v: 1.5, why: r`$R = V/I = 3/0.5$, no $3 \times 0.5$.` }],
              explain: r`$R = \frac{V}{I} = \frac{3}{0.5} = 6$ Ω.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Por qué los pájaros no se sorprenden",
              prompt: "Un pájaro se encuentra sobre una única línea eléctrica de alto voltaje sin sufrir daño. ¿Por qué?",
              choices: [
                { t: "Ambos pies tienen (casi) el mismo voltaje, por lo que casi no fluye corriente a través de ellos.", ok: true },
                { t: "Las aves tienen una resistencia extremadamente alta.", why: "No es así, especialmente en comparación con el aire. La clave es que no hay *diferencia* de voltaje entre el pájaro." },
                { t: "La línea lleva muy poca corriente.", why: "Las líneas eléctricas transportan grandes corrientes. El pájaro simplemente no es parte de un camino con una diferencia de voltaje a través de él." },
              ],
              explain: r`La corriente fluye debido a una **diferencia** de voltaje. Ambos pies tocan el mismo cable, separados por unos centímetros, por lo que la diferencia entre ellos es mínima y casi no fluye corriente a través del ave. Si tocara dos cables, o un cable y un poste conectado a tierra, completaría un circuito, con resultados mortales.`,
            },
          ],
          recap: [
            "El voltaje es energía por carga (1 V = 1 J/C). Empuja la corriente alrededor del circuito.",
            r`Ley de Ohm: $V = IR$, con resistencia en ohmios (Ω).`,
            "La corriente fluye sólo donde hay una diferencia de voltaje.",
          ],
        },
      ],
    },
    {
      title: "Circuitos",
      summary: "Serie, paralelo y potencia.",
      lessons: [
        {
          id: 'series',
          title: "Circuitos en serie",
          summary: "Un camino, voltaje compartido",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dos seguidos",
              body: r`Ajustar las dos resistencias. Observa la corriente, que es la misma a través de ambas bombillas, y el voltaje que recibe cada una.`,
              widget: {
                kind: 'circuit', layout: 'series', loads: 'bulb', V: 12,
                params: { R1: { min: 1, max: 12, step: 1, value: 4, label: '$R_1$' }, R2: { min: 1, max: 12, step: 1, value: 4, label: '$R_2$' } },
                readout: ({ I, branch, Req }) => r`$I = ${f2(I)}$ A, $\;V_1 = ${f2(branch.R1.V)}$ V, $\;V_2 = ${f2(branch.R2.V)}$ V, $\;R_\text{total} = ${f2(Req)}$ Ω`,
                ready: true,
              },
            },
            {
              type: 'explain',
              title: "Reglas de la serie, paso a paso",
              body: r`Aquí hay un circuito en serie con números reales. Haga clic en **Siguiente paso** para resolver todo al respecto: la corriente y el voltaje que recibe cada resistencia.`,
              widget: {
                kind: 'walk', label: "Ejemplo trabajado de circuito en serie",
                draw: seriesWalk,
                steps: [
                  r`Una batería de 9 V conduce corriente a través de dos resistencias seguidas: $R_1 = 1$ Ω y $R_2 = 2$ Ω.`,
                  r`**1. Resistencia total.** Solo hay un camino, por lo que la corriente debe atravesar ambas resistencias, una tras otra. Sus resistencias suman: $R_\text{total} = 1 + 2 = 3$ Ω.`,
                  r`**2. La corriente.** Ley de Ohm para todo el bucle: $I = \dfrac{V}{R_\text{total}} = \dfrac{9}{3} = 3$ A. Con un solo camino, los mismos 3 A fluyen a través de **cada** parte del bucle.`,
                  r`**3. Amplíe $R_1$.** La ley de Ohm también funciona para una resistencia por sí sola: su voltaje es la corriente que la atraviesa multiplicada por **su propia** resistencia. $V_1 = I \times R_1 = 3 \times 1 = 3$ V.`,
                  r`**4. Lo mismo para $R_2$.** $V_2 = I \times R_2 = 3 \times 2 = 6$ V. La resistencia más grande se lleva la mayor parte.`,
                  r`**Comprueba.** $3 + 6 = 9$ V: las partes suman el voltaje de la batería, porque cada culombio entrega toda la energía que la batería le dio en el camino.`,
                ],
              },
              after: r`**Reglas de la serie**
- Por todas partes circula la misma corriente.
- Añadir resistencias: $R_\text{total} = R_1 + R_2$.
- El voltaje de cada resistencia es la corriente multiplicada por su propia resistencia, y estos voltajes se suman a los de la batería.`,
            },
            {
              type: 'mcq',
              title: "Agregar una bombilla",
              body: r`Una bombilla está encendida por una batería. Agrega una segunda bombilla idéntica **en serie**, en el mismo bucle, una tras otra.`,
              prompt: "¿Qué brillo tienen ahora las bombillas en comparación con las bombillas individuales?",
              choices: [
                { t: "Ambos son más tenues", ok: true },
                { t: "Ambos son igual de brillantes", why: "Dos bombillas seguidas dificultan el flujo de corriente, por lo que la corriente disminuye." },
                { t: "El primero es brillante, el segundo oscuro.", why: "La corriente es la misma en todo el circuito, por lo que bombillas idénticas brillan por igual." },
              ],
              explain: r`Dos bombillas en serie duplican la resistencia total, por lo que la corriente se reduce a la mitad. Además, cada bombilla recibe sólo la mitad del voltaje de la batería. Ambos brillan más tenuemente y por igual.`,
            },
            {
              type: 'numeric',
              title: "Corriente total",
              prompt: "Una batería de 12 V está conectada en serie con una resistencia de 2 Ω y otra de 4 Ω. ¿Qué corriente fluye?",
              widget: { kind: 'circuit', layout: 'series', loads: 'resistor', V: 12, R1: 2, R2: 4, tags: { V: '12 V', R1: '2 Ω', R2: '4 Ω' }, readout: false },
              hint: r`Pasos 1 y 2 del ejemplo resuelto: sumar las resistencias, luego $I = \dfrac{V}{R_\text{total}}$.`,
              unit: 'A',
              answer: 2,
              wrong: [
                { v: 6, why: r`Ese es $12/2$, usando solo una resistencia. En serie las resistencias suman: $2 + 4 = 6$ Ω.` },
                { v: 9, why: r`Añade primero las resistencias: $I = 12/(2 + 4)$.` },
              ],
              explain: r`$R_\text{total} = 2 + 4 = 6$ Ω, entonces $I = 12/6 = 2$ A.`,
            },
            {
              type: 'numeric',
              title: "Compartir voltaje",
              body: r`El mismo circuito: 12 V a través de una resistencia de 2 Ω y una de 4 Ω en serie. Acabas de descubrir que **2 A** fluye a través de ambos.`,
              widget: { kind: 'circuit', layout: 'series', loads: 'resistor', V: 12, R1: 2, R2: 4, tags: { V: '12 V', R1: '2 Ω', R2: '4 Ω:  V = ?' }, mark: 'R2', readout: false },
              prompt: "¿Cuál es el voltaje en la resistencia de 4 Ω (en el cuadro discontinuo)?",
              hint: r`Paso 3 del ejemplo resuelto: voltaje a través de una resistencia = la corriente a través de ella × su propia resistencia.`,
              unit: 'V',
              answer: 8,
              wrong: [
                { v: 4, why: r`Ese es el voltaje a través de la resistencia de 2 Ω. Al otro lado del de 4 Ω: $V = IR = 2 \times 4$.` },
                { v: 12, why: "Los 12 V se comparten entre las dos resistencias." },
                { v: 6, why: r`El voltaje no se divide por igual. La resistencia más grande obtiene más: $V = IR$.` },
              ],
              explain: r`$V = IR = 2 \times 4 = 8$ V. La resistencia de 2 Ω obtiene $2 \times 2 = 4$ V y $8 + 4 = 12$ V. ✓`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Luces navideñas antiguas",
              prompt: "Se conectaron en serie viejas cadenas de luces navideñas. ¿Qué pasó cuando se quemó una bombilla?",
              choices: [
                { t: "Toda la cadena se oscureció", ok: true },
                { t: "Solo se apago esa bombilla", why: "En la serie sólo hay un camino. Rómpelo en cualquier lugar y la corriente se detendrá en todas partes." },
                { t: "Los demás se volvieron más brillantes", why: "Con el circuito roto, no fluye corriente alguna." },
              ],
              explain: r`Una bombilla fundida interrumpe el único camino, por lo que la corriente se detiene y todas las bombillas se apagan. Encontrar la bombilla defectuosa era una tarea famosa durante las fiestas. Los conjuntos posteriores utilizaron bombillas con derivación o cableado paralelo.`,
            },
          ],
          recap: [
            "Serie: un camino, por lo que la misma corriente fluye por todo.",
            r`Añadir resistencias: $R = R_1 + R_2$. Los voltajes comparten el voltaje de la batería, en proporción a la resistencia.`,
            "Rompe el bucle en cualquier lugar y todo se detiene.",
          ],
        },
        {
          id: 'parallel',
          title: "Circuitos paralelos",
          summary: "Muchos caminos, mismo voltaje.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Sucursales",
              body: r`La corriente se divide en el cruce, fluye a través de ambas ramas y se une nuevamente. Ajustar las resistencias.`,
              widget: {
                kind: 'circuit', layout: 'parallel', loads: 'bulb', V: 12, maxPower: 30,
                params: { R1: { min: 2, max: 12, step: 1, value: 6, label: '$R_1$' }, R2: { min: 2, max: 12, step: 1, value: 12, label: '$R_2$' } },
                readout: ({ I, branch, Req }) => r`$I_1 = ${f2(branch.R1.I)}$ A, $\;I_2 = ${f2(branch.R2.I)}$ A, $\;I_\text{total} = ${f2(I)}$ A, $\;R_\text{total} = ${f2(Req)}$ Ω`,
                ready: true,
              },
            },
            {
              type: 'explain',
              title: "Reglas paralelas, paso a paso",
              body: r`Ahora las resistencias se encuentran una al lado de la otra, cada una en su propia rama. Haga clic en **Siguiente paso** para calcular las corrientes.`,
              widget: {
                kind: 'walk', label: "Ejemplo trabajado de circuito en paralelo",
                draw: parallelWalk,
                steps: [
                  r`Una batería de 12 V con dos ramas: $R_1 = 4$ Ω y $R_2 = 12$ Ω.`,
                  r`**1. Mismo voltaje.** Cada rama se conecta directamente a través de la batería, por lo que **cada** resistencia obtiene los 12 V completos.`,
                  r`**2. Corrientes de rama.** Utilice la ley de Ohm en cada rama por separado: $I_1 = \dfrac{12}{4} = 3$ A y $I_2 = \dfrac{12}{12} = 1$ A.`,
                  r`**3. Las corrientes se suman.** Las ramas se separan del cable principal y se unen nuevamente, por lo que la batería suministra $3 + 1 = 4$ A.`,
                  r`**4. Resistencia combinada.** La batería empuja 4 A con 12 V, como si viera un solo $R_\text{total} = \dfrac{12}{4} = 3$ Ω. Eso es **menos** que cualquiera de las dos ramas: una segunda ruta facilita el flujo de corriente.`,
                  r`**Atajo.** Añade las resistencias invertidas, luego invierte la respuesta: $\dfrac{1}{R_\text{total}} = \dfrac14 + \dfrac1{12} = \dfrac{3}{12} + \dfrac{1}{12} = \dfrac{4}{12} = \dfrac13$, entonces $R_\text{total} = 3$ Ω. ✓`,
                ],
              },
              after: r`**Reglas paralelas**
- Cada rama recibe el voltaje total de la batería.
- Se añaden corrientes derivadas: $I = I_1 + I_2$.
- $\dfrac{1}{R_\text{total}} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$, por lo que el total siempre es menor que la rama más pequeña.`,
            },
            {
              type: 'mcq',
              title: "Lado a lado",
              body: r`Una batería enciende una bombilla. Ahora se agrega una segunda bombilla idéntica **en paralelo**, en su propia rama conectada directamente a través de la batería.`,
              prompt: "¿Qué brillo tiene cada bombilla en comparación con una sola bombilla por sí sola?",
              choices: [
                { t: "Igual de brillante", ok: true },
                { t: "atenuador", why: "Cada rama está conectada directamente a través de la batería, por lo que cada bombilla recibe el voltaje completo." },
                { t: "Más brillante", why: "Cada bombilla recibe el mismo voltaje que antes, es decir, la misma corriente y el mismo brillo." },
              ],
              explain: r`Cada bombilla recibe el voltaje total de la batería, por lo que cada una consume la misma corriente que consumiría por sí sola. Ambos son totalmente luminosos. La batería suministra el doble de corriente total, por lo que se agota el doble de rápido.`,
            },
            {
              type: 'numeric',
              title: "Combinar",
              prompt: "¿Cuál es la resistencia total de una resistencia de 6 Ω y una de 3 Ω en paralelo?",
              widget: { kind: 'circuit', layout: 'parallel', loads: 'resistor', V: 12, R1: 6, R2: 3, tags: { R1: '6 Ω', R2: '3 Ω' }, readout: false },
              hint: r`Utiliza el atajo: $\dfrac{1}{R} = \dfrac16 + \dfrac13$. Escribe ambos con sextos, suma y luego voltea.`,
              unit: 'Ω',
              answer: 2,
              wrong: [
                { v: 9, why: "Ese es el total de la serie. En paralelo, el total es menor que cualquiera de las resistencias." },
                { v: 4.5, why: r`Ese es el promedio. Utilice $\frac{1}{R} = \frac16 + \frac13 = \frac12$.` },
                { v: 0.5, why: r`Ese es $1/R$. Dale la vuelta para obtener $R$.` },
              ],
              explain: r`$\frac{1}{R} = \frac16 + \frac13 = \frac16 + \frac26 = \frac36 = \frac12$, entonces $R = 2$ Ω. Eso es menos que cualquiera de las resistencias por sí sola.`,
            },
            {
              type: 'numeric',
              title: "Corriente total",
              body: r`Las mismas dos resistencias, de 6 Ω y 3 Ω en paralelo, ahora están conectadas a una batería de 12 V.`,
              widget: { kind: 'circuit', layout: 'parallel', loads: 'resistor', V: 12, R1: 6, R2: 3, tags: { V: '12 V', R1: '6 Ω', R2: '3 Ω' }, readout: false },
              prompt: "¿Qué corriente total suministra la batería?",
              hint: "Encuentra la corriente en cada rama (cada una obtiene los 12 V completos), luego súmelas.",
              unit: 'A',
              answer: 6,
              wrong: [{ v: 1.33, tol: 0.01, why: r`Eso utiliza la resistencia en serie de 9 Ω. En paralelo, $R = 2$ Ω.` }],
              explain: r`Corrientes de rama: $12/6 = 2$ A y $12/3 = 4$ A, para un total de 6 A. O utilizar la resistencia combinada: $12/2 = 6$ A. ✓`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Tu casa",
              prompt: "Los enchufes y las luces del hogar están conectados en paralelo. ¿Cuál es una razón principal?",
              choices: [
                { t: "Cada aparato recibe la tensión de red completa y se puede encender y apagar de forma independiente.", ok: true },
                { t: "Utiliza menos corriente en general.", why: "El cableado paralelo en realidad consume *más* corriente total a medida que agrega electrodomésticos. Por eso los circuitos tienen fusibles y disyuntores." },
                { t: "Para que una falla apague todo por seguridad", why: "El cableado en paralelo es todo lo contrario: la falla de un aparato no afecta a los demás." },
              ],
              explain: r`En paralelo, cada aparato se encuentra directamente frente al suministro (aproximadamente 230 V en Europa, 120 V en América del Norte), por lo que cada uno funciona correctamente por sí solo. La desventaja: cada electrodoméstico agrega corriente a través de los cables principales, por lo que los fusibles y disyuntores evitan que el total aumente peligrosamente.`,
            },
          ],
          recap: [
            "Paralelo: el mismo voltaje en cada rama y las corrientes de las ramas se suman.",
            r`$\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2}$, por lo que agregar ramas reduce la resistencia total.`,
            "El cableado doméstico es paralelo, por lo que los electrodomésticos funcionan de forma independiente.",
          ],
        },
        {
          id: 'electric-power',
          title: "Energía Eléctrica",
          summary: "Watts, calor y líneas eléctricas.",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Energía por segundo",
              body: r`El voltaje es energía por culombio. La corriente es culombios por segundo.`,
              prompt: "Entonces, ¿qué te da voltaje × corriente?",
              choices: [
                { t: "Energía por segundo, que es potencia.", ok: true },
                { t: "Resistencia", why: r`La resistencia es $V/I$, no $V \times I$.` },
                { t: "carga total", why: r`$\frac{\text{J}}{\text{C}} \times \frac{\text{C}}{\text{s}} = \frac{\text{J}}{\text{s}}$. Los culombios se cancelan, dejando julios por segundo.` },
              ],
              explain: r`$\frac{\text{J}}{\text{C}} \times \frac{\text{C}}{\text{s}} = \frac{\text{J}}{\text{s}} = $ vatios. La energía eléctrica es $P = VI$.`,
            },
            {
              type: 'explain',
              title: "Tres formas de la fórmula del poder.",
              body: r`Mezclar $P = VI$ con la ley de Ohm da dos versiones más de la fórmula de potencia. Haga clic en **Siguiente paso** para crearlos y utilizarlos.`,
              widget: {
                kind: 'walk', label: "Ejemplos trabajados de fórmulas de potencia",
                draw: powerWalk,
                steps: [
                  r`Comience desde $P = V \times I$: julios por culombio multiplicado por culombios por segundo da julios por segundo, que son vatios.`,
                  r`La ley de Ohm dice $V = I \times R$. Pon eso en lugar de $V$: $P = (I \times R) \times I = I^2 R$. Útil cuando conoces la **corriente** y la resistencia.`,
                  r`O ponga $I = \dfrac{V}{R}$ en lugar de $I$: $P = V \times \dfrac{V}{R} = \dfrac{V^2}{R}$. Útil cuando conoces el **voltaje** y la resistencia.`,
                  r`**Ejemplo.** Un calentador de 6 Ω transporta 2 A. Ya conoces $I$ y $R$, así que usa $P = I^2R = 2^2 \times 6 = 24$ W.`,
                  r`**Ejemplo.** Una lámpara de 240 Ω funciona con 120 V. Ya conoces $V$ y $R$, así que usa $P = \dfrac{V^2}{R} = \dfrac{120^2}{240} = \dfrac{14{,}400}{240} = 60$ W.`,
                  r`**Al revés.** ¿Conoces la potencia y el voltaje, pero no $R$? Multiplica ambos lados de $P = \dfrac{V^2}{R}$ por $R$, luego divide por $P$: $R = \dfrac{V^2}{P}$. La lámpara de 60 W, 120 V: $R = \dfrac{14{,}400}{60} = 240$ Ω. ✓`,
                ],
              },
              after: r`$$P = VI = I^2 R = \frac{V^2}{R}$$ Elige el formulario que utilice las dos cosas que conoce.`,
            },
            {
              type: 'numeric',
              title: "Corriente de caldera",
              prompt: "Una tetera de 2300 W funciona con un suministro de 230 V. ¿Qué corriente atrae?",
              hint: r`Ya conoces $P$ y $V$. Gira $P = V \times I$: $I = \dfrac{P}{V}$.`,
              unit: 'A',
              answer: 10,
              wrong: [{ v: 529000, why: r`$I = P/V$: divide, no multipliques.` }, { v: 0.1, why: r`$I = P/V = 2300/230$, no $230/2300$.` }],
              explain: r`$I = \frac{P}{V} = \frac{2300}{230} = 10$ A. Es por eso que las teteras tienen cables gruesos y por qué un fusible de 13 A es común en los enchufes del Reino Unido.`,
            },
            {
              type: 'numeric',
              title: "Resistencia del calentador",
              prompt: "Un calentador de 1000 W funciona con 230 V. ¿Cuál es su resistencia?",
              hint: r`Como el último ejemplo: $R = \dfrac{V^2}{P}$.`,
              unit: 'Ω',
              answer: (230 * 230) / 1000,
              tol: 0.1,
              wrong: [{ v: 0.23, tol: 0.01, why: r`Utiliza $R = V^2/P = 230^2/1000$.` }],
              explain: r`$R = \frac{V^2}{P} = \frac{230^2}{1000} = \frac{52{,}900}{1000} \approx 52.9$ Ω.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dos bombillas, dos maneras",
              body: r`Una bombilla de 100 Ω y una segunda bombilla de resistencia regulable se conectan a 230 V, una tras otra (en serie) o una al lado de la otra (en paralelo). Compara el poder que obtiene cada uno.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1100, grid: false, axes: { ylabel: "potencia (W)", yticks: 200, xticks: 20 }, maxWidth: 440, height: 280,
                params: { R: { min: 50, max: 800, step: 10, value: 100, label: "segunda bombilla", color: 'amber', format: (v) => `${v} Ω` }, par: { min: 0, max: 1, step: 1, value: 0, label: "cableado", color: 'ink', format: (v) => (v ? "paralelo" : "serie") } },
                extra: ({ plot, p, s }) => { let P1, P2; if (p.par) { P1 = 230 ** 2 / 100; P2 = 230 ** 2 / p.R; } else { const I = 230 / (100 + p.R); P1 = I * I * 100; P2 = I * I * p.R; } return [[P1, 2, 'coral', '100 Ω'], [P2, 6, 'amber', `${p.R} Ω`]].flatMap(([P, x, c, t]) => [s('rect', { x: plot.X(x), y: plot.Y(Math.min(P, 1100)), width: plot.X(2) - plot.X(0), height: plot.Y(0) - plot.Y(Math.min(P, 1100)), rx: 4, class: `fl-${c}` }), s('text', { x: plot.X(x + 1), y: plot.Y(Math.min(P, 1100)) - 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: `${t}: ${P.toFixed(0)} W` })]); },
                readout: (p) => { if (p.par) return `paralelo: cada bombilla recibe los 230 V completos · total **${(230 ** 2 / 100 + 230 ** 2 / p.R).toFixed(0)} W**`; const I = 230 / (100 + p.R); return `serie: misma corriente ${I.toFixed(2)} A a través de ambas · total **${(230 * I).toFixed(0)} W**`; },
              },
              after: r`En paralelo, cada bombilla recibe el voltaje máximo y la bombilla de menor resistencia es más brillante ($P = V^2/R$). En serie comparten una corriente, por lo que la bombilla de **mayor** resistencia obtiene más potencia ($P = I^2R$) y el total es mucho menor. El cableado doméstico es paralelo por lo que cada aparato funciona de forma independiente a pleno voltaje.`,
            },
            {
              type: 'mcq',
              title: "Más brillante en paralelo",
              body: r`Se pueden conectar dos bombillas idénticas a la misma batería, ya sea en serie o en paralelo.`,
              prompt: "¿Qué configuración da más luz total?",
              choices: [
                { t: "En paralelo, con 4 veces la potencia total de las series", ok: true },
                { t: "Serie", why: r`En serie, cada bombilla recibe la mitad del voltaje y, desde $P = V^2/R$, cada una proporciona solo una cuarta parte de la potencia.` },
                { t: "dan lo mismo", why: r`Compara $P = V^2/R$ para cada bombilla en cada caso.` },
              ],
              explain: r`Serie: cada bombilla recibe $V/2$, por lo que su potencia es $\frac{(V/2)^2}{R} = \frac{V^2}{4R}$. Total: $\frac{V^2}{2R}$. Paralelo: cada uno obtiene $V$, por lo que el total es $\frac{2V^2}{R}$. Eso es 4 veces más.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Líneas de alta tensión",
              body: r`Una central eléctrica envía energía $P$ a lo largo de cables largos con resistencia $R$. Los cables desperdician energía en forma de calor: $P_\text{pérdida} = I^2 R$.`,
              prompt: "¿Por qué las líneas eléctricas funcionan con voltajes muy altos (cientos de miles de voltios)?",
              choices: [
                { t: "Para la misma potencia, un voltaje más alto significa menos corriente y las pérdidas caen como la corriente al cuadrado.", ok: true },
                { t: "El alto voltaje hace que la electricidad viaje más rápido", why: "Independientemente, la señal viaja casi a la velocidad de la luz. El beneficio es una corriente más baja." },
                { t: "El alto voltaje aumenta la resistencia de los cables.", why: "La resistencia de los cables depende de su material y tamaño, no del voltaje." },
              ],
              explain: r`$P = VI$, por lo que para una potencia fija, aumentar $V$ diez veces corta $I$ diez veces, y la pérdida de calor $I^2R$ cae **cien veces**. Los transformadores aumentan el voltaje para la transmisión y luego lo reducen a niveles seguros para su hogar.`,
            },
          ],
          recap: [
            r`Potencia $P = VI = I^2R = V^2/R$, en vatios.`,
            "Las bombillas en paralelo obtienen el voltaje completo, por lo que son más brillantes que las bombillas en serie.",
            "La transmisión de alto voltaje corta la corriente, lo que reduce drásticamente las pérdidas I²R.",
          ],
        },
      ],
    },
    {
      title: "Circuitos reales",
      summary: "Baterías, empalmes y divisores.",
      lessons: [
        {
          id: 'battery',
          title: "Baterías reales",
          summary: "Resistencia interna y máxima potencia.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "No del todo ideal",
              body: r`Una batería real tiene cierta resistencia en su interior, su **resistencia interna** $r$. Su química proporciona un **EMF** $\varepsilon$ (la energía dada a cada culombio), pero parte de ella se pierde dentro de la propia batería. Haga clic en **Siguiente paso** para ver a dónde va.`,
              widget: {
                kind: 'walk', label: "Ejemplo trabajado de resistencia interna",
                draw: batteryWalk,
                steps: [
                  r`Imagina una batería real como un "empuje" perfecto de 12 V (su EMF, $\varepsilon$) más una pequeña resistencia $r = 0.5$ Ω, ambas dentro de la carcasa.`,
                  r`Conecte una carga y fluirá una corriente, digamos $I = 4$ A. Fluye **también a través de $r$**: el interior de la batería es parte del circuito.`,
                  r`Ley de Ohm solo en $r$: $I \times r = 4 \times 0.5 = 2$ V se consume dentro de la batería, calentándola.`,
                  r`Lo que queda llega a los terminales (los dos puntos): $V = \varepsilon - Ir = 12 - 2 = 10$ V.`,
                  r`Dibuja más corriente y se pierde más en el interior. A 8 A: $V = 12 - 8 \times 0.5 = 8$ V. El voltaje del terminal **cae**.`,
                  r`El extremo: unir los terminales con un cable pelado (un **cortocircuito**). Nada externo toma voltaje, por lo que los 12 V completos impulsan la corriente solo a través de $r$: $I = \dfrac{\varepsilon}{r} = \dfrac{12}{0.5} = 24$ A.`,
                ],
              },
              after: r`$$V = \varepsilon - Ir$$ Cuanta más corriente consuma, menor será el voltaje en los terminales.`,
            },
            {
              type: 'numeric',
              title: "Tensión terminal",
              prompt: r`Una batería de 9 V tiene una resistencia interna de 1 Ω y entrega 2 A. ¿Qué voltaje aparece en sus terminales?`,
              hint: r`Primero la pérdida de voltaje en el interior, $I \times r$. Luego réstalo de 9 V.`,
              unit: 'V',
              answer: 7,
              wrong: [{ v: 9, why: "Se pierde algo de voltaje en el interior: Ir = 2 V." }, { v: 11, why: "La caída interna se resta de la FEM." }],
              explain: r`$V = 9 - 2 \times 1 = 7$ V. Los 2 V que faltan calientan la batería, razón por la cual las baterías se calientan cuando trabajan duro.`,
            },
            {
              type: 'mcq',
              title: "Faros con atenuación",
              prompt: r`Cuando gira el motor de arranque de un automóvil, los faros se apagan brevemente. ¿Por qué?`,
              choices: [
                { t: "El motor de arranque consume una corriente enorme, por lo que la caída en la resistencia interna de la batería es grande y el voltaje del terminal cae.", ok: true },
                { t: "Los faros se apagan para ahorrar energía.", why: "Nada los apaga; el voltaje que los suministra cae." },
                { t: "El EMF de la batería cambia", why: "El FEM se mantiene prácticamente igual; la caída de voltaje interno es lo que cambia." },
              ],
              explain: r`Un motor de arranque puede consumir 150 A o más. Incluso 0,02 Ω de resistencia interna caen 3 V, de 12. Las baterías frías tienen una mayor resistencia interna, razón por la cual es más difícil arrancar los automóviles en las mañanas heladas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Potencia máxima",
              prompt: r`Una batería con EMF de 12 V y resistencia interna de 2 Ω acciona una resistencia de carga $R$. La potencia entregada a la carga es $\frac{\varepsilon^2 R}{(R + r)^2}$. Arrastra hasta la resistencia de carga que recibe **mayor** potencia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 20, grid: 1, gridY: 5, height: 260, axes: { xlabel: "resistencia de carga R (Ω)", ylabel: "potencia para cargar (W)" },
                params: { R: { min: 0.2, max: 12, step: 0.2, value: 8, slider: false } },
                curves: [{ f: (R) => loadPower(R), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.R, y: (p) => loadPower(p.R), drag: { x: 'R' }, color: 'coral' }],
                readout: (p) => r`$R = ${p.R.toFixed(1)}\ \Omega$: actual $${(12 / (p.R + 2)).toFixed(2)}$ A, potencia para cargar $${loadPower(p.R).toFixed(2)}$ W`,
                goal: (p) => Math.abs(p.R - 2) < 1e-9,
                hint: "Una carga demasiado pequeña desperdicia energía dentro de la batería; demasiado grande y apenas fluye corriente.",
                solution: { R: 2 },
              },
              explain: r`El pico está en $R = r = 2\ \Omega$, entregando 18 W. Este es el **teorema de transferencia de potencia máxima**: una fuente proporciona la mayor potencia a una carga que coincide con su resistencia interna. De esta manera, los amplificadores de audio y las antenas de radio se combinan con sus altavoces y cables.`,
            },
            {
              type: 'numeric',
              title: "Cortocircuito",
              prompt: r`Una batería AA tiene un EMF de 1,5 V y una resistencia interna de aproximadamente 0,15 Ω. Si sus terminales están unidos por un alambre grueso (resistencia ≈ 0), ¿qué corriente fluye?`,
              hint: r`El último paso del ejemplo resuelto: con un cable pelado, todo el EMF conduce corriente a través de $r$, es decir, $I = \dfrac{\varepsilon}{r}$.`,
              unit: 'A',
              answer: 10,
              wrong: [{ v: 0.225, tol: 0.01, why: "Divide la FEM por la resistencia interna." }],
              explain: r`$I = \frac{\varepsilon}{r} = \frac{1.5}{0.15} = 10$ A, todo ello calentando el interior de la batería. Por eso es peligroso hacer un cortocircuito en una batería; La resistencia interna de una batería de automóvil es pequeña y permite cientos de amperios.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Emparejamiento por eficiencia?",
              prompt: r`En la máxima transferencia de energía ($R = r$), ¿qué fracción de la energía de la batería termina en la carga?`,
              choices: [
                { t: "Mitad: la otra mitad se desperdicia en la resistencia interna.", ok: true },
                { t: "todo eso", why: "La misma corriente fluye por r y R; con R = r disipan igual potencia." },
                { t: "Casi ninguno", why: "La mitad llega a la carga." },
              ],
              explain: r`Con resistencias iguales en serie, la potencia se divide 50–50. Eso está bien para una señal de radio, pero terrible para una central eléctrica, que mantiene su resistencia interna pequeña en comparación con la carga para desperdiciar la menor cantidad de energía posible.`,
            },
          ],
          recap: [
            r`El voltaje terminal $V = \varepsilon - Ir$ cae a medida que aumenta la corriente.`,
            "La potencia máxima alcanza la carga cuando su resistencia es igual a la resistencia interna.",
            "En ese punto la eficiencia es sólo del 50%.",
          ],
        },
        {
          id: 'kirchhoff',
          title: "Kirchhoff y divisores",
          summary: "Dos leyes para cualquier circuito.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Las leyes de Kirchhoff",
              body: r`En 1845, Gustav Kirchhoff resumió los circuitos en dos reglas:
- **Regla de unión:** la corriente que fluye hacia cualquier unión es igual a la corriente que sale. (El cargo no se crea ni se pierde).
- **Regla del bucle:** alrededor de cualquier bucle cerrado, los aumentos de voltaje (baterías) son iguales a las caídas de voltaje (resistencias). (La energía se conserva).`,
              widget: {
                kind: 'figure', h: 270, label: "Un cruce y un bucle",
                draw: () => {
                  const J = [150, 125], L = 360, R = 560, T = 55, B = 205;
                  return [
                    label(140, 26, "regla de unión", { size: 15, color: 'ink-2' }),
                    pointer(30, J[1], J[0] - 10, J[1], 'blue', 4), label(80, J[1] - 14, "5 A en", { color: 'blue', size: 14 }),
                    pointer(J[0] + 8, J[1] - 6, 250, 60, 'blue', 4), label(256, 58, '2 A', { color: 'blue', size: 14, anchor: 'start' }),
                    pointer(J[0] + 8, J[1] + 6, 250, 190, 'blue', 4), label(256, 200, '3 A', { color: 'blue', size: 14, anchor: 'start' }),
                    dot(J[0], J[1], 'ink', 8), label(140, 250, "entrada = salida: 5 = 2 + 3", { size: 15 }),
                    label(460, 26, "regla de bucle", { size: 15, color: 'ink-2' }),
                    wire(`M${L} ${(T + B) / 2 - 40} L${L} ${T} L${R} ${T} L${R} ${B} L${L} ${B} L${L} ${(T + B) / 2 + 40}`), cell(L, (T + B) / 2),
                    label(L + 36, (T + B) / 2 + 16, '12 V', { anchor: 'start', size: 14, color: 'amber' }),
                    resistor(460, T), label(460, T + 40, '7 V', { size: 14, color: 'coral' }),
                    resistor(R, (T + B) / 2, { vertical: true }), label(R - 28, (T + B) / 2 + 5, '5 V', { size: 14, color: 'coral', anchor: 'end' }),
                    label(460, 250, "sube = baja: 12 = 7 + 5", { size: 15 }),
                  ];
                },
              },
              after: "Con estas dos reglas, cualquier circuito, por enredado que sea, puede resolverse.",
            },
            {
              type: 'numeric',
              title: "En un cruce",
              prompt: r`3 A desemboca en un cruce y se divide en dos ramas. Una rama lleva 1,2 A. ¿Qué lleva la otra?`,
              unit: 'A',
              answer: 1.8,
              wrong: [{ v: 4.2, why: "Las ramas comparten la corriente entrante; no le añaden nada." }],
              explain: r`$3 - 1.2 = 1.8$ A. Lo que entra debe salir.`,
            },
            {
              type: 'numeric',
              title: "Alrededor de un bucle",
              prompt: r`Una batería de 9 V conduce corriente a través de dos resistencias en serie. El voltaje en el primero es de 4 V. ¿Cuál es el voltaje en el segundo?`,
              unit: 'V',
              answer: 5,
              wrong: [{ v: 13, why: "Las gotas deben sumar los 9 V de la batería." }],
              explain: r`$9 - 4 = 5$ V: las caídas alrededor del bucle se suman al aumento en la batería.`,
            },
            {
              type: 'explain',
              title: "El divisor de voltaje",
              body: r`Dos resistencias en serie comparten el voltaje de suministro. Toma la salida a través de solo uno de ellos y obtendrá un **divisor de voltaje**. Haga clic en **Siguiente paso** para encontrar su resultado.`,
              widget: {
                kind: 'walk', label: "Ejemplo trabajado de divisor de voltaje",
                draw: dividerWalk,
                steps: [
                  r`Una fuente de alimentación de 9 V alimenta $R_1 = 2$ kΩ (2000 Ω) y $R_2 = 1$ kΩ (1000 Ω) en serie. La salida es el voltaje a través de $R_2$.`,
                  r`**1. La corriente.** En serie, las resistencias suman 3000 Ω, por lo que $I = \dfrac{9}{3000} = 0.003$ A (3 mA), a través de ambas.`,
                  r`**2. La salida.** Ley de Ohm solo en $R_2$: $V_\text{salida} = I \times R_2 = 0.003 \times 1000 = 3$ V.`,
                  r`**3. Una fórmula.** Junte los pasos 1 y 2: $V_\text{salida} = \dfrac{V_\text{in}}{R_1 + R_2} \times R_2$, generalmente escrito $$V_\text{salida} = V_\text{in}\,\frac{R_2}{R_1 + R_2} = 9 \times \frac{1}{3} = 3 \text{ V}$$`,
                  r`Entonces la salida es la **fracción** $\dfrac{R_2}{R_1 + R_2}$ de la entrada. La participación de $R_2$ en la resistencia total es su participación en el voltaje.`,
                ],
              },
              after: r`Los divisores convierten un voltaje de suministro en otro y, con un sensor como una de las resistencias, convierten la luz o la temperatura en un voltaje que un microcontrolador puede leer.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hacer 3,3 voltios",
              prompt: r`Una fuente de 5 V alimenta un divisor con $R_1 = 10$ kΩ. Elige $R_2$ para obtener **3,3 V**, el voltaje con el que funcionan muchos microchips.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 5, grid: 5, gridY: 1, height: 260, axes: { xlabel: 'R₂ (kΩ)', ylabel: "V fuera (V)" },
                params: { R2: { min: 0.5, max: 50, step: 0.1, value: 5, slider: false } },
                curves: [{ f: (x) => vdiv(x), color: 'violet', width: 3 }, { f: () => 3.3, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.R2, y: (p) => vdiv(p.R2), drag: { x: 'R2' }, color: 'teal' }],
                readout: (p) => r`$R_2 = ${p.R2.toFixed(1)}$ kΩ: $V_{\text{salida}} = 5 \times \frac{${p.R2.toFixed(1)}}{${(10 + p.R2).toFixed(1)}} = ${vdiv(p.R2).toFixed(2)}$ V`,
                goal: (p) => Math.abs(vdiv(p.R2) - 3.3) < 0.02,
                hint: r`Resuelve $5 \times \frac{R_2}{10 + R_2} = 3.3$.`,
                solution: { R2: 19.4 },
              },
              explain: r`$R_2 = \frac{3.3 \times 10}{5 - 3.3} \approx 19.4$ kΩ. En la práctica, usarías una resistencia estándar de 20 kΩ (3,33 V). Observa cómo la salida nunca llega a 5 V, por muy grande que sea $R_2$.`,
            },
            {
              type: 'mcq',
              title: "Una luz de noche",
              prompt: r`Una resistencia dependiente de la luz (LDR) tiene una alta resistencia en la oscuridad y una baja resistencia en condiciones de luz brillante. Se utiliza como $R_2$ en un divisor. ¿Qué le pasa al $V_{\text{salida}}$ por la noche?`,
              choices: [
                { t: "Aumenta porque R₂ toma una proporción mayor de la resistencia total.", ok: true },
                { t: "cae", why: r`$V_{\text{salida}} = V_{\text{in}}\frac{R_2}{R_1 + R_2}$ crece a medida que crece $R_2$.` },
                { t: "sigue igual", why: "Cambiar R₂ cambia la forma en que se comparte el voltaje." },
              ],
              explain: r`En la oscuridad, $R_2$ domina y $V_{\text{salida}}$ se acerca a $V_{\text{in}}$. Un circuito puede encender las luces de la calle cuando este voltaje supera un umbral.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cargando el divisor",
              prompt: r`Un divisor con $R_1 = R_2 = 10$ kΩ proporciona 2,5 V a partir de 5 V. Un dispositivo con una resistencia de 10 kΩ está conectado a través de $R_2$ (en paralelo con él). ¿En qué se convierte $V_{\text{salida}}$? (2 decimales.)`,
              widget: {
                kind: 'figure', h: 290, label: "Divisor con un dispositivo a través de la resistencia inferior.",
                draw: () => {
                  const L = 90, X = 300, D = 460, T = 40, B = 270, mid = 155;
                  return [
                    wire(`M${L} ${mid - 40} L${L} ${T} L${X} ${T} L${X} ${B} L${L} ${B} L${L} ${mid + 40}`), cell(L, mid), label(L - 40, mid + 6, '5 V', { anchor: 'end' }),
                    wire(`M${X} ${mid} L${D} ${mid} L${D} ${B} L${X} ${B}`), dot(X, mid), dot(X, B),
                    resistor(X, 97, { vertical: true, color: 'teal' }), label(X - 26, 102, 'R₁ 10 kΩ', { anchor: 'end', color: 'teal', size: 14 }),
                    resistor(X, 212, { vertical: true, color: 'violet' }), label(X - 26, 217, 'R₂ 10 kΩ', { anchor: 'end', color: 'violet', size: 14 }),
                    resistor(D, 212, { vertical: true, color: 'amber' }), label(D + 26, 210, "dispositivo", { anchor: 'start', color: 'amber', size: 14 }), label(D + 26, 230, '10 kΩ', { anchor: 'start', color: 'amber', size: 14 }),
                  ];
                },
              },
              hint: r`Primero combine $R_2$ y el dispositivo: dos resistencias de 10 kΩ en paralelo. Luego use la fórmula del divisor con ese valor combinado como resistencia inferior.`,
              unit: 'V',
              answer: 5 / 3,
              tol: 0.01,
              wrong: [{ v: 2.5, why: "El dispositivo en paralelo reduce la resistencia inferior a 5 kΩ." }],
              explain: r`10 kΩ en paralelo con 10 kΩ son 5 kΩ, por lo que $V_{\text{salida}} = 5 \times \frac{5}{15} \approx 1.67$ V. Conectar una carga cambia la salida de un divisor, una sorpresa común en electrónica. Los ingenieros utilizan divisores con resistencias mucho más pequeñas que la carga o agregan un amplificador buffer.`,
            },
          ],
          recap: [
            "Regla de unión: entrada de corriente = salida de corriente. Regla del bucle: sube = baja.",
            r`Divisor de voltaje: $V_{\text{salida}} = V_{\text{in}} R_2 / (R_1 + R_2)$.`,
            "Un sensor en un divisor convierte la luz o la temperatura en voltaje; las cargas cambian la salida.",
          ],
        },
      ],
    },
  ],
};
