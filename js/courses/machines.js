import { fix } from '../lib/svg.js';
import { label, box, seg, dot, pointer, poly, ground, circle } from '../lib/draw.js';

// gear with n teeth, radius in proportion to n (a static drawing)
const gearFig = (cx, cy, n, color) => {
  const r = 1.7 * n, els = [circle([cx, cy], r, { fill: color, stroke: 'ink', width: 2.5 })];
  for (let i = 0; i < n; i++) { const t = (i / n) * 2 * Math.PI; els.push(seg([cx + r * Math.cos(t), cy + r * Math.sin(t)], [cx + (r + 7) * Math.cos(t), cy + (r + 7) * Math.sin(t)], { width: 3.5, color: 'ink' })); }
  els.push(dot(cx, cy, 'ink', 4));
  return els;
};

const r = String.raw;
const f2 = (v) => (Math.round(v * 100) / 100).toString();

// a gear drawn as a toothed outline
function gear(plot, s, cx, cy, teeth, rot, cls) {
  const R = teeth * 0.055, depth = 0.12;
  const pts = [];
  const n = teeth * 4;
  for (let i = 0; i <= n; i++) {
    const a = rot + (2 * Math.PI * i) / n;
    const rr = i % 4 < 2 ? R + depth : R - depth * 0.2;
    pts.push(`${i ? 'L' : 'M'}${plot.X(cx + rr * Math.cos(a))} ${plot.Y(cy + rr * Math.sin(a))}`);
  }
  return [
    s('path', { d: pts.join('') + 'Z', class: cls, stroke: 'var(--ink)', 'stroke-width': 1.5, opacity: 0.9 }),
    s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: 6, class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 2 }),
    s('line', { x1: plot.X(cx), y1: plot.Y(cy), x2: plot.X(cx + (R - 0.15) * Math.cos(rot)), y2: plot.Y(cy + (R - 0.15) * Math.sin(rot)), stroke: 'var(--card)', 'stroke-width': 4, 'stroke-linecap': 'round' }),
  ];
}

