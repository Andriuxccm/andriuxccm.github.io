import { wedge, poly, seg, label, rightMark, angleAt } from './_geo.js';
import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
// direction of a compass bearing (degrees clockwise from north) in screen coordinates
const brg = (P, b, len) => [P[0] + len * Math.sin((b * Math.PI) / 180), P[1] - len * Math.cos((b * Math.PI) / 180)];
const north = (P, len = 46) => [Dw.pointer(P[0], P[1], P[0], P[1] - len, 'ink-2', 2), Dw.label(P[0], P[1] - len - 8, 'N', { size: 13, color: 'ink-2' })];

const r = String.raw;
const D = Math.PI / 180;
// live readouts keep a fixed 3 decimals, so they never change length (DESIGN.md, Live numbers)
const f3 = (v) => fix(v, 3);
const ang360 = (x, y) => {
  let a = Math.atan2(y, x) / D;
  if (a < 0) a += 360;
  return a;
};

// law of sines explorer: A = (0,0), B = (6,0), C dragged
const triABC = (p) => {
  const A = [0, 0], B = [6, 0], C = [p.cx, p.cy];
  const a = Math.hypot(C[0] - 6, C[1]), b = Math.hypot(C[0], C[1]), c = 6;
  return { A, B, C, a, b, c, aA: angleAt(B, A, C), aB: angleAt(A, B, C), aC: angleAt(A, C, B) };
};
// ambiguous case: angle A = 30°, AC = 8, B on the x-axis
const AMB_C = [8 * Math.cos(30 * D), 8 * Math.sin(30 * D)];
const ambA = (x) => Math.hypot(x - AMB_C[0], AMB_C[1]);
// bearings: east and north components
const bearEnd = (p) => [p.d * Math.sin(p.b * D), p.d * Math.cos(p.b * D)];

