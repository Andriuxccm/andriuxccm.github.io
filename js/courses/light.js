import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const D = Math.PI / 180;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);
const f1 = (v) => fix(v, 1);

// refraction at y = 0 between medium n1 (top) and n2 (bottom); incident ray comes from the top-left
function refraction({ n1Top = 1, n2Bottom = 1.5, fromBelow = false, angle = 40, nParam = true, goal, solution, hint } = {}) {
  return {
    kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3, ymax: 3, grid: false, axes: false, maxWidth: 520,
    params: {
      a: { min: 0, max: 85, step: 1, value: angle, label: r`$\theta_1$`, color: 'amber', format: (v) => `${v}°` },
      ...(nParam ? { n: { min: 1, max: 2.5, step: 0.05, value: fromBelow ? n1Top : n2Bottom, label: fromBelow ? r`$n_\text{parte superior}$` : r`$n_2$`, color: 'blue', format: (v) => v.toFixed(2) } } : {}),
    },
    extra: ({ plot, p, s }) => {
      const nA = fromBelow ? n2Bottom : n1Top; // incident medium
      const nB = nParam ? p.n : fromBelow ? n1Top : n2Bottom; // other medium
      const th = p.a * D;
      const sgn = fromBelow ? -1 : 1; // incident side: +1 = top
      const L = 3.6;
      const inc = [-L * Math.sin(th), sgn * L * Math.cos(th)];
      const sin2 = (nA / nB) * Math.sin(th);
      const els = [
        s('rect', { x: plot.X(-4), y: plot.Y(0), width: plot.X(4) - plot.X(-4), height: plot.Y(-3) - plot.Y(0), class: 'fl-blue-soft', opacity: 0.8 }),
        s('line', { x1: plot.X(-4), x2: plot.X(4), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 }),
        s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(2.9), y2: plot.Y(-2.9), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
        s('line', { x1: plot.X(inc[0]), y1: plot.Y(inc[1]), x2: plot.X(0), y2: plot.Y(0), stroke: 'var(--amber)', 'stroke-width': 4 }),
      ];
      const tir = sin2 > 1;
      // reflected ray (always some; full brightness under TIR)
      els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(L * Math.sin(th)), y2: plot.Y(sgn * L * Math.cos(th)), stroke: 'var(--amber)', 'stroke-width': tir ? 4 : 2, opacity: tir ? 1 : 0.35 }));
      if (!tir) {
        const t2 = Math.asin(sin2);
        els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(L * Math.sin(t2)), y2: plot.Y(-sgn * L * Math.cos(t2)), stroke: 'var(--coral)', 'stroke-width': 4 }));
      }
      els.push(
        s('text', { x: plot.X(-3.8), y: plot.Y(fromBelow ? -2.6 : 2.6), class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: `n = ${f2(nA)}` }),
        s('text', { x: plot.X(-3.8), y: plot.Y(fromBelow ? 2.6 : -2.6), class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: `n = ${f2(nB)}` }),
      );
      return els;
    },
    readout: (p) => {
      const nA = fromBelow ? n2Bottom : n1Top;
      const nB = nParam ? p.n : fromBelow ? n1Top : n2Bottom;
      const sin2 = (nA / nB) * Math.sin(p.a * D);
      return sin2 > 1 ? r`$\sin\theta_2 = ${f2(sin2)} > 1$: **¡reflexión interna total!**` : r`$\theta_1 = ${p.a}°, \quad \theta_2 = ${f1(Math.asin(sin2) / D)}°$`;
    },
    goal, solution, hint,
  };
}

// thin converging lens ray diagram
function lensDiagram({ dO = 6, f = 2, goal, solution, hint, fixF = false } = {}) {
  return {
    kind: 'graph', xmin: -10, xmax: 10, ymin: -4, ymax: 4, grid: 1, axes: false, height: 330,
    params: {
      d: { min: 1, max: 9, step: 0.5, value: dO, label: r`$d_o$`, color: 'teal', format: (v) => f1(v) },
      ...(fixF ? {} : { f: { min: 1, max: 4, step: 0.5, value: f, label: '$f$', color: 'violet', format: (v) => f1(v) } }),
    },
    extra: ({ plot, p, s }) => {
      const F = fixF ? f : p.f;
      const h0 = 1.5, x0 = -p.d;
      const els = [
        s('line', { x1: plot.X(-10), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }),
        s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: 8, ry: plot.Y(-3.4) - plot.Y(0), class: 'fl-blue', opacity: 0.25, stroke: 'var(--blue)', 'stroke-width': 2 }),
        s('circle', { cx: plot.X(F), cy: plot.Y(0), r: 5, class: 'fl-violet' }), s('circle', { cx: plot.X(-F), cy: plot.Y(0), r: 5, class: 'fl-violet' }),
        s('text', { x: plot.X(F), y: plot.Y(0) + 20, 'text-anchor': 'middle', class: 'lbl fl-violet', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: 'F' }),
        s('text', { x: plot.X(-F), y: plot.Y(0) + 20, 'text-anchor': 'middle', class: 'lbl fl-violet', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: 'F' }),
      ];
      const arrowUp = (x, hgt, color, dash) => [
        s('line', { x1: plot.X(x), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(hgt), stroke: color, 'stroke-width': 4, 'stroke-dasharray': dash ? '6 4' : null }),
        s('path', { d: `M${plot.X(x)} ${plot.Y(hgt)} l-7 ${hgt > 0 ? 12 : -12} h14 z`, fill: color }),
      ];
      els.push(...arrowUp(x0, h0, 'var(--teal)'));
      const ray = (pts, dash) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join(''), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': dash ? '5 5' : null });
      const atX = (xa, ya, xb, yb, X) => ya + ((yb - ya) * (X - xa)) / (xb - xa);
      // ray 1: parallel, then through far focal point
      els.push(ray([[x0, h0], [0, h0], [10, atX(0, h0, F, 0, 10)]]));
      // ray 2: through the centre
      els.push(ray([[x0, h0], [10, atX(x0, h0, 0, 0, 10)]]));
      if (Math.abs(p.d - F) < 1e-9) return els; // object at the focal point: rays leave parallel
      const di = 1 / (1 / F - 1 / p.d);
      const hi = (-h0 * di) / p.d;
      if (di > 0) els.push(...arrowUp(di, hi, 'var(--coral)'));
      else {
        // virtual image: extend rays backwards
        els.push(ray([[0, h0], [di, hi]], true), ray([[x0, h0], [di, hi]], true));
        els.push(...arrowUp(di, hi, 'var(--coral)', true));
      }
      return els;
    },
    readout: (p) => {
      const F = fixF ? f : p.f;
      if (Math.abs(p.d - F) < 1e-9) return "Objeto en el foco: los rayos salen paralelos y no se forma ninguna imagen.";
      const di = 1 / (1 / F - 1 / p.d);
      const m = -di / p.d;
      return di > 0
        ? r`imagen real en $d_i = ${f2(di)}$, $\;$ ampliación $${f2(m)}$ (${m < 0 ? "al revés" : "vertical"}${Math.abs(m) > 1 ? ", más grande" : ", más pequeño"})`
        : r`imagen virtual en $d_i = ${f2(di)}$ (mismo lado que el objeto), ampliación $\;$ $${f2(m)}$ (vertical, más grande)`;
    },
    goal, solution, hint,
  };
}