export default {
  id: 'machines',
  subject: 'physics',
  title: "Máquinas simples",
  level: "Básico",
  cover: 'machines',
  tagline: "Palancas, poleas, rampas, ruedas y engranajes: intercambiando fuerza por distancia.",
  description: r`¿Cómo levantaban los antiguos constructores piedras enormes? Descubra cómo palancas, poleas, rampas, ruedas y engranajes multiplican la fuerza, por qué siempre paga con una distancia adicional, cómo las máquinas se combinan para formar grúas y bicicletas, y por qué ninguna máquina puede darle más trabajo del que usted dedica.`,
  chapters: [
    {
      title: "Multiplicadores de fuerza",
      summary: "Palancas, poleas y rampas.",
      lessons: [
        {
          id: 'levers',
          title: "Palancas",
          summary: "Dame un lugar para pararme",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Ventaja mecánica",
              body: r`La **ventaja mecánica** (MA) de una máquina es cuánto multiplica tu fuerza:
$$\text{MA} = \frac{\text{fuerza resistente}}{\text{fuerza aplicada}}$$
Para una palanca, $\text{MA} = \dfrac{\text{brazo de potencia}}{\text{brazo de resistencia}}$ (las distancias desde el pivote).

El problema: tu final se mueve **más lejos**. Con un MA de 5, empujas 5 veces menos fuerte, pero tu mano viaja 5 veces más lejos.`,
            },
            {
              type: 'mcq',
              title: "Palanca",
              prompt: "Usas una palanca para levantar una piedra pesada. Para empujar con el menor esfuerzo, ¿dónde debes sujetar la barra?",
              choices: [
                { t: "Lo más lejos posible del pivote", ok: true },
                { t: "Cerca del pivote", why: "Cerca del pivote necesitarías una fuerza enorme. Cuanto más lejos empujes, menos fuerza necesitarás." },
                { t: "No hace ninguna diferencia", why: "Hace una gran diferencia: la distancia al pivote multiplica tu fuerza." },
              ],
              explain: r`Una palanca se equilibra cuando esfuerzo × esfuerzo-distancia = carga × carga-distancia. Empujar lejos del pivote (el **fulcro**) permite que una pequeña fuerza equilibre una carga grande.`,
            },
            {
              type: 'numeric',
              title: "Levanta la roca",
              widget: {
                kind: 'figure', h: 220, label: "Palanca sobre un pivote: balanceo a 0,2 m del pivote, mano a 1,2 m de distancia",
                draw: () => {
                  const k = 300, P = [440, 160], rock = [P[0] + 0.2 * k, P[1] - 6], hand = [P[0] - 1.2 * k, P[1] - 6];
                  return [...ground(40, 580, 186), poly([[P[0] - 20, 186], [P[0] + 20, 186], [P[0], 160]], { fill: 'ink-3', stroke: 'ink', width: 2 }),
                    box(rock[0] - 6, 108, 84, 78, 'ink-3', { rx: 26 }), seg(hand, [rock[0] + 6, rock[1]], { color: 'coral', width: 8 }),
                    pointer(hand[0] + 6, hand[1] - 84, hand[0] + 6, hand[1] - 12, 'blue', 4), label(hand[0] + 18, hand[1] - 64, "¿tu empujón =?", { size: 15, anchor: 'start', color: 'blue' }),
                    label(rock[0] + 36, 98, "roca: 600 N", { size: 14 }), label(P[0], 210, "pivote", { size: 13, color: 'ink-2' }),
                    seg([hand[0] + 6, 128], [P[0], 128], { width: 1.5 }), seg([P[0], 120], [P[0], 136], { width: 1.5 }), label((hand[0] + P[0]) / 2, 120, '1.2 m', { size: 14 }),
                    seg([P[0], 40], [rock[0], 40], { width: 1.5 }), seg([P[0], 32], [P[0], 48], { width: 1.5 }), seg([rock[0], 32], [rock[0], 48], { width: 1.5 }), label((P[0] + rock[0]) / 2, 30, '0.2 m', { size: 14 }),
                    seg([P[0], 48], [P[0], 120], { width: 1, dash: '3 4', color: 'ink-3' })];
                },
              },
              prompt: "El pivote de una palanca está a 0,2 m de la roca y a 1,2 m de tu mano. El extremo de la roca necesita 600 N. ¿Con qué fuerza debes empujar?",
              unit: 'N',
              answer: 100,
              wrong: [{ v: 3600, why: "El lado largo te da una ventaja, por lo que necesitas *menos* fuerza que 600 N." }, { v: 120, why: r`$\text{MA} = 1.2 / 0.2 = 6$, entonces el esfuerzo es $600 / 6$.` }],
              explain: r`$\text{MA} = \frac{1.2}{0.2} = 6$, entonces el esfuerzo es $\frac{600}{6} = 100$ N. Tu mano se mueve 6 veces más lejos que la roca.`,
            },
            { /*anim:machines*/
              type: 'explain',
              kicker: "Explora",
              title: "No hay almuerzo gratis",
              body: r`La misma palanca en movimiento: la roca se encuentra a 0,2 m del pivote y tu mano a 1,2 m de distancia, por lo que la palanca multiplica tu fuerza por 6. Observa hasta dónde **se mueve** cada extremo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.42, xmax: 1.34, ymin: -0.32, ymax: 0.42, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 0.9, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const A0 = 0.2, phi0 = 0.25, phi = phi0 * Math.cos(p.t), a = 0.2, b = 1.2;
                  const P = (r, f) => [r * Math.cos(f), r * Math.sin(f)];
                  const L = P(-a, phi), R = P(b, phi);
                  const els = [];
                  const arc = (r, f0, f1, col) => {
                    const pts = [];
                    for (let i = 0; i <= 30; i++) { const f = f0 + ((f1 - f0) * i) / 30; pts.push(P(r, f)); }
                    return s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.55 });
                  };
                  els.push(s('path', { d: `M${plot.X(-0.42)} ${plot.Y(-0.13)} H${plot.X(0.16)} V${plot.Y(-0.32)}`, fill: 'none', stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  els.push(arc(-a, phi0, phi, 'coral'), arc(b, phi0, phi, 'blue'));
                  // pivot, bar, rock and hand
                  els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(-0.06)} ${plot.Y(-0.13)} L${plot.X(0.06)} ${plot.Y(-0.13)} Z`, class: 'fl-muted' }));
                  els.push(s('line', { x1: plot.X(L[0] * 1.15), y1: plot.Y(L[1] * 1.15), x2: plot.X(R[0]), y2: plot.Y(R[1]), stroke: 'var(--ink)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
                  const rs = plot.X(0.14) - plot.X(0);
                  els.push(s('rect', { x: plot.X(L[0]) - rs / 2, y: plot.Y(L[1]) - rs - 3, width: rs, height: rs, rx: 6, class: 'fl-coral' }));
                  els.push(s('text', { x: plot.X(L[0]), y: plot.Y(L[1]) - rs / 2 + 2, 'text-anchor': 'middle', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));font-weight:800;fill:#fff', text: '600 N' }));
                  els.push(s('circle', { cx: plot.X(R[0]), cy: plot.Y(R[1]) - 11, r: 9, class: 'fl-blue' }));
                  els.push(s('text', { x: plot.X(R[0]), y: plot.Y(R[1]) - 28, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--blue)', text: '100 N' }));
                  return els;
                },
                readout: (p) => { const phi = 0.25 * Math.cos(p.t), h = 0.2 * (Math.sin(0.25) - Math.sin(phi)) * 100; return r`la roca se eleva $\coral{${fix(h, 1)}}$ cm, tu mano se mueve $\blue{${fix(6 * h, 1)}}$ cm · trabajo: $600 \times ${fix(h / 100, 3)} = 100 \times ${fix((6 * h) / 100, 3)}$ J`; },
              },
              after: r`Tu mano viaja **seis veces más lejos** a medida que se eleva la roca. La palanca multiplica la fuerza por 6 pero divide la distancia por 6, por lo que fuerza × distancia, el **trabajo**, es el mismo en ambos extremos. Toda máquina sencilla realiza este oficio: nunca se obtiene más trabajo del que se invierte. Arquímedes se jactaba de que con una palanca lo suficientemente larga podía mover la Tierra; también habría necesitado impulsarlo un camino astronómicamente largo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Equilibra el balancín",
              prompt: r`Un niño de 30 kg está sentado a 2 m a la izquierda del pivote. Deslice el padre de 40 kg por el lado derecho hasta que el balancín se equilibre.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.5, xmax: 3.5, ymin: -1, ymax: 1.8, grid: false, axes: false, maxWidth: 560,
                params: { d: { min: 0.25, max: 3, step: 0.25, value: 2.5, slider: false } },
                points: [{ x: (p) => p.d, y: (p) => Math.tan(-Math.max(-0.25, Math.min(0.25, (40 * p.d - 60) / 240))) * p.d + 0.35, drag: { x: 'd' }, color: 'coral' }],
                extra: ({ plot, p, s }) => {
                  const tilt = -Math.max(-0.25, Math.min(0.25, (40 * p.d - 60) / 240)), t = Math.tan(tilt);
                  const y = (x) => t * x;
                  return [
                    s('path', { d: `M${plot.X(0)} ${plot.Y(-0.02)} L${plot.X(-0.35)} ${plot.Y(-0.8)} L${plot.X(0.35)} ${plot.Y(-0.8)} Z`, class: 'fl-ink' }),
                    s('line', { x1: plot.X(-3.2), y1: plot.Y(y(-3.2)), x2: plot.X(3.2), y2: plot.Y(y(3.2)), stroke: 'var(--amber)', 'stroke-width': 8, 'stroke-linecap': 'round' }),
                    s('circle', { cx: plot.X(-2), cy: plot.Y(y(-2) + 0.3), r: 13, class: 'fl-blue' }),
                    s('text', { x: plot.X(-2), y: plot.Y(y(-2) + 0.75), class: 'tick', 'text-anchor': 'middle', text: '30 kg' }),
                    s('text', { x: plot.X(p.d), y: plot.Y(y(p.d) + 0.85), class: 'tick', 'text-anchor': 'middle', text: '40 kg' }),
                  ];
                },
                readout: (p) => r`izquierda: $30 \times 2 = 60$; $\;$ derecha: $40 \times ${fix(p.d, 2)} = ${40 * p.d}$ ${40 * p.d === 60 ? "· equilibrado!" : ''}`,
                goal: (p) => p.d === 1.5,
                hint: "La balanza necesita peso × distancia para que coincida en ambos lados.",
                solution: { d: 1.5 },
              },
              explain: r`$40 \times d = 30 \times 2$, entonces $d = 1.5$ m. **Ley de la palanca** de Arquímedes: los pesos se equilibran cuando sus distancias al pivote son inversamente proporcionales a los pesos. "Dadme un lugar donde pararme y moveré la Tierra".`,
            },
            {
              type: 'mcq',
              title: "Tres clases",
              prompt: r`En una carretilla, la rueda es el pivote, la carga se coloca en el medio y se levantan las manijas en el otro extremo. ¿Cuál es verdad?`,
              choices: [
                { t: "Multiplica la fuerza: el esfuerzo está más lejos del pivote que la carga", ok: true },
                { t: "Multiplica la distancia, como unas pinzas.", why: "En las pinzas el esfuerzo se produce entre el pivote y la carga. En una carretilla, la carga está entre el pivote y tus manos." },
                { t: "Tiene un MA de exactamente 1", why: "Tus manos están más lejos del volante que la carga, por lo que MA > 1." },
              ],
              explain: r`Las palancas vienen en tres clases dependiendo de lo que hay en el medio: el **pivote** (balancín, palanca), la **carga** (carretilla, cascanueces, ambos MA > 1) o el **esfuerzo** (pinzas, antebrazo, caña de pescar, MA < 1).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Tu antebrazo",
              prompt: "Su bíceps se une a su antebrazo a unos 4 cm del codo, mientras que su mano está a unos 35 cm de distancia. ¿Qué tipo de palanca es tu antebrazo?",
              choices: [
                { t: "Uno con MA menor que 1: el músculo tira con fuerza para que la mano pueda moverse lejos y rápido", ok: true },
                { t: "Uno con un MA grande, multiplicando la fuerza del músculo.", why: r`El músculo se inserta cerca del pivote (4 cm frente a 35 cm), por lo que $\text{MA} = 4/35 \approx 0.11$.` },
              ],
              explain: r`$\text{MA} \approx \frac{4}{35} \approx 0.11$: ¡para sostener un peso de 10 kg se necesitan unos 900 N del bíceps! Las palancas también pueden intercambiar fuerza **por** distancia y velocidad. Por eso tu mano puede moverse rápido. Las cañas de pescar y las pinzas funcionan de la misma manera.`,
            },
          ],
          recap: [
            "Ventaja mecánica = carga ÷ esfuerzo. Para una palanca, brazo de esfuerzo ÷ brazo de carga.",
            "Más fuerza siempre significa más distancia: cambias una por la otra.",
            "Algunas palancas (antebrazos, pinzas) intercambian deliberadamente fuerza por distancia y velocidad.",
          ],
        },
        {
          id: 'pulleys',
          title: "Poleas",
          summary: "Cuenta las cuerdas",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Bloquear y abordar",
              body: r`Una sola polea fijada al techo solo **cambia la dirección** de tu tirón: un segmento de cuerda sostiene la carga, por lo que aún tiras con todo el peso. Tirar hacia abajo es más fácil que levantar, porque puedes usar tu peso corporal.

Para reducir realmente la fuerza, utilice más segmentos. En un **bloque y aparejo**, la carga cuelga de varios segmentos de cuerda. La tensión en la cuerda es la misma en todas partes, por lo que cada segmento de soporte sostiene una parte igual.
$$\text{MA} = \text{tramos de cuerda que sostienen la carga}$$`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: false, axes: false, height: 300,
                params: { n: { min: 1, max: 6, step: 1, value: 2, label: "segmentos", color: 'teal', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('rect', { x: plot.X(1), y: plot.Y(6.8), width: plot.X(8) - plot.X(0), height: 10, class: 'fl-ink' })];
                  const x0 = 5 - (p.n - 1) * 0.35;
                  for (let i = 0; i < p.n; i++) els.push(s('line', { x1: plot.X(x0 + i * 0.7), x2: plot.X(x0 + i * 0.7), y1: plot.Y(6.6), y2: plot.Y(2.8), stroke: 'var(--amber)', 'stroke-width': 4 }));
                  els.push(s('rect', { x: plot.X(x0 - 0.5), y: plot.Y(2.8), width: plot.X(p.n * 0.7 + 0.3) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), rx: 6, class: 'fl-muted' }));
                  els.push(s('rect', { x: plot.X(4), y: plot.Y(2.2), width: plot.X(2) - plot.X(0), height: plot.Y(0) - plot.Y(1.6), rx: 6, class: 'fl-coral' }));
                  els.push(s('text', { x: plot.X(5), y: plot.Y(1.3), 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800', text: '600 N' }));
                  els.push(s('line', { x1: plot.X(8.6), x2: plot.X(8.6), y1: plot.Y(6.6), y2: plot.Y(3.6), stroke: 'var(--amber)', 'stroke-width': 4 }));
                  els.push(s('text', { x: plot.X(8.75), y: plot.Y(3.3), class: 'lbl fl-teal', text: `tirar ${f2(600 / p.n)} N` }));
                  return els;
                },
                readout: (p) => r`MA $= ${p.n}$: tirar con $\frac{600}{${p.n}} = ${f2(600 / p.n)}$ N, pero tirar $${p.n}$ m de cuerda por cada 1 m que sube la carga`,
              },
            },
            {
              type: 'mcq',
              title: "Una polea fija",
              prompt: "Una sola polea fijada al techo levanta un cubo mientras tiras de la cuerda hacia abajo. ¿Qué hace por ti?",
              choices: [
                { t: "Cambia la dirección de tu tirón, pero no su tamaño.", ok: true },
                { t: "Reduce a la mitad la fuerza que necesitas", why: "Una sola polea fija tiene MA = 1. Simplemente te permite tirar hacia abajo en lugar de levantarla." },
                { t: "Duplica la fuerza que necesitas", why: "Con una polea ideal, se tira con la misma fuerza que el peso de la carga." },
              ],
              explain: r`Una polea fija sólo redirige la fuerza: tirar hacia abajo es más fácil que levantar, ya que puedes utilizar tu peso corporal. Para reducir la fuerza, necesitas una polea **móvil**.`,
            },
            {
              type: 'numeric',
              title: "Levantar un piano",
              prompt: "Un piano de 2400 N se levanta con un bloque y un aparejo que tiene 4 segmentos de cuerda de soporte. ¿Qué fuerza de tracción se necesita (ignorando la fricción)?",
              unit: 'N',
              answer: 600,
              wrong: [{ v: 9600, why: "Las poleas reducen la fuerza: divida por el número de segmentos." }],
              explain: r`$\frac{2400}{4} = 600$ N. Para elevar el piano 1 m, tirarías 4 m de cuerda.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Diseñar el tackle",
              prompt: r`Puede tirar con un máximo de 250 N. Elige la **menor cantidad** de segmentos de cuerda de soporte que le permitan levantar un motor de 1200 N (ignore la fricción).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 3, grid: false, axes: false, height: 150,
                params: { n: { min: 1, max: 8, step: 1, value: 2, label: "segmentos", color: 'teal' } },
                extra: ({ plot, p, s }) => {
                  const f = 1200 / p.n, ok = f <= 250;
                  return [
                    s('rect', { x: plot.X(0.5), y: plot.Y(2.4), width: plot.X(9.5) - plot.X(0.5), height: plot.Y(1.6) - plot.Y(2.4), rx: 6, class: 'fl-surface', stroke: 'var(--line-2)' }),
                    s('rect', { x: plot.X(0.5), y: plot.Y(2.4), width: (plot.X(9.5) - plot.X(0.5)) * Math.min(1, f / 1200), height: plot.Y(1.6) - plot.Y(2.4), rx: 6, class: ok ? 'fl-teal' : 'fl-coral' }),
                    s('line', { x1: plot.X(0.5 + 9 * (250 / 1200)), x2: plot.X(0.5 + 9 * (250 / 1200)), y1: plot.Y(2.7), y2: plot.Y(1.3), stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '4 3' }),
                    s('text', { x: plot.X(0.5 + 9 * (250 / 1200)), y: plot.Y(1.0), class: 'tick', 'text-anchor': 'middle', text: "tu límite: 250 N" }),
                  ];
                },
                readout: (p) => r`se necesita tirar $= \frac{1200}{${p.n}} = ${fix(1200 / p.n, 2)}$ N`,
                goal: (p) => p.n === 5,
                hint: r`Necesitas $\frac{1200}{n} \le 250$.`,
                solution: { n: 5 },
              },
              explain: r`$\frac{1200}{4} = 300$ N es demasiado; $\frac{1200}{5} = 240$ N funciona. Entonces 5 segmentos. (Con una fricción real, querrás un margen, quizás 6).`,
            },
            {
              type: 'numeric',
              title: "Fricción en las poleas",
              body: r`Las poleas reales tienen fricción, por lo que nunca funcionan tan bien como las ideales. **Eficiencia** compara los dos: $$\text{rendimiento} = \frac{\text{ventaja mecánica real}}{\text{ventaja mecánica ideal}}$$ donde el MA real es la carga dividida por el esfuerzo que realmente necesitas.`,
              prompt: r`Un polipasto con 4 cuerdas de soporte debería necesitar 200 N para levantar una carga de 800 N, pero en la práctica se necesitan 250 N. ¿Cuál es su eficiencia? (Porcentaje).`,
              hint: r`MA real $= \dfrac{800}{250}$. Ideal MA $= 4$ (el número de cuerdas de soporte). Divide y luego conviértelo en porcentaje.`,
              unit: '%',
              answer: 80,
              tol: 0.5,
              explain: r`Eficiencia $= \frac{\text{ventaja mecánica real}}{\text{ventaja mecánica ideal}} = \frac{800/250}{4} = \frac{3.2}{4} = 80\%$. El resto de tu esfuerzo se destina a la fricción en las poleas y a doblar la cuerda.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Se necesita cuerda",
              prompt: "Con ese sistema de polea de 4 segmentos, ¿cuánta cuerda debes tirar para levantar el piano 3 metros?",
              unit: 'm',
              answer: 12,
              wrong: [{ v: 0.75, why: "Tiras *más* cuerda de la que aumenta la carga, no menos." }, { v: 3, why: "Cada uno de los 4 segmentos debe acortarse 3 m." }],
              explain: r`Cada uno de los 4 segmentos de soporte debe acortarse 3 m, de modo que se tire $4 \times 3 = 12$ m de cuerda. Verificación de trabajo: $600 \text{ N} \times 12 \text{ m} = 2400 \text{ N} \times 3 \text{ m} = 7200$ J. ✓`,
            },
          ],
          recap: [
            "Una polea fija cambia la dirección de la fuerza (MA = 1).",
            "Bloqueo y aparejo: MA = número de segmentos de cuerda que soportan la carga.",
            "Fuerza × distancia (trabajo) permanece igual.",
          ],
        },
        {
          id: 'ramps',
          title: "Rampas y tornillos",
          summary: "Planos inclinados",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Planos inclinados",
              body: r`Para una rampa sin fricción, la fuerza necesaria es
$$F = W\,\frac{h}{L}, \qquad \text{MA} = \frac{L}{h}$$
Una rampa dos veces más larga (para la misma altura) reduce a la mitad el empuje. Probablemente los antiguos constructores levantaban las piedras de las pirámides con rampas.

Un **tornillo** es una rampa enrollada alrededor de un cilindro: cada vuelta lo avanza una pequeña distancia (el **paso**), por lo que al girarlo con una fuerza modesta, se introduce con gran fuerza. Una **cuña** (como un hacha) es un par de rampas espalda con espalda.`,
            },
            {
              type: 'mcq',
              title: "Cargando un camion",
              prompt: "¿Por qué los trabajadores de la mudanza empujan cosas pesadas hacia arriba por una rampa en lugar de levantarlas hacia arriba?",
              choices: [
                { t: "La rampa les permite usar una fuerza menor en una distancia más larga.", ok: true },
                { t: "La rampa reduce el trabajo que realizan", why: "El trabajo para elevar algo a una altura determinada es el mismo en ambos sentidos (ignorando la fricción). La rampa simplemente lo extiende a una distancia mayor." },
                { t: "La rampa hace que el objeto sea más ligero.", why: "El peso no cambia. Sólo cambia la fuerza necesaria para empujarlo." },
              ],
              explain: r`Levantar hacia arriba lleva todo el peso por encima de la altura $h$. En una rampa de longitud $L$, empujas con menos fuerza en la distancia más larga. El trabajo, $mgh$, es el mismo.`,
            },
            {
              type: 'numeric',
              title: "Rampa para sillas de ruedas",
              prompt: "Una rampa mide 6 m de largo y sube 0,5 m. ¿Cuál es su ventaja mecánica (ignorando la fricción)?",
              answer: 12,
              wrong: [{ v: 1 / 12, tol: 0.001, why: r`$\text{MA} = L / h = 6 / 0.5$.` }],
              explain: r`$\text{MA} = \frac{6}{0.5} = 12$. Empujar una carga de 600 N hacia arriba sólo requiere unos 50 N (más la fricción).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige la rampa",
              prompt: r`Necesitas elevar un carro de 600 N a una plataforma de 1 m de altura, pero puedes empujar solo con 150 N. ¿Qué longitud debe tener la rampa (sin fricción)?`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 6.5, ymin: -0.3, ymax: 1.8, grid: false, axes: false, maxWidth: 560,
                params: { L: { min: 1.5, max: 6, step: 0.5, value: 2, label: "longitud de la rampa", color: 'violet', format: (v) => `${fix(v, 1)} m` } },
                extra: ({ plot, p, s }) => {
                  const base = Math.sqrt(p.L * p.L - 1);
                  return [
                    s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(base)} ${plot.Y(1)} L${plot.X(base)} ${plot.Y(0)} Z`, class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 3 }),
                    s('rect', { x: plot.X(base), y: plot.Y(1), width: plot.X(6.5) - plot.X(base), height: plot.Y(0) - plot.Y(1), class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                  ];
                },
                readout: (p) => r`empujar $= 600 \times \frac{1}{${fix(p.L, 1)}} = ${fix(600 / p.L, 2)}$ N`,
                goal: (p) => p.L === 4,
                hint: r`Empuje $= W \times \frac{h}{L}$. Establézcalo en 150 N.`,
                solution: { L: 4 },
              },
              explain: r`$600 \times \frac{1}{L} = 150$ da $L = 4$ m: MA $= 4$. Una rampa más larga necesita incluso menos fuerza pero más distancia de empuje; el trabajo, $600$ J, sigue siendo el mismo.`,
            },
            {
              type: 'mcq',
              title: "¿Menos fuerza, mismo trabajo?",
              prompt: r`Empujar una caja por una rampa larga y suave requiere mucha menos fuerza que levantarla hacia arriba. Ignorando la fricción, ¿cómo se compara el **trabajo**?`,
              choices: [
                { t: r`Es lo mismo: menor fuerza, pero a mayor distancia.`, ok: true },
                { t: r`Menos trabajo con la rampa`, why: r`El trabajo es fuerza × distancia, y la rampa aumenta la distancia exactamente en el factor en que reduce la fuerza.` },
                { t: r`Más trabajo con la rampa`, why: r`Sin fricción es exactamente igual: ambos le dan a la caja la misma energía potencial mgh.` },
              ],
              explain: r`Toda máquina simple intercambia fuerza por distancia; ninguno reduce el trabajo. Con la fricción, la rampa en realidad necesita un poco **más** trabajo en total, pero una fuerza que puedes manejar.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Gato de coche",
              prompt: "Un martinete de tornillo tiene un paso de 0,5 cm (se eleva 0,5 cm por vuelta) y su mango traza un círculo de 100 cm de alrededor. Ignorando la fricción, ¿cuál es su ventaja mecánica?",
              answer: 200,
              wrong: [{ v: 0.005, tol: 0.001, why: r`$\text{MA} = \frac{\text{distancia que recorre la mano}}{\text{distancia que asciende la carga}} = \frac{100}{0.5}$.` }, { v: 50, why: r`$100 / 0.5 = 200$.` }],
              explain: r`Por turno, tu mano se mueve 100 cm mientras el coche sube 0,5 cm: $\text{MA} = \frac{100}{0.5} = 200$. En principio, un empujón de 150 N podría levantar 30.000 N. La fricción lo reduce mucho, pero esa misma fricción también evita que el gato se deslice hacia abajo.`,
            },
          ],
          recap: [
            r`Rampa: $\text{MA} = L/h$. Empuje con menos fuerza a lo largo de una distancia más larga.`,
            "Los tornillos son rampas enrolladas alrededor de un cilindro. Las cuñas son rampas dobles.",
            "MA = (distancia que se mueve el esfuerzo) ÷ (distancia que se mueve la carga), para máquinas ideales.",
          ],
        },
      ],
    },
    {
      title: "Engranajes y eficiencia",
      summary: "Girando y por qué nada es gratis.",
      lessons: [
        {
          id: 'gears',
          title: "Engranajes",
          summary: "Velocidad versus fuerza de giro",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Engranajes de engrane",
              body: r`Los dientes de los engranajes engranados se pasan entre sí al mismo ritmo. Entonces un engranaje con **menos dientes gira más rápido**. Cambia el número de dientes.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.4, xmax: 3.6, ymin: -1.6, ymax: 1.6, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 1, autoplay: true },
                params: {
                  a: { min: 8, max: 24, step: 2, value: 24, label: "dientes del conductor", color: 'blue', format: (v) => `${v}` },
                  b: { min: 8, max: 24, step: 2, value: 12, label: "dientes impulsados", color: 'coral', format: (v) => `${v}` },
                },
                extra: ({ plot, p, s }) => {
                  const Ra = p.a * 0.055, Rb = p.b * 0.055;
                  const xa = -0.4, xb = xa + Ra + Rb + 0.03;
                  const wa = 0.6;
                  const wb = -wa * (p.a / p.b);
                  return [...gear(plot, s, xa, 0, p.a, wa * p.t, 'fl-blue'), ...gear(plot, s, xb, 0, p.b, wb * p.t + Math.PI / p.b, 'fl-coral')];
                },
                readout: (p) => r`relación de transmisión $${p.a} : ${p.b}$: el engranaje impulsado gira $${fix(p.a / p.b, 2)}\times$ tan rápido, en la dirección opuesta, con $${fix(p.b / p.a, 2)}\times$ la fuerza de giro`,
              },
            },
            {
              type: 'numeric',
              title: "Relación de transmisión",
              prompt: "Un engranaje de 40 dientes acciona un engranaje de 10 dientes. Si el engranaje grande gira 3 veces, ¿cuántas veces gira el pequeño?",
              answer: 12,
              wrong: [{ v: 0.75, why: "El engranaje pequeño gira *más rápido*: 40 ÷ 10 = 4 veces por vuelta del engranaje grande." }],
              explain: r`Ratio $40 : 10 = 4$, por lo que el engranaje pequeño da 4 vueltas por cada giro del engranaje grande: giros $3 \times 4 = 12$. Pero gira con sólo una cuarta parte de la fuerza de giro.`,
            },
            {
              type: 'numeric',
              title: "Un engranaje loco",
              widget: {
                kind: 'figure', h: 250, label: "Tres engranajes engranados de 20, 50 y 10 dientes.",
                draw: () => {
                  const A = [150, 115], B = [150 + 34 + 85 + 7, 115], Cc = [B[0] + 85 + 17 + 7, 115];
                  return [...gearFig(A[0], A[1], 20, 'blue'), ...gearFig(B[0], B[1], 50, 'amber'), ...gearFig(Cc[0], Cc[1], 10, 'teal'),
                    label(A[0], 40, "20 dientes: 1 vuelta", { size: 14, color: 'blue' }), label(B[0], 238, "50 dientes", { size: 14 }), label(Cc[0] + 32, 120, "10 dientes: ? vueltas", { size: 14, color: 'teal', anchor: 'start' })];
                },
              },
              prompt: r`Tres engranajes seguidos: 20 dientes, luego 50 dientes y luego 10 dientes. El primero gira una vez. ¿Cuántas veces gira el último?`,
              hint: "Contar dientes: cada diente del primer piñón que pasa empuja un diente del piñón medio, y el piñón medio pasa el mismo número de dientes al último.",
              answer: 2,
              wrong: [{ v: 5, why: r`La marcha intermedia no cambia la relación general: sólo importan el primer y el último diente, $20 : 10$.` }, { v: 0.4, tol: 0.01, why: "Esa es la marcha intermedia. Continuar hasta el último." }],
              explain: r`Primero → medio: $\frac{20}{50} = 0.4$ gira. Medio → último: $0.4 \times \frac{50}{10} = 2$ gira. La marcha **intermedia** intermedia cancela la relación, pero hace que la última marcha gire de la misma manera que la primera.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige un equipo de bicicleta",
              prompt: r`El plato delantero tiene 48 dientes. Elige el engranaje trasero para que cada giro del pedal haga girar la rueda trasera exactamente **4 veces**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.4, xmax: 3.6, ymin: -1.6, ymax: 1.6, grid: false, axes: false, maxWidth: 520,
                params: { c: { min: 10, max: 28, step: 1, value: 20, label: "dientes dentados traseros", color: 'coral' } },
                extra: ({ plot, p, s }) => {
                  const R1 = 48 * 0.024, R2 = p.c * 0.024, x1 = -0.8, x2 = 2.2;
                  return [
                    s('line', { x1: plot.X(x1), y1: plot.Y(R1), x2: plot.X(x2), y2: plot.Y(R2), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(x1), y1: plot.Y(-R1), x2: plot.X(x2), y2: plot.Y(-R2), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    ...gear(plot, s, x1, 0, 48, 0, 'fl-blue'),
                    ...gear(plot, s, x2, 0, p.c, 0, 'fl-coral'),
                  ];
                },
                readout: (p) => r`relación $\frac{48}{${p.c}} = ${fix(48 / p.c, 2)}$ vueltas de rueda por vuelta de pedal`,
                goal: (p) => p.c === 12,
                hint: "Giros de rueda por giro de pedal = dientes delanteros ÷ dientes traseros.",
                solution: { c: 12 },
              },
              explain: r`$\frac{48}{12} = 4$. Una cadena actúa como engranajes engranados que giran en la misma dirección. Una relación grande es una marcha alta: rápido en llano, pero duro cuesta arriba.`,
            },
            {
              type: 'numeric',
              title: "Metros por vuelta de pedal",
              prompt: r`Una bicicleta tiene un plato de 48 dientes y una rueda dentada trasera de 16 dientes. Su rueda tiene una circunferencia de 2,1 m. ¿Qué distancia recorre la bicicleta por vuelta de pedales, en metros?`,
              unit: 'm',
              answer: 6.3,
              tol: 0.01,
              explain: r`La rueda gira $\frac{48}{16} = 3$ veces por giro del pedal, cubriendo $3 \times 2.1 = 6.3$ m. Cambiar a una rueda dentada de 24 dientes daría 4,2 m: más fácil en las colinas, más lento en las llanuras.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Subiendo una colina",
              prompt: "En una colina empinada, ¿qué cambio de marcha de la bicicleta facilita el pedaleo?",
              choices: [
                { t: "Un plato delantero pequeño y un piñón trasero grande.", ok: true },
                { t: "Un plato delantero grande y un piñón trasero pequeño.", why: "Eso es para ir rápido en llano: cada giro del pedal hace que la rueda gire muchas veces, lo que requiere mucha fuerza." },
              ],
              explain: r`Un plato pequeño que impulsa un piñón trasero grande significa que cada giro del pedal hace que la rueda gire menos, por lo que empujas con menos fuerza (para más giros del pedal). Eso es otra vez cambiar distancia por fuerza.`,
            },
          ],
          recap: [
            "Los engranajes engranados intercambian velocidad por fuerza de giro, en la proporción de su número de dientes.",
            "Menos dientes: más rápido, con menos fuerza de giro. Los engranajes engranados giran en direcciones opuestas.",
            "Las marchas bajas de bicicleta facilitan las subidas al cambiar velocidad por fuerza.",
          ],
        },
        {
          id: 'efficiency',
          title: "Sin almuerzo gratis",
          summary: "Trabajo y eficiencia",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Eficiencia",
              body: r`Para cualquier máquina:
$$\text{rendimiento} = \frac{\text{trabajo obtenido}}{\text{trabajo aportado}} \times 100\%$$
La fricción convierte parte del trabajo de entrada en calor, por lo que la eficiencia siempre está por debajo del 100%. Las buenas cadenas de bicicleta alcanzan alrededor del 98%. Un sistema de poleas simple podría alcanzar entre el 70% y el 90%.

Debido a la fricción, la ventaja mecánica **real** (carga ÷ esfuerzo) es un poco menor que la **ideal** (distancia de esfuerzo ÷ distancia de carga).`,
            },
            {
              type: 'mcq',
              title: "Movimiento perpetuo",
              prompt: "Un inventor afirma que existe una máquina de poleas y palancas que produce más trabajo del que usted realiza. ¿Qué debería decir?",
              choices: [
                { t: "Imposible: crearía energía de la nada", ok: true },
                { t: "Posible, con suficientes poleas.", why: "Toda máquina simple conserva el trabajo en el mejor de los casos: la fuerza aumenta exactamente a medida que la distancia disminuye." },
              ],
              explain: r`Una máquina ideal produce exactamente el trabajo que usted realiza. Las máquinas reales dan menos debido a la fricción. Las máquinas que crean energía (máquinas de movimiento perpetuo) violarían la conservación de energía, y las oficinas de patentes las rechazan habitualmente.`,
            },
            {
              type: 'numeric',
              title: "Polea real",
              prompt: "Levantar una carga de 800 N 2 m con un sistema de poleas requiere 250 N de esfuerzo sobre 8 m de cuerda. ¿Cuál es la eficiencia?",
              unit: '%',
              answer: 80,
              wrong: [{ v: 125, why: "La eficiencia es trabajo ÷ trabajo en: 1600 ÷ 2000. No puede exceder el 100%." }],
              explain: r`Ejercicio: $800 \times 2 = 1600$ J. Trabajo en: $250 \times 8 = 2000$ J. Eficiencia: $\frac{1600}{2000} = 80\%$. Los 400 J faltantes se convirtieron en calor por la fricción en las poleas.`,
            },
            {
              type: 'numeric',
              title: "Máquinas en cadena",
              prompt: r`Un motor (90% de eficiencia) acciona una caja de cambios (80% de eficiencia). ¿Cuál es la eficiencia de la combinación?`,
              unit: '%',
              answer: 72,
              wrong: [{ v: 85, why: "Las eficiencias no son promedio: la caja de cambios solo recibe el 90% de la entrada y luego pasa el 80% de ella." }, { v: 70, why: r`Las pérdidas no se suman simplemente: $0.9 \times 0.8 = 0.72$.` }],
              explain: r`$0.9 \times 0.8 = 0.72 = 72\%$. Las eficiencias **se multiplican**, por lo que cada etapa adicional cuesta un poco más. Ésa es una de las razones por las que los ingenieros mantienen simples los trenes de potencia.`,
            },
            {
              type: 'interactive',
              title: "Las pérdidas se multiplican",
              body: r`Un motor (80% de eficiencia) acciona una caja de cambios (80% de eficiencia), que acciona una bomba. Elige la eficiencia de la bomba para que toda la cadena entregue **48%** de la energía eléctrica como trabajo útil.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2, grid: false, axes: false, height: 160,
                params: { e3: { min: 0.5, max: 1, step: 0.01, value: 0.9, label: "eficiencia de la bomba", color: 'teal', format: (v) => `${Math.round(v * 100)}%` } },
                extra: ({ plot, p, s }) => { const steps = [1, 0.8, 0.64, 0.64 * p.e3]; return steps.map((v, i) => s('rect', { x: plot.X(0.5 + i * 2.4), y: plot.Y(0.3 + 1.5 * v), width: plot.X(1.6) - plot.X(0), height: plot.Y(0.3) - plot.Y(0.3 + 1.5 * v), rx: 4, class: ['fl-blue', 'fl-violet', 'fl-amber', 'fl-teal'][i] })).concat(["en", "motores", "engranajes", "bomba"].map((t, i) => s('text', { x: plot.X(1.3 + i * 2.4), y: plot.Y(0.1) + 4, 'text-anchor': 'middle', class: 'tick', text: t }))); },
                readout: (p) => `eficiencia general: 0,8 × 0,8 × ${p.e3.toFixed(2)} = **${(64 * p.e3).toFixed(1)}%**`,
                goal: (p) => Math.abs(0.64 * p.e3 - 0.48) < 0.001,
                hint: "Las eficiencias en una cadena se multiplican: 0,64 × bomba = 0,48.",
                solution: { e3: 0.75 },
              },
              explain: r`$0.8 \times 0.8 \times 0.75 = 0.48$. Tres máquinas decentes seguidas desperdician más de la mitad de energía, por eso los ingenieros intentan acortar las cadenas de conversión (por ejemplo, los coches eléctricos mueven sus ruedas con el menor número de etapas posible).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Real versus ideal",
              prompt: "El sistema de poleas real visto anteriormente en esta lección levantó una carga de 800 N con 250 N de esfuerzo. ¿Cuál es su ventaja mecánica real (carga ÷ esfuerzo)?",
              answer: 3.2,
              tol: 0.01,
              wrong: [{ v: 4, why: r`Esa es la MA ideal (8 m ÷ 2 m). El MA real usa fuerzas: $800 / 250$.` }],
              explain: r`MA $= \frac{800}{250} = 3.2$ real, mientras que el MA $= \frac{8}{2} = 4$ ideal. Y eficiencia $= \frac{\text{ventaja mecánica real}}{\text{ventaja mecánica ideal}} = \frac{3.2}{4} = 80\%$. ✓`,
            },
          ],
          recap: [
            "Ninguna máquina produce más trabajo del que ingresa. El movimiento perpetuo es imposible.",
            "Eficiencia = ejercicio ÷ trabajo en = MA real ÷ MA ideal.",
            "La fricción hace que las máquinas reales sean menos del 100% eficientes.",
          ],
        },
        {
          id: 'wheel-axle',
          title: "Rueda y eje",
          summary: "Círculos grandes, círculos pequeños.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Una palanca que sigue girando",
              body: r`Un pomo de puerta, un volante, un destornillador y un grifo son máquinas de **rueda y eje**: una rueda grande fijada a un eje pequeño, que giran juntas. Gira la rueda y el eje gira con ella.

En realidad es una palanca que gira y gira: el pivote es el centro, la mano empuja en el radio $R$ de la rueda y el eje entrega fuerza en su radio $r$:
$$\text{MA} = \frac{R}{r}$$`,
            },
            {
              type: 'numeric',
              title: "Enrollar un cubo de pozo",
              widget: {
                kind: 'figure', h: 270, label: "Cabrestante de pozo: radio de mango de 40 cm, radio de eje de 5 cm, cuchara de 160 N", maxWidth: 480,
                draw: () => {
                  const O = [220, 120], R = 100, r = 14, H = [O[0] + R * Math.cos(-0.6), O[1] + R * Math.sin(-0.6)];
                  return [circle(O, R, { stroke: 'ink-3', width: 2, dash: '6 6' }), circle(O, r, { fill: 'amber', stroke: 'ink', width: 2.5 }),
                    seg(O, H, { width: 5 }), dot(H[0], H[1], 'blue', 9), pointer(H[0] + 12, H[1] - 6, H[0] + 52, H[1] + 50, 'blue', 4), label(H[0] + 60, H[1] + 50, "¿fuerza = ?", { size: 15, anchor: 'start', color: 'blue' }),
                    seg([O[0] + r, O[1]], [O[0] + r, 220], { width: 2 }), box(O[0] + r - 24, 220, 48, 40, 'teal', { soft: true, stroke: 'ink', rx: 6 }), label(O[0] + r + 34, 246, "cuchara: 160 N", { size: 14, anchor: 'start' }),
                    label(O[0] - 18, O[1] - 20, "eje 5cm", { size: 13, anchor: 'end' }), label(O[0] - 92, O[1] + 92, "mango 40cm", { size: 13, anchor: 'end', color: 'ink-2' })];
                },
              },
              prompt: r`El cabrestante de un pozo tiene una manija de 40 cm de radio que hace girar un eje de 5 cm de radio, que enrolla la cuerda. ¿Qué fuerza en el mango levanta un balde de 160 N (ignorando la fricción)?`,
              unit: 'N',
              answer: 20,
              wrong: [{ v: 1280, why: "El mango grande te da una ventaja: divide por el MA de 8." }],
              explain: r`$\text{MA} = \frac{40}{5} = 8$, entonces $\frac{160}{8} = 20$ N. Pero debes enrollar el mango 8 veces hasta donde sube la cuerda.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige el mango",
              prompt: r`Una válvula atascada necesita 120 N en el eje (radio de 2 cm) para girar. Puedes empujar con 15 N. ¿Qué tamaño debe tener el radio del volante?`,
              widget: {
                kind: 'graph', equal: true, xmin: -20, xmax: 20, ymin: -20, ymax: 20, grid: false, axes: false, maxWidth: 360,
                params: { R: { min: 4, max: 20, step: 1, value: 8, label: "radio de la rueda", color: 'blue', format: (v) => `${v} cm` } },
                extra: ({ plot, p, s }) => {
                  const u = plot.X(1) - plot.X(0);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: p.R * u, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 6 }),
                    ...[0, 1, 2, 3].map((k) => s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(p.R * Math.cos((k * Math.PI) / 2)), y2: plot.Y(p.R * Math.sin((k * Math.PI) / 2)), stroke: 'var(--blue)', 'stroke-width': 3 })),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 2 * u, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => r`MA $= \frac{${p.R}}{2} = ${fix(p.R / 2, 1)}$, $\;$ fuerza necesaria $= \frac{120}{${fix(p.R / 2, 1)}} = ${fix(240 / p.R, 2)}$ N`,
                goal: (p) => p.R === 16,
                hint: r`Necesitas MA $= \frac{120}{15} = 8$.`,
                solution: { R: 16 },
              },
              explain: r`Necesitas MA $= \frac{120}{15} = 8$, entonces $R = 8 \times 2 = 16$ cm. Por eso las válvulas grandes tienen volantes grandes y por eso es más fácil girar el mango de un destornillador largo que uno delgado.`,
            },
            {
              type: 'mcq',
              title: "Al revés",
              prompt: r`En un automóvil, el motor hace girar el eje y el eje hace girar la rueda mucho más grande. ¿Qué comercializa este acuerdo?`,
              choices: [
                { t: "Fuerza por velocidad: la llanta de la rueda se mueve más rápido y más lejos que la superficie del eje.", ok: true },
                { t: "Velocidad por fuerza: la rueda empuja más fuerte que el eje", why: "Conducir desde el eje es como usar la palanca desde el extremo corto: MA < 1." },
                { t: "Nada: las ruedas solo reducen la fricción", why: "Reducen la fricción, pero accionar el eje también multiplica la velocidad." },
              ],
              explain: r`Conducir el eje para girar la rueda tiene MA $= \frac{r}{R} < 1$: se necesita más fuerza, pero la llanta se mueve más rápido. Las bicicletas y los automóviles hacen esto y luego usan engranajes para equilibrar la fuerza con la velocidad.`,
            },
            {
              type: 'numeric',
              title: "Un destornillador",
              prompt: r`El mango de un destornillador tiene un radio de 2 cm y su eje un radio de 4 mm. ¿Cuál es su ventaja mecánica ideal?`,
              answer: 5,
              explain: r`$\frac{20\ \text{mm}}{4\ \text{mm}} = 5$: el mango multiplica cinco veces tu fuerza de torsión. Por eso, un destornillador de mango grueso afloja más fácilmente los tornillos rebeldes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Esfuerzo de dirección",
              prompt: r`Un volante de 19 cm de radio hace girar un eje de 1 cm de radio que necesita 76 N en su superficie. La dirección asistida está rota. ¿Qué fuerza debe aplicar el conductor en la llanta?`,
              unit: 'N',
              answer: 4,
              wrong: [{ v: 1444, why: "La rueda te ayuda: divide por MA = 19." }],
              explain: r`$\text{MA} = 19$, entonces $\frac{76}{19} = 4$ N. Los coches más antiguos tenían volantes más grandes precisamente para dar a los conductores más influencia.`,
            },
          ],
          recap: [
            r`Rueda y eje: MA $= R/r$ al girar la rueda.`,
            "Es una palanca que sigue girando: pomos de puertas, grifos, cabrestantes, destornilladores.",
            "En cambio, conducir el eje cambia fuerza por velocidad.",
          ],
        },
        {
          id: 'compound',
          title: "Máquinas combinadoras",
          summary: "Las ventajas se multiplican",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Maquinas en serie",
              body: r`La mayoría de las máquinas reales son **compuestas**: varias máquinas simples se alimentan entre sí. Las tijeras son dos palancas con hojas en forma de cuña. Una bicicleta combina bielas (rueda y eje), transmisión por cadena (engranajes) y ruedas. Una grúa combina cabrestantes y poleas.

Cuando la potencia de una máquina impulsa a la siguiente, las ventajas mecánicas **se multiplican**:
$$\text{MA}_{\text{total}} = \text{MA}_1 \times \text{MA}_2 \times \cdots$$`,
            },
            {
              type: 'numeric',
              title: "Cabrestante más poleas",
              prompt: r`Un cabrestante (MA 6) tira de la cuerda de un bloque y un aparejo con 4 segmentos de soporte. ¿Cuál es la ventaja mecánica total?`,
              answer: 24,
              wrong: [{ v: 10, why: "Las ventajas se multiplican cuando una máquina impulsa a otra: 6×4." }],
              explain: r`$6 \times 4 = 24$: girando el cabrestante con 50 N se podrían levantar 1200 N (ignorando la fricción). Y las distancias también se multiplican: el mango se desplaza 24 veces más que la carga.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Construir una plataforma de elevación",
              prompt: r`Quieres una ventaja mecánica total de exactamente **36**. Una palanca con MA 3 acciona un cabrestante. Elige el MA del cabrestante.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2, grid: false, axes: false, height: 120,
                params: { w: { min: 2, max: 20, step: 1, value: 6, label: "cabrestante MA", color: 'teal' } },
                extra: ({ plot, p, s }) => {
                  const box = (x, t, c) => [s('rect', { x: plot.X(x - 1.2), y: plot.Y(1.5), width: plot.X(2.4) - plot.X(0), height: plot.Y(0.5) - plot.Y(1.5), rx: 8, class: `fl-${c}-soft`, stroke: `var(--${c})`, 'stroke-width': 2 }), s('text', { x: plot.X(x), y: plot.Y(1) + 5, class: 'lbl', 'text-anchor': 'middle', text: t })];
                  return [...box(2, "palanca × 3", 'blue'), ...box(5.2, `winch × ${p.w}`, 'teal'), ...box(8.4, `= × ${3 * p.w}`, 'violet')];
                },
                readout: (p) => r`MA total $= 3 \times ${p.w} = ${3 * p.w}$`,
                goal: (p) => p.w === 12,
                hint: r`$3 \times ? = 36$.`,
                solution: { w: 12 },
              },
              explain: r`$3 \times 12 = 36$. Los ingenieros encadenan etapas modestas en lugar de construir una palanca enorme: una palanca con MA 36 necesitaría un brazo 36 veces más largo que el brazo de carga.`,
            },
            {
              type: 'numeric',
              title: "Pérdidas en el mundo real",
              prompt: r`Ese equipo tiene el MA 36 ideal, pero cada una de las dos etapas tiene una eficiencia del 85%. ¿Cuál es la ventaja mecánica **real**? (1 decimal).`,
              answer: 36 * 0.85 * 0.85,
              tol: 0.06,
              wrong: [{ v: 36 * 0.85, tol: 0.06, why: "Ambas etapas pierden energía: multiplica por 0,85 dos veces." }],
              explain: r`Eficiencia general $= 0.85 \times 0.85 \approx 0.72$, por lo que MA $\approx 36 \times 0.72 = 26.0$ real. Las pérdidas se acumulan al igual que las ventajas.`,
            },
            {
              type: 'numeric',
              title: "Las eficiencias se multiplican",
              prompt: r`El motor de una grúa tiene una eficiencia del 95%, su caja de cambios del 90% y sus poleas del 80%. ¿Cuál es la eficiencia general? (Porcentaje, 1 decimal).`,
              unit: '%',
              answer: 68.4,
              tol: 0.5,
              explain: r`$0.95 \times 0.9 \times 0.8 = 0.684$: 68,4%. Cada etapa se ve bien por sí sola, pero juntas pierden casi un tercio del insumo. En una cadena de máquinas las pérdidas se agravan.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Tijeras",
              prompt: r`¿Por qué es más fácil cortar cartón grueso cerca del pivote de unas tijeras que en las puntas?`,
              choices: [
                { t: "Cerca del pivote, el brazo de carga es corto, por lo que las palancas de tijera ofrecen una mayor ventaja mecánica", ok: true },
                { t: "Las cuchillas son más afiladas cerca del pivote.", why: "El filo es similar a lo largo de la hoja. La diferencia es el apalancamiento." },
                { t: "No es más fácil; simplemente se siente así", why: "Realmente es más fácil: la fuerza en el corte se escala como distancia del mango ÷ distancia de corte." },
              ],
              explain: r`Cada hoja es una palanca con el pivote en el medio. Cortar cerca del pivote acorta el brazo de carga, aumentando MA $= \frac{\text{brazo del mango}}{\text{brazo de corte}}$. Los cortadores de pernos llevan esto al extremo, con mangos largos y mandíbulas cortas (y una segunda etapa de palanca).`,
            },
          ],
          recap: [
            "Las máquinas compuestas encadenan máquinas simples.",
            "Las ventajas mecánicas se multiplican y también las eficiencias.",
            "Acortar el brazo de carga (cortar cerca del pivote) aumenta el apalancamiento.",
          ],
        },
      ],
    },
  ],
};