// unit circle + optional unwrapped sine wave
function unitCircle({ wave = false, value = 40, step = 5, goal, solution, hint, readout } = {}) {
  return {
    kind: 'graph', equal: true, xmin: -1.35, xmax: wave ? 8.1 : 1.35, ymin: -1.3, ymax: 1.3, grid: wave ? false : 0.5, axes: false, pad: 16, maxWidth: wave ? null : 440,
    params: { t: { min: 0, max: 360, step, value, slider: false } },
    points: [{ x: (p) => Math.cos(p.t * D), y: (p) => Math.sin(p.t * D), drag: { key: 't', fn: (x, y) => ({ t: ang360(x, y) }) }, color: 'blue', ariaLabel: "ángulo" }],
    extra: ({ plot, p, s }) => {
      const c = Math.cos(p.t * D), sn = Math.sin(p.t * D);
      const els = [
        seg(plot, s, [-1.25, 0], [1.25, 0], { stroke: 'var(--axis)', 'stroke-width': 1.5 }),
        seg(plot, s, [0, -1.25], [0, 1.25], { stroke: 'var(--axis)', 'stroke-width': 1.5 }),
        s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
      ];
      // angle arc
      const rr = 0.28 * (plot.X(1) - plot.X(0));
      const large = p.t > 180 ? 1 : 0;
      if (p.t > 0.5) els.push(s('path', { d: `M${plot.X(0) + rr} ${plot.Y(0)} A${rr} ${rr} 0 ${large} 0 ${plot.X(0) + rr * c} ${plot.Y(0) - rr * sn}`, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
      els.push(
        seg(plot, s, [0, 0], [c, 0], { stroke: 'var(--teal)', 'stroke-width': 4 }),
        seg(plot, s, [c, 0], [c, sn], { stroke: 'var(--coral)', 'stroke-width': 4 }),
        seg(plot, s, [0, 0], [c, sn], { stroke: 'var(--blue)', 'stroke-width': 3 }),
        label(plot, s, [c / 2, 0], 'cos', 0, sn >= 0 ? 18 : -8, { class: 'lbl fl-teal', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }),
        label(plot, s, [c, sn / 2], 'sin', c >= 0 ? 22 : -22, 4, { class: 'lbl fl-coral', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }),
        // the angle sits on the arc's bisector, so it never collides with the cos and sin labels
        s('text', { x: plot.X(0) + (rr + 20) * Math.cos((p.t * Math.PI) / 360), y: plot.Y(0) - (rr + 20) * Math.sin((p.t * Math.PI) / 360) + 5, 'text-anchor': 'middle', class: 'lbl fl-violet halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: `${Math.round(p.t)}°` }),
      );
      if (wave) {
        const x0 = 1.65, k = 1; // x = x0 + angle(rad)
        const pts = [];
        for (let i = 0; i <= 120; i++) { const a = (2 * Math.PI * i) / 120; pts.push(`${i ? 'L' : 'M'}${plot.X(x0 + a * k)} ${plot.Y(Math.sin(a))}`); }
        els.push(seg(plot, s, [x0, 0], [x0 + 2 * Math.PI, 0], { stroke: 'var(--axis)', 'stroke-width': 1.5 }));
        els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5, opacity: 0.35 }));
        const tr = [];
        for (let i = 0; i <= 120 && (2 * Math.PI * i) / 120 <= p.t * D + 1e-9; i++) { const a = (2 * Math.PI * i) / 120; tr.push(`${i ? 'L' : 'M'}${plot.X(x0 + a)} ${plot.Y(Math.sin(a))}`); }
        if (tr.length > 1) els.push(s('path', { d: tr.join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 }));
        const wx = x0 + p.t * D;
        els.push(seg(plot, s, [c, sn], [wx, sn], { stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }));
        els.push(s('circle', { cx: plot.X(wx), cy: plot.Y(sn), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2.5 }));
        [90, 180, 270, 360].forEach((d) => els.push(label(plot, s, [x0 + d * D, 0], `${d}°`, 0, 18, { class: 'tick' })));
      }
      return els;
    },
    readout: readout || ((p) => r`$\cos ${Math.round(p.t)}° = ${f3(Math.cos(p.t * D))}, \quad \sin ${Math.round(p.t)}° = ${f3(Math.sin(p.t * D))}$`),
    goal, solution, hint,
  };
}

export default {
  id: 'trig',
  subject: 'math',
  title: "Trigonometría",
  level: "Intermedio",
  cover: 'trig',
  tagline: "Triángulos, círculo unitario, ondas, topografía y navegación: las matemáticas de los ángulos.",
  description: r`Descubre por qué las razones de los lados de los triángulos rectángulos dependen únicamente del ángulo. Luego extiende el seno y el coseno alrededor de todo el círculo, mide los ángulos en radianes y desenrolla el círculo en las ondas sinusoidales que se encuentran en todas partes en la naturaleza. Finalmente, resuelve cualquier triángulo con las leyes de los senos y cosenos, y úsalas para medir alturas, áreas y rumbos.`,
  prereq: "Geometría: demostraciones visuales",
  chapters: [
    {
      title: "Triángulos Rectángulos",
      summary: "Seno, coseno y tangente.",
      lessons: [
        {
          id: 'soh-cah-toa',
          title: "Razones de lados",
          summary: "Seno, coseno, tangente",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Las proporciones dependen sólo del ángulo.",
              body: r`Cambia el ángulo $\theta$ y el tamaño. El tamaño cambia las longitudes de los lados, pero no sus proporciones.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.4, xmax: 8.4, ymin: -0.5, ymax: 5.4, grid: 1, axes: false,
                params: {
                  th: { min: 10, max: 70, step: 1, value: 35, label: r`$\theta$`, color: 'violet', format: (v) => `${v}°` },
                  L: { min: 2, max: 7.5, step: 0.1, value: 6, label: "tamaño", color: 'ink', format: (v) => v.toFixed(1) },
                },
                extra: ({ plot, p, s }) => {
                  const a = p.th * D, A = [0, 0], B = [p.L * Math.cos(a), 0], C = [p.L * Math.cos(a), p.L * Math.sin(a)];
                  return [
                    poly(plot, s, [A, B, C], { class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 2 }),
                    seg(plot, s, A, B, { stroke: 'var(--teal)', 'stroke-width': 5 }),
                    seg(plot, s, B, C, { stroke: 'var(--coral)', 'stroke-width': 5 }),
                    seg(plot, s, A, C, { stroke: 'var(--blue)', 'stroke-width': 5 }),
                    wedge(plot, s, B, A, C, 34, 'fl-violet', 0.4),
                    rightMark(plot, s, A, B, C),
                    label(plot, s, [B[0] / 2, 0], 'adjacent', 0, 22, { class: 'lbl fl-teal', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }),
                    label(plot, s, [B[0], C[1] / 2], 'opposite', 40, 4, { class: 'lbl fl-coral', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }),
                    label(plot, s, [C[0] / 2, C[1] / 2], 'hypotenuse', -44, -8, { class: 'lbl fl-blue', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }),
                  ];
                },
                readout: (p) => r`$\dfrac{\coral{\text{op}}}{\blue{\text{hip}}} = ${f3(Math.sin(p.th * D))} \quad \dfrac{\teal{\text{ady}}}{\blue{\text{hip}}} = ${f3(Math.cos(p.th * D))} \quad \dfrac{\coral{\text{op}}}{\teal{\text{ady}}} = ${f3(Math.tan(p.th * D))}$`,
              },
            },
            {
              type: 'mcq',
              title: "Grandes y pequeños",
              body: r`Dos triángulos rectángulos tienen ambos un ángulo de 30°. Uno es dos veces más grande que el otro.`,
              prompt: r`¿Cómo se comparan las proporciones $\dfrac{\text{lado opuesto al ángulo de 30°}}{\text{hipotenusa}}$?`,
              choices: [
                { t: "son iguales", ok: true },
                { t: "El triángulo más grande tiene una proporción mayor.", why: "Ambos lados se duplican, por lo que su proporción no cambia." },
                { t: "El triángulo más grande tiene una proporción más pequeña.", why: "Al escalar se multiplica cada lado por el mismo número, por lo que las proporciones permanecen iguales." },
              ],
              explain: r`Los triángulos son **similares** (los mismos ángulos), por lo que todos sus lados se escalan según el mismo factor. Las proporciones de los lados no cambian. Dependen **sólo del ángulo**. Ésa es la idea clave de la trigonometría.`,
            },
            {
              type: 'explain',
              title: 'SOH CAH TOA',
              body: r`Estas tres proporciones reciben nombres:
$$\sin\theta = \frac{\coral{\text{opuesto}}}{\blue{\text{hipotenusa}}}, \quad \cos\theta = \frac{\teal{\text{adyacente}}}{\blue{\text{hipotenusa}}}, \quad \tan\theta = \frac{\coral{\text{opuesto}}}{\teal{\text{adyacente}}}$$

Mucha gente los recuerda como **SOH CAH TOA**: **S**ine es **O**opuesto sobre **H**ypotenuse, y así sucesivamente. Tu calculadora conoce el valor de cada proporción para cada ángulo.`,
            },
            {
              type: 'numeric',
              title: "Encontrar un lado",
              prompt: r`Un triángulo rectángulo tiene una hipotenusa de 10 y un ángulo de 30°. ¿Cuánto mide el lado opuesto al ángulo de 30°? ($\sin 30° = 0.5$)`,
              answer: 5,
              wrong: [
                { v: 20, why: r`$\sin\theta = \text{op}/\text{hip}$, entonces $\text{op} = \text{hip} \times \sin\theta$. Multiplica, no dividas.` },
                { v: 8.66, tol: 0.01, why: r`Ese es el lado adyacente, $10\cos 30°$. El lado opuesto usa $\sin$.` },
              ],
              explain: r`$\text{op} = \text{hip} \times \sin 30° = 10 \times 0.5 = 5$.`,
            },
            {
              type: 'numeric',
              title: "Rampa para sillas de ruedas",
              widget: {
                kind: 'figure', h: 200, label: "Una rampa de 4 m de largo que se eleva a 5°", maxWidth: 520,
                draw: () => {
                  const A = [80, 160], B = [520, 160], T = [520, 160 - 440 * Math.tan((12 * Math.PI) / 180)];
                  return [Dw.poly([A, B, T], { fill: 'amber' }), Dw.rightAngle(B, A, T, 12), ...Dw.angle(A, B, T, { r: 70, text: '5°', color: 'coral', lr: 92 }),
                    Dw.sideLabel(A, T, '4 m', { off: 18, size: 15, color: 'ink' }), Dw.label(534, 140, "¿subir?", { size: 14, anchor: 'start' }), Dw.label(300, 190, "(ángulo dibujado mayor a 5° para que puedas verlo)", { size: 12, color: 'ink-3', weight: 600 })];
                },
              },
              prompt: r`Una rampa tiene 4 m de largo y se eleva en un ángulo de 5° con respecto al suelo. ¿A qué altura sube? ($\sin 5° \approx 0.0872$)`,
              unit: 'm',
              answer: 4 * Math.sin(5 * D),
              tol: 0.005,
              wrong: [{ v: 4 * Math.cos(5 * D), tol: 0.005, why: r`Esa es la distancia horizontal que cubre. La elevación es opuesta al ángulo, así que use $\sin$.` }],
              explain: r`La rampa es la hipotenusa y la subida es opuesta al ángulo de 5°: $4 \times \sin 5° \approx 4 \times 0.0872 \approx 0.35$ m.`,
            },
            {
              type: 'numeric',
              title: "¿Qué altura tiene el árbol?",
              body: r`Estás parado a 20 m de la base de un árbol. Mirando hacia arriba, su línea de visión forma un ángulo de 35° con el suelo. (Ignora tu propia altura).`,
              widget: {
                kind: 'figure', h: 250, label: "Mirando 35° hacia la copa de un árbol a 20 m de distancia", maxWidth: 480,
                draw: () => {
                  const g = 215, me = [110, g], base = [370, g], top = [370, g - 260 * 0.7];
                  return [...Dw.ground(60, 560, g), Dw.seg(base, [370, top[1] + 30], { color: 'amber', width: 8 }), Dw.circle([370, top[1] + 30], 34, { fill: 'teal', stroke: 'teal' }), Dw.circle(top, 5, { fill: 'ink', stroke: 'ink', soft: false }),
                    Dw.seg(me, top, { color: 'coral', width: 2.5, dash: '7 5' }), ...Dw.angle(me, base, top, { r: 60, text: '35°', color: 'coral', lr: 82 }), Dw.circle([me[0], me[1] - 8], 7, { fill: 'blue', stroke: 'blue', soft: false }),
                    Dw.label(240, g + 28, '20 m', { size: 15 }), Dw.label(414, (g + top[1]) / 2 + 30, "¿altura?", { size: 15, anchor: 'start' })];
                },
              },
              prompt: r`¿Qué altura tiene el árbol? ($\tan 35° \approx 0.700$)`,
              unit: 'm',
              answer: 20 * Math.tan(35 * D),
              tol: 0.05,
              wrong: [
                { v: 20 * Math.sin(35 * D), tol: 0.05, why: r`Los 20 m son el lado **adyacente**, no la hipotenusa. Opuesto y adyacente significa $\tan$.` },
                { v: 20 / Math.tan(35 * D), tol: 0.05, why: r`$\tan\theta = \text{op}/\text{ady}$, entonces $\text{op} = \text{ady} \times \tan\theta$.` },
              ],
              explain: r`$\text{altura} = 20 \times \tan 35° \approx 20 \times 0.700 = 14.0$m. Los topógrafos miden las alturas de esta manera sin escalar nada.`,
            },
            {
              type: 'explain',
              title: "Trabajando al revés",
              body: r`Si conoces dos lados, las funciones **inversas** te dan el ángulo:
$$\theta = \sin^{-1}\!\left(\frac{\text{op}}{\text{hip}}\right), \quad \theta = \cos^{-1}\!\left(\frac{\text{ady}}{\text{hip}}\right), \quad \theta = \tan^{-1}\!\left(\frac{\text{op}}{\text{ady}}\right)$$
Estos también se escriben arcsin, arccos y arctan.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Inclinación del techo",
              prompt: r`Un techo se eleva 3 m en una distancia horizontal de 4 m. ¿Qué ángulo forma con la horizontal? ($\tan^{-1} 0.75 \approx 36.87°$)`,
              unit: '°',
              answer: Math.atan(0.75) / D,
              tol: 0.1,
              wrong: [{ v: Math.atan(4 / 3) / D, tol: 0.1, why: r`Ese es el ángulo en la parte superior. Medido desde la horizontal, el lado opuesto es la elevación de 3 m: $\tan\theta = 3/4$.` }],
              explain: r`$\tan\theta = \frac{3}{4} = 0.75$, entonces $\theta = \tan^{-1}(0.75) \approx 36.9°$. (Este es un triángulo 3-4-5, por lo que el techo inclinado mide 5 m de largo).`,
            },
          ],
          recap: [
            "En un triángulo rectángulo, las proporciones de los lados dependen únicamente del ángulo.",
            r`$\sin = \text{op}/\text{hip}$, $\cos = \text{ady}/\text{hip}$, $\tan = \text{op}/\text{ady}$.`,
            r`Las funciones inversas ($\sin^{-1}$, etc.) convierten una relación en un ángulo.`,
          ],
        },
        {
          id: 'special-angles',
          title: "Ángulos especiales",
          summary: "Valores exactos de cuadrados y triángulos.",
          icon: 'sparkle',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Medio cuadrado",
              body: r`Corta un cuadrado de 1 × 1 a lo largo de su diagonal. Obtienes un triángulo rectángulo con dos ángulos de 45°.`,
              prompt: "¿Cuánto mide la diagonal (la hipotenusa)? Da un decimal.",
              answer: Math.SQRT2,
              tol: 0.01,
              wrong: [{ v: 2, why: r`Utiliza Pitágoras: $\sqrt{1^2 + 1^2}$, no $1 + 1$.` }],
              explain: r`$\sqrt{1^2 + 1^2} = \sqrt2 \approx 1.414$. Entonces $\sin 45° = \cos 45° = \frac{1}{\sqrt2} = \frac{\sqrt2}{2} \approx 0.707$ y $\tan 45° = 1$.`,
            },
            {
              type: 'explain',
              title: "Medio triángulo equilátero",
              body: r`Un triángulo equilátero con lados de 2 tiene todos los ángulos iguales a 60°. Córtalo por la mitad por la mitad y obtendrás un triángulo rectángulo con ángulos de 30°, 60° y 90°, y lados $1$, $\sqrt3$, $2$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -0.3, ymax: 2, grid: false, axes: false,
                extra: ({ plot, s }) => {
                  const A = [-1, 0], B = [1, 0], C = [0, Math.sqrt(3)], M = [0, 0];
                  return [
                    poly(plot, s, [A, M, C], { class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    poly(plot, s, [M, B, C], { class: 'fl-blue-soft', stroke: 'var(--ink)', 'stroke-width': 3 }),
                    rightMark(plot, s, B, M, C),
                    wedge(plot, s, C, B, M, 36, 'fl-coral', 0.4), wedge(plot, s, M, C, B, 46, 'fl-teal', 0.4),
                    label(plot, s, [0.5, 0], '1', 0, 22), label(plot, s, [0.5, Math.sqrt(3) / 2], '2', 18, -2), label(plot, s, [0, Math.sqrt(3) / 2], '√3', -18, 4),
                    label(plot, s, [1, 0], '60°', -40, -8, { class: 'lbl fl-coral', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }),
                    label(plot, s, [0, Math.sqrt(3)], '30°', 14, 58, { class: 'lbl fl-teal', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }),
                  ];
                },
              },
              after: r`El lado corto es la mitad de la hipotenusa, entonces $\sin 30° = \tfrac12$. Según Pitágoras, el lado largo es $\sqrt{2^2 - 1^2} = \sqrt3$.`,
            },
            {
              type: 'mcq',
              title: "Léelo",
              prompt: r`Usando el triángulo 30-60-90, ¿qué es $\sin 60°$?`,
              cols: 2,
              choices: [
                { t: r`$\dfrac{\sqrt3}{2}$`, ok: true },
                { t: r`$\dfrac12$`, why: r`Ese es $\sin 30°$. Para 60°, el lado opuesto es el largo, $\sqrt3$.` },
                { t: r`$\dfrac{\sqrt2}{2}$`, why: "Ese es el valor de 45°." },
                { t: r`$\sqrt3$`, why: r`Ese es $\tan 60° = \sqrt3/1$. El seno se divide por la hipotenusa, 2.` },
              ],
              explain: r`Opuesto al ángulo de 60° está $\sqrt3$ y la hipotenusa es 2: $\sin 60° = \frac{\sqrt3}{2} \approx 0.866$. Observa que $\sin 60° = \cos 30°$: los dos ángulos comparten el mismo triángulo.`,
            },
            {
              type: 'explain',
              title: "La identidad pitagórica",
              body: r`Para cualquier ángulo en un triángulo rectángulo con hipotenusa 1, los catetos son $\cos\theta$ y $\sin\theta$. Pitágoras dice entonces:
$$\sin^2\theta + \cos^2\theta = 1$$
(Aquí $\sin^2\theta$ significa $(\sin\theta)^2$.) Comprueba con 30°: $\left(\tfrac12\right)^2 + \left(\tfrac{\sqrt3}{2}\right)^2 = \tfrac14 + \tfrac34 = 1$. ✓`,
            },
            {
              type: 'numeric',
              title: "Usa la identidad",
              prompt: r`Para un ángulo agudo, $\sin\theta = 0.6$. ¿Qué es $\cos\theta$?`,
              answer: 0.8,
              wrong: [
                { v: 0.4, why: r`$\sin^2 + \cos^2 = 1$ usa **cuadrados**: $\cos^2\theta = 1 - 0.36$.` },
                { v: 0.64, tol: 0.001, why: r`Ese es $\cos^2\theta$. Saca la raíz cuadrada.` },
              ],
              explain: r`$\cos^2\theta = 1 - 0.6^2 = 0.64$, entonces $\cos\theta = 0.8$. (Es un triángulo 3-4-5 disfrazado: 0,6 y 0,8 son $\tfrac35$ y $\tfrac45$).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Altura equilátera",
              widget: {
                kind: 'figure', h: 258, label: "Triángulo equilátero de lados 6 y su altura.", maxWidth: 420,
                draw: () => {
                  const k = 32, A = [300 - 3 * k, 215], B = [300 + 3 * k, 215], T = [300, 215 - 3 * Math.sqrt(3) * k];
                  return [Dw.poly([A, B, T], { fill: 'blue' }), Dw.seg(T, [300, 215], { color: 'coral', dash: '7 5' }), Dw.rightAngle([300, 215], T, B, 11),
                    Dw.sideLabel(A, T, '6', { off: -18, size: 16, color: 'ink' }), Dw.sideLabel(T, B, '6', { off: -18, size: 16, color: 'ink' }), Dw.sideLabel(A, B, '6', { off: -20, size: 16, color: 'ink' }), Dw.label(306, 172, 'h = ?', { size: 14, anchor: 'start', color: 'coral' })];
                },
              },
              prompt: "¿Cuál es la altura de un triángulo equilátero de lados 6? Da un decimal.",
              answer: 3 * Math.sqrt(3),
              tol: 0.01,
              wrong: [
                { v: 6, why: "La altura es más corta que los lados inclinados." },
                { v: 3, why: "Esa es la mitad de la base. La altura es el cateto largo del triángulo 30-60-90." },
              ],
              explain: r`La mitad es un triángulo 30-60-90 con hipotenusa 6, por lo que cada lado es 3 veces más grande que en el triángulo $1, \sqrt3, 2$. La altura es $3\sqrt3 \approx 5.196$.`,
            },
          ],
          recap: [
            r`45-45-90: lados $1, 1, \sqrt2$, entonces $\sin 45° = \cos 45° = \tfrac{\sqrt2}{2}$.`,
            r`30-60-90: lados $1, \sqrt3, 2$, entonces $\sin 30° = \tfrac12$ y $\sin 60° = \tfrac{\sqrt3}{2}$.`,
            r`$\sin^2\theta + \cos^2\theta = 1$ es Pitágoras disfrazado.`,
          ],
        },
      ],
    },
    {
      title: "El círculo unitario",
      summary: "Ángulos de cualquier tamaño, medidos en radianes.",
      lessons: [
        {
          id: 'unit-circle',
          title: "Alrededor del círculo",
          summary: "Seno y coseno para cada ángulo.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un punto en un círculo",
              body: r`Aquí hay un círculo de radio 1, centrado en el origen. Arrastra el punto a su alrededor. Los catetos del triángulo son $\teal{\cos\theta}$ (horizontal) y $\coral{\sin\theta}$ (vertical), porque la hipotenusa es 1.`,
              widget: unitCircle({ value: 40 }),
              after: "Sigue arrastrando más allá de los 90°. El triángulo se voltea hacia el otro lado y los catetos pueden volverse negativos.",
            },
            {
              type: 'explain',
              title: "Una definición más grande",
              body: r`Para **cualquier** ángulo $\theta$ (medido en sentido antihorario desde el eje positivo $x$), tome el punto en el círculo unitario en ese ángulo. Entonces:
$$\cos\theta = x\text{como coordenada}, \qquad \sin\theta = y\text{como coordenada}$$
Para ángulos entre 0° y 90°, esto concuerda con las definiciones de triángulo. Más allá de eso, extiende el seno y el coseno a ángulos que ningún triángulo podría contener, incluidos los negativos y los ángulos de más de 360°.`,
            },
            { /*anim:trig*/
              type: 'explain',
              kicker: "Explora",
              title: "Donde vive la tangente",
              body: r`En el círculo unitario, $\coral{\sin\theta}$ es la altura y $\blue{\cos\theta}$ es el recorrido. La tangente también tiene una imagen. Dibuja la línea que toca el círculo en $(1, 0)$ y extiende el radio hasta que llegue a esa línea: la altura {violet: donde toca} es $\tan\theta$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 2.3, ymin: -2.3, ymax: 2.3, grid: false, axes: false, maxWidth: 420, clipExtra: true,
                animate: { param: 't', speed: 0.35, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const th = p.t, c = Math.cos(th), sn = Math.sin(th), tn = sn / c, els = [];
                  const L = (x1, y1, x2, y2, o) => s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), 'stroke-linecap': 'round', ...o });
                  els.push(L(-1.6, 0, 2.3, 0, { stroke: 'var(--axis)', 'stroke-width': 1.2 }), L(0, -2.3, 0, 2.3, { stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  els.push(L(1, -2.3, 1, 2.3, { stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  // the radius, extended through the circle to the tangent line
                  if (Math.abs(c) > 0.02) els.push(L(0, 0, 1, tn, { stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  if (Math.abs(c) > 0.02) els.push(L(1, 0, 1, tn, { stroke: 'var(--violet)', 'stroke-width': 5 }));
                  els.push(L(0, 0, c, sn, { stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  els.push(L(c, 0, c, sn, { stroke: 'var(--coral)', 'stroke-width': 4 }), L(0, 0, c, 0, { stroke: 'var(--blue)', 'stroke-width': 4 }));
                  els.push(s('circle', { cx: plot.X(c), cy: plot.Y(sn), r: 6, class: 'fl-ink' }));
                  if (Math.abs(c) > 0.02 && Math.abs(tn) < 2.3) els.push(s('circle', { cx: plot.X(1), cy: plot.Y(tn), r: 6, class: 'fl-violet' }));
                  return els;
                },
                readout: (p) => { const th = p.t, c = Math.cos(th), tn = Math.tan(th), deg = (th * 180) / Math.PI; return r`$\theta = ${fix(deg, 0)}°$: $\;\coral{\sin\theta = ${fix(Math.sin(th), 2)}}$, $\;\blue{\cos\theta = ${fix(c, 2)}}$, $\;\violet{\tan\theta = ${Math.abs(c) < 0.02 ? '\\text{undefined}' : fix(tn, 2)}}$`; },
              },
              after: r`El radio extendido y la recta tangente forman un triángulo similar al pequeño dentro del círculo, por lo que la altura donde se encuentran es $\frac{\sin\theta}{\cos\theta} = \tan\theta$. De ahí viene el nombre: es una longitud a lo largo de una línea **tangente** (del latín *tangere*, tocar). Cuando $\theta$ se acerca a $90°$, el radio se vuelve paralelo a la línea tangente y nunca la encuentra: $\tan\theta$ se dispara hacia el infinito y $\tan 90°$ no está definido.`,
            },
            {
              type: 'mcq',
              title: "Señales",
              prompt: r`¿Cuál es el signo de $\cos 150°$?`,
              cols: 2,
              choices: [
                { t: "Negativo", ok: true },
                { t: "Positivo", why: "A 150° el punto está a la izquierda del eje y, por lo que su coordenada x es negativa." },
                { t: "Cero", why: "El coseno es cero sólo en 90° y 270°." },
              ],
              explain: r`150° está en el cuarto superior izquierdo, donde $x < 0$ y $y > 0$. Entonces $\cos 150° < 0$ mientras que $\sin 150° > 0$. De hecho $\cos 150° = -\frac{\sqrt3}{2}$.`,
            },
            {
              type: 'numeric',
              title: "Media vuelta",
              prompt: r`¿Qué es $\cos 180°$?`,
              answer: -1,
              wrong: [
                { v: 0, why: r`A 180° el punto está en $(-1, 0)$. El coseno es su coordenada $x$.` },
                { v: 1, why: r`A 180°, el punto está en el lado **izquierdo** del círculo.` },
              ],
              explain: r`A 180° el punto está en $(-1, 0)$, por lo tanto $\cos 180° = -1$ y $\sin 180° = 0$.`,
            },
            {
              type: 'mcq',
              title: "Misma altura",
              prompt: r`¿Qué ángulo tiene el mismo seno que 30°?`,
              cols: 2,
              choices: [
                { t: '150°', ok: true },
                { t: '60°', why: r`$\sin 60° = \frac{\sqrt3}{2}$. Quizás estés pensando en $\cos 60° = \sin 30°$.` },
                { t: '210°', why: "A 210° el punto está debajo del eje x, por lo que su seno es negativo." },
                { t: '330°', why: "A 330° el punto está debajo del eje x, por lo que su seno es negativo." },
              ],
              explain: r`150° es la imagen especular de 30° a través del eje $y$: misma altura, frente a $x$. En general $\sin(180° - \theta) = \sin\theta$.`,
            },
            {
              type: 'interactive',
              title: "Encuentra el ángulo",
              body: r`Arrastra el punto al ángulo donde $\sin\theta = -\tfrac12$ **y** $\cos\theta$ es positivo.`,
              widget: unitCircle({
                value: 40,
                goal: (p) => Math.round(p.t) === 330,
                hint: "Seno negativo significa debajo del eje x. Coseno positivo significa a la derecha del eje y.",
                solution: { t: 330 },
              }),
              explain: r`Debajo del eje y a la derecha significa el cuarto inferior derecho. El ángulo de referencia es 30° (porque $\sin 30° = \tfrac12$), medido hacia abajo desde el eje $x$: $360° - 30° = 330°$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Más de una vuelta completa",
              prompt: r`¿Qué es $\sin 390°$?`,
              answer: 0.5,
              wrong: [
                { v: -0.5, why: r`$390° = 360° + 30°$: una vuelta completa, más 30°, que está por encima del eje.` },
                { v: 0, why: r`390° no está en un eje. Es una vuelta completa más 30°.` },
              ],
              explain: r`390° es un giro completo (360°) más 30°, que aterriza en el mismo punto que 30°. Entonces $\sin 390° = \sin 30° = 0.5$. El seno y el coseno se repiten cada 360°.`,
            },
          ],
          recap: [
            r`En el círculo unitario, el punto en el ángulo $\theta$ es $(\cos\theta, \sin\theta)$.`,
            "Los signos dependen del cuarto (cuadrante): el coseno es negativo a la izquierda, el seno es negativo abajo.",
            r`$\sin(180° - \theta) = \sin\theta$, y ambas funciones se repiten cada 360°.`,
          ],
        },
        {
          id: 'radians',
          title: "Radianes",
          summary: "Medir ángulos con el radio.",
          icon: 'pencil',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "¿Cuántos radios?",
              prompt: "¿Cuántas longitudes de radio caben alrededor del borde de un círculo? Da un decimal.",
              answer: 2 * Math.PI,
              tol: 0.02,
              wrong: [
                { v: Math.PI, tol: 0.02, why: r`Los diámetros $\pi$ encajan alrededor del círculo. Un radio es la mitad de un diámetro, por lo que caben el doble de radios.` },
                { v: 6, why: "Un poco más de 6." },
              ],
              hint: r`Un círculo de radio $r$ tiene circunferencia $2\pi r$. ¿Cuántas longitudes de $r$ es esa?`,
              explain: r`La circunferencia es $2\pi r$, por lo que exactamente las longitudes de radio $2\pi \approx 6.283$ encajan alrededor del borde.`,
            },
            {
              type: 'explain',
              title: "El radian",
              body: r`Un **radián** es el ángulo que forma un arco de exactamente un radio de largo. Dado que los radios $2\pi$ encajan alrededor del círculo:
$$2\pi \text{ radianes} = 360°, \qquad 1 \text{ radián} \approx 57.3°$$`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.3, ymax: 1.3, grid: false, axes: false,
                params: { a: { min: 0.1, max: 6.28, step: 0.01, value: 1, label: r`$\theta$`, color: 'violet', format: (v) => `${v.toFixed(2)} rad` } },
                extra: ({ plot, p, s }) => {
                  const R = plot.X(1) - plot.X(0);
                  const large = p.a > Math.PI ? 1 : 0;
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(1)} ${plot.Y(0)} A${R} ${R} 0 ${large} 0 ${plot.X(Math.cos(p.a))} ${plot.Y(Math.sin(p.a))} Z`, class: 'fl-violet', opacity: 0.18 }),
                    s('path', { d: `M${plot.X(1)} ${plot.Y(0)} A${R} ${R} 0 ${large} 0 ${plot.X(Math.cos(p.a))} ${plot.Y(Math.sin(p.a))}`, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 5 }),
                    seg(plot, s, [0, 0], [1, 0], { stroke: 'var(--blue)', 'stroke-width': 3 }),
                    seg(plot, s, [0, 0], [Math.cos(p.a), Math.sin(p.a)], { stroke: 'var(--blue)', 'stroke-width': 3 }),
                    label(plot, s, [0.5, 0], 'r', 0, 18, { class: 'lbl fl-blue' }),
                  ];
                },
                readout: (p) => r`arco $= ${p.a.toFixed(2)}$ radios $\quad \theta = ${p.a.toFixed(2)}$ rad $= ${(p.a / D).toFixed(1)}°$`,
              },
            },
            {
              type: 'numeric',
              title: "Convertir a radianes",
              prompt: r`90° es ¿cuántas veces $\pi$ radianes?`,
              lhs: r`$90° =$`,
              unit: r`Radiación $\times\,\pi$`,
              answer: 0.5,
              wrong: [
                { v: 2, why: r`Un giro completo (360°) es $2\pi$. Un cuarto de vuelta es un cuarto de eso.` },
                { v: 90, why: r`Dividir por 180°: $90/180 = \tfrac12$.` },
              ],
              explain: r`$180° = \pi$ rad, entonces $90° = \frac{\pi}{2}$ rad.`,
            },
            {
              type: 'numeric',
              title: "Convertir a grados",
              prompt: r`¿Cuántos grados son radianes $\frac{\pi}{3}$?`,
              unit: '°',
              answer: 60,
              wrong: [{ v: 1.047, tol: 0.01, why: r`Ese es el valor en radianes como decimal. Utilice $\pi \text{ rad} = 180°$: $180°/3$.` }],
              explain: r`$\pi$ rad $= 180°$, entonces $\frac{\pi}{3} = \frac{180°}{3} = 60°$.`,
            },
            {
              type: 'numeric',
              title: "Longitud del arco",
              body: r`Con radianes, la longitud del arco es simplemente $s = r\theta$.`,
              prompt: "Un círculo tiene radio 5. ¿Cuánto mide el arco para un ángulo de 2 radianes?",
              answer: 10,
              wrong: [{ v: 2.5, why: r`Multiplicar: $s = r\theta = 5 \times 2$.` }],
              explain: r`$s = r\theta = 5 \times 2 = 10$. Son 2 longitudes de radio de arco, que es la definición de 2 radianes.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué molestarse?",
              prompt: "¿Por qué los matemáticos y físicos prefieren radianes a grados?",
              choices: [
                { t: "Fórmulas como s = rθ y sin θ ≈ θ para ángulos pequeños se vuelven simples", ok: true },
                { t: "Los radianes son más precisos", why: "Ambas unidades son igualmente precisas. Simplemente miden lo mismo de manera diferente." },
                { t: "Los grados no pueden describir ángulos superiores a 360°", why: "Los grados funcionan bien para cualquier ángulo. La ventaja de los radianes es que simplifican las fórmulas." },
              ],
              explain: r`360 es una elección histórica, probablemente de la astronomía babilónica. Los radianes provienen del círculo mismo, por lo que las fórmulas no necesitan factores de conversión: $s = r\theta$, $v = r\omega$ y para ángulos pequeños $\sin\theta \approx \theta$. En cálculo, la derivada de $\sin x$ es exactamente $\cos x$, pero sólo cuando $x$ está en radianes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Rueda giratoria",
              prompt: "Una rueda de 0,3 m de radio gira a 10 radianes por segundo. ¿A qué velocidad se mueve un punto sobre su borde?",
              unit: 'm/s',
              answer: 3,
              wrong: [{ v: 33.3, tol: 0.1, why: r`Multiplica, no dividas: $v = r\omega$.` }],
              explain: r`Cada segundo la rueda gira 10 rad, por lo que un punto de la llanta recorre un arco de $s = r\theta = 0.3 \times 10 = 3$ m. Su velocidad es de 3 m/s. Este es $v = r\omega$.`,
            },
          ],
          recap: [
            r`1 radian: la longitud del arco es igual al radio. $2\pi$ rad $= 360°$ y $\pi$ rad $= 180°$.`,
            r`Longitud del arco $s = r\theta$ y velocidad en un círculo $v = r\omega$ (con $\theta$ en radianes).`,
            "Los radianes simplifican las fórmulas del cálculo y la física.",
          ],
        },
      ],
    },
    {
      title: "Ondas y Triángulos",
      summary: "Desenrollando el círculo y más allá de los ángulos rectos.",
      lessons: [
        {
          id: 'sine-waves',
          title: "Ondas sinusoidales",
          summary: "Los círculos se convierten en olas",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Desenrolla el círculo",
              body: r`Arrastra el punto alrededor del círculo. A la derecha está representada la altura $\sin\theta$ respecto del ángulo. Al dar una vuelta al círculo se traza una **ola** completa.`,
              widget: unitCircle({ wave: true, value: 120, step: 1 }),
            },
            {
              type: 'mcq',
              title: "¿Cuándo se repite?",
              prompt: r`¿A partir de qué ángulo comienza a repetirse la gráfica de $y = \sin x$?`,
              cols: 2,
              choices: [
                { t: r`$2\pi$ (360°)`, ok: true },
                { t: r`$\pi$ (180°)`, why: r`En $\pi$ la onda ha vuelto a cero, pero se dirige **hacia abajo**. Está sólo a la mitad.` },
                { t: r`$\pi/2$ (90°)`, why: "Ahí es donde alcanza su punto máximo, a una cuarta parte del recorrido." },
              ],
              explain: r`Un viaje alrededor del círculo es $2\pi$. Después de eso, el punto vuelve a recorrer el mismo camino, por lo que la onda se repite. Esta duración de repetición es el **punto**.`,
            },
            {
              type: 'explain',
              title: "Estiramiento de olas",
              body: r`En $y = \blue{A}\sin(\violet{B}x)$:
- $\blue{A}$ es la **amplitud**: la altura de los picos.
- $\violet{B}$ aprieta la ola hacia un lado. El período se convierte en $\dfrac{2\pi}{B}$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * Math.PI, ymin: -3.2, ymax: 3.2, grid: Math.PI / 2, gridY: 1, height: 300,
                axes: { xlabel: 'x', ylabel: 'y', xfmt: (v) => ({ 0: '0', 1: 'π/2', 2: 'π', 3: '3π/2', 4: '2π' })[Math.round(v / (Math.PI / 2))] || '' },
                params: { A: { min: 0.5, max: 3, step: 0.5, value: 1, label: '$A$', color: 'blue' }, B: { min: 0.5, max: 4, step: 0.5, value: 1, label: '$B$', color: 'violet' } },
                curves: [{ f: (x, p) => p.A * Math.sin(p.B * x), color: 'blue' }],
                readout: (p) => r`$y = ${fix(p.A, 1)}\sin(${fix(p.B, 1)}x)$, $\quad$ período $= \frac{2\pi}{${fix(p.B, 1)}} = ${fix(2 / p.B, 2)}\pi$`,
              },
            },
            {
              type: 'interactive',
              title: "Combina la ola",
              body: r`Ajusta $A$ y $B$ para que la onda azul quede sobre la discontinua.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * Math.PI, ymin: -3.2, ymax: 3.2, grid: Math.PI / 2, gridY: 1, height: 300,
                axes: { xlabel: 'x', ylabel: 'y', xfmt: (v) => ({ 0: '0', 1: 'π/2', 2: 'π', 3: '3π/2', 4: '2π' })[Math.round(v / (Math.PI / 2))] || '' },
                params: { A: { min: 0.5, max: 3, step: 0.5, value: 1, label: '$A$', color: 'blue' }, B: { min: 0.5, max: 4, step: 0.5, value: 1, label: '$B$', color: 'violet' } },
                curves: [{ f: (x) => 1.5 * Math.sin(2 * x), color: 'ink', dash: true, width: 3 }, { f: (x, p) => p.A * Math.sin(p.B * x), color: 'blue' }],
                goal: (p) => p.A === 1.5 && p.B === 2,
                hint: "Lea la altura del pico de A. Cuenta cuántas ondas completas caben en 2π de B.",
                solution: { A: 1.5, B: 2 },
              },
              explain: r`Los picos alcanzan 1,5, por lo que $A = 1.5$. En $2\pi$ caben dos ondas completas, por lo que el período es $\pi$ y $B = \frac{2\pi}{\pi} = 2$. La ola es $y = 1.5\sin(2x)$.`,
            },
            {
              type: 'numeric',
              title: "Periodo",
              prompt: r`¿Cuál es el período de $y = \sin(4x)$, como múltiplo de $\pi$?`,
              unit: r`$\times\,\pi$`,
              answer: 0.5,
              wrong: [
                { v: 8, why: r`El periodo es $2\pi / B$: divide por 4, no multipliques.` },
                { v: 4, why: r`$B = 4$ aprieta la onda, lo que hace que el período sea *más corto*: $2\pi/4$.` },
              ],
              explain: r`Periodo $= \frac{2\pi}{4} = \frac{\pi}{2}$. En cada $2\pi$ caben cuatro ondas completas.`,
            },
            {
              type: 'explain',
              title: "Olas por todas partes",
              body: r`Todo lo que gira y gira, o va y viene, forma una onda sinusoidal: un péndulo oscilante, una cuerda de guitarra que vibra, el sonido, la luz, las mareas y la corriente alterna en las paredes (que cambia de dirección 50 o 60 veces por segundo, según el país).

La **frecuencia** $f$ es el número de ciclos que ocurren por segundo, medido en hercios (Hz). Es 1 dividido por el período: $f = 1/T$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Rueda de la fortuna",
              body: r`Una noria tiene un radio de 10 m y su centro está a 12 m del suelo. Gira una vez cada 120 s. Usted aborda en la parte inferior, por lo que su altura después de $t$ segundos es
$$h(t) = 12 - 10\cos\!\left(\frac{2\pi t}{120}\right)$$`,
              prompt: "¿A qué altura estás después de 30 segundos?",
              unit: 'm',
              answer: 12,
              wrong: [
                { v: 2, why: r`Esa es la altura en $t = 0$, cuando abordas desde abajo.` },
                { v: 22, why: "Esa es la cima, que se alcanza a los 60 s." },
              ],
              explain: r`En $t = 30$: $\frac{2\pi \cdot 30}{120} = \frac{\pi}{2}$ y $\cos\frac{\pi}{2} = 0$. Entonces $h = 12$ m. Estás a un cuarto del camino, al nivel del centro.`,
            },
          ],
          recap: [
            r`$y = \sin x$ es la altura de un punto que rodea el círculo unitario, con período $2\pi$.`,
            r`$y = A\sin(Bx)$ tiene amplitud $A$ y período $2\pi/B$.`,
            "La frecuencia es 1 ÷ período, medida en hercios. Todo lo que se repite puede describirse mediante ondas sinusoidales.",
          ],
        },
        {
          id: 'law-of-cosines',
          title: "Ley de los cosenos",
          summary: "Pitágoras para cada triángulo",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Cerrar la bisagra",
              body: r`Dos palos de longitud 3 y 4 están articulados entre sí. A 90° los extremos están separados por 5.`,
              prompt: "Si cierras la bisagra en un ángulo menor a 90°, la distancia entre los extremos se vuelve...",
              cols: 2,
              choices: [
                { t: "Menos de 5", ok: true },
                { t: "Más de 5", why: "Al cerrar la bisagra se acercan los extremos libres." },
                { t: "Todavía 5", why: "La distancia cambia a medida que cambia el ángulo. Pruébelo en la siguiente pantalla." },
              ],
              explain: "Cerrar el ángulo junta los extremos y abrirlo los separa. Entonces el tercer lado depende del ángulo entre los otros dos.",
            },
            {
              type: 'explain',
              title: "Mira el tercer lado",
              body: r`Los lados $a = 3$ y $b = 4$ se encuentran en el ángulo $C$. Cambia $C$ y compare $c$ con el $\sqrt{a^2 + b^2} = 5$ de Pitágoras.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.5, xmax: 4.6, ymin: -0.6, ymax: 4.2, grid: 1, axes: false,
                params: { C: { min: 10, max: 170, step: 1, value: 90, label: '$C$', color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const O = [0, 0], A = [4, 0], B = [3 * Math.cos(p.C * D), 3 * Math.sin(p.C * D)];
                  return [
                    poly(plot, s, [O, A, B], { class: 'fl-surface' }),
                    seg(plot, s, O, A, { stroke: 'var(--coral)', 'stroke-width': 5 }),
                    seg(plot, s, O, B, { stroke: 'var(--blue)', 'stroke-width': 5 }),
                    seg(plot, s, A, B, { stroke: 'var(--teal)', 'stroke-width': 5 }),
                    wedge(plot, s, A, O, B, 30, 'fl-violet', 0.4),
                    label(plot, s, [2, 0], 'b = 4', 0, 22, { class: 'lbl fl-coral' }),
                    label(plot, s, [B[0] / 2, B[1] / 2], 'a = 3', -30, 0, { class: 'lbl fl-blue' }),
                    label(plot, s, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], 'c', 14, -8, { class: 'lbl fl-teal' }),
                  ];
                },
                readout: (p) => r`$c = ${f3(Math.sqrt(25 - 24 * Math.cos(p.C * D)))}$`,
              },
            },
            {
              type: 'explain',
              title: "La ley de los cosenos",
              body: r`Para cualquier triángulo con lados $a$, $b$ y el ángulo $C$ entre ellos, el tercer lado $c$ satisface
$$c^2 = a^2 + b^2 - 2ab\cos C$$

Cuando $C = 90°$, $\cos C = 0$ y se convierte en Pitágoras. Para ángulos inferiores a 90°, $\cos C > 0$, por lo que $c$ es más corto. Para ángulos superiores a 90°, $\cos C < 0$, por lo que $c$ es más largo. Es un término de corrección que mide qué tan lejos está el ángulo de 90°.`,
            },
            {
              type: 'numeric',
              title: "A 60°",
              prompt: r`Los lados 3 y 4 se encuentran en un ángulo de 60°. ¿Cuánto mide el tercer lado? Da un decimal. ($\cos 60° = 0.5$)`,
              answer: Math.sqrt(13),
              tol: 0.01,
              wrong: [
                { v: 5, why: "Ese es el caso de 90°. A 60° el tercer lado es más corto." },
                { v: 13, why: r`Ese es $c^2$. Saca la raíz cuadrada.` },
                { v: Math.sqrt(37), tol: 0.01, why: r`La fórmula *resta* $2ab\cos C$: $9 + 16 - 12$.` },
              ],
              explain: r`$c^2 = 9 + 16 - 2(3)(4)(0.5) = 25 - 12 = 13$, entonces $c = \sqrt{13} \approx 3.61$.`,
            },
            {
              type: 'numeric',
              title: "A 120°",
              prompt: r`Ahora el ángulo es de 120°. ¿Cuánto mide el tercer lado? ($\cos 120° = -0.5$)`,
              answer: Math.sqrt(37),
              tol: 0.01,
              wrong: [{ v: Math.sqrt(13), tol: 0.01, why: r`$\cos 120°$ es **negativo**, por lo que $-2ab\cos C$ suma 12.` }],
              explain: r`$c^2 = 25 - 24(-0.5) = 25 + 12 = 37$, entonces $c = \sqrt{37} \approx 6.08$.`,
            },
            {
              type: 'mcq',
              title: "A toda máquina",
              prompt: "Con lados 3 y 4, ¿en qué ángulo C el tercer lado es igual a 7?",
              cols: 2,
              choices: [
                { t: '180°', ok: true },
                { t: '90°', why: "A 90° el tercer lado es 5." },
                { t: '120°', why: r`A 120° es $\sqrt{37} \approx 6.08$, que aún no es 7.` },
                { t: "Ningún ángulo da 7", why: r`Es posible, pero sólo en el caso extremo de que el "triángulo" quede plano.` },
              ],
              explain: r`En $C = 180°$ los lados apuntan en direcciones opuestas y se alinean en línea recta: $c = 3 + 4 = 7$. La fórmula concuerda: $\cos 180° = -1$, entonces $c^2 = 25 + 24 = 49$. Un triángulo real siempre necesita $c < a + b$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Encuentra un ángulo",
              prompt: "Un triángulo tiene lados 5, 7 y 8. ¿Cuál es el ángulo opuesto al lado de longitud 7?",
              unit: '°',
              answer: 60,
              wrong: [{ v: 120, why: r`Cuidado con el cartel: $\cos C = \frac{25 + 64 - 49}{80} = +0.5$.` }],
              hint: r`Reorganizar: $\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}$, con $c = 7$.`,
              explain: r`$\cos C = \frac{5^2 + 8^2 - 7^2}{2 \cdot 5 \cdot 8} = \frac{25 + 64 - 49}{80} = \frac{40}{80} = 0.5$, entonces $C = 60°$.`,
            },
          ],
          recap: [
            r`Ley de los cosenos: $c^2 = a^2 + b^2 - 2ab\cos C$.`,
            "En C = 90° se convierte en Pitágoras. Los ángulos más pequeños dan lados más cortos, los ángulos más grandes dan lados más largos.",
            r`Reorganizado, encuentra cualquier ángulo desde tres lados: $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$.`,
          ],
        },
      ],
    },
    {
      title: "Triángulos en el mundo",
      summary: "Ley de senos, áreas, alturas y rumbos.",
      lessons: [
        {
          id: 'law-of-sines',
          title: "Ley de los senos",
          summary: "Lados en proporción a los senos.",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "El ángulo más grande",
              prompt: r`Un triángulo tiene lados 5, 7 y 10. ¿Cuál ángulo es el más grande?`,
              choices: [
                { t: "El ángulo opuesto al lado de longitud 10", ok: true },
                { t: "El ángulo opuesto al lado de longitud 5", why: "Ese es el más pequeño. Los lados más largos se encuentran opuestos a ángulos más grandes." },
                { t: "son todos iguales", why: "Sólo un triángulo equilátero tiene ángulos iguales." },
              ],
              hint: "Imagínese dos lados unidos por una bisagra. Cuanto más abras el ángulo entre ellos, más largo debe ser el lado opuesto.",
              explain: r`En cualquier triángulo, el lado más largo mira hacia el ángulo más grande y el lado más corto mira hacia el ángulo más pequeño. La ley de los senos lo hace preciso.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Lados y senos",
              body: r`Arrastra la esquina $C$. Para cada lado, divide su longitud por el seno del ángulo **opuesto**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.2, xmax: 8.2, ymin: -1, ymax: 5.4, grid: 1, axes: false, maxWidth: 560,
                params: { cx: { min: -1.5, max: 7.5, step: 0.05, value: 2, slider: false }, cy: { min: 0.8, max: 4.8, step: 0.05, value: 3.5, slider: false } },
                points: [{ x: (p) => p.cx, y: (p) => p.cy, drag: { x: 'cx', y: 'cy' }, color: 'violet', r: 8 }],
                extra: ({ plot, p, s }) => {
                  const t = triABC(p);
                  const y0 = (p.cx ** 2 + p.cy ** 2 - 6 * p.cx) / (2 * p.cy);
                  const R = Math.hypot(3, y0);
                  return [
                    s('circle', { cx: plot.X(3), cy: plot.Y(y0), r: plot.X(R) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    poly(plot, s, [t.A, t.B, t.C], { class: 'fl-surface' }),
                    seg(plot, s, t.B, t.C, { stroke: 'var(--coral)', 'stroke-width': 5 }),
                    seg(plot, s, t.A, t.C, { stroke: 'var(--blue)', 'stroke-width': 5 }),
                    seg(plot, s, t.A, t.B, { stroke: 'var(--teal)', 'stroke-width': 5 }),
                    label(plot, s, t.A, 'A', -14, 18),
                    label(plot, s, t.B, 'B', 14, 18),
                    label(plot, s, t.C, 'C', 0, -16),
                    label(plot, s, [(t.B[0] + t.C[0]) / 2, (t.B[1] + t.C[1]) / 2], 'a', 16, -4, { class: 'lbl fl-coral' }),
                    label(plot, s, [t.C[0] / 2, t.C[1] / 2], 'b', -16, -4, { class: 'lbl fl-blue' }),
                    label(plot, s, [3, 0], 'c', 0, 22, { class: 'lbl fl-teal' }),
                  ];
                },
                readout: (p) => {
                  const t = triABC(p);
                  const q = (x, A) => (x / Math.sin(A * D)).toFixed(2);
                  return r`$\coral{\dfrac{a}{\sin A}} = ${q(t.a, t.aA)}, \quad \blue{\dfrac{b}{\sin B}} = ${q(t.b, t.aB)}, \quad \teal{\dfrac{c}{\sin C}} = ${q(t.c, t.aC)}$`;
                },
              },
              after: r`Las tres proporciones son siempre iguales, sin importar cómo las arrastres. También son iguales al **diámetro** del círculo discontinuo que pasa por las tres esquinas (el círculo circunstante).`,
            },
            {
              type: 'explain',
              title: "La ley de los senos",
              body: r`Para cualquier triángulo,
$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$$
**Por qué:** coloque una perpendicular de altura $h$ desde $C$ al lado $c$. En los dos triángulos rectángulos esto crea $h = b\sin A$ y $h = a \sin B$. Entonces $b \sin A = a \sin B$, que se reorganiza en $\frac{a}{\sin A} = \frac{b}{\sin B}$. Lo mismo funciona para cualquier par de lados.

Úselo cuando conozca un lado y su ángulo opuesto, más un lado o ángulo más.`,
            },
            {
              type: 'numeric',
              title: "Encontrar un lado",
              prompt: r`En un triángulo, $A = 40°$, $B = 65°$ y $a = 8$. Encuentra $b$. (2 decimales.)`,
              answer: (8 * Math.sin(65 * D)) / Math.sin(40 * D),
              tol: 0.01,
              wrong: [{ v: (8 * Math.sin(40 * D)) / Math.sin(65 * D), tol: 0.01, why: r`Dale la vuelta: $b = \frac{a \sin B}{\sin A}$.` }],
              explain: r`$b = \frac{8 \sin 65°}{\sin 40°} = \frac{8 \times 0.906}{0.643} \approx 11.28$. El ángulo más grande $B$ mira hacia el lado más largo, como se esperaba.`,
            },
            {
              type: 'numeric',
              title: "Al otro lado del río",
              widget: {
                kind: 'figure', h: 260, label: "Topógrafos en A y B, a 100 m de distancia, observan un árbol T al otro lado del río", maxWidth: 480,
                draw: () => {
                  const A = [200, 225], B = [360, 225], a = (70 * Math.PI) / 180, bb = (60 * Math.PI) / 180, d = 160 * Math.sin(bb) / Math.sin(Math.PI - a - bb), T = [A[0] + d * Math.cos(a), A[1] - d * Math.sin(a)];
                  return [Dw.box(40, 40, 520, 160, 'blue', { soft: true, rx: 0 }), Dw.label(560, 58, "río", { size: 13, anchor: 'end', color: 'blue' }), Dw.circle(T, 12, { fill: 'teal', stroke: 'teal' }),
                    Dw.poly([A, B, T], { stroke: 'ink', width: 2.5 }), ...Dw.angle(A, B, T, { r: 38, text: '70°', color: 'amber', lr: 58 }), ...Dw.angle(B, T, A, { r: 38, text: '60°', color: 'amber', lr: 58 }),
                    ...Dw.point(A, 'A', { dx: -12, dy: 20 }), ...Dw.point(B, 'B', { dx: 12, dy: 20 }), Dw.label(T[0], T[1] - 18, "T (árbol)", { size: 14 }), Dw.sideLabel(A, B, '100 m', { off: -22, size: 14, color: 'ink' }), Dw.sideLabel(A, T, '?', { off: 16, size: 18, color: 'coral' })];
                },
              },
              prompt: r`Dos topógrafos se encuentran en $A$ y $B$, a 100 m de distancia a lo largo de la orilla de un río. Un árbol $T$ en la otra orilla forma el ángulo $TAB = 70°$ y el ángulo $TBA = 60°$. ¿A qué distancia está el árbol de $A$? (Metro más cercano.)`,
              unit: 'm',
              answer: Math.round((100 * Math.sin(60 * D)) / Math.sin(50 * D)),
              tol: 1,
              wrong: [{ v: Math.round((100 * Math.sin(70 * D)) / Math.sin(50 * D)), tol: 1, why: r`$AT$ es el ángulo opuesto $B$ (60°), no $A$.` }],
              hint: r`Primero encuentre el ángulo en el árbol: $180° - 70° - 60°$.`,
              explain: r`El ángulo en $T$ es $50°$. $AT$ mira al ángulo de 60° en $B$, por lo que $AT = \frac{100 \sin 60°}{\sin 50°} \approx 113$ m, medido sin cruzar el río. Esto es **triangulación**, el método utilizado para mapear países enteros antes que los satélites.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dos triangulos",
              prompt: r`El ángulo $A = 30°$ y el lado $b = AC = 8$ son fijos. El lado $a = BC$ debe ser 5. Arrastra $B$ a lo largo de la base. Hay **dos** lugares donde $a = 5$: encuentra el que está más cerca de $A$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.8, xmax: 12, ymin: -1, ymax: 5.4, grid: 1, axes: false, maxWidth: 560,
                params: { x: { min: 1, max: 11.5, step: 0.01, value: 8, slider: false } },
                points: [{ x: (p) => p.x, y: () => 0, drag: { x: 'x' }, color: 'coral', r: 8, label: 'B', labelDy: 22 }],
                extra: ({ plot, p, s }) => {
                  const A = [0, 0], C = AMB_C, B = [p.x, 0];
                  return [
                    s('circle', { cx: plot.X(C[0]), cy: plot.Y(C[1]), r: plot.X(5) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    seg(plot, s, [-0.5, 0], [11.8, 0], { stroke: 'var(--axis)', 'stroke-width': 1.5 }),
                    poly(plot, s, [A, B, C], { class: 'fl-surface' }),
                    seg(plot, s, A, C, { stroke: 'var(--blue)', 'stroke-width': 5 }),
                    seg(plot, s, B, C, { stroke: 'var(--coral)', 'stroke-width': 5 }),
                    wedge(plot, s, B, A, C, 34, 'fl-violet', 0.4),
                    label(plot, s, A, 'A', -12, 18),
                    label(plot, s, C, 'C', 0, -14),
                    label(plot, s, [C[0] / 2, C[1] / 2], 'b = 8', -26, -6, { class: 'lbl fl-blue' }),
                    label(plot, s, [2.2, 0.55], '30°', 0, 0, { class: 'lbl fl-violet', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }),
                  ];
                },
                readout: (p) => r`$a = BC = ${ambA(p.x).toFixed(2)}$, $\quad$ ángulo $B = ${angleAt([0, 0], [p.x, 0], AMB_C).toFixed(1)}°$`,
                goal: (p) => Math.abs(ambA(p.x) - 5) < 0.03 && p.x < AMB_C[0],
                hint: "El círculo discontinuo muestra cada punto a 5 de distancia de C. ¿Dónde cruza la base más cerca de A?",
                solution: { x: 3.93 },
              },
              explain: r`El círculo de radio 5 alrededor de $C$ cruza la base dos veces, en $x \approx 3.93$ y $x \approx 9.93$, por lo que **dos triángulos diferentes** se ajustan a los datos. Este es el **caso ambiguo**: conocer dos lados y un ángulo no incluido (SSA) no siempre define el triángulo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué ángulo?",
              prompt: r`La ley de los senos da $\sin B = \frac{b \sin A}{a} = \frac{8 \times 0.5}{5} = 0.8$. Tu calculadora dice $B = 53.1°$, pero en el triángulo que acabas de encontrar, el ángulo $B$ es obtuso. ¿Qué es? (1 decimal).`,
              unit: '°',
              answer: 180 - Math.asin(0.8) / D,
              tol: 0.06,
              wrong: [{ v: Math.asin(0.8) / D, tol: 0.06, why: r`Ésa es la solución aguda. Utilice $\sin(180° - B) = \sin B$.` }],
              explain: r`Desde $\sin(180° - \theta) = \sin\theta$, tanto $53.1°$ como $180° - 53.1° = 126.9°$ tienen seno 0,8. La calculadora sólo devuelve el ángulo agudo, por lo que con los datos SSA siempre comprueba si el ángulo obtuso también encaja (aquí sí: $30° + 126.9° < 180°$).`,
            },
          ],
          recap: [
            r`Ley de los senos: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$ (= diámetro del círculo circunstante).`,
            "Úselo con un lado y su ángulo opuesto, más una pieza más.",
            "Los datos SSA pueden dar dos triángulos: verifique también el ángulo obtuso.",
          ],
        },
        {
          id: 'area-sine',
          title: "Área con seno",
          summary: "Medio b seno C",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Altura desde un ángulo",
              body: r`El área es $\frac12 \times \text{base} \times \text{altura}$. Dos lados $a = 5$ y $b = 8$ se encuentran en el ángulo $C$; la altura sobre el lado $b$ es $a\sin C$. entonces
$$\text{Área} = \tfrac12 ab \sin C$$
Cambia el ángulo y observa la altura.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5.5, xmax: 8.6, ymin: -0.9, ymax: 5.6, grid: 1, axes: false, maxWidth: 560,
                params: { C: { min: 5, max: 175, step: 1, value: 50, label: '$C$', color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const O = [0, 0], Bp = [8, 0], Ap = [5 * Math.cos(p.C * D), 5 * Math.sin(p.C * D)];
                  const els = [
                    poly(plot, s, [O, Bp, Ap], { class: 'fl-teal', opacity: 0.25 }),
                    seg(plot, s, O, Bp, { stroke: 'var(--coral)', 'stroke-width': 5 }),
                    seg(plot, s, O, Ap, { stroke: 'var(--blue)', 'stroke-width': 5 }),
                    seg(plot, s, Ap, Bp, { stroke: 'var(--teal)', 'stroke-width': 3 }),
                    seg(plot, s, Ap, [Ap[0], 0], { stroke: 'var(--ink-2)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }),
                    wedge(plot, s, Bp, O, Ap, 28, 'fl-violet', 0.4),
                    label(plot, s, [4, 0], 'b = 8', 0, 22, { class: 'lbl fl-coral' }),
                    label(plot, s, [Ap[0] / 2, Ap[1] / 2], 'a = 5', p.C < 90 ? -30 : 30, 0, { class: 'lbl fl-blue' }),
                    label(plot, s, [Ap[0], Ap[1] / 2], 'h', 12, 4, { style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))' }),
                  ];
                  if (Ap[0] < 0) els.push(seg(plot, s, [Ap[0], 0], O, { stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }));
                  return els;
                },
                readout: (p) => r`$h = 5\sin ${p.C}° = ${(5 * Math.sin(p.C * D)).toFixed(2)}$, $\quad$ área $= \tfrac12 \cdot 8 \cdot h = ${(20 * Math.sin(p.C * D)).toFixed(2)}$`,
              },
              after: r`El área es mayor en $C = 90°$ y se reduce a nada a medida que el triángulo se aplana en cualquier dirección. Para ángulos obtusos, la altura queda fuera del triángulo, pero la fórmula aún funciona.`,
            },
            {
              type: 'numeric',
              title: "A 30°",
              prompt: r`¿Cuál es el área de un triángulo con lados 5 y 8 y un ángulo de 30° entre ellos?`,
              answer: 10,
              wrong: [{ v: 20, why: r`No te olvides del $\frac12$: $\frac12 \times 5 \times 8 \times 0.5$.` }, { v: 40, why: r`Multiplica por $\sin 30° = 0.5$ y por $\frac12$.` }],
              explain: r`$\frac12 \times 5 \times 8 \times \sin 30° = 20 \times 0.5 = 10$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La misma zona otra vez.",
              prompt: r`Encuentra un ángulo **obtuso** $C$ que dé la misma área, 10, que el triángulo de 30°.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5.5, xmax: 8.6, ymin: -0.9, ymax: 5.6, grid: 1, axes: false, maxWidth: 560,
                params: { C: { min: 5, max: 175, step: 1, value: 90, label: '$C$', color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const O = [0, 0], Bp = [8, 0], Ap = [5 * Math.cos(p.C * D), 5 * Math.sin(p.C * D)];
                  return [
                    poly(plot, s, [O, Bp, Ap], { class: 'fl-teal', opacity: 0.25 }),
                    seg(plot, s, O, Bp, { stroke: 'var(--coral)', 'stroke-width': 5 }),
                    seg(plot, s, O, Ap, { stroke: 'var(--blue)', 'stroke-width': 5 }),
                    seg(plot, s, Ap, Bp, { stroke: 'var(--teal)', 'stroke-width': 3 }),
                    wedge(plot, s, Bp, O, Ap, 28, 'fl-violet', 0.4),
                  ];
                },
                readout: (p) => r`área $= 20 \sin ${p.C}° = ${(20 * Math.sin(p.C * D)).toFixed(2)}$`,
                goal: (p) => p.C > 90 && Math.abs(20 * Math.sin(p.C * D) - 10) < 0.05,
                hint: r`¿Qué ángulo obtuso tiene el mismo seno que 30°?`,
                solution: { C: 150 },
              },
              explain: r`$C = 150°$, porque $\sin 150° = \sin 30° = 0.5$. Dos triángulos de aspecto bastante diferente, uno delgado y puntiagudo, otro ancho y plano, tienen exactamente la misma área. Es el mismo hecho detrás del caso ambiguo.`,
            },
            {
              type: 'numeric',
              title: "Un campo",
              widget: {
                kind: 'figure', h: 240, label: "Un campo triangular con lados de 120 m y 150 m que se encuentran a 70°", maxWidth: 420,
                draw: () => {
                  const k = 1.5, A = [140, 205], B = [140 + 150 * k, 205], Cc = [A[0] + 120 * k * Math.cos((70 * Math.PI) / 180), 205 - 120 * k * Math.sin((70 * Math.PI) / 180)];
                  return [Dw.poly([A, B, Cc], { fill: 'teal' }), ...Dw.angle(A, B, Cc, { r: 36, text: '70°', color: 'amber', lr: 56 }), Dw.sideLabel(A, B, '150 m', { off: -20, size: 15, color: 'ink' }), Dw.sideLabel(Cc, A, '120 m', { off: -24, size: 15, color: 'ink' })];
                },
              },
              prompt: r`Un campo triangular tiene dos lados de 120 m y 150 m, con un ángulo de 70° entre ellos. ¿Cuál es su área? (10 m² más cercanos).`,
              unit: 'm²',
              answer: 8460,
              tol: 10,
              wrong: [{ v: 16914, tol: 20, why: r`Incluye el $\frac12$.` }, { v: 9000, tol: 10, why: r`Ese es $\frac12 \times 120 \times 150$ sin seno. Multiplica por $\sin 70° \approx 0.940$.` }],
              explain: r`$\frac12 \times 120 \times 150 \times \sin 70° \approx 9000 \times 0.940 \approx 8460$ m², aproximadamente 0,85 hectáreas. Los topógrafos encuentran el área de cualquier campo de esta manera, dividiéndolo en triángulos.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Apretando π",
              body: r`Un polígono regular con lados $n$ cabe dentro de un círculo de radio 1. Está formado por triángulos delgados $n$, cada uno con dos lados de 1 y un ángulo de $\frac{360°}{n}$ en el centro. Entonces su área es
$$n \times \tfrac12 \sin\frac{360°}{n}$$
Añade lados.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 360,
                params: { n: { min: 3, max: 48, step: 1, value: 6, label: '$n$', color: 'teal' } },
                extra: ({ plot, p, s }) => {
                  const pts = [];
                  for (let i = 0; i < p.n; i++) pts.push([Math.cos((2 * Math.PI * i) / p.n), Math.sin((2 * Math.PI * i) / p.n)]);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }),
                    poly(plot, s, pts, { class: 'fl-teal', opacity: 0.25, stroke: 'var(--teal)', 'stroke-width': 2 }),
                    poly(plot, s, [[0, 0], pts[0], pts[1]], { class: 'fl-coral', opacity: 0.6 }),
                  ];
                },
                readout: (p) => r`área $= ${p.n} \times \tfrac12 \sin ${(360 / p.n).toFixed(1)}° = ${((p.n / 2) * Math.sin((2 * Math.PI) / p.n)).toFixed(4)}$ $\quad (\pi = 3.1416)$`,
              },
              after: r`A medida que $n$ crece, el polígono llena el círculo y su área aumenta lentamente hacia $\pi$. Arquímedes usó polígonos de 96 lados para mostrar que $\pi$ se encuentra entre $3\frac{10}{71}$ y $3\frac17$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Doce lados",
              prompt: r`¿Cuál es el área exacta de un polígono regular de 12 lados dentro de un círculo de radio 1?`,
              answer: 3,
              wrong: [{ v: Math.PI, tol: 0.01, why: "Ese es el círculo. El polígono es un poco más pequeño." }, { v: 6, why: r`Cada triángulo tiene área $\frac12 \sin 30° = \frac14$.` }],
              explain: r`Cada uno de los 12 triángulos tiene un área $\frac12 \sin 30° = \frac14$, por lo que el total es exactamente $12 \times \frac14 = 3$: un claro límite inferior para $\pi$.`,
            },
          ],
          recap: [
            r`Área $= \tfrac12 ab\sin C$, utilizando dos lados y el ángulo entre ellos.`,
            r`$\sin C = \sin(180° - C)$, entonces un ángulo y su suplemento dan la misma área.`,
            r`Los polígonos en un círculo unitario tienen áreas cercanas a $\pi$.`,
          ],
        },
        {
          id: 'heights',
          title: "Alturas y distancias",
          summary: "Midiendo lo que no puedes alcanzar",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Ángulos de elevación",
              body: r`El **ángulo de elevación** es el ángulo en el que inclinas la mirada **hacia arriba** desde la horizontal para ver algo; el **ángulo de depresión** es qué tan lejos miras **hacia abajo**. Los topógrafos los miden con un teodolito (o puedes usar un transportador y una pajita: un clinómetro).

Con una distancia conocida, la tangente convierte un ángulo en una altura:
$$\text{altura} = \text{distancia} \times \tan(\text{elevación})$$`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Retroceder",
              prompt: r`Una torre mide 30 m de altura. Arrastra al observador por el suelo hasta que el ángulo de elevación hacia la cima sea exactamente de 30°.`,
              widget: {
                kind: 'graph', equal: true, xmin: -8, xmax: 122, ymin: -9, ymax: 40, grid: false, axes: false, maxWidth: 620,
                params: { d: { min: 8, max: 118, step: 0.1, value: 90, slider: false } },
                points: [{ x: (p) => p.d, y: () => 0, drag: { x: 'd' }, color: 'violet', r: 8 }],
                extra: ({ plot, p, s }) => [
                  seg(plot, s, [-8, 0], [122, 0], { stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                  s('rect', { x: plot.X(-3), y: plot.Y(30), width: plot.X(3) - plot.X(-3), height: plot.Y(0) - plot.Y(30), class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                  seg(plot, s, [p.d, 0], [0, 30], { stroke: 'var(--amber)', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }),
                  wedge(plot, s, [0, 0], [p.d, 0], [0, 30], 42, 'fl-violet', 0.4),
                  label(plot, s, [0, 15], '30 m', 34, 4),
                  label(plot, s, [p.d / 2, 0], `${p.d.toFixed(1)} m`, 0, 22),
                ],
                readout: (p) => r`distancia $${p.d.toFixed(1)}$ m: ángulo de elevación $= \tan^{-1}\frac{30}{${p.d.toFixed(1)}} = ${(Math.atan(30 / p.d) / D).toFixed(1)}°$`,
                goal: (p) => Math.abs(Math.atan(30 / p.d) / D - 30) < 0.1,
                hint: r`Necesitas $\tan 30° = \frac{30}{d}$, entonces $d = \frac{30}{\tan 30°}$.`,
                solution: { d: 52 },
              },
              explain: r`$d = \frac{30}{\tan 30°} = 30\sqrt3 \approx 52$m. Al acercarse, el ángulo crece rápidamente; a 30 m de distancia sería 45°.`,
            },
            {
              type: 'numeric',
              title: "Desde el acantilado",
              widget: {
                kind: 'figure', h: 262, label: "Mirando hacia abajo a 12° desde la cima de un acantilado de 80 m hacia un barco", maxWidth: 500,
                draw: () => {
                  const top = [130, 60], sea = 200, boat = [520, sea];
                  return [Dw.box(40, sea, 520, 26, 'blue', { soft: true, rx: 0 }), Dw.poly([[40, sea], [40, top[1]], [top[0], top[1]], [top[0] + 20, sea]], { fill: 'amber', width: 2.5 }),
                    Dw.seg(top, [380, top[1]], { color: 'ink-3', width: 1.5, dash: '5 5' }), Dw.seg(top, boat, { color: 'coral', width: 2.5, dash: '7 5' }), ...Dw.angle(top, [380, top[1]], boat, { r: 110, text: '12°', color: 'coral', lr: 130 }),
                    Dw.poly([[boat[0] - 22, sea - 12], [boat[0] + 22, sea - 12], [boat[0] + 14, sea], [boat[0] - 14, sea]], { fill: 'ink-3', stroke: 'ink', width: 2 }),
                    Dw.label(30, 140, '80 m', { size: 14, anchor: 'start', color: 'ink' }), Dw.label(330, sea + 46, "¿distancia al pie del acantilado = ?", { size: 14 })];
                },
              },
              prompt: r`Desde lo alto de un acantilado de 80 m, el ángulo de depresión con respecto a un barco es de 12°. ¿A qué distancia está el barco del pie del acantilado? (Metro más cercano.)`,
              unit: 'm',
              answer: Math.round(80 / Math.tan(12 * D)),
              tol: 1,
              wrong: [{ v: Math.round(80 * Math.tan(12 * D)), tol: 1, why: r`La altura es opuesta al ángulo de 12° en el barco: $d = \frac{80}{\tan 12°}$.` }],
              explain: r`El ángulo de depresión desde el acantilado es igual al ángulo de elevación desde el barco (ángulos alternos). Entonces $d = \frac{80}{\tan 12°} \approx 376$ m.`,
            },
            {
              type: 'numeric',
              title: "Sombra de un asta de bandera",
              widget: {
                kind: 'figure', h: 230, label: "Un asta de bandera de 12 m y su sombra de 18 m", maxWidth: 460,
                draw: () => {
                  const g = 195, base = [180, g], top = [180, g - 120], tip = [180 + 180, g];
                  return [...Dw.ground(60, 520, g), Dw.seg(base, top, { width: 5 }), Dw.poly([top, [top[0] + 50, top[1] + 12], [top[0], top[1] + 26]], { fill: 'coral', stroke: 'coral', width: 1 }),
                    Dw.seg(base, tip, { color: 'ink', width: 7 }), Dw.seg(top, tip, { color: 'amber', width: 2.5, dash: '7 5' }), ...Dw.angle(tip, base, top, { r: 50, text: '?', color: 'amber', lr: 70, size: 18 }),
                    Dw.label(168, g - 60, '12 m', { size: 14, anchor: 'end' }), Dw.label(270, g + 30, "sombra 18m", { size: 14 }), Dw.label(440, 70, "luz del sol", { size: 13, color: 'amber' })];
                },
              },
              prompt: r`Un asta de bandera de 12 m proyecta una sombra de 18 m sobre un terreno plano. ¿A qué altura está el Sol sobre el horizonte, en grados? (Grado más cercano).`,
              unit: '°',
              answer: Math.atan(12 / 18) / D,
              tol: 0.6,
              wrong: [{ v: Math.atan(18 / 12) / D, tol: 0.6, why: r`Ese es el ángulo en la parte superior del poste. La elevación del Sol está en el extremo de la sombra: $\tan\theta = \frac{\text{opuesto}}{\text{adyacente}} = \frac{12}{18}$.` }, { v: Math.asin(12 / 18) / D, tol: 0.6, why: "La sombra es el lado adyacente, no la hipotenusa, así que usa la tangente." }],
              explain: r`$\tan\theta = \frac{12}{18} \approx 0.667$, entonces $\theta = \tan^{-1}(0.667) \approx 34°$. Se dice que Tales midió la Gran Pirámide con sombras, esperando hasta que fueran tan largas como los objetos que las proyectaban (el Sol a 45°).`,
            },
            {
              type: 'explain',
              title: "Cuando no puedes llegar a la base",
              body: r`Para medir una montaña, no se puede caminar hasta el punto directamente debajo de su cima. En su lugar, mida la elevación $\alpha$ desde un punto, camine una distancia $d$ en línea recta hacia la montaña y mida una elevación mayor $\beta$. Si la distancia restante desconocida es $x$:
$$h = x \tan\beta = (x + d)\tan\alpha$$
Resolver estas dos ecuaciones da
$$h = \frac{d}{\cot\alpha - \cot\beta}, \qquad \cot\theta = \frac{1}{\tan\theta}$$`,
            },
            {
              type: 'mcq',
              title: "Midiendo el Everest",
              prompt: r`En la década de 1850, el Gran Estudio Trigonométrico de la India calculó la altura del Everest desde estaciones situadas a más de 160 kilómetros de distancia. Además de los ángulos, ¿qué más tuvieron que corregir?`,
              choices: [
                { t: "La curvatura de la Tierra y la curvatura de la luz por la atmósfera.", ok: true },
                { t: "Nada: la fórmula del terreno plano es exacta", why: "A lo largo de 160 km, la Tierra se curva unos 2 km, por lo que la fórmula plana falla estrepitosamente." },
                { t: "La velocidad de la luz.", why: "El tiempo de viaje de la luz no afecta los ángulos. La refracción y la curvatura sí." },
              ],
              explain: r`A tales distancias, la curvatura de la Tierra oculta unos 2 km de altura y el aire desvía ligeramente los rayos de luz hacia abajo (refracción). Su resultado, 29.002 pies (8.840 m), estuvo a unos 10 m de los 8.848,86 m actuales basados ​​en GPS.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos avistamientos",
              widget: {
                kind: 'figure', h: 250, label: "Una colina vista a 30° desde un punto y a 45° desde un punto 100 m más cercano.", maxWidth: 500,
                draw: () => {
                  const g = 215, h = 150, peakX = 470, P2 = [peakX - h, g], P1 = [peakX - h * Math.sqrt(3), g], top = [peakX, g - h];
                  return [...Dw.ground(30, 570, g), Dw.poly([[peakX - 60, g], top, [peakX + 90, g]], { fill: 'teal' }), Dw.seg(top, [peakX, g], { color: 'ink-2', width: 2, dash: '5 5' }),
                    Dw.seg(P1, top, { color: 'coral', width: 2, dash: '7 5' }), Dw.seg(P2, top, { color: 'blue', width: 2, dash: '7 5' }),
                    ...Dw.angle(P1, [peakX, g], top, { r: 50, text: '30°', color: 'coral', lr: 70 }), ...Dw.angle(P2, [peakX, g], top, { r: 40, text: '45°', color: 'blue', lr: 60 }),
                    ...Dw.point(P1, '', {}), ...Dw.point(P2, '', {}), Dw.label((P1[0] + P2[0]) / 2, g + 30, '100 m', { size: 14 }), Dw.label(peakX + 10, g - 60, "¿altura?", { size: 14, anchor: 'start' })];
                },
              },
              prompt: r`La cima de una colina está a una altura de 30° desde un punto y de 45° desde un punto que está 100 m más cerca. ¿Qué altura tiene la colina? (1 decimal).`,
              unit: 'm',
              answer: 100 / (Math.sqrt(3) - 1),
              tol: 0.1,
              wrong: [{ v: 100, why: "Eso necesitaría que el ángulo más cercano fuera de 90°. Usa la fórmula de los dos ángulos." }, { v: 50, tol: 0.1, why: r`$\cot 30° = \sqrt3 \approx 1.732$ y $\cot 45° = 1$.` }],
              explain: r`$h = \frac{100}{\cot 30° - \cot 45°} = \frac{100}{\sqrt3 - 1} \approx 136.6$m. Comprobar: desde el punto más cercano el cerro está a 136,6 m horizontalmente (45°), y desde el más lejano a 236,6 m, donde $\frac{136.6}{236.6} = \tan 30°$. ✓`,
            },
          ],
          recap: [
            "Altura = distancia horizontal × tan (ángulo de elevación).",
            "Los ángulos de depresión desde arriba son iguales a los ángulos de elevación desde abajo.",
            r`Dos avistamientos $d$ aparte dan $h = \frac{d}{\cot\alpha - \cot\beta}$.`,
          ],
        },
        {
          id: 'bearings',
          title: "Rumbos",
          summary: "Navegando con ángulos",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "En el sentido de las agujas del reloj desde el norte",
              body: r`Los navegantes dan direcciones como **rumbos**: ángulos medidos **en el sentido de las agujas del reloj desde el norte**, escritos con tres dígitos. El norte es 000°, el este 090°, el sur 180°, el oeste 270°.

Recorrer una distancia $d$ con rumbo $\theta$ te mueve
$$d\sin\theta \text{ este}, \qquad d\cos\theta \text{ norte}$$
(El seno y el coseno intercambian lugares en comparación con los ángulos matemáticos, que comienzan desde el este y giran en el sentido contrario a las agujas del reloj).`,
            },
            {
              type: 'mcq',
              title: "Suroeste",
              prompt: r`¿Cuál es la orientación del suroeste?`,
              cols: 4,
              choices: [
                { t: '225°', ok: true },
                { t: '135°', why: "Eso es el sureste. Vaya en el sentido de las agujas del reloj desde el norte, pasando por el este y el sur." },
                { t: '045°', why: "Eso es el noreste." },
                { t: '315°', why: "Eso es el noroeste." },
              ],
              explain: r`El sur es 180° y el suroeste está a mitad de camino hacia el oeste (270°): 225°.`,
            },
            {
              type: 'numeric',
              title: "Hacia el este",
              widget: {
                kind: 'figure', h: 240, label: "Un barco navega 20 km con un rumbo de 060°.", maxWidth: 440,
                draw: () => {
                  const S = [170, 200], E = brg(S, 60, 200);
                  return [...north(S, 120), Dw.seg(S, E, { color: 'blue', width: 3.5 }), ...Dw.angle(S, [S[0], S[1] - 100], E, { r: 50, text: '60°', color: 'amber', lr: 70 }),
                    Dw.seg(S, [E[0], S[1]], { color: 'coral', width: 2.5, dash: '7 5' }), Dw.seg([E[0], S[1]], E, { color: 'ink-3', width: 1.5, dash: '4 5' }),
                    Dw.sideLabel(S, E, '20 km', { off: 18, size: 15, color: 'blue' }), Dw.label((S[0] + E[0]) / 2, S[1] + 26, "¿este?", { size: 15, color: 'coral' }), ...Dw.point(S, 'start', { dx: -10, dy: 18, anchor: 'end' })];
                },
              },
              prompt: r`Un barco navega 20 km con un rumbo de 060°. ¿Qué tan lejos hacia el este ha viajado? (2 decimales.)`,
              unit: 'km',
              answer: 20 * Math.sin(60 * D),
              tol: 0.01,
              wrong: [{ v: 10, why: r`Esa es la parte norte, $20\cos 60°$. Este es $20\sin 60°$.` }],
              explain: r`Este: $20 \sin 60° \approx 17.32$ km. Norte: $20 \cos 60° = 10$ km.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Establecer un rumbo",
              prompt: r`Una isla se encuentra a 6 km al este y 8 km al norte de su barco. Establezca el rumbo y la distancia para aterrizar en él.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.5, xmax: 12.5, ymin: -2, ymax: 12, grid: 1, axes: false, maxWidth: 480,
                params: {
                  b: { min: 0, max: 180, step: 1, value: 70, label: "rodamiento", color: 'violet', format: (v) => `${String(v).padStart(3, '0')}°` },
                  d: { min: 1, max: 14, step: 0.5, value: 5, label: "distancia", color: 'teal', format: (v) => `${fix(v, 1)} km` },
                },
                extra: ({ plot, p, s, arrow }) => {
                  const E = bearEnd(p);
                  return [
                    s('circle', { cx: plot.X(6), cy: plot.Y(8), r: plot.X(0.6) - plot.X(0), class: 'fl-green', opacity: 0.6 }),
                    label(plot, s, [6, 8], 'island', 0, -22),
                    arrow(plot.X(0), plot.Y(0), plot.X(0), plot.Y(3), { color: 'var(--ink-3)', width: 2.5, head: 10 }),
                    label(plot, s, [0, 3], 'N', 0, -10),
                    wedge(plot, s, [0, 3], [0, 0], E, 30, 'fl-violet', 0.35),
                    arrow(plot.X(0), plot.Y(0), plot.X(E[0]), plot.Y(E[1]), { color: 'var(--teal)', width: 4, head: 14 }),
                  ];
                },
                readout: (p) => {
                  const E = bearEnd(p);
                  return r`terminas $${E[0].toFixed(2)}$ km al este, $${E[1].toFixed(2)}$ km al norte; $\;$ ${Math.hypot(E[0] - 6, E[1] - 8).toFixed(2)} km de la isla`;
                },
                goal: (p) => { const E = bearEnd(p); return Math.hypot(E[0] - 6, E[1] - 8) < 0.3; },
                hint: r`Distancia: Pitágoras en 6 y 8. Rumbo: $\tan\theta = \frac{\text{este}}{\text{norte}} = \frac{6}{8}$.`,
                solution: { b: 37, d: 10 },
              },
              explain: r`Distancia $\sqrt{6^2 + 8^2} = 10$ km, rumbo $\tan^{-1}\frac{6}{8} \approx 036.9°$. La conversión entre componentes este/norte y rumbo/distancia es el núcleo de la navegación.`,
            },
            {
              type: 'numeric',
              title: "El camino de regreso",
              prompt: r`Navegaste con un rumbo de 060°. ¿Con qué rumbo debes navegar para regresar directamente?`,
              unit: '°',
              answer: 240,
              wrong: [{ v: 300, why: "El rodamiento trasero es en la dirección opuesta: agregue 180°." }, { v: 120, why: "Añade 180° para invertir la dirección." }],
              explain: r`Invertir una dirección suma (o resta) 180°: $060° + 180° = 240°$. Este es el **cojinete trasero**.`,
            },
            {
              type: 'numeric',
              title: "Una pata de perro",
              widget: {
                kind: 'figure', h: 270, label: "Dos tramos: 10 km en 050°, luego 12 km en 130°", maxWidth: 480,
                draw: () => {
                  const k = 16, S = [140, 210], T = brg(S, 50, 10 * k), F = brg(T, 130, 12 * k);
                  return [...north(S), ...north(T), Dw.seg(S, T, { color: 'blue', width: 3.5 }), Dw.seg(T, F, { color: 'teal', width: 3.5 }), Dw.seg(S, F, { color: 'coral', width: 2.5, dash: '7 5' }),
                    ...Dw.angle(T, S, F, { r: 30, text: '100°', color: 'amber', lr: 52 }), Dw.sideLabel(S, T, '10 km', { off: 18, size: 14, color: 'blue' }), Dw.sideLabel(T, F, '12 km', { off: 18, size: 14, color: 'teal' }),
                    Dw.sideLabel(S, F, "¿distancia?", { off: -20, size: 14, color: 'coral' }), ...Dw.point(S, 'start', { dx: -10, dy: 18, anchor: 'end' })];
                },
              },
              prompt: r`Un barco navega 10 km con un rumbo de 050°, luego gira y navega 12 km con un rumbo de 130°. El ángulo entre las dos piernas en el giro es de 100°. ¿A qué distancia está de su inicio? (2 decimales.)`,
              unit: 'km',
              answer: Math.sqrt(100 + 144 - 240 * Math.cos(100 * D)),
              tol: 0.01,
              wrong: [{ v: Math.sqrt(100 + 144 - 240 * Math.cos(80 * D)), tol: 0.01, why: r`Utiliza el ángulo **dentro** del triángulo en el giro, 100°.` }, { v: 22, why: "Los catetos no están en línea recta: usa la ley de los cosenos." }],
              hint: r`Ley de los cosenos: $c^2 = 10^2 + 12^2 - 2 \cdot 10 \cdot 12 \cos 100°$.`,
              explain: r`$c^2 = 100 + 144 - 240\cos 100° \approx 244 + 41.7 = 285.7$, entonces $c \approx 16.90$ km. Los 100° provienen de girar 80° a estribor: el ángulo interior es $180° - 80°$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Regresando a casa",
              widget: {
                kind: 'figure', h: 250, label: "Una caminata de 8 km al este, luego 6 km al sur y el camino directo a casa.", maxWidth: 480,
                draw: () => {
                  const k = 26, S = [120, 50], E = [120 + 8 * k, 50], F = [120 + 8 * k, 50 + 6 * k];
                  return [Dw.seg(S, E, { color: 'blue', width: 3.5 }), Dw.seg(E, F, { color: 'blue', width: 3.5 }), Dw.seg(F, S, { color: 'coral', width: 2.5, dash: '7 5' }), ...north(F, 60),
                    ...Dw.angle(F, [F[0], F[1] - 60], S, { r: 34, text: '?', color: 'coral', lr: 50, size: 18 }), Dw.rightAngle(E, S, F, 12),
                    Dw.sideLabel(S, E, "8 kilómetros al este", { off: 16, size: 14, color: 'blue' }), Dw.label(E[0] + 12, (E[1] + F[1]) / 2 - 10, "6 kilómetros al sur", { size: 14, color: 'blue', anchor: 'start' }),
                    ...Dw.point(S, "casa", { dx: -10, dy: 5, anchor: 'end' }), Dw.label(F[0] + 40, F[1] + 20, "rumbo desde aquí, en el sentido de las agujas del reloj desde N", { size: 12, color: 'ink-2', anchor: 'middle', weight: 600 })];
                },
              },
              prompt: r`Un caminante recorre 8 km al este y luego 6 km al sur. ¿En qué rumbo deben caminar para regresar directamente a casa? (Grado más cercano).`,
              unit: '°',
              answer: 307,
              tol: 0.6,
              wrong: [{ v: 53, tol: 0.6, why: "El hogar está al noroeste de ellos, por lo que el rumbo está entre 270° y 360°." }, { v: 127, tol: 0.6, why: "Ése es el rumbo desde casa hasta el caminante. Inviértelo agregando 180°." }, { v: 233, tol: 0.6, why: "El hogar está al noroeste de ellos, no al suroeste." }],
              hint: "El hogar está a 8 km al oeste y 6 km al norte del andador.",
              explain: r`El hogar está a 8 km al oeste y 6 km al norte. El ángulo al oeste del norte es $\tan^{-1}\frac{8}{6} \approx 53.1°$, por lo que el rumbo es $360° - 53.1° \approx 307°$. (Distancia: 10 km.)`,
            },
          ],
          recap: [
            "Los rumbos se miden en el sentido de las agujas del reloj desde el norte, con tres dígitos.",
            r`Distancia $d$ en rumbo $\theta$: $d\sin\theta$ este, $d\cos\theta$ norte.`,
            "Rodamiento trasero = rodamiento ± 180°. Combina catetos con componentes o la ley de los cosenos.",
          ],
        },
      ],
    },
  ],
};