// concave mirror (focal length 2) ray diagram; mirror at x = 0, objects to the left
function mirrorDiagram() {
  const F = 2, h0 = 1;
  return {
    kind: 'graph', equal: true, xmin: -9, xmax: 6, ymin: -3.5, ymax: 3.5, grid: false, axes: false, maxWidth: 560,
    params: { d: { min: 0.5, max: 8, step: 0.25, value: 6, label: "distancia del objeto", color: 'teal', format: (v) => f2(v) } },
    extra: ({ plot, p, s }) => {
      const x0 = -p.d, els = [];
      els.push(s('line', { x1: plot.X(-9), x2: plot.X(6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.2 }));
      els.push(s('path', { d: `M${plot.X(-0.6)} ${plot.Y(3.2)} Q${plot.X(0.3)} ${plot.Y(0)} ${plot.X(-0.6)} ${plot.Y(-3.2)}`, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 4 }));
      [[-F, 'F'], [-2 * F, 'C']].forEach(([x, t]) => { els.push(s('circle', { cx: plot.X(x), cy: plot.Y(0), r: 4, class: 'fl-violet' }), s('text', { x: plot.X(x), y: plot.Y(0) + 18, 'text-anchor': 'middle', class: 'lbl fl-violet', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: t })); });
      const up = (x, hh, c, dash) => [s('line', { x1: plot.X(x), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(hh), stroke: c, 'stroke-width': 4, 'stroke-dasharray': dash ? '6 4' : null }), s('path', { d: `M${plot.X(x)} ${plot.Y(hh)} l-6 ${hh > 0 ? 11 : -11} h12 z`, fill: c })];
      els.push(...up(x0, h0, 'var(--teal)'));
      const ray = (pts, dash) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join(''), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': dash ? '5 5' : null });
      const atX = (xa, ya, xb, yb, X) => ya + ((yb - ya) * (X - xa)) / (xb - xa);
      // ray parallel to axis reflects through F; ray through F reflects parallel
      els.push(ray([[x0, h0], [0, h0], [-9, atX(0, h0, -F, 0, -9)]]));
      if (Math.abs(p.d - F) > 1e-9) {
        const yF = atX(x0, h0, -F, 0, 0);
        els.push(ray([[x0, h0], [0, yF], [-9, yF]]));
        const di = 1 / (1 / F - 1 / p.d), hi = (-h0 * di) / p.d;
        if (di > 0) els.push(...up(-di, hi, 'var(--coral)'));
        else { els.push(ray([[0, h0], [-di, hi]], true), ray([[0, yF], [-di, hi]], true)); els.push(...up(-di, hi, 'var(--coral)', true)); }
      }
      return els;
    },
    readout: (p) => {
      if (Math.abs(p.d - F) < 1e-9) return "Objeto en el punto focal: los rayos reflejados son paralelos y no se forma ninguna imagen.";
      const di = 1 / (1 / F - 1 / p.d), m = -di / p.d;
      return di > 0 ? r`imagen real $${f2(di)}$ frente al espejo, aumento $${f2(m)}$ (al revés)` : r`imagen virtual $${f2(-di)}$ detrás del espejo, aumento $${f2(m)}$ (vertical, más grande)`;
    },
    goal: (p) => Math.abs(1 / (1 / F - 1 / p.d) / -p.d - 2) < 1e-9,
    hint: "Para una imagen vertical ampliada, el objeto debe estar más cerca que el punto focal.",
    solution: { d: 1 },
  };
}
// Malus: fraction of polarised light through a polariser at angle th
const malus = (th) => Math.cos((th * Math.PI) / 180) ** 2;

// light from A = (0, 3) in air to B = (6, −3) in glass (n = 1.5), crossing the surface y = 0 at x: time ∝ AP + 1.5·PB
const fermatT = (x) => Math.hypot(x, 3) + 1.5 * Math.hypot(6 - x, 3);
const FERMAT_BEST = (() => { let best = 0; for (let x = 0; x <= 6; x += 0.0005) if (fermatT(x) < fermatT(best)) best = x; return best; })();
const fermatX = (t) => { const u = (1 - Math.cos((Math.PI * t) / 6)) / 2; return 0.2 + 5.6 * u; };

export default {
  id: 'light',
  subject: 'physics',
  title: "Luz y óptica",
  level: "Intermedio",
  cover: 'light',
  tagline: "Espejos, lentes, arco iris, fibra óptica y polarización: siguiendo los rayos de luz.",
  description: r`Trace los rayos de luz mientras rebotan en los espejos, se curvan en agua y vidrio, quedan atrapados dentro de fibras ópticas y se enfocan a través de lentes. Luego divida la luz blanca en un arco iris, vea lo que hacen los espejos curvos y descubra la dirección oculta del movimiento de la luz: la polarización.`,
  prereq: "Trigonometría, y Ondas y oscilaciones",
  chapters: [
    {
      title: "Rebotar y doblar",
      summary: "Reflexión, refracción y reflexión interna total.",
      lessons: [
        {
          id: 'reflection',
          title: "Reflexión",
          summary: "Espejos e imágenes",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "La ley de la reflexión.",
              body: r`Un rayo que golpea un espejo rebota en el **mismo ángulo** al que llegó. Ambos ángulos se miden desde la **normal**, la línea perpendicular a la superficie:
$$\theta_\text{in} = \theta_\text{salida}$$`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -0.6, ymax: 3.4, grid: false, axes: false, maxWidth: 520,
                params: { a: { min: 5, max: 85, step: 1, value: 35, label: r`$\theta$`, color: 'amber', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const th = p.a * D, L = 3.2;
                  return [
                    s('rect', { x: plot.X(-4), y: plot.Y(0), width: plot.X(4) - plot.X(-4), height: 10, class: 'fl-muted' }),
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(0), y2: plot.Y(3.3), stroke: 'var(--ink-3)', 'stroke-dasharray': '5 5', 'stroke-width': 1.5 }),
                    s('line', { x1: plot.X(-L * Math.sin(th)), y1: plot.Y(L * Math.cos(th)), x2: plot.X(0), y2: plot.Y(0), stroke: 'var(--amber)', 'stroke-width': 4 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(L * Math.sin(th)), y2: plot.Y(L * Math.cos(th)), stroke: 'var(--amber)', 'stroke-width': 4 }),
                    s('text', { x: plot.X(-0.55), y: plot.Y(1.2), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: `${p.a}°` }),
                    s('text', { x: plot.X(0.55), y: plot.Y(1.2), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: `${p.a}°` }),
                  ];
                },
              },
            },
            {
              type: 'mcq',
              title: "Espejo de cuerpo entero",
              prompt: "¿Cuál es el espejo de pared más corto en el que puedes ver todo tu cuerpo, de pies a cabeza?",
              choices: [
                { t: "La mitad de tu altura", ok: true },
                { t: "Tu altura completa", why: "Sorprendentemente, sólo necesitas la mitad. La luz de tus pies se refleja en el espejo a medio camino entre tus ojos y tus pies." },
                { t: "Depende de qué tan lejos estés", why: "¡Curiosamente no es así! Dar un paso atrás hace que la imagen sea más pequeña, pero también reduce la parte del espejo que usas, en la misma cantidad." },
              ],
              hint: "Los ángulos iguales significan que la luz de los dedos de los pies rebota en el espejo a la altura intermedia entre los dedos de los pies y los ojos. La luz de la parte superior de tu cabeza rebota a medio camino entre tu cabeza y tus ojos. ¿A qué distancia están esos dos puntos?",
              explain: r`La luz de los dedos de los pies llega a los ojos rebotando en el espejo en el punto medio (en altura) entre los ojos y los dedos de los pies. Lo mismo ocurre con la parte superior de tu cabeza. Así, el espejo sólo necesita ocupar la mitad de tu altura, estés donde estés.`,
            },
            {
              type: 'numeric',
              title: "Ángulo con la superficie",
              widget: {
                kind: 'figure', h: 220, label: "Un rayo que incide en un espejo a 25° de su superficie, con la normal discontinua", maxWidth: 480,
                draw: () => {
                  const H = [300, 175], a = (25 * Math.PI) / 180, In = [H[0] - 220 * Math.cos(a), H[1] - 220 * Math.sin(a)];
                  return [Dw.box(90, H[1], 420, 14, 'blue', { soft: true, stroke: 'ink', rx: 0 }), Dw.label(500, H[1] + 34, "espejo", { size: 13, anchor: 'end', color: 'ink-2' }),
                    Dw.seg(H, [H[0], 20], { color: 'ink-3', width: 2, dash: '6 5' }), Dw.label(H[0] + 8, 32, "normales", { size: 13, anchor: 'start', color: 'ink-2' }),
                    Dw.pointer(In[0], In[1], H[0] - 4, H[1] - 2, 'amber', 3), ...Dw.angle(H, [90, H[1]], In, { r: 80, text: '25°', color: 'amber', lr: 100 }),
                    ...Dw.angle(H, In, [H[0], 20], { r: 50, text: '?', color: 'coral', lr: 68, size: 17 })];
                },
              },
              prompt: "Un rayo incide en un espejo a 25° de la superficie del espejo (no respecto de la normal). ¿Cuál es su ángulo de reflexión, medido desde la normal?",
              unit: '°',
              answer: 65,
              wrong: [{ v: 25, why: r`Los ángulos se miden desde la normal, que es perpendicular a la superficie: $90° - 25°$.` }],
              explain: r`El ángulo desde la normal es $90° - 25° = 65°$. Se refleja a 65° de la normal (que nuevamente está a 25° de la superficie).`,
            },
            {
              type: 'mcq',
              title: "¿Dónde está la imagen?",
              prompt: "Estás parado a 2 m frente a un espejo plano. ¿Dónde parece estar tu imagen?",
              choices: [
                { t: "2 m detrás del espejo, es decir, a 4 m de ti", ok: true },
                { t: "En la superficie del espejo", why: "Los rayos reflejados parecen venir de un punto situado detrás del espejo, tan lejos como detrás de él." },
                { t: "1 m detrás del espejo", why: "La imagen está tan detrás del espejo como el objeto está delante de él." },
              ],
              explain: r`Extienda los rayos reflejados hacia atrás: se encuentran en un punto 2 m **detrás** del espejo. Esa es una **imagen virtual**: la luz en realidad no proviene de allí, simplemente se ve así. Para fotografiarse en un espejo, enfoca la cámara a 4 m de distancia.`,
            },
            { /*ix:light.reflection*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La mitad de tu altura",
              body: r`Mides 1,80 m de altura con los ojos a 1,68 m, frente a un espejo de pared. Desliza los bordes inferior y superior del espejo para hacerlo lo más **corto** posible mientras aún puedas ver la parte superior de tu cabeza y los dedos de tus pies. Luego prueba con una distancia diferente.`,
              widget: {
                kind: 'graph', stackSliders: true, equal: true, xmin: -2.85, xmax: 2.85, ymin: -0.35, ymax: 2.1, grid: false, axes: false, maxWidth: 560,
                params: {
                  d: { min: 0.5, max: 2.5, step: 0.1, value: 1.5, label: "distancia", color: 'blue', format: (v) => `${fix(v, 1)} m` },
                  lo: { min: 0.3, max: 1.2, step: 0.02, value: 0.3, label: "abajo", color: 'teal', format: (v) => `${fix(v, 2)} m` },
                  hi: { min: 1.4, max: 2.1, step: 0.02, value: 1.9, label: "arriba", color: 'teal', format: (v) => `${fix(v, 2)} m` },
                },
                extra: ({ plot, p, s }) => {
                  const eye = 1.68, X = (v) => plot.X(v), Y = (v) => plot.Y(v), lw = { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
                  const ln = (x1, y1, x2, y2, st) => s('line', { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), ...lw, ...st });
                  const person = (x, st) => [
                    ln(x - 0.12, 0, x, 0.85, st), ln(x + 0.12, 0, x, 0.85, st), ln(x, 0.85, x, 1.52, st),
                    ln(x, 1.4, x - 0.2, 0.95, st), ln(x, 1.4, x + 0.2, 0.95, st),
                    s('circle', { cx: X(x), cy: Y(1.66), r: X(0.14) - X(0), fill: 'var(--card)', ...st }),
                  ];
                  const els = [
                    s('line', { x1: X(-2.85), y1: Y(0), x2: X(2.85), y2: Y(0), stroke: 'var(--line-2)', 'stroke-width': 2 }),
                    s('text', { x: X(-p.d), y: Y(-0.25), 'text-anchor': 'middle', class: 'lbl halo-text', style: 'fill: var(--ink-3); font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "tu imagen" }),
                    s('text', { x: X(p.d), y: Y(-0.25), 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "tu" }),
                    s('line', { x1: X(0), y1: Y(0), x2: X(0), y2: Y(2.1), stroke: 'var(--line-2)', 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }),
                    ...person(-p.d, { stroke: 'var(--ink-3)', 'stroke-width': 2.5, 'stroke-dasharray': '5 5', opacity: 0.6 }),
                  ];
                  // a ray from a point at height y on you to your eye bounces off the mirror halfway up between them
                  for (const y of [1.8, 0]) {
                    const m = (y + eye) / 2, hit = m >= p.lo - 1e-9 && m <= p.hi + 1e-9, col = y ? 'var(--amber)' : 'var(--coral)';
                    els.push(ln(0, m, -p.d, y, { stroke: col, 'stroke-width': 1.5, 'stroke-dasharray': '3 5', opacity: 0.6 }));
                    els.push(ln(p.d, y, 0, m, { stroke: col, 'stroke-width': 3, opacity: hit ? 1 : 0.25 }));
                    els.push(ln(0, m, p.d, eye, { stroke: col, 'stroke-width': 3, opacity: hit ? 1 : 0.25 }));
                  }
                  els.push(s('rect', { x: X(0) - 5, y: Y(p.hi), width: 10, height: Math.max(0, Y(p.lo) - Y(p.hi)), rx: 3, class: 'fl-teal' }));
                  els.push(...person(p.d, { stroke: 'var(--ink)', 'stroke-width': 3 }));
                  els.push(s('circle', { cx: X(p.d), cy: Y(eye), r: 4, class: 'fl-blue' }));
                  return els;
                },
                readout: (p) => {
                  const head = 1.74 >= p.lo - 1e-9 && 1.74 <= p.hi + 1e-9, toes = 0.84 >= p.lo - 1e-9 && 0.84 <= p.hi + 1e-9;
                  return `espejo **${fix(Math.max(0, p.hi - p.lo), 2)} m** largo · cabeza ${head ? '✓' : '✗'} · dedos de los pies ${toes ? '✓' : '✗'}`;
                },
                goal: (p) => p.lo <= 0.84 + 1e-9 && p.hi >= 1.74 - 1e-9 && p.hi - p.lo <= 0.9 + 1e-9,
                hint: "Levante el borde inferior hasta que el rayo coralino de los dedos de sus pies esté a punto de fallar, luego baje el borde superior hasta que el rayo ámbar de su cabeza esté a punto de fallar.",
                solution: { d: 1.5, lo: 0.84, hi: 1.74 },
              },
              explain: r`El espejo más corto va desde 0,84 m hasta 1,74 m: **0,90 m**, exactamente la mitad de tu altura. Su imagen está tan detrás del cristal como usted está delante, por lo que cada rayo desde su ojo hasta un punto de la imagen cruza el espejo **a mitad de camino** y, por lo tanto, a medio camino entre su ojo y ese punto. Cambia la distancia y los rayos se inclinan, pero aún inciden en el cristal a 0,84 m y 1,74 m. El lugar donde cuelga el espejo importa tanto como su longitud: si colocas un espejo demasiado alto, los dedos de tus pies desaparecerán.`,
            },
            {
              type: 'numeric',
              title: "Dos espejos en ángulo recto.",
              prompt: r`Dos espejos se encuentran en ángulo recto. ¿Cuántas imágenes de un objeto entre ellas ves? (Utilice $\frac{360°}{\theta} - 1$.)`,
              answer: 3,
              explain: r`Imágenes $\frac{360}{90} - 1 = 3$. En $60°$ verías 5, el principio del caleidoscopio. Una de las tres imágenes de la esquina es especial: no está invertida de izquierda a derecha.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Reflector de esquina",
              body: r`Dos espejos se encuentran en ángulo recto. Un rayo incide en un espejo y luego en el otro.`,
              prompt: "¿En qué dirección termina viajando el rayo?",
              choices: [
                { t: "Exactamente por donde vino (paralelo al rayo entrante)", ok: true },
                { t: "A 90° del rayo entrante.", why: r`Cada rebote hace girar el rayo, y dos rebotes en espejos perpendiculares lo hacen girar 180° completos.` },
                { t: "Depende del ángulo en el que entró.", why: "Para cualquier ángulo entrante (dentro de la esquina), los dos rebotes lo envían directamente hacia atrás." },
              ],
              explain: r`El primer espejo invierte un componente de la dirección del rayo y el segundo invierte el otro: $(x, y) \to (-x, -y)$, que está hacia atrás. Los astronautas del Apolo dejaron conjuntos de reflectores angulares en la Luna. Los científicos todavía hacen rebotar láseres sobre ellos para medir la distancia entre la Tierra y la Luna con una precisión de milímetros.`,
            },
          ],
          recap: [
            "Ángulo de incidencia = ángulo de reflexión, ambos medidos desde la normal.",
            "Un espejo plano crea una imagen virtual tan atrás como el objeto que está delante.",
            "Los reflectores de esquina devuelven la luz directamente al lugar de origen.",
          ],
        },
        {
          id: 'refraction',
          title: "Refracción",
          summary: "Ley de snell",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "En el vaso",
              body: r`La luz pasa del aire (arriba) a un material con índice de refracción $n_2$ (abajo). Cambia el ángulo y el material.`,
              widget: refraction({ angle: 45 }),
              after: r`Al entrar en un material más denso (un $n$ más grande), el rayo se curva **hacia** la normal. De frente ($\theta_1 = 0$), no se dobla en absoluto.`,
            },
            {
              type: 'mcq',
              title: "Paja doblada",
              prompt: "Una pajita en un vaso de agua parece rota en la superficie del agua. ¿Por qué?",
              choices: [
                { t: "La luz cambia de dirección al pasar del agua al aire.", ok: true },
                { t: "El agua magnifica la pajita.", why: "Hay algo de aumento, pero la \"ruptura\" proviene de la curvatura de la luz en la superficie." },
                { t: "La pajita realmente se dobla", why: "Sácalo: está perfectamente recto." },
              ],
              explain: r`La luz viaja más lentamente en el agua que en el aire y se **dobla** cuando cruza el límite. Tu cerebro supone que la luz viaja en línea recta, por lo que coloca la parte sumergida de la pajita en el lugar equivocado.`,
            },
            {
              type: 'explain',
              title: "Ley de snell",
              body: r`Cada material tiene un **índice de refracción**: $n = c/v$, la velocidad de la luz en el vacío dividida por su velocidad en el material. Aire $\approx 1.00$, agua $= 1.33$, vidrio $\approx 1.5$, diamante $= 2.42$.

La flexión sigue la **ley de Snell**:
$$n_1 \sin\theta_1 = n_2 \sin\theta_2$$

¿Por qué la desaceleración causa flexión? Imagínese una columna de soldados marchando en ángulo sobre el barro. El lado que llega primero al barro frena primero, por lo que toda la columna gira.`,
            },
            { /*anim:light*/
              type: 'explain',
              kicker: "Explora",
              title: "¿Por qué la luz se curva?",
              body: r`Observa cómo los {blue:wavefronts} (crestas de la onda de luz) llegan en un ángulo desde el aire al vidrio, donde la luz viaja 1,5 veces más lento. Piense en una fila de manifestantes que pasan del pavimento al barro.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.2, ymax: 2.2, grid: false, axes: false, maxWidth: 520, clipExtra: true,
                animate: { param: 't', speed: 0.6, max: 1, autoplay: true },
                under: ({ plot, s }) => [s('rect', { x: plot.X(-3), y: plot.Y(0), width: plot.X(3) - plot.X(-3), height: plot.Y(-2.2) - plot.Y(0), class: 'fl-blue-soft' })],
                extra: ({ plot, p, s }) => {
                  const n = 1.5, t1 = (40 * Math.PI) / 180, t2 = Math.asin(Math.sin(t1) / n), lam = 0.7, els = [];
                  const d1 = [Math.sin(t1), -Math.cos(t1)], d2 = [Math.sin(t2), -Math.cos(t2)];
                  // crest m: in air, d1·r = (m + t)λ; in glass, d2·r = (m + t)λ/n. Both meet on the surface.
                  for (let m = -14; m <= 14; m++) {
                    const c = (m + (p.t % 1)) * lam, x0 = c / Math.sin(t1); // where this crest touches the surface
                    // each crest runs at right angles to its direction of travel: up into the air, down into the glass
                    const pA = [x0 + 6 * Math.cos(t1), 6 * Math.sin(t1)], pB = [x0, 0], pC = [x0 - 6 * Math.cos(t2), -6 * Math.sin(t2)];
                    els.push(s('path', { d: `M${plot.X(pA[0])} ${plot.Y(pA[1])}L${plot.X(pB[0])} ${plot.Y(pB[1])}L${plot.X(pC[0])} ${plot.Y(pC[1])}`, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.5 }));
                  }
                  // a ray, perpendicular to the crests
                  els.push(s('path', { d: `M${plot.X(-1.9 * d1[0] / -d1[1])} ${plot.Y(1.9)}L${plot.X(0)} ${plot.Y(0)}L${plot.X(2.1 * d2[0] / -d2[1])} ${plot.Y(-2.1)}`, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-dasharray': '8 6' }));
                  els.push(s('line', { x1: plot.X(-3), x2: plot.X(3), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 2 }));
                  els.push(s('text', { x: plot.X(-2.85), y: plot.Y(1.95), class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--ink-3)', text: "aire" }));
                  els.push(s('text', { x: plot.X(-2.85), y: plot.Y(-1.95), class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--ink-3)', text: "vidrio" }));
                  return els;
                },
                readout: () => r`las crestas están $1.5\times$ más juntas en el cristal · la luz cambia de $40°$ a $25.4°$ desde lo normal`,
              },
              after: r`El extremo de cada cresta que llega primero al cristal es el primero en desacelerar, mientras que el resto sigue corriendo en el aire, por lo que toda la cresta gira, como una línea de manifestantes que giran mientras un extremo se adentra en el barro. Las crestas mantienen su sincronización, por lo que en el vaso más lento se agrupan más juntas. Al hacer coincidir las crestas a lo largo de la superficie se obtiene exactamente la ley de Snell: $\frac{\sin\theta_1}{v_1} = \frac{\sin\theta_2}{v_2}$.`,
            },
            { /*anim2:light*/
              type: 'explain',
              kicker: "Explora",
              title: "El camino más rápido",
              body: r`Otra forma de verlo, encontrada por Pierre de Fermat en 1662. La luz pasa de $A$ en el aire a $B$ en el vidrio, donde viaja 1,5 veces más lentamente. Prueba diferentes puntos de cruce en la superficie; a la derecha está el tiempo de viaje {violet:} para cada uno.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.6, xmax: 14.2, ymin: -3.6, ymax: 3.6, grid: false, axes: false, maxWidth: 660,
                animate: { param: 't', speed: 1, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const x = fermatX(p.t), els = [];
                  const T = (x0, y0, text, col = 'ink-2', anchor = 'middle') => s('text', { x: plot.X(x0), y: plot.Y(y0), 'text-anchor': anchor, class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--${col})`, text });
                  els.push(s('rect', { x: plot.X(-0.6), y: plot.Y(0), width: plot.X(6.6) - plot.X(-0.6), height: plot.Y(-3.6) - plot.Y(0), class: 'fl-blue-soft' }));
                  els.push(s('line', { x1: plot.X(-0.6), x2: plot.X(6.6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  // the quickest path, faint, and the path being tried
                  els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(3)}L${plot.X(FERMAT_BEST)} ${plot.Y(0)}L${plot.X(6)} ${plot.Y(-3)}`, fill: 'none', stroke: 'var(--teal)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
                  els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(3)}L${plot.X(x)} ${plot.Y(0)}L${plot.X(6)} ${plot.Y(-3)}`, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  for (const [px, py, lab] of [[0, 3, 'A'], [6, -3, 'B']]) { els.push(s('circle', { cx: plot.X(px), cy: plot.Y(py), r: 5.5, class: 'fl-ink' })); els.push(T(px + 0.35, py + 0.2, lab, 'ink', 'start')); }
                  els.push(T(5.6, 2.6, "aire"), T(0.9, -2.6, "vidrio", 'blue'));
                  // travel time against crossing point: x from 0 to 6 maps to 7.6 to 13.8; time from 10 to 13.5 maps to −3 to 3
                  const GX = (q) => plot.X(7.6 + q * (6.2 / 6)), GY = (tm) => plot.Y(-3 + ((tm - 10) * 6) / 3.5), curve = [];
                  for (let i = 0; i <= 120; i++) { const q = (6 * i) / 120; curve.push(`${i ? 'L' : 'M'}${GX(q).toFixed(1)} ${GY(fermatT(q)).toFixed(1)}`); }
                  els.push(s('line', { x1: GX(0), x2: GX(6), y1: GY(10), y2: GY(10), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('path', { d: curve.join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 }));
                  els.push(s('line', { x1: GX(FERMAT_BEST), x2: GX(FERMAT_BEST), y1: GY(10), y2: GY(fermatT(FERMAT_BEST)), stroke: 'var(--teal)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  els.push(s('circle', { cx: GX(x), cy: GY(fermatT(x)), r: 6, class: 'fl-amber' }));
                  els.push(T(10.7, -3.45, "punto de cruce"), T(7.6, 3.25, "tiempo de viaje", 'violet', 'start'));
                  return els;
                },
                readout: (p) => { const x = fermatX(p.t), s1 = x / Math.hypot(x, 3), s2 = (6 - x) / Math.hypot(6 - x, 3); return `cruce en $x = ${fix(x, 2)}$ · tiempo ${fix(fermatT(x), 3)} (${fix(fermatT(FERMAT_BEST), 3)} más rápido) · $\\sin\\theta_1 / \\sin\\theta_2 = ${fix(s1 / s2, 2)}$`; },
              },
              after: r`La línea recta de $A$ a $B$ no es la más rápida: pasa demasiado tiempo en el cristal lento. La luz toma el camino en **menos tiempo**, doblándose en la superficie para viajar un poco más lejos en el aire rápido y menos en el vidrio lento. En el cruce más rápido, $\frac{\sin\theta_1}{\sin\theta_2}$ sale exactamente a 1,5, la relación de velocidades: nuevamente la ley de Snell. Así es como un socorrista debe correr hacia un nadador: más adelante en la playa, luego un baño más corto.`,
            },
            {
              type: 'numeric',
              title: "En el agua",
              prompt: r`La luz incide en el agua ($n = 1.33$) a 45° de lo normal. ¿Cuál es el ángulo de refracción? ($\sin 45° = 0.707$)`,
              unit: '°',
              answer: Math.asin(Math.sin(45 * D) / 1.33) / D,
              tol: 0.3,
              wrong: [{ v: 45, why: "La luz se desvía cuando entra en el agua: se ralentiza." }, { v: 70, tol: 1, why: "Al entrar en un medio más denso, la luz se curva *hacia* lo normal, por lo que el ángulo se hace más pequeño." }],
              explain: r`$\sin\theta_2 = \frac{1.00 \times 0.707}{1.33} \approx 0.532$, entonces $\theta_2 \approx 32.1°$. Menos de 45°: doblado hacia lo normal.`,
            },
            {
              type: 'numeric',
              title: "Velocidad en vidrio",
              prompt: r`¿A qué velocidad viaja la luz en vidrio con $n = 1.5$? ($c = 3.0 \times 10^8$ m/s.) Da tu respuesta en unidades de $10^8$ m/s.`,
              unit: r`$\times 10^8$ m/s`,
              answer: 2,
              wrong: [{ v: 4.5, why: r`$v = c/n$: divide, no multipliques.` }],
              explain: r`$v = \frac{c}{n} = \frac{3.0 \times 10^8}{1.5} = 2.0 \times 10^8$ m/s: dos tercios de su velocidad en el vacío.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Pesca submarina",
              prompt: "Ves un pez en un estanque claro y quieres arponearlo. ¿Adónde deberías apuntar?",
              choices: [
                { t: "Debajo de donde parece estar el pez", ok: true },
                { t: "Justo donde aparece", why: "La luz se curva en la superficie, por lo que el pez no está donde mira." },
                { t: "Arriba donde aparece", why: "La luz del pez se desvía de lo normal cuando sale del agua, lo que hace que el pez parezca *más alto* de lo que realmente es." },
              ],
              explain: r`La luz del pez se desvía de lo normal cuando sale del agua. Si se remonta en línea recta, parece provenir de un punto **sobre** el pez real. Entonces el pez es más profundo de lo que parece y debes apuntar debajo de él. También es la razón por la que las piscinas parecen menos profundas de lo que realmente son.`,
            },
          ],
          recap: [
            r`Índice de refracción $n = c/v$: la luz es más lenta en materiales más densos.`,
            r`Ley de Snell: $n_1\sin\theta_1 = n_2\sin\theta_2$.`,
            "Al entrar en un material más denso, la luz se desvía hacia la normal. Al dejarlo, la luz se aleja.",
          ],
        },
        {
          id: 'tir',
          title: "Luz atrapada",
          summary: "Reflexión interna total",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Vidrio que se escapa",
              body: r`Ahora la luz comienza **dentro** del vidrio ($n = 1.5$, abajo) e intenta salir al aire (arriba). Aumenta el ángulo.`,
              widget: refraction({ n1Top: 1, n2Bottom: 1.5, fromBelow: true, angle: 25, nParam: false }),
              after: r`Al salir del cristal, el rayo se desvía de lo normal. Más allá de cierto ángulo, no puede salir en absoluto. **Toda** la luz se refleja hacia el interior: **reflexión interna total**.`,
            },
            {
              type: 'explain',
              title: "El ángulo crítico",
              body: r`La reflexión interna total comienza cuando el rayo refractado roza la superficie, en $\theta_2 = 90°$:
$$n_1 \sin\theta_c = n_2 \sin 90° \quad\Rightarrow\quad \sin\theta_c = \frac{n_2}{n_1}$$
Sólo ocurre al pasar de un material más lento a uno más rápido (de un $n$ más grande a un $n$ más pequeño).`,
            },
            {
              type: 'interactive',
              title: "Encuentra el ángulo crítico",
              body: r`Para que el vidrio ($n = 1.5$) salga al aire, encuentre el ángulo de grado entero **más pequeño** en el que se produce la reflexión interna total.`,
              widget: refraction({
                n1Top: 1, n2Bottom: 1.5, fromBelow: true, angle: 30, nParam: false,
                goal: (p) => (p.a === 42 ? true : { ok: false, msg: 1.5 * Math.sin(p.a * D) > 1 ? `En ${p.a}° está atrapado. ¿Pero comienza en un ángulo más pequeño?` : `En ${p.a}° todavía se escapa algo de luz.` }),
                solution: { a: 42 },
              }),
              explain: r`$\sin\theta_c = \frac{1}{1.5} \approx 0.667$, entonces $\theta_c \approx 41.8°$. A 41° se escapa algo de luz. A 42° y más, todo se refleja.`,
            },
            {
              type: 'numeric',
              title: "Diamantes",
              prompt: r`El diamante tiene $n = 2.42$. ¿Cuál es su ángulo crítico (al aire)?`,
              unit: '°',
              answer: Math.asin(1 / 2.42) / D,
              tol: 0.3,
              wrong: [{ v: 41.8, tol: 0.3, why: "Ese es el valor del vidrio. Utilice n = 2,42." }],
              explain: r`$\sin\theta_c = \frac{1}{2.42} \approx 0.413$, entonces $\theta_c \approx 24.4°$. Un ángulo crítico tan pequeño atrapa la luz dentro de un diamante bien tallado, haciéndola rebotar hasta que escapa por la parte superior. Por eso los diamantes brillan.`,
            },
            {
              type: 'numeric',
              title: "Atrapado en el agua",
              prompt: r`El agua tiene un índice de refracción de 1,33. ¿Cuál es su ángulo crítico para que la luz intente escapar al aire ($\sin\theta_c = \frac1n$)? (Grados, 1 decimal).`,
              unit: '°',
              answer: Math.asin(1 / 1.33) * 180 / Math.PI,
              tol: 0.1,
              explain: r`$\theta_c \approx 48.8°$. Mira hacia arriba desde el agua y verá que todo el cielo se comprime en un círculo de 97° de ancho ("ventana de Snell"); afuera se ven reflejos del fondo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Fibra optica",
              prompt: "¿Cómo transportan las fibras ópticas luz (y datos de Internet) a lo largo de kilómetros, incluso en las curvas?",
              choices: [
                { t: "La luz sigue golpeando las paredes más allá del ángulo crítico, por lo que se refleja totalmente una y otra vez.", ok: true },
                { t: "Las fibras están recubiertas de espejos.", why: "Los espejos absorben un poco de luz en cada rebote. Tras miles de rebotes, la luz se desvanecería. La reflexión interna total no pierde casi nada." },
                { t: "La luz sigue naturalmente al vidrio curvado", why: "La luz viaja en línea recta. Rebota en las curvas." },
              ],
              explain: r`La luz desciende en zigzag por el núcleo de vidrio, siempre golpeando el límite en un ángulo de mirada más allá del ángulo crítico, por lo que se refleja casi sin pérdida. La mayor parte del tráfico de Internet del mundo viaja de esta manera, como pulsos de luz en fibras más delgadas que un cabello.`,
            },
          ],
          recap: [
            "Al pasar de una n alta a una n baja, la luz se aleja de lo normal.",
            r`Más allá del ángulo crítico, $\sin\theta_c = n_2/n_1$, toda la luz se refleja.`,
            "La reflexión interna total hace que los diamantes brillen y alimenta la fibra óptica.",
          ],
        },
      ],
    },
    {
      title: "Lentes y color",
      summary: "Enfocar la luz y dividirla.",
      lessons: [
        {
          id: 'lenses',
          title: "Lentes",
          summary: "Diagramas de rayos e imágenes.",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Diagramas de rayos",
              body: r`Dos rayos fáciles localizan cualquier imagen: uno que viaja **paralelo** al eje (se curva a través del punto focal lejano F) y otro a través del **centro** de la lente (sigue recto). Donde se encuentran, se forma una imagen. Mueve el objeto {teal:}.`,
              widget: lensDiagram({ dO: 6, f: 2 }),
              after: r`Lejos: una pequeña imagen **real** invertida (la luz realmente converge allí, por lo que podrías captarla en una pantalla). Más cerca que F: los rayos se extienden y se ve una imagen **virtual** más grande y vertical. Esa es una lupa.`,
            },
            {
              type: 'mcq',
              title: "Punto de quema",
              prompt: "Una lupa sostenida a la luz del sol puede enfocar la luz hacia un punto brillante. ¿Por qué allí?",
              choices: [
                { t: "La lente desvía todos los rayos solares paralelos para que se encuentren en un punto, el punto focal.", ok: true },
                { t: "La lente produce más luz.", why: "Una lente sólo redirige la luz. Reúne una gran área de luz solar en un lugar pequeño." },
                { t: "el vaso se calienta", why: "El vaso se mantiene frío. El calor proviene de toda la luz concentrada en un solo lugar." },
              ],
              explain: r`Una lente **convergente** es más gruesa en el medio. La refracción en sus superficies curvas dobla los rayos paralelos hacia adentro para que se encuentren en el **punto focal**, una distancia $f$ (la **distancia focal**) de la lente.`,
            },
            {
              type: 'explain',
              title: "La ecuación de la lente delgada",
              body: r`Las distancias obedecen
$$\frac{1}{f} = \frac{1}{d_o} + \frac{1}{d_i}$$
y la ampliación es $m = -\frac{d_i}{d_o}$. Un $m$ negativo significa que la imagen está al revés. Un $d_i$ negativo significa una imagen virtual, en el mismo lado que el objeto.`,
            },
            {
              type: 'numeric',
              title: "¿Dónde está la imagen?",
              prompt: "Un objeto está a 6 cm de una lente convergente con una distancia focal de 2 cm. ¿A qué distancia de la lente está la imagen?",
              unit: 'cm',
              answer: 3,
              wrong: [{ v: 4, why: r`$\frac{1}{d_i} = \frac12 - \frac16 = \frac13$, no $6 - 2$.` }, { v: 1.5, why: r`$\frac{1}{d_i} = \frac{1}{f} - \frac{1}{d_o}$. Resta, no sumes.` }],
              explain: r`$\frac{1}{d_i} = \frac{1}{2} - \frac{1}{6} = \frac{3 - 1}{6} = \frac{1}{3}$, entonces $d_i = 3$ cm. Ampliación $= -\frac36 = -0.5$: la mitad del tamaño, al revés.`,
            },
            {
              type: 'interactive',
              title: "Mismo tamaño",
              body: r`La lente tiene una distancia focal 2. Coloque el objeto de modo que la imagen tenga **el mismo tamaño** que el objeto (ampliación $-1$).`,
              widget: lensDiagram({
                dO: 7, f: 2, fixF: true,
                goal: (p) => (p.d === 4 ? true : { ok: false, msg: p.d < 2 ? "Esto da una imagen virtual ampliada." : p.d > 4 ? "La imagen es más pequeña que el objeto. Acércate." : "La imagen es más grande que el objeto. Aléjate más." }),
                solution: { d: 4 },
              }),
              explain: r`$m = -1$ necesita $d_i = d_o$. Luego $\frac{1}{f} = \frac{2}{d_o}$, entonces $d_o = 2f = 4$. Al doble de la distancia focal, la imagen tiene el mismo tamaño, al revés, y también en $2f$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Lupa",
              prompt: "Una lupa tiene f = 10 cm. Lo sostienes a 5 cm de un sello. ¿Cuál es la ampliación?",
              answer: 2,
              wrong: [{ v: -2, why: r`$d_i = -10$ (virtual), entonces $m = -\frac{d_i}{d_o} = -\frac{-10}{5} = +2$: vertical.` }, { v: 0.5, why: r`$\frac{1}{d_i} = \frac{1}{10} - \frac15 = -\frac{1}{10}$, entonces $d_i = -10$ cm.` }],
              explain: r`$\frac{1}{d_i} = \frac{1}{10} - \frac{1}{5} = -\frac{1}{10}$, es decir $d_i = -10$ cm (virtual, en el lado del sello). $m = -\frac{-10}{5} = +2$: vertical y dos veces más grande.`,
            },
          ],
          recap: [
            "Las lentes convergentes desvían los rayos paralelos a través del punto focal.",
            r`$\frac1f = \frac{1}{d_o} + \frac{1}{d_i}$ y $m = -\frac{d_i}{d_o}$.`,
            "Más allá de F: imagen real invertida. Interior F: imagen virtual, vertical y ampliada.",
          ],
        },
        {
          id: 'color',
          title: "Color y espectro",
          summary: "Prismas, arcoíris y cielos azules.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "El color es longitud de onda.",
              body: r`La luz es una onda y su color lo establece su **longitud de onda**. La luz visible va desde aproximadamente **700 nm (roja)** hasta aproximadamente **400 nm (violeta)**, donde 1 nm es una milmillonésima de metro.

El vidrio tiene un índice de refracción ligeramente diferente para cada longitud de onda: el violeta se curva un poco más que el rojo. Esta dispersión de colores se llama **dispersión**.`,
              widget: {
                kind: 'figure', w: 600, h: 230, label: "Prisma que dispersa la luz blanca.",
                draw: ({ s }) => {
                  const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#5e35b1'];
                  const els = [s('path', { d: 'M230 200 L330 30 L430 200 Z', class: 'fl-blue-soft', stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  els.push(s('line', { x1: 40, y1: 150, x2: 282, y2: 118, stroke: 'var(--ink)', 'stroke-width': 5 }));
                  cols.forEach((c, i) => {
                    els.push(s('line', { x1: 282, y1: 118, x2: 378, y2: 122 + i * 4, stroke: c, 'stroke-width': 2.5 }));
                    els.push(s('line', { x1: 378, y1: 122 + i * 4, x2: 580, y2: 150 + i * 14, stroke: c, 'stroke-width': 4 }));
                  });
                  els.push(s('text', { x: 50, y: 136, class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "luz blanca" }));
                  return els;
                },
              },
            },
            {
              type: 'mcq',
              title: "Prisma de newton",
              prompt: "En 1666, Isaac Newton hizo pasar la luz del sol a través de un prisma de vidrio y vio una banda de colores del arco iris. ¿Qué concluyó?",
              choices: [
                { t: "La luz blanca es una mezcla de todos los colores.", ok: true },
                { t: "El cristal añadió color a la luz.", why: "Newton demostró que esto estaba mal: un segundo prisma podría recombinar los colores nuevamente en luz blanca." },
                { t: "La luz del sol es secretamente roja.", why: "Todos los colores estaban ahí y se recombinan en blanco." },
              ],
              explain: r`Newton demostró que la luz blanca es una **mezcla** de colores y que el prisma simplemente los separa. Un segundo prisma invertido los fusiona nuevamente en blanco.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál se dobla más?",
              prompt: "En un prisma, ¿qué color se curva más?",
              cols: 2,
              choices: [
                { t: "violeta", ok: true },
                { t: "rojo", why: "El rojo tiene la longitud de onda más larga y es el que menos se curva." },
                { t: "Verde", why: "El verde está en el medio. Las longitudes de onda más cortas se curvan más." },
                { t: "De todos modos", why: "Si todos se inclinaran por igual, no habría arcoíris." },
              ],
              explain: r`El vidrio tiene un índice de refracción ligeramente más alto para longitudes de onda más cortas, por lo que el violeta se curva más y el rojo menos.`,
            },
            {
              type: 'mcq',
              title: "Arcoiris",
              prompt: "Para ver un arco iris, ¿dónde debe estar el Sol?",
              choices: [
                { t: "detrás de ti", ok: true },
                { t: "Frente a ti, detrás de la lluvia", why: "Las gotas de lluvia envían luz hacia el lado donde se encuentra el Sol. El sol tiene que estar detrás de ti." },
                { t: "Directamente encima", why: "Con el Sol alto en el cielo, el arco iris estaría debajo del horizonte. Los arcoíris son mejores temprano en la mañana o al final de la tarde." },
              ],
              explain: r`La luz del sol entra en una gota de lluvia, se refleja en la parte posterior y sale inclinada unos **42°** desde la dirección por la que entró, un poco más o menos para cada color. Entonces el arco forma un círculo de 42° alrededor del punto directamente opuesto al Sol: la sombra de tu cabeza.`,
            },
            {
              type: 'numeric',
              title: "Frecuencia de verde",
              prompt: r`La luz verde tiene una longitud de onda de unos 550 nm. ¿Cuál es su frecuencia $f = \frac{c}{\lambda}$, en unidades de $10^{14}$ Hz? (2 decimales.)`,
              unit: "$\\times 10^{14}$Hz",
              answer: 3e8 / 550e-9 / 1e14,
              tol: 0.01,
              explain: r`$\frac{3 \times 10^8}{550 \times 10^{-9}} \approx 5.45 \times 10^{14}$ Hz: más de medio millón de billones de oscilaciones por segundo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué el cielo es azul?",
              prompt: "Las moléculas de aire dispersan las longitudes de onda cortas con mucha más fuerza que las largas. ¿Qué explica eso?",
              choices: [
                { t: "Cielos azules durante el día y atardeceres rojos.", ok: true },
                { t: "Sólo atardeceres rojos", why: "También explica el cielo azul: la luz azul dispersa llega a tus ojos desde todas las direcciones." },
                { t: "¿Por qué las nubes son blancas?", why: "Las nubes son blancas porque las gotas de agua son grandes y dispersan todos los colores por igual. Ese es un efecto diferente." },
              ],
              explain: r`Esta **dispersión de Rayleigh** crece como $1/\lambda^4$, por lo que la luz azul (alrededor de 450 nm) se dispersa aproximadamente 6 veces más que la roja (alrededor de 700 nm). Una luz azul dispersa llena el cielo. Al atardecer, la luz del sol atraviesa mucho más aire, por lo que la mayor parte del azul se dispersa fuera del haz antes de llegar a ti, dejando rojos y naranjas. (El violeta se dispersa aún más, pero la luz del sol tiene menos y nuestros ojos son menos sensibles a ella).`,
            },
          ],
          recap: [
            "La luz blanca es una mezcla de colores. El color corresponde a la longitud de onda (de aproximadamente 400 a 700 nm).",
            "Dispersión: el violeta se curva más que el rojo, lo que forma prismas y arcoíris.",
            "La dispersión de Rayleigh (proporcional a 1/λ⁴) hace que el cielo sea azul y los atardeceres rojos.",
          ],
        },
      ],
    },
    {
      title: "Espejos y polarización",
      summary: "Reflejos curvos y la dirección del meneo de la luz.",
      lessons: [
        {
          id: 'mirrors',
          title: "Espejos curvos",
          summary: "Cóncavo y convexo",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Enfocar por reflexión",
              body: r`Un espejo **cóncavo** (curvado hacia adentro, como el cuenco de una cuchara) refleja rayos paralelos hacia un punto focal $F$, a medio camino entre el espejo y su centro de curvatura: $f = \frac{R}{2}$. Un espejo **convexo** (curvado hacia afuera) difunde los rayos, como si vinieran de un punto focal detrás de él.

Los espejos curvos obedecen a la misma ecuación que las lentes: $\frac{1}{d_o} + \frac{1}{d_i} = \frac{1}{f}$, con aumento $m = -\frac{d_i}{d_o}$.`,
            },
            {
              type: 'numeric',
              title: "Longitud focal",
              prompt: r`Un espejo cóncavo tiene un radio de curvatura de 40 cm. ¿Cuál es su distancia focal?`,
              unit: 'cm',
              answer: 20,
              wrong: [{ v: 40, why: "El punto focal está a medio camino del centro de curvatura: f = R/2." }, { v: 80, why: "Reduzca a la mitad el radio, no lo duplique." }],
              explain: r`$f = \frac{40}{2} = 20$ cm.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un espejo de afeitar",
              prompt: r`Este espejo cóncavo tiene una distancia focal 2. Mueve el objeto (verde azulado) para encontrar dónde da una **imagen vertical dos veces más grande**, como un espejo de afeitar o de maquillaje.`,
              widget: mirrorDiagram(),
              explain: r`En $d_o = 1$ (la mitad de la distancia focal), $\frac{1}{d_i} = \frac12 - 1 = -\frac12$, entonces $d_i = -2$: una imagen virtual detrás del espejo, con $m = -\frac{-2}{1} = 2$. Avanza más allá de $F$ y la imagen se voltea: ¡pruébalo con una cuchara!`,
            },
            {
              type: 'mcq',
              title: "Faros y platos",
              prompt: r`El faro de un automóvil tiene una bombilla en el punto focal de un espejo cóncavo. ¿Qué hace el espejo?`,
              choices: [
                { t: "Envía la luz como un haz casi paralelo.", ok: true },
                { t: "Enfoca la luz a un punto delante del coche.", why: "La luz procedente del punto focal se refleja en paralelo: lo contrario del enfoque." },
                { t: "Difunde la luz en todas direcciones.", why: "Eso es lo que haría un espejo convexo." },
              ],
              explain: r`Los rayos son reversibles: los rayos paralelos se enfocan en $F$, por lo que los rayos de $F$ salen paralelos. Las antenas parabólicas, los hornos solares y los telescopios reflectores utilizan la misma geometría al revés, reuniendo ondas paralelas en un punto.`,
            },
            {
              type: 'numeric',
              title: "Un espejo de seguridad",
              prompt: r`Un espejo de taller convexo tiene una distancia focal $-0.5$ m. Un cliente se encuentra a 2 m de distancia. Usando $\frac{1}{d_i} = \frac{1}{f} - \frac{1}{d_o}$ y $m = -\frac{d_i}{d_o}$, ¿cuál es el aumento? (1 decimal).`,
              answer: 0.2,
              tol: 0.01,
              wrong: [{ v: -0.2, tol: 0.01, why: "Los espejos convexos forman imágenes verticales: m es positivo." }, { v: 4, why: "Los espejos convexos hacen que las cosas parezcan más pequeñas." }],
              explain: r`$\frac{1}{d_i} = -2 - 0.5 = -2.5$, entonces $d_i = -0.4$ my $m = -\frac{-0.4}{2} = 0.2$: una imagen vertical de un quinto del tamaño. Los espejos convexos cambian de tamaño por un amplio campo de visión.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Más cerca de lo que parecen",
              prompt: r`Los espejos del lado del pasajero a menudo llevan la advertencia "los objetos en el espejo están más cerca de lo que parecen". ¿Por qué?`,
              choices: [
                { t: "Son convexos: las imágenes se reducen, por lo que los coches parecen más pequeños y, por tanto, más lejanos de lo que están.", ok: true },
                { t: "Son cóncavos, magnificando todo.", why: "Un espejo cóncavo haría que los coches parecieran más grandes y más cercanos." },
                { t: "El cristal ralentiza la luz.", why: "El efecto proviene de la curva del espejo, no del cristal." },
              ],
              explain: r`Tu cerebro juzga la distancia en parte por el tamaño aparente. El espejo convexo ofrece una visión amplia del carril siguiente, pero a costa de que los coches miren más lejos, de ahí la advertencia legalmente requerida en EE.UU.`,
            },
          ],
          recap: [
            r`Los espejos cóncavos enfocan en $f = R/2$; Los espejos convexos difunden la luz.`,
            r`Ecuación del espejo: $\frac1{d_o} + \frac1{d_i} = \frac1f$, aumento $-\frac{d_i}{d_o}$.`,
            "En el interior f un espejo cóncavo magnifica; Los espejos convexos siempre se encogen.",
          ],
        },
        {
          id: 'polarisation',
          title: "Polarización",
          summary: "La dirección del meneo",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "¿De qué manera ondula la luz?",
              body: r`La luz es una onda transversal: su campo eléctrico se mueve **a través** de la dirección de viaje. La luz ordinaria del Sol o de una bombilla **no está polarizada**, es un revoltijo de todas las direcciones de movimiento. Un **filtro polarizador** deja pasar sólo la parte de la onda que se mueve a lo largo de su eje.

Después de un filtro, la luz se **polariza**: se mueve en una sola dirección.`,
            },
            {
              type: 'numeric',
              title: "El primer filtro",
              prompt: r`La luz no polarizada pasa a través de un filtro polarizador. ¿Qué porcentaje de su intensidad pasa (filtro ideal)?`,
              unit: '%',
              answer: 50,
              wrong: [{ v: 100, why: "Sólo pasa el componente a lo largo del eje del filtro." }, { v: 0, why: "En promedio, la mitad de las direcciones confusas logran pasar." }],
              explain: r`En promedio, la mitad: el filtro mantiene un componente de cada movimiento orientado aleatoriamente, y $\cos^2$ promedia $\frac12$ en todos los ángulos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La ley de malus",
              prompt: r`La luz polarizada se encuentra con un segundo filtro girado en un ángulo $\theta$ con respecto al primero. La fracción transmitida es $\cos^2\theta$ (ley de Malus). Gire el segundo filtro para que solo pase el **25%**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.2, xmax: 3.2, ymin: -1.5, ymax: 1.5, grid: false, axes: false, maxWidth: 480,
                params: { th: { min: 0, max: 90, step: 1, value: 20, label: "ángulo θ", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const a = (p.th * Math.PI) / 180, u = plot.X(1) - plot.X(0), els = [];
                  els.push(s('circle', { cx: plot.X(-1.6), cy: plot.Y(0), r: 1.2 * u, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  els.push(s('line', { x1: plot.X(-1.6), y1: plot.Y(-1.1), x2: plot.X(-1.6), y2: plot.Y(1.1), stroke: 'var(--blue)', 'stroke-width': 4 }));
                  els.push(s('circle', { cx: plot.X(1.6), cy: plot.Y(0), r: 1.2 * u, class: 'fl-amber', opacity: 0.15 + 0.6 * malus(p.th), stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  els.push(s('line', { x1: plot.X(1.6 - 1.1 * Math.sin(a)), y1: plot.Y(-1.1 * Math.cos(a)), x2: plot.X(1.6 + 1.1 * Math.sin(a)), y2: plot.Y(1.1 * Math.cos(a)), stroke: 'var(--violet)', 'stroke-width': 4 }));
                  els.push(s('text', { x: plot.X(-1.6), y: plot.Y(-1.4), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "primer filtro" }));
                  els.push(s('text', { x: plot.X(1.6), y: plot.Y(-1.4), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "segundo filtro" }));
                  return els;
                },
                readout: (p) => r`$\cos^2 ${p.th}° = ${malus(p.th).toFixed(3)}$: $${(100 * malus(p.th)).toFixed(1)}\%$ transmitido`,
                goal: (p) => Math.abs(malus(p.th) - 0.25) < 0.005,
                hint: r`Necesitas $\cos\theta = \frac12$.`,
                solution: { th: 60 },
              },
              explain: r`$\cos 60° = \frac12$, entonces $\cos^2 60° = \frac14$. A 90° los filtros se "cruzan" y bloquean todo. Girar una lente de un par de gafas de sol polarizadas frente a la otra muestra esto maravillosamente.`,
            },
            {
              type: 'mcq',
              title: "Deslumbramiento cortante",
              prompt: r`La luz reflejada en el agua o en una carretera está parcialmente polarizada **horizontalmente**. ¿Cómo se diseñan las gafas de sol polarizadas para reducir este resplandor?`,
              choices: [
                { t: "Sus filtros tienen ejes verticales, bloqueando la reflexión polarizada horizontalmente.", ok: true },
                { t: "Sus filtros tienen ejes horizontales.", why: "Eso pasaría el resplandor y bloquearía el resto de la luz." },
                { t: "Oscurecen toda la luz por igual", why: "Se trata de gafas polarizadas ordinarias; Los polarizadores bloquean selectivamente el resplandor reflejado." },
              ],
              explain: r`Los pescadores los usan para ver el agua y los fotógrafos usan filtros polarizadores para oscurecer el cielo y eliminar reflejos. Incline la cabeza mientras los usa cerca de un lago y el resplandor volverá.`,
            },
            {
              type: 'numeric',
              title: "El ángulo de Brewster",
              prompt: r`En el **ángulo de Brewster**, $\tan\theta_B = n$, la luz reflejada está completamente polarizada. Para el agua ($n = 1.33$), ¿qué es? (1 decimal).`,
              unit: '°',
              answer: (Math.atan(1.33) * 180) / Math.PI,
              tol: 0.06,
              wrong: [{ v: (Math.atan(1 / 1.33) * 180) / Math.PI, tol: 0.06, why: r`$\tan\theta_B = n$, no $1/n$.` }],
              explain: r`$\tan^{-1} 1.33 \approx 53.1°$ desde la vertical (lo normal). La luz del sol que se refleja en un lago en este ángulo (el Sol a unos 37° sobre el horizonte) está casi perfectamente polarizada, lo que las gafas de sol polarizadas bloquean por completo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tres filtros",
              prompt: r`Dos polarizadores cruzados (a 0° y 90°) bloquean toda la luz. Ahora deslice un tercer filtro a 45° **entre** ellos. ¿Qué fracción de la luz original no polarizada pasa? (3 decimales).`,
              answer: 0.125,
              tol: 0.001,
              wrong: [{ v: 0, why: "Sorprendentemente, añadir un filtro deja pasar la luz: el filtro central gira la polarización." }, { v: 0.25, why: r`Comience con $\frac12$ desde el primer filtro, luego $\cos^2 45°$ dos veces.` }],
              explain: r`$\frac12 \times \cos^2 45° \times \cos^2 45° = \frac12 \times \frac12 \times \frac12 = \frac18$. ¡Agregar un filtro **aumenta** la luz! Cada filtro repolariza la luz a lo largo de su propio eje, una pista de cómo funciona la medición en la mecánica cuántica.`,
            },
          ],
          recap: [
            "Los filtros polarizadores sólo dejan pasar la luz que se mueve a lo largo de su eje; la luz no polarizada pierde la mitad.",
            r`Ley de Malus: fracción transmitida $\cos^2\theta$.`,
            r`Los reflejos están polarizados, completamente en el ángulo de Brewster $\tan\theta_B = n$.`,
          ],
        },
      ],
    },
  ],
};
