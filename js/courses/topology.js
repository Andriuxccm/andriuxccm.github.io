import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;

// ── trefoil knot diagram: find crossings numerically, alternate over/under, split into 3 arcs ──
const TX = (t) => Math.sin(t) + 2 * Math.sin(2 * t);
const TY = (t) => Math.cos(t) - 2 * Math.cos(2 * t);
const TREFOIL = (() => {
  const N = 720, pts = [];
  for (let i = 0; i <= N; i++) {
    const t = (2 * Math.PI * i) / N;
    pts.push([TX(t), TY(t), t]);
  }
  const hits = [];
  const seg = (i) => [pts[i], pts[i + 1]];
  for (let i = 0; i < N; i++) {
    for (let j = i + 2; j < N; j++) {
      if (i === 0 && j === N - 1) continue;
      const [[x1, y1, t1], [x2, y2]] = seg(i), [[x3, y3, t3], [x4, y4]] = seg(j);
      const d = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3);
      if (Math.abs(d) < 1e-12) continue;
      const u = ((x3 - x1) * (y4 - y3) - (y3 - y1) * (x4 - x3)) / d;
      const v = ((x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1)) / d;
      if (u >= 0 && u < 1 && v >= 0 && v < 1) hits.push([t1 + (u * 2 * Math.PI) / N, t3 + (v * 2 * Math.PI) / N]);
    }
  }
  const occ = hits.flat().sort((a, b) => a - b); // 6 passes through crossings, in order along the curve
  const unders = occ.filter((_, k) => k % 2 === 1); // alternate: over, under, over, under…
  // arcs run from one under-pass to the next
  const arcs = unders.map((u, k) => [u, k + 1 < unders.length ? unders[k + 1] : unders[0] + 2 * Math.PI]);
  return { arcs, crossings: hits };
})();
const COLS = ['coral', 'blue', 'teal'];
const NAMES = ['coral', 'blue', 'teal'];

// ── morphing a polygon or star into a circle ──
const polyR = (n, th) => { const a = (2 * Math.PI) / n, m = ((th % a) + a) % a; return Math.cos(Math.PI / n) / Math.cos(m - Math.PI / n); };
const SHAPES = [
  { name: "cuadrado", r: (th) => polyR(4, th - Math.PI / 4) },
  { name: "triangulo", r: (th) => polyR(3, th - Math.PI / 2) },
  { name: "estrella", r: (th) => 0.62 + 0.38 * Math.cos(5 * (th - Math.PI / 2)) },
];
const morphR = (p, th) => (1 - p.t) * SHAPES[p.shape].r(th) + p.t * 0.85;

// ── a paper band with k half-twists, viewed from above at an angle ──
const BAND_W = 0.45;
const band = (k, u, v) => { const c = Math.cos((k * (u - Math.PI / 2)) / 2), sn = Math.sin((k * (u - Math.PI / 2)) / 2), r = 1 + v * BAND_W * c; return [r * Math.cos(u), r * Math.sin(u), v * BAND_W * sn]; };
const view = ([x, y, z]) => [x, 0.5 * y + 0.85 * z, y]; // screen x, screen y, depth (larger = further away)
const bandExtra = ({ plot, s }, k, bugT) => {
  const n = 120, quads = [];
  for (let i = 0; i < n; i++) {
    const u0 = (2 * Math.PI * i) / n, u1 = (2 * Math.PI * (i + 1)) / n;
    for (const [v0, v1] of [[-1, 0], [0, 1]]) {
      const P = [band(k, u0, v0), band(k, u1, v0), band(k, u1, v1), band(k, u0, v1)].map(view);
      const area = (P[1][0] - P[0][0]) * (P[3][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[3][0] - P[0][0]);
      quads.push({ P, depth: (P[0][2] + P[1][2] + P[2][2] + P[3][2]) / 4, front: area > 0, edge: v0 === -1 ? [P[0], P[1]] : [P[3], P[2]] });
    }
  }
  quads.sort((a, b) => b.depth - a.depth);
  const pt = (q) => `${plot.X(q[0]).toFixed(1)} ${plot.Y(q[1]).toFixed(1)}`;
  const els = quads.map(({ P, front, edge }) => {
    const fill = front ? 'var(--blue-soft)' : 'var(--coral-soft)';
    return s('g', {}, [
      s('path', { d: `M${P.map(pt).join('L')}Z`, fill, stroke: fill, 'stroke-width': 1 }),
      s('path', { d: `M${pt(edge[0])}L${pt(edge[1])}`, stroke: 'var(--amber)', 'stroke-width': 3, 'stroke-linecap': 'round' }),
    ]);
  });
  if (bugT !== undefined) {
    let d = '';
    for (let i = 0; i <= 200; i++) d += `${i ? 'L' : 'M'}${pt(view(band(k, (bugT * i) / 200, 1)))}`;
    els.push(s('path', { d, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    const [bx, by] = view(band(k, 0, 1));
    els.push(s('circle', { cx: plot.X(bx), cy: plot.Y(by), r: 5, fill: 'var(--card)', stroke: 'var(--coral)', 'stroke-width': 2.5 }));
    const [x, y] = view(band(k, bugT, 1));
    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 8, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2.5 }));
  }
  return els;
};

// ── a square with glued edges: single arrows (bottom/top) and double arrows (left/right) ──
const glueArrows = ({ plot, s }, kleinFlip) => {
  const head = (x, y, dx, dy) => { const X = plot.X(x), Y = plot.Y(y), L = 9; return `M${X - dx * L - dy * L * 0.7} ${Y + dy * L - dx * L * 0.7}L${X} ${Y}L${X - dx * L + dy * L * 0.7} ${Y + dy * L + dx * L * 0.7}`; };
  let d = head(0.55, 0, 1, 0) + head(0.55, 1, 1, 0);
  d += head(0, 0.5, 0, 1) + head(0, 0.58, 0, 1);
  d += kleinFlip ? head(1, 0.5, 0, -1) + head(1, 0.42, 0, -1) : head(1, 0.5, 0, 1) + head(1, 0.58, 0, 1);
  return [
    s('rect', { x: plot.X(0), y: plot.Y(1), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1), fill: 'var(--surface-2)', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
    s('path', { d, fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ];
};
// path of a ship in the glued square [0,1]²; with klein, crossing the left/right edges flips it top-to-bottom
const shipPath = (x0, y0, th, dist, klein) => {
  let x = x0, y = y0, dx = Math.cos(th), dy = Math.sin(th), flip = false;
  const segs = [[[x, y]]], step = 0.004;
  for (let d = 0; d < dist - 1e-9; d += step) {
    const h = Math.min(step, dist - d);
    x += dx * h; y += dy * h;
    let wrap = false;
    if (x >= 1 - 1e-12 || x < 0) { x = x >= 1 - 1e-12 ? x - 1 : x + 1; wrap = true; if (klein) { y = 1 - y; dy = -dy; flip = !flip; } }
    if (y >= 1 || y < 0) { y = y >= 1 ? y - 1 : y + 1; wrap = true; }
    if (wrap) segs.push([]);
    segs[segs.length - 1].push([x, y]);
  }
  return { segs, x, y, dx, dy, flip };
};
const shipExtra = (ctx, x0, y0, th, dist, klein) => {
  const { plot, s } = ctx, P = shipPath(x0, y0, th, dist, klein);
  const d = P.segs.filter((g) => g.length > 1).map((g) => 'M' + g.map(([x, y]) => `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('L')).join('');
  // the ship is a letter F: its "up" direction is perpendicular to its heading, reversed when mirrored
  const f = [P.dx, P.dy], g = [-P.dy * (P.flip ? -1 : 1), P.dx * (P.flip ? -1 : 1)], sz = 0.055;
  const loc = (a, b) => `${plot.X(P.x + sz * (a * f[0] + b * g[0])).toFixed(1)} ${plot.Y(P.y + sz * (a * f[1] + b * g[1])).toFixed(1)}`;
  return [
    ...glueArrows(ctx, klein),
    s('path', { d, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-linecap': 'round' }),
    s('circle', { cx: plot.X(x0), cy: plot.Y(y0), r: 5, fill: 'var(--card)', stroke: 'var(--coral)', 'stroke-width': 2.5 }),
    s('path', { d: `M${loc(-0.3, -1)}L${loc(-0.3, 1)}L${loc(0.5, 1)}M${loc(-0.3, 0.1)}L${loc(0.3, 0.1)}`, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ];
};

// ── figure-eight knot: x = (2 + cos 2t) cos 3t, y = (2 + cos 2t) sin 3t, height z = sin 4t ──
const FX = (t) => (2 + Math.cos(2 * t)) * Math.cos(3 * t), FY = (t) => (2 + Math.cos(2 * t)) * Math.sin(3 * t), FZ = (t) => Math.sin(4 * t);
const FIG8 = (() => {
  const N = 1440, pts = [];
  for (let i = 0; i <= N; i++) { const t = (2 * Math.PI * i) / N; pts.push([FX(t), FY(t), t]); }
  const hits = [];
  for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) {
    if (i === 0 && j === N - 1) continue;
    const [x1, y1, t1] = pts[i], [x2, y2] = pts[i + 1], [x3, y3, t3] = pts[j], [x4, y4] = pts[j + 1];
    const d = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3);
    if (Math.abs(d) < 1e-12) continue;
    const u = ((x3 - x1) * (y4 - y3) - (y3 - y1) * (x4 - x3)) / d, v = ((x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1)) / d;
    if (u >= 0 && u < 1 && v >= 0 && v < 1) { const a = t1 + (u * 2 * Math.PI) / N, b = t3 + (v * 2 * Math.PI) / N; hits.push(FZ(a) > FZ(b) ? { over: a, under: b } : { over: b, under: a }); }
  }
  const unders = hits.map((h) => h.under).sort((a, b) => a - b);
  const arcs = unders.map((u, k) => [u, k + 1 < unders.length ? unders[k + 1] : unders[0] + 2 * Math.PI]);
  const arcOf = (t) => arcs.findIndex(([a, b]) => (t >= a && t < b) || (t + 2 * Math.PI >= a && t + 2 * Math.PI < b));
  // each crossing: [over arc, incoming under arc, outgoing under arc]
  const crossings = hits.map(({ over, under }) => { const k = unders.indexOf(under); return [arcOf(over), (k + arcs.length - 1) % arcs.length, k]; });
  return { arcs, crossings };
})();

// ── vector fields with a zero at the origin, and the index of a loop around a point ──
const FIELDS = [
  { name: "fuente", f: (x, y) => [x, y] },
  { name: "fregadero", f: (x, y) => [-x, -y] },
  { name: "vórtice", f: (x, y) => [-y, x] },
  { name: "silla de montar", f: (x, y) => [x, -y] },
  { name: "dipolo", f: (x, y) => [x * x - y * y, 2 * x * y] },
  { name: "silla de mono", f: (x, y) => [x * x - y * y, -2 * x * y] },
];
const fieldIndex = (f, cx, cy, r) => {
  let tot = 0, prev = null;
  for (let i = 0; i <= 720; i++) {
    const t = (2 * Math.PI * i) / 720, [u, v] = f(cx + r * Math.cos(t), cy + r * Math.sin(t)), a = Math.atan2(v, u);
    if (prev !== null) { let d = a - prev; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; tot += d; }
    prev = a;
  }
  return Math.round(tot / (2 * Math.PI));
};
const fieldExtra = ({ plot, s, arrow }, f, cx, r) => {
  const els = [], L = 0.32;
  for (let x = -3; x <= 3.01; x += 0.6) for (let y = -3; y <= 3.01; y += 0.6) {
    const [u, v] = f(x, y), m = Math.hypot(u, v);
    if (m < 1e-9) continue;
    els.push(arrow(plot.X(x - (L * u) / m / 2), plot.Y(y - (L * v) / m / 2), plot.X(x + (L * u) / m / 2), plot.Y(y + (L * v) / m / 2), { color: 'var(--ink-3)', width: 2, head: 7 }));
  }
  els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(0), r: plot.X(r) - plot.X(0), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }));
  for (let i = 0; i < 12; i++) {
    const t = (2 * Math.PI * i) / 12, x = cx + r * Math.cos(t), y = r * Math.sin(t), [u, v] = f(x, y), m = Math.hypot(u, v);
    if (m < 1e-9) continue;
    els.push(arrow(plot.X(x), plot.Y(y), plot.X(x + (0.5 * u) / m), plot.Y(y + (0.5 * v) / m), { color: 'var(--coral)', width: 3, head: 9 }));
  }
  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-ink' }));
  return els;
};

// ── fixed points of a piecewise-linear function through (0,y0), (¼,y1), …, (1,y4) ──
const pwY = (p) => [p.y0, p.y1, p.y2, p.y3, p.y4];
const pwF = (x, p) => { const ys = pwY(p), i = Math.min(3, Math.floor(x * 4)), u = x * 4 - i; return ys[i] + (ys[i + 1] - ys[i]) * u; };
const pwFixed = (p) => {
  const ys = pwY(p), g = ys.map((y, k) => y - k / 4), out = [];
  for (let k = 0; k < 5; k++) if (Math.abs(g[k]) < 1e-9) out.push(k / 4);
  for (let k = 0; k < 4; k++) {
    if (Math.abs(g[k]) < 1e-9 && Math.abs(g[k + 1]) < 1e-9) return null; // a whole segment on the diagonal
    if (g[k] * g[k + 1] < 0 && Math.abs(g[k]) > 1e-9 && Math.abs(g[k + 1]) > 1e-9) out.push(k / 4 + (0.25 * g[k]) / (g[k] - g[k + 1]));
  }
  return out.sort((a, b) => a - b);
};

// ── a map of a square park, shrunk, turned and dropped inside the park ──
const PARK = { pond: [1.1, 2.9, 0.55], path: [[0, 0.9], [1.2, 1.3], [2.4, 1.1], [4, 2.3]], trees: [[3, 3.2], [3.4, 2.8], [2.7, 3.5], [0.6, 0.4]] };
const mapPt = (p, [x, y]) => { const a = (p.th * Math.PI) / 180, X = x - 2, Y = y - 2; return [p.cx + p.s * (X * Math.cos(a) - Y * Math.sin(a)), p.cy + p.s * (X * Math.sin(a) + Y * Math.cos(a))]; };
const mapFixed = (p) => {
  const a = (p.th * Math.PI) / 180, dr = 1 - p.s * Math.cos(a), di = -p.s * Math.sin(a), nr = p.cx - 2, ni = p.cy - 2, den = dr * dr + di * di;
  return [2 + (nr * dr + ni * di) / den, 2 + (ni * dr - nr * di) / den];
};
const parkDraw = ({ plot, s }, T, strong) => {
  const P = (q) => { const [x, y] = T(q); return `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; };
  const w = strong ? 2.5 : 2, els = [];
  els.push(s('path', { d: `M${P([0, 0])}L${P([4, 0])}L${P([4, 4])}L${P([0, 4])}Z`, fill: strong ? 'var(--card)' : 'var(--teal-soft)', stroke: strong ? 'var(--ink)' : 'var(--teal)', 'stroke-width': w, opacity: strong ? 0.92 : 1 }));
  let pond = '';
  for (let i = 0; i <= 40; i++) { const t = (2 * Math.PI * i) / 40; pond += `${i ? 'L' : 'M'}${P([PARK.pond[0] + PARK.pond[2] * Math.cos(t), PARK.pond[1] + PARK.pond[2] * Math.sin(t)])}`; }
  els.push(s('path', { d: pond + 'Z', fill: 'var(--blue-soft)', stroke: 'var(--blue)', 'stroke-width': w }));
  els.push(s('path', { d: 'M' + PARK.path.map(P).join('L'), fill: 'none', stroke: 'var(--amber)', 'stroke-width': strong ? 3 : 5, 'stroke-linecap': 'round' }));
  for (const t of PARK.trees) { const [x, y] = T(t); els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: strong ? 4 : 9, class: 'fl-green' })); }
  return els;
};

// a park 4 by 3; the map is the park shrunk by k, turned by θ, and laid with its centre at m
const parkMap = (t) => { const th = 0.5 + 0.9 * Math.sin(0.31 * t), k = 0.36, mx = 2 + 0.9 * Math.cos(0.23 * t), my = 1.5 + 0.6 * Math.sin(0.41 * t); return { th, k, mx, my }; };
const parkT = ({ th, k, mx, my }, [x, y]) => { const dx = x - 2, dy = y - 1.5, c = k * Math.cos(th), s = k * Math.sin(th); return [mx + c * dx - s * dy, my + s * dx + c * dy]; };
const parkFixed = (m) => { let z = [2, 1.5]; for (let i = 0; i < 60; i++) z = parkT(m, z); return z; };

export default {
  id: 'topology',
  subject: 'math',
  title: "Topología",
  level: "Avanzado",
  cover: 'topology',
  tagline: "Geometría de la lámina de caucho: agujeros, torceduras, nudos, bolas peludas y puntos fijos.",
  description: r`En topología, una taza de café y un donut tienen la misma forma. Explore lo que sobrevive al estiramiento y la flexión: agujeros, superficies unilaterales como la tira de Möbius, la característica de Euler, nudos que no se pueden desatar, el teorema que dice que no se puede peinar una bola peluda, mundos construidos pegando los bordes de un cuadrado y por qué cada mapa de un parque colocado dentro de ese parque tiene un punto exactamente sobre el lugar que muestra.`,
  prereq: "Teoría de grafos",
  chapters: [
    {
      title: "Formas elásticas",
      summary: "Lo que sobrevive a la flexión.",
      lessons: [
        {
          id: 'rubber',
          title: "Geometría de la lámina de caucho",
          summary: "Una taza es un donut",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Olvídate de longitudes y ángulos",
              body: r`En **topología**, las formas están hechas de caucho infinitamente elástico. Puedes estirarlos, aplastarlos, doblarlos y torcerlos, pero no **rasgarlos**, **cortarlos** ni **pegarlos**. Dos formas son iguales (**homeomorfas**) si una se puede deformar en la otra.

Entonces, un cubo es lo mismo que una esfera, y una taza de café (un agujero, en el mango) es lo mismo que un donut. Los topólogos bromean diciendo que no pueden distinguir el desayuno del café.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Aplastándose en un círculo",
              body: r`Un cuadrado, un triángulo y una estrella son todos iguales para un topólogo: cada uno puede deformarse suavemente hasta formar un círculo. Elige una forma y desliza la deformación. Los puntos de colores muestran que cada punto tiene un compañero en el círculo: nada se rompe ni se superpone.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 380,
                params: {
                  shape: { min: 0, max: 2, step: 1, value: 0, label: "forma", color: 'violet', format: (v) => SHAPES[v].name },
                  t: { min: 0, max: 1, step: 0.01, value: 0, label: "deformar", color: 'teal', format: (v) => `${Math.round(v * 100)}%` },
                },
                curves: [{ param: { x: (th, p) => morphR(p, th) * Math.cos(th), y: (th, p) => morphR(p, th) * Math.sin(th), t0: 0, t1: 2 * Math.PI }, color: 'violet', width: 3.5, n: 400 }],
                points: ['coral', 'amber', 'teal', 'blue', 'pink', 'green', 'coral', 'amber'].map((c, k) => ({ x: (p) => morphR(p, (k * Math.PI) / 4 + 0.3) * Math.cos((k * Math.PI) / 4 + 0.3), y: (p) => morphR(p, (k * Math.PI) / 4 + 0.3) * Math.sin((k * Math.PI) / 4 + 0.3), color: c })),
                readout: (p) => (p.t === 1 ? `El ${SHAPES[p.shape].name} se ha convertido en un círculo ✓` : p.t === 0 ? `A ${SHAPES[p.shape].name}: esquinas y lados rectos…` : "…que no importan en topología"),
              },
              after: r`Las esquinas, las aristas rectas y las longitudes desaparecen en la topología. Un **homeomorfismo** es exactamente este tipo de deformación continua y reversible: los puntos cercanos permanecen cerca y no se fusionan dos puntos. Lo que no puede desaparecer es un **agujero**: ninguna deformación convierte un círculo en un disco lleno o en una figura de 8.`,
            },
            {
              type: 'mcq',
              title: "Letras",
              prompt: r`Trate las letras mayúsculas como formas hechas de alambre fino. ¿Qué letra es topológicamente igual a **O**?`,
              cols: 2,
              choices: [
                { t: 'D', ok: true },
                { t: 'B', why: "B tiene dos agujeros. O tiene uno." },
                { t: 'C', why: "C no tiene agujero: se puede enderezar formando una línea, pero O no puede sin cortar." },
                { t: 'X', why: "X tiene un punto donde se unen cuatro hilos. O no tiene tal unión." },
              ],
              explain: r`O y D son ambos un solo bucle. (P y A son más complicados: cada uno tiene un bucle más una cola o patas, por lo que no son lo mismo que O.) Contar agujeros y uniones es un primer paso hacia la clasificación topológica de las formas.`,
            },
            {
              type: 'multi',
              title: "Letras con unión",
              prompt: r`Nuevamente trate las letras (en una fuente simple) como cables. ¿Qué letras son topológicamente iguales a **T**? Seleccionar todo.`,
              cols: 3,
              choices: [
                { t: 'Y', ok: true },
                { t: 'E', ok: true },
                { t: 'F', ok: true },
                { t: 'K', why: "En K, cuatro hebras se unen en un punto, como en X. T tiene una unión de tres hebras." },
                { t: 'H', why: "H tiene dos uniones donde se encuentran tres hilos. T tiene sólo uno." },
                { t: 'L', why: "L no tiene ningún cruce: su esquina se puede enderezar, por lo que L es igual a I." },
              ],
              explain: r`Lo que importa es el número de **uniones** y cuántos hilos se encuentran en cada una. T, Y, E y F tienen cada uno exactamente un punto donde se unen tres hilos (en E y F las esquinas son simplemente curvas, que se pueden enderezar). Las curvas no cuentan; los puntos de bifurcación lo hacen.`,
            },
            {
              type: 'mcq',
              title: "Agujeros en las cosas",
              prompt: r`¿Cuántos agujeros tiene topológicamente una pajita para beber?`,
              cols: 2,
              choices: [
                { t: "uno", ok: true },
                { t: "Dos: uno en cada extremo", why: "Aplasta la pajita cada vez más corta: se convierte en un anillo plano, un solo agujero." },
                { t: "Ninguno", why: "No puedes encoger la pajita hasta convertirla en un bulto sólido sin romperla. No se puede eliminar un bucle alrededor." },
              ],
              explain: r`Aplasta una pajita y se convierte en un anillo con un agujero, como un donut. Los "dos extremos" son dos aberturas del **mismo** agujero. (Esta pregunta divide a Internet, pero los topólogos están de acuerdo: uno).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Agujeros en una camiseta",
              prompt: r`Una camiseta tiene cuatro aberturas: la cintura, el cuello y dos mangas. Topológicamente ¿cuántos agujeros tiene?`,
              cols: 2,
              choices: [
                { t: '3', ok: true },
                { t: '4', why: "Estire la cintura abriéndola bien y extienda la camisa. La cintura se convierte en el borde exterior, no en un agujero." },
                { t: '2', why: "El cuello y ambas mangas quedan como agujeros separados una vez que la cintura se estira hacia el borde." },
                { t: '1', why: "Cuenta las aberturas que quedan dentro de la forma aplanada." },
              ],
              explain: r`Estire la cintura abriéndose hacia afuera hasta que la camisa quede plana como un disco: su borde es la cintura anterior, y el cuello y las dos mangas se convierten en **tres agujeros** en el disco. (La pajita funciona de la misma manera: dos aberturas, un agujero).`,
            },
          ],
          recap: [
            "La topología permite estirar y doblar, pero no rasgar ni pegar.",
            "Una taza y un donut son iguales: ambos tienen un agujero.",
            "Contar agujeros es un invariante topológico clave.",
          ],
        },
        {
          id: 'mobius',
          title: "La franja de Moebius",
          summary: "Una superficie con un lado",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Medio giro",
              body: r`Toma una tira de papel, dé **medio giro** a un extremo y pegue los extremos con cinta adhesiva. Esta es una **tira de Möbius** (August Möbius, 1858).

Dibuja una línea a lo largo del medio sin levantar el bolígrafo. Vuelve al principio habiendo cubierto **ambos** "lados" del papel. La tira de Möbius tiene sólo **un lado** y sólo **un borde**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cuenta los giros",
              body: r`Aquí hay una banda de papel con cualquier cantidad de **medias vueltas**. El borde está dibujado en ámbar y los dos colores muestran en qué dirección mira hacia usted cada hoja de papel. Cuenta los lados y los bordes para cada número de giros.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 520,
                params: { k: { min: 0, max: 3, step: 1, value: 1, label: "medias vueltas", color: 'violet' } },
                extra: (ctx) => bandExtra(ctx, ctx.p.k),
                readout: (p) => (p.k % 2 ? `${p.k} medio giro${p.k > 1 ? 's' : ''}: **un** lado y **un** borde` : `Medios giros ${p.k}: **dos** lados y **dos** bordes`),
              },
              after: r`Con un número **par** de medias vueltas, la banda tiene dos lados y dos bordes, como un bucle normal. Con un número **impar** tiene sólo uno de cada, como la tira de Möbius. Las bandas unilaterales con 1 y 3 medias vueltas son topológicamente la misma superficie; sólo se diferencian en cómo se sientan en el espacio.`,
            },
            {
              type: 'interactive',
              title: "Un borde",
              body: r`Un insecto camina por el borde ámbar de una tira de Möbius (media vuelta). Muévalo hasta que regrese por primera vez a su punto inicial (el círculo hueco).`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 520,
                params: { t: { min: 0, max: 6 * Math.PI, step: Math.PI / 24, value: 0, label: "caminar", color: 'coral', format: (v) => `Vueltas ${(v / (2 * Math.PI)).toFixed(2)}` } },
                extra: (ctx) => bandExtra(ctx, 1, ctx.p.t),
                readout: (p) => { const laps = p.t / (2 * Math.PI); return Math.abs(laps - 2) < 0.01 ? "De regreso al inicio, después de dar la vuelta a la franja **dos veces** ✓" : Math.abs(laps - 1) < 0.01 ? "Alrededor una vez... pero en el borde **opuesto** del papel desde donde comenzó" : `${laps.toFixed(2)} da vueltas alrededor de la franja`; },
                goal: (p) => Math.abs(p.t - 4 * Math.PI) < 0.01,
                hint: "Después de una vuelta, el insecto está directamente sobre el papel desde el principio. Sigue adelante.",
                solution: { t: 4 * Math.PI },
              },
              explain: r`Se necesitan **dos** vueltas alrededor de la franja. El borde único de la tira de Möbius es un bucle cerrado dos veces más largo que la línea central. Por eso, cortar por el centro no divide la tira: el corte nunca llega al borde y las dos "mitades" se unen de extremo a extremo.`,
            },
            {
              type: 'mcq',
              title: "Cortarlo por la mitad",
              prompt: r`Corta una tira de Möbius a lo largo de su línea central. ¿Qué obtienes?`,
              choices: [
                { t: "Un bucle largo (con dos giros completos)", ok: true },
                { t: "Dos tiras de Möbius separadas", why: "Sorprendentemente, permanece de una sola pieza. ¡Pruébalo con papel!" },
                { t: "Dos bucles ordinarios separados.", why: "El borde único significa que el corte no puede separarlo en dos partes." },
              ],
              explain: r`Se queda en **una sola pieza**: un bucle del doble de largo, con dos vueltas completas, y ya no es una tira de Möbius (tiene dos lados). Cortar un tercio del camino desde el borde es aún más extraño: obtienes dos bucles **enlazados**, una delgada tira de Möbius y un bucle largo de dos lados.`,
            },
            {
              type: 'numeric',
              title: "Un giro completo",
              prompt: r`Ahora toma una banda con **dos** medias vueltas (una vuelta completa) y córtala a lo largo por la mitad. ¿Cuántas piezas separadas obtienes?`,
              answer: 2,
              wrong: [{ v: 1, why: "Eso sucede con un número impar de medias vueltas. Con dos medias vueltas la banda tiene dos bordes, y el corte los separa." }],
              explain: r`**Dos** piezas, cada una de las cuales es una banda con un giro completo, y las dos están **unidas** entre sí como una cadena. Una banda con un número par de medias vueltas tiene dos bordes, por lo que un corte entre ellos la separa. Pruébalo con una tira de papel: es un gran truco de fiesta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Orientación",
              prompt: r`Una pequeña criatura plana con la mano izquierda camina una vez alrededor de la línea central de una cinta de Möbius. Cuando vuelve a su punto de partida, ¿qué ha pasado?`,
              choices: [
                { t: "Se ha convertido en su propia imagen especular: su mano izquierda ahora está a la derecha.", ok: true },
                { t: "nada ha cambiado", why: "El medio giro voltea todo lo que se lleva alrededor de la tira." },
                { t: "Está al revés pero no reflejado.", why: "Para una criatura que vive **en** la superficie, el medio giro actúa como un reflejo." },
              ],
              explain: r`Llevada una vez alrededor, la criatura regresa en forma de espejo. Superficies como esta se denominan **no orientables**: no existe una forma coherente de distinguir entre el sentido de las agujas del reloj y el contrario. La botella de Klein es una superficie cerrada con la misma propiedad.`,
            },
          ],
          recap: [
            "Una tira de Möbius tiene un lado y un borde.",
            "Cortarlo por la mitad deja un bucle largo de dos lados.",
            "No es orientable: al desplazarse gira hacia la izquierda y hacia la derecha.",
          ],
        },
      ],
    },
    {
      title: "Invariantes",
      summary: "Números que no se pueden cambiar.",
      lessons: [
        {
          id: 'euler-char',
          title: "La característica de Euler",
          summary: "V − E + F cuenta agujeros",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Más allá de los poliedros",
              body: r`Para cualquier poliedro con forma de esfera, $V - E + F = 2$ (vértices − aristas + caras), como en el curso Formas 3D. Este número, la **característica de Euler** $\chi$, no cambia sin importar cómo se estire o subdivida la superficie: es una invariante topológica.

En su lugar, dibuja una cuadrícula en un **donut** (toro) y obtendrás un valor diferente.`,
            },
            {
              type: 'numeric',
              title: "Una cuadrícula en un donut",
              prompt: r`Un toro está cubierto por una cuadrícula de cuadrados de 4 × 4 (que se envuelve en ambos sentidos), lo que da 16 caras, 16 vértices y 32 aristas. ¿Qué es $V - E + F$?`,
              lhs: r`$\chi =$`,
              answer: 0,
              wrong: [{ v: 2, why: r`Eso es para una esfera. Calcular: $16 - 32 + 16$.` }, { v: 64, why: r`Es $V - E + F$: resta los bordes.` }],
              explain: r`$16 - 32 + 16 = 0$. Cada forma de dibujar una cuadrícula en un toro da como resultado $\chi = 0$. En general, una superficie con agujeros $g$ tiene $\chi = 2 - 2g$: 2 para una esfera, 0 para un toro, $-2$ para un donut de dos agujeros.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cualquier cuadrícula sobre un toro",
              body: r`Enrolle un cuadrado hasta formar un tubo (pegándolo de arriba a abajo), luego doble el tubo y pegue sus extremos: obtendrá un toro. Entonces, una cuadrícula dibujada en un cuadrado, con los bordes iguales pegados (como se muestra con las flechas), es una cuadrícula en un toroide. Cambia la cuadrícula y cuenta.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.12, xmax: 1.12, ymin: -0.12, ymax: 1.12, grid: false, axes: false, maxWidth: 380,
                params: { m: { min: 1, max: 7, step: 1, value: 4, label: "columnas", color: 'blue' }, n: { min: 1, max: 7, step: 1, value: 3, label: "filas", color: 'teal' } },
                extra: (ctx) => { const { plot, p, s } = ctx; let d = ''; for (let i = 1; i < p.m; i++) d += `M${plot.X(i / p.m)} ${plot.Y(0)}V${plot.Y(1)}`; for (let j = 1; j < p.n; j++) d += `M${plot.X(0)} ${plot.Y(j / p.n)}H${plot.X(1)}`; const dots = []; for (let i = 0; i < p.m; i++) for (let j = 0; j < p.n; j++) dots.push(s('circle', { cx: plot.X(i / p.m), cy: plot.Y(j / p.n), r: 5, class: 'fl-coral' })); return [...glueArrows(ctx, false), s('path', { d, stroke: 'var(--blue)', 'stroke-width': 2 }), ...dots]; },
                readout: (p) => `$V = ${p.m * p.n}$, $E = ${2 * p.m * p.n}$, $F = ${p.m * p.n}$, entonces $V - E + F = ${p.m * p.n - 2 * p.m * p.n + p.m * p.n}$`,
              },
              after: r`Debido a que los bordes están pegados, los lados derecho y superior son **iguales** que el izquierdo y el inferior, por lo que solo los vértices del coral son distintos. Cada vértice tiene un borde que va hacia la derecha y otro que va hacia arriba, por lo que $E = 2V$, y cada vértice es la esquina inferior izquierda de un cuadrado, por lo que $F = V$. De ahí $\chi = V - 2V + V = 0$, sea cual sea la grilla.`,
            },
            {
              type: 'numeric',
              title: "Un marco de fotos",
              prompt: r`Un marco de imagen triangular (una losa triangular con un túnel triangular a través de ella), hecho de caras planas, tiene 12 vértices y 24 aristas. Es un toroide, entonces $\chi = 0$. ¿Cuantas caras tiene?`,
              hint: r`$V - E + F = 0$ con $V = 12$ y $E = 24$.`,
              lhs: r`$F =$`,
              answer: 12,
              wrong: [{ v: 14, why: r`Eso haría que $V - E + F = 2$, el valor de la esfera. Un marco tiene un agujero, entonces $\chi = 0$.` }],
              explain: r`$12 - 24 + F = 0$ da $F = 12$: tres trapecios en el frente, tres en la parte trasera, tres paredes exteriores y tres paredes de túnel. El famoso $V - E + F = 2$ de Euler falla por el marco. Los matemáticos del siglo XIX estaban desconcertados por tales "excepciones" hasta que se dieron cuenta de que la fórmula cuenta los agujeros.`,
            },
            {
              type: 'numeric',
              title: "Una caja abierta",
              prompt: r`Toma la superficie de un cubo y retira la cara superior, dejando un cuadro abierto. ¿Qué es $V - E + F$ ahora?`,
              hint: r`Un cubo cerrado tiene 8 vértices, 12 aristas y 6 caras. Al quitar la cara superior se mantienen todos los vértices y aristas.`,
              lhs: r`$\chi =$`,
              answer: 1,
              wrong: [{ v: 2, why: r`El cubo tiene $8 - 12 + 6 = 2$, pero le has quitado una cara: $F = 5$.` }, { v: 0, why: "Los vértices y aristas siguen ahí. Sólo ha desaparecido una cara." }],
              explain: r`$8 - 12 + 5 = 1$. Una caja abierta se puede aplanar para convertirla en un disco y cada disco tiene $\chi = 1$. Cada agujero cortado en una superficie reduce $\chi$ en 1. Una tira de Möbius, por ejemplo, tiene $\chi = 0$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: 'Pretzels',
              prompt: r`Una superficie en forma de pretzel (tres agujeros) se cubre con una malla. ¿Qué será $V - E + F$?`,
              hint: r`Una esfera tiene $\chi = 2$, un toro (un agujero) 0. Cada agujero extra reduce $\chi$ en 2.`,
              cols: 2,
              choices: [
                { t: '−4', ok: true },
                { t: '−6', why: r`Utiliza $\chi = 2 - 2g$ con $g = 3$: $2 - 6$.` },
                { t: '0', why: "Eso es para un agujero (un toroide)." },
                { t: '2', why: "Eso es para una esfera, sin agujeros." },
              ],
              explain: r`$\chi = 2 - 2 \times 3 = -4$. Sorprendentemente, $\chi$ (junto con la orientabilidad) clasifica completamente las superficies cerradas: dos superficies cerradas y orientables son exactamente iguales cuando tienen la misma característica de Euler.`,
            },
          ],
          recap: [
            r`La característica de Euler $\chi = V - E + F$ es una invariante topológica.`,
            r`Esfera: 2. Toro: 0. Una superficie con agujeros $g$: $2 - 2g$.`,
            "χ clasifica superficies cerradas orientables.",
          ],
        },
        {
          id: 'knots',
          title: "Nudos",
          summary: "Demostrar que un nudo no se puede desatar",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Nudos matemáticos",
              body: r`Haz un nudo en una cuerda y luego pega los extremos para que no se salga. Eso es un **nudo** matemático: un circuito cerrado en el espacio. El más simple es el **unnot** (un círculo simple). El siguiente es el **trébol**, con tres cruces.

¿Se puede mover el trébol, sin cortarlo, formando un círculo liso? Intentarlo y fallar no prueba nada. Necesitamos una **invariante**: una propiedad que ningún movimiento pueda cambiar.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Tricolor",
              prompt: r`Un diagrama de nudo es **tricolor** si puedes colorear sus arcos (las hebras continuas) con **al menos dos** de tres colores, de modo que en cada cruce de las tres hebras que se encuentren sean **todas iguales** o **todas diferentes**. Colorea los tres arcos del trébol para crear un tricolor válido.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -3.4, ymax: 3.1, grid: false, axes: false, maxWidth: 400,
                params: {
                  c0: { min: 0, max: 2, step: 1, value: 0, label: "arco 1", color: 'ink', format: (v) => NAMES[v] },
                  c1: { min: 0, max: 2, step: 1, value: 0, label: "arco 2", color: 'ink', format: (v) => NAMES[v] },
                  c2: { min: 0, max: 2, step: 1, value: 1, label: "arco 3", color: 'ink', format: (v) => NAMES[v] },
                },
                extra: ({ plot, p, s }) => TREFOIL.arcs.map(([a, b], k) => {
                  let d = '';
                  const gap = 0.16, n = 160;
                  for (let i = 0; i <= n; i++) {
                    const t = a + gap + ((b - a - 2 * gap) * i) / n;
                    d += `${i ? 'L' : 'M'}${plot.X(TX(t)).toFixed(1)} ${plot.Y(TY(t)).toFixed(1)}`;
                  }
                  return s('path', { d, fill: 'none', stroke: `var(--${COLS[p[`c${k}`]]})`, 'stroke-width': 9, 'stroke-linecap': 'round' });
                }),
                readout: (p) => {
                  const c = [p.c0, p.c1, p.c2];
                  const distinct = new Set(c).size;
                  return distinct === 3 ? "Los tres colores se encuentran en cada cruce: una tricolor válida ✓" : distinct === 1 ? "Sólo se utiliza un color: eso no cuenta." : "En cada cruce, dos hilos comparten un color y el tercero es diferente: no permitido.";
                },
                goal: (p) => new Set([p.c0, p.c1, p.c2]).size === 3,
                hint: "Cada cruce involucra los tres arcos, por lo que deben ser todos iguales o todos diferentes.",
                solution: { c0: 0, c1: 1, c2: 2 },
              },
              explain: r`Cada uno de los tres cruces del trébol involucra los tres arcos, por lo que darle a cada arco un color diferente funciona. El trébol es **tricolor**. Sin embargo, un círculo simple tiene un solo arco, por lo que solo puede usar un color: el nudo desatado **no** es tricolor.`,
            },
            {
              type: 'mcq',
              title: "¿Así que lo que?",
              prompt: r`La tricolorabilidad no cambia con ningún movimiento de la cuerda (esto se puede verificar para cada uno de los movimientos básicos, llamados movimientos de Reidemeister). ¿Qué prueba eso?`,
              choices: [
                { t: "El trébol nunca podrá desatarse formando un círculo.", ok: true },
                { t: "Cada nudo tricolor es un trébol", why: "Muchos nudos diferentes son tricolores. La invariante muestra que los nudos son diferentes, pero no que sean iguales." },
                { t: "Nada: los nudos siempre se pueden desatar", why: "Una invariante que difiere entre dos nudos demuestra que ningún movimiento convierte uno en el otro." },
              ],
              explain: r`Si el movimiento pudiera convertir el trébol en un nudo, tendrían que ponerse de acuerdo en cada invariante. No es así (uno es tricolor y el otro no), por lo que el trébol está **genuinamente anudado**. La teoría de los nudos ayuda ahora a los biólogos a comprender cómo las enzimas desenredan el ADN.`,
            },
            {
              type: 'numeric',
              title: "Contando colorantes",
              prompt: r`Cuenta **todas** las formas de colorear los tres arcos del trébol con tres colores para que cada cruce sea igual o diferente, incluidas las tres coloraciones de un solo color.`,
              hint: r`Cada cruce debe ser completamente igual o completamente diferente. Entonces, o los tres arcos comparten un color o los tres son diferentes. ¿Cuántas formas de darle a 3 arcos 3 colores diferentes?`,
              answer: 9,
              wrong: [{ v: 6, why: "Has contado los diferentes colores. Añade los 3 de un solo color." }, { v: 27, why: "Esos son todos los colores, válidos o no. Cada cruce utiliza los tres arcos, por lo que deben ser todos iguales o todos diferentes." }, { v: 3, why: "Esos son los colorantes monocolor. Suma los todos diferentes: 3 × 2 × 1 = 6." }],
              explain: r`3 colores de un solo color más $3 \times 2 \times 1 = 6$ todos diferentes hacen **9**. El desanudado tiene sólo 3. Esta cuenta es en sí misma una invariante (y siempre una potencia de 3), por lo que da el mismo veredicto: el trébol no es el desanudado.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El nudo en forma de ocho",
              body: r`El siguiente nudo más simple es el **nudo en forma de ocho**, con cuatro cruces y cuatro arcos. Intenta tricolorarlo: use al menos dos colores para que cada cruce sea completamente igual o completamente diferente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -3.4, ymax: 3.4, grid: false, axes: false, maxWidth: 400,
                params: Object.fromEntries([0, 1, 2, 3].map((k) => [`c${k}`, { min: 0, max: 2, step: 1, value: k === 3 ? 1 : 0, label: `arco ${k + 1}`, color: 'ink', format: (v) => NAMES[v] }])),
                extra: ({ plot, p, s }) => {
                  const els = FIG8.arcs.map(([a, b], k) => {
                    let d = '';
                    const gap = 0.12, n = 200;
                    for (let i = 0; i <= n; i++) { const t = a + gap + ((b - a - 2 * gap) * i) / n; d += `${i ? 'L' : 'M'}${plot.X(FX(t)).toFixed(1)} ${plot.Y(FY(t)).toFixed(1)}`; }
                    const [mx, my] = [FX((a + b) / 2), FY((a + b) / 2)];
                    return [s('path', { d, fill: 'none', stroke: `var(--${COLS[p[`c${k}`]]})`, 'stroke-width': 9, 'stroke-linecap': 'round' }), s('text', { x: plot.X(mx * 1.18), y: plot.Y(my * 1.18) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:22px;font-weight:600', text: String(k + 1) })];
                  });
                  return els;
                },
                readout: (p) => { const c = [p.c0, p.c1, p.c2, p.c3]; const bad = FIG8.crossings.filter((x) => new Set(x.map((a) => c[a])).size === 2).length; return new Set(c).size === 1 ? "Sólo se utiliza un color: eso no cuenta." : bad ? `${bad} cruzando${bad > 1 ? 's' : ''} rompiendo${bad > 1 ? '' : 's'} la regla` : "Tricolor válido ✓"; },
              },
              after: r`Por mucho que lo intentes, algún cruce siempre rompe la regla: hay 81 colores, y sólo son válidos los 3 monocromáticos. El nudo en forma de ocho **no** es tricolor.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué aprendimos?",
              prompt: r`Ni el nudo en forma de ocho ni el desanudado son tricolores. ¿Qué nos dice eso?`,
              choices: [
                { t: "Nada sobre si el nudo en forma de ocho se puede desatar: necesitamos una invariante más fuerte", ok: true },
                { t: "El nudo en forma de ocho se puede desatar.", why: "Acordar una invariante no hace que dos nudos sean iguales. (De hecho, la figura del ocho está genuinamente anudada)." },
                { t: "El nudo en forma de ocho es el mismo que el del trébol.", why: "El trébol es tricolor y la figura del ocho no, por lo que estos dos son definitivamente diferentes." },
              ],
              explain: r`Un invariante puede resultar dos nudos **diferentes**, nunca iguales. La tricoloridad prueba que el ocho se diferencia del trébol, pero no puede separarlo del nudo desatado. Los invariantes más fuertes sí lo hacen: generalizando a colores $p$ (la figura del ocho tiene 5 colores), o el **polinomio de Jones** (1984), que le valió a Vaughan Jones una medalla Fields. Si el polinomio de Jones por sí solo puede distinguir cada nudo de cada desanudado sigue siendo un problema abierto.`,
            },
          ],
          recap: [
            "Un nudo matemático es un circuito cerrado en el espacio.",
            "La tricolorabilidad es una invariante: nunca cambia al moverse.",
            "El trébol es tricolor y el desatado no, por lo que el trébol no se puede desatar.",
          ],
        },
        {
          id: 'hairy-ball',
          title: "El teorema de la bola peluda",
          summary: "No puedes peinar un coco",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Peinando una esfera",
              body: r`Imagina una bola cubierta de pelo. Intenta peinarlo todo plano contra la superficie, suavemente, sin rayaduras ni mechones. El **teorema de la bola peluda** (probado por L. E. J. Brouwer en 1912) dice que es **imposible**: siempre debe haber al menos un punto donde el cabello se eriza o se arremolina alrededor de una punta, como la coronilla de la cabeza de una persona.

En lenguaje matemático: cada campo vectorial tangente continuo en una esfera tiene un cero en alguna parte.`,
            },
            {
              type: 'mcq',
              title: "Viento en la Tierra",
              prompt: r`Piensa en el viento horizontal en cada punto de la superficie de la Tierra como "pelo". ¿Qué garantiza el teorema?`,
              choices: [
                { t: "En todo momento, en algún lugar de la Tierra la velocidad horizontal del viento es cero", ok: true },
                { t: "En algún lugar siempre hay tormenta", why: "El teorema garantiza un punto de viento horizontal **cero**, no uno fuerte." },
                { t: "El viento siempre sopla de oeste a este.", why: "Cualquier patrón uniforme, distinto de cero en todas partes, es exactamente lo que prohíbe el teorema." },
              ],
              explain: r`El patrón del viento es (aproximadamente) un campo tangente continuo en una esfera, por lo que debe desaparecer en algún lugar: siempre hay al menos un lugar en calma, a menudo en el ojo de un ciclón.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Contando mechones",
              body: r`Acérquese a un mechón: el cabello cercano forma uno de varios patrones. Para medir un mechón, camine una vez en sentido antihorario alrededor del bucle violeta y cuente cuántas vueltas completas da la dirección del cabello (flechas de coral). Ese número es el **índice**. Saque el lazo del mechón también.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.3, xmax: 3.3, ymin: -3.3, ymax: 3.3, grid: false, axes: false, maxWidth: 420,
                params: {
                  kind: { min: 0, max: 5, step: 1, value: 0, label: "patrón", color: 'violet', format: (v) => FIELDS[v].name },
                  cx: { min: -2.25, max: 2.25, step: 0.25, value: 0, label: "bucle", color: 'coral' },
                },
                extra: (ctx) => fieldExtra(ctx, FIELDS[ctx.p.kind].f, ctx.p.cx, 0.9),
                readout: (p) => { const i = fieldIndex(FIELDS[p.kind].f, p.cx, 0, 0.9); return Math.abs(p.cx) > 0.9 ? `El bucle pierde el mechón: índice **${Math.abs(i)}**` : `${FIELDS[p.kind].name}: las flechas giran ${i < 0 ? "en el sentido de las agujas del reloj" : "en sentido antihorario"} ${Math.abs(i)} tiempo${Math.abs(i) === 1 ? '' : 's'}, índice **${i > 0 ? '+' : i < 0 ? '−' : ''}${Math.abs(i)}**`; },
              },
              after: r`Las fuentes, sumideros y vórtices tienen índice $+1$; una **silla de montar** (pelo que entra por dos lados y sale por los otros dos) tiene el índice $-1$; el dipolo $+2$ y la silla de mono $-2$. Un bucle sin mechón siempre da 0, porque el campo gira suavemente y regresa al punto donde comenzó.`,
            },
            {
              type: 'numeric',
              title: "De norte a sur",
              prompt: r`Peina una bola peluda a lo largo de líneas longitudinales, cada cabello apuntando desde el Polo Norte hacia el Polo Sur. Hay dos grupos: una **fuente** en el Polo Norte y un **sumidero** en el Polo Sur. ¿Cuál es el índice total?`,
              answer: 2,
              wrong: [{ v: 0, why: "Un sumidero tiene índice +1, no −1. Tanto la fuente como el sumidero cuentan +1." }, { v: 1, why: "Hay dos mechones, cada uno con índice +1." }],
              explain: r`$+1 + 1 = 2$, que es exactamente la característica de Euler de la esfera. El **teorema de Poincaré-Hopf** dice que esto siempre sucede: para cualquier combinación con un número finito de mechones, los índices suman $\chi$. Dado que la esfera tiene $\chi = 2 \ne 0$, al menos un mechón es inevitable. Ese es el teorema de la bola peluda.`,
            },
            {
              type: 'numeric',
              title: "Vórtices y sillas de montar",
              prompt: r`Un patrón de viento en toda la Tierra tiene tres ciclones (vórtices, índice $+1$ cada uno), algunos puntos de silla (índice $-1$ cada uno) y ningún otro punto de calma. ¿Cuántas sillas de montar hay?`,
              hint: r`En una esfera los índices siempre suman 2, como en el ejemplo de Norte a Sur. Tres ciclones dan $+3$.`,
              answer: 1,
              wrong: [{ v: 3, why: r`Los índices deben sumar $\chi = 2$, no 0.` }, { v: 5, why: r`Sillines **resta** 1 de cada uno: $3 - s = 2$.` }],
              explain: r`Los índices deben sumar $\chi = 2$: $3 - s = 2$, es decir, $s = 1$. Los mapas meteorológicos obedecen a esto: los números de máximos, mínimos y puntos de silla (llamados "cols") siempre están vinculados por la topología de la esfera.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un donut peludo",
              prompt: r`¿Se puede peinar una **rosquilla** (toro) peluda sin zonas calvas ni mechones?`,
              cols: 2,
              choices: [
                { t: "si", ok: true },
                { t: 'No', why: "Peina cada pelo alrededor del donut a lo largo, como anillos en un dedo: nada sale mal en ninguna parte." },
              ],
              explain: r`Peina todo el cabello alrededor del toroide en la misma dirección, a lo largo: queda plano en todas partes. La diferencia es topológica: un teorema profundo (Poincaré-Hopf) dice que el número de "mechones" inevitables se relaciona con la característica de Euler. La esfera tiene $\chi = 2 \ne 0$, por lo que debe tener mechones; el toro tiene $\chi = 0$, por lo que no necesita ninguno.`,
            },
          ],
          recap: [
            "Teorema de la bola peluda: un campo tangente continuo en una esfera desaparece en alguna parte.",
            "Por tanto, siempre hay un punto de calma en el viento horizontal de la Tierra.",
            "Un toroide (χ = 0) se puede peinar hasta quedar plano. La esfera (χ = 2) no puede.",
          ],
        },
      ],
    },
    {
      title: "Pegado y Fijación",
      summary: "Superficies de cuadrados y puntos que no se pueden mover.",
      lessons: [
        {
          id: 'gluing',
          title: "Mundos desde un cuadrado",
          summary: "Tori, botellas Klein y videojuegos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un mundo de videojuegos",
              body: r`En viejos juegos de arcade como *Asteroids*, un barco que sale volando por el borde derecho reaparece por el izquierdo, y desde arriba reaparece en la parte inferior. Las flechas muestran qué bordes están pegados. Dirige el barco y vuela.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.08, xmax: 1.08, ymin: -0.08, ymax: 1.08, grid: false, axes: false, maxWidth: 400,
                params: {
                  th: { min: 0, max: 90, step: 1, value: 25, label: "encabezado", color: 'violet', format: (v) => `${v}°` },
                  d: { min: 0, max: 8, step: 0.05, value: 1.5, label: "distancia", color: 'coral', format: (v) => v.toFixed(2) },
                },
                extra: (ctx) => shipExtra(ctx, 0.1, 0.2, (ctx.p.th * Math.PI) / 180, ctx.p.d, false),
                readout: (p) => `Rumbo ${p.th}°, distancia recorrida ${p.d.toFixed(2)} anchos de pantalla`,
              },
              after: r`El barco nunca choca contra una pared, pero el mundo es finito. La mayoría de los rumbos hacen que el sendero dé vueltas y vueltas, llenando la pantalla con líneas paralelas. Los rumbos como 0°, 45° o 90° dan un camino que se cierra rápidamente.`,
            },
            {
              type: 'mcq',
              title: "¿Qué forma tiene el mundo?",
              prompt: r`Pega el borde superior del cuadrado al inferior y el borde izquierdo al derecho (sin torcer). ¿Qué superficie obtienes?`,
              choices: [
                { t: "Un toro (rosquilla)", ok: true },
                { t: "una esfera", why: "Pegar de arriba a abajo da como resultado un tubo. Luego, al pegar los dos extremos del tubo se deja un agujero en el medio." },
                { t: "Una tira de Moebius", why: "Una tira de Möbius necesita un giro en el pegado y tiene un borde. Esta superficie no tiene ningún borde." },
              ],
              explain: r`De arriba a abajo forma un cilindro; Doblar el cilindro para unir sus extremos forma un **toro**. El mundo de los Asteroides es un toroide plano: una criatura que viviera en él descubriría que no tiene bordes y podría rodearlo de dos maneras independientes, razón por la cual el toroide tiene $\chi = 0$ y un agujero.`,
            },
            {
              type: 'numeric',
              title: "Cerrando el ciclo",
              widget: {
                kind: 'figure', h: 260, label: "El toroide plano: un camino con una pendiente de 2/3 desde la esquina inferior izquierda, que pasa por los bordes derecho y superior hasta cerrarse en una esquina.", maxWidth: 560,
                draw: () => {
                  const x0 = 170, y0 = 230, s = 200, P = ([x, y]) => [x0 + x * s, y0 - y * s];
                  const pieces = [[[0, 0], [1, 2 / 3]], [[0, 2 / 3], [0.5, 1]], [[0.5, 0], [1, 1 / 3]], [[0, 1 / 3], [1, 1]]];
                  return [Dw.box(x0, y0 - s, s, s, 'blue', { rx: 0, soft: true, stroke: 'ink' }),
                    Dw.pointer(x0 + s / 2 - 20, y0 - s - 10, x0 + s / 2 + 20, y0 - s - 10, 'teal', 3), Dw.pointer(x0 + s / 2 - 20, y0 + 10, x0 + s / 2 + 20, y0 + 10, 'teal', 3),
                    Dw.pointer(x0 - 10, y0 - s / 2 + 20, x0 - 10, y0 - s / 2 - 20, 'violet', 3), Dw.pointer(x0 + s + 10, y0 - s / 2 + 20, x0 + s + 10, y0 - s / 2 - 20, 'violet', 3),
                    ...pieces.map(([a, b], k) => Dw.pointer(...P(a), ...P(b), 'coral', 3)), ...[[1, 2 / 3], [1, 1 / 3], [1, 1]].map((p) => Dw.dot(...P(p), 'coral', 6)),
                    ...Dw.point(P([0, 0]), 'start', { dy: 22, size: 13 }), Dw.label(x0 + s + 30, y0 - s / 2 + 5, "borde derecho = borde izquierdo", { size: 13, color: 'violet', anchor: 'start' }),
                    Dw.label(x0 + s + 30, 40, "borde superior = borde inferior", { size: 13, color: 'teal', anchor: 'start' }), Dw.label(x0 - 20, 70, "pendiente ⅔", { size: 14, color: 'coral', anchor: 'end', weight: 700 })];
                },
              },
              prompt: r`Sobre el toroide plano, un barco vuela en línea recta con pendiente $\tfrac23$ (sciende 2 por cada 3 de ancho), partiendo de una esquina. ¿Cuántas veces cruza el borde derecho antes de que se cierre su camino?`,
              hint: r`Desenrolla el camino: después de recorrer 3 casillas, ha subido exactamente 2 casillas, por lo que vuelve a aterrizar en una esquina. Cada cuadrado que cruza es un cruce del borde derecho.`,
              answer: 3,
              wrong: [{ v: 2, why: "Cruza el borde superior 2 veces. Cuenta los cruces del borde derecho." }, { v: 6, why: "El camino se cierra cuando ha recorrido 3 cruces y 2 ascensos al mismo tiempo." }],
              explain: r`Después de moverse 3 veces y 2 arriba, el barco regresa a una esquina: cruzó el borde derecho **3** veces y el borde superior 2 veces. Cualquier pendiente racional da un circuito cerrado. Una pendiente **irracional**, como $\sqrt 2$, nunca se cierra: el camino se acerca arbitrariamente a cada punto del toroide (un teorema de Kronecker).`,
            },
            {
              type: 'interactive',
              title: "Un mundo con un giro",
              body: r`Ahora los bordes izquierdo y derecho están pegados **con un giro**: sale volando del borde derecho cerca de la parte superior y reaparece a la izquierda cerca de la parte inferior. Observa la letra F mientras cruza. Elige una altura inicial para que el camino del barco se cierre después de cruzar el borde derecho solo **una vez**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.08, xmax: 1.08, ymin: -0.08, ymax: 1.08, grid: false, axes: false, maxWidth: 400,
                params: {
                  y0: { min: 0.05, max: 0.95, step: 0.05, value: 0.25, label: "altura inicial", color: 'violet', format: (v) => v.toFixed(2) },
                  d: { min: 0, max: 2, step: 0.02, value: 1.3, label: "vueltas", color: 'coral', format: (v) => v.toFixed(2) },
                },
                extra: (ctx) => shipExtra(ctx, 0.05, ctx.p.y0, 0, ctx.p.d, true),
                readout: (p) => { const P = shipPath(0.05, p.y0, 0, p.d, true); return `${P.flip ? "La F está **reflejada**" : "La F es al revés"}; altura ahora ${P.y.toFixed(2)}`; },
                goal: (p) => Math.abs(p.y0 - 0.5) < 1e-6,
                hint: "Después de una vuelta, la altura y se convierte en 1 − y. ¿Cuándo son iguales?",
                solution: { y0: 0.5, d: 1 },
              },
              explain: r`A la altura $\tfrac12$, el giro envía la nave directamente de regreso al punto de partida, pero **en espejo**: el camino es la línea central de una franja de Möbius escondida dentro de este mundo. Cualquier otra altura necesita dos vueltas para cerrar. Esta superficie es la **botella de Klein**: cerrada como un toro, pero unilateral como una tira de Möbius.`,
            },
            {
              type: 'mcq',
              title: "Construyendo una botella de Klein",
              prompt: r`Al pegar el cuadrado de la botella de Klein en 3D, el paso final obliga al tubo a atravesar su propia pared. ¿Qué otra construcción también da una botella Klein?`,
              choices: [
                { t: "Pegar dos tiras de Möbius por sus bordes", ok: true },
                { t: "Pegar dos discos a lo largo de sus bordes.", why: "Dos discos pegados a lo largo de sus bordes forman una esfera." },
                { t: "Pegar los extremos de un cilindro sin torcerlos", why: "Ese es el toro." },
              ],
              explain: r`Corta una botella de Klein a lo largo de una línea y cae en dos tiras de Möbius (la quintilla dice: "Un matemático llamado Klein / pensó que la banda de Möbius era divina..."). En cuatro dimensiones se puede construir la botella de Klein sin pasar a través de sí misma; Nuestros modelos de vidrio 3D tienen que hacer trampa con una autointersección.`,
            },
            {
              type: 'numeric',
              title: "El plano proyectivo",
              prompt: r`Pega **ambos** pares de bordes opuestos con un tirón. Las cuatro esquinas del cuadrado se convierten en 2 puntos, las cuatro aristas se convierten en 2 aristas y hay 1 cara. ¿Qué es $V - E + F$?`,
              lhs: r`$\chi =$`,
              answer: 1,
              wrong: [{ v: 0, why: r`$V = 2$, $E = 2$, $F = 1$: $2 - 2 + 1$.` }, { v: 2, why: "Esa es la esfera. Resta los bordes: 2 − 2 + 1." }],
              explain: r`$2 - 2 + 1 = 1$. Esta superficie es el **plano proyectivo**, otra superficie cerrada unilateral. Por el contrario, el toroide y los cuadrados de la botella de Klein tienen 1 vértice, 2 aristas y 1 cara: $\chi = 0$ para ambos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Diferenciar superficies",
              prompt: r`Toda superficie cerrada es una esfera, un toroide con algunos agujeros o construida a partir de planos proyectivos. ¿Cuáles dos superficies **no** pueden distinguirse únicamente por la característica de Euler?`,
              choices: [
                { t: "El toroide y la botella de Klein", ok: true },
                { t: "La esfera y el toro", why: r`La esfera tiene $\chi = 2$, el toroide $\chi = 0$.` },
                { t: "La botella de Klein y el plano proyectivo", why: r`La botella de Klein tiene $\chi = 0$ y el plano proyectivo $\chi = 1$.` },
              ],
              explain: r`Ambos tienen $\chi = 0$. Lo que los separa es la **orientabilidad**: el toroide tiene dos caras y la botella de Klein es unilateral. La **clasificación de superficies** dice que estos dos hechos juntos, $\chi$ y orientabilidad, identifican completamente cada superficie cerrada.`,
            },
          ],
          recap: [
            "Al pegar los bordes opuestos de un cuadrado se obtiene un toro o, con un giro, una botella de Klein.",
            "Los caminos rectos en un toroide plano se cierran exactamente cuando la pendiente es racional.",
            r`$\chi$ plus orientabilidad clasifica cada superficie cerrada.`,
          ],
        },
        {
          id: 'fixedpoint',
          title: "Puntos Fijos",
          summary: "El teorema de Brouwer y el mapa del parque",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Revuelve tu café",
              body: r`Remueve una taza de café suavemente, sin salpicar, y deja reposar. **El teorema del punto fijo de Brouwer** (demostrado alrededor de 1910) garantiza que al menos un punto del café termina exactamente donde comenzó.

Más precisamente: cualquier mapa continuo desde un disco (o una bola, o un cuadrado) hacia sí mismo tiene un **punto fijo**, un punto $x$ con $f(x) = x$. Es un teorema de existencia puro: te dice que el punto existe, no dónde está.`,
            },
            {
              type: 'interactive',
              title: "Una dimensión",
              body: r`El caso más simple es un segmento de línea. Arrastra los cinco puntos para hacer una función de $[0, 1]$ a $[0, 1]$. Los puntos fijos son donde el gráfico se encuentra con la línea discontinua $y = x$. Crea una función con exactamente **tres** puntos fijos y observa que nunca podrás crear una sin **ninguno**.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: 0.25, height: 380, maxWidth: 420, axes: { xlabel: 'x', ylabel: 'f(x)' },
                params: Object.fromEntries([0.8, 0.9, 0.7, 0.4, 0.3].map((v, k) => [`y${k}`, { min: 0, max: 1, step: 0.01, value: v, slider: false }])),
                curves: [{ f: (x) => x, color: 'muted', dash: true }, { f: (x, p) => pwF(x, p), color: 'blue', width: 3.5, n: 200 }],
                points: [0, 1, 2, 3, 4].map((k) => ({ x: () => k / 4, y: (p) => p[`y${k}`], drag: { y: `y${k}` }, color: 'blue' })),
                extra: ({ plot, p, s }) => (pwFixed(p) || []).map((x) => s('circle', { cx: plot.X(x), cy: plot.Y(x), r: 8, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 })),
                readout: (p) => { const f = pwFixed(p); return f === null ? "¡Infinidad de puntos fijos!" : `**${f.length}** punto fijo${f.length === 1 ? '' : 's'}`; },
                goal: (p) => { const f = pwFixed(p); return f !== null && f.length === 3; },
                hint: "Teje el gráfico de un lado a otro a lo largo de la diagonal discontinua.",
                solution: { y0: 0.2, y1: 0.1, y2: 0.6, y3: 0.6, y4: 0.9 },
              },
              explain: r`Puedes hacer tantos puntos fijos como quieras, pero nunca cero. El gráfico comienza en o por encima de la diagonal (en $x = 0$, $f(0) \ge 0$) y termina en o debajo de ella (en $x = 1$, $f(1) \le 1$), por lo que tiene que cruzarse en algún punto intermedio.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué debe cruzar?",
              prompt: r`¿Qué teorema del cálculo demuestra que todo $f: [0,1] \to [0,1]$ continuo tiene un punto fijo?`,
              choices: [
                { t: r`El teorema del valor intermedio, aplicado a $g(x) = f(x) - x$`, ok: true },
                { t: "Teorema de Pitágoras", why: "Aquí no hay triángulos rectángulos. Piensa en una función que cambia de signo." },
                { t: "El teorema fundamental del cálculo.", why: "No se necesitan integrales: $f$ ni siquiera necesita ser diferenciable." },
              ],
              explain: r`$g(0) = f(0) \ge 0$ y $g(1) = f(1) - 1 \le 0$. Una función continua que va de $\ge 0$ a $\le 0$ llega a cero en algún lugar, y allí $f(x) = x$. En dos o más dimensiones el teorema es mucho más difícil; Una hermosa prueba utiliza el hecho de que el juego de mesa **Hex** nunca puede terminar en empate.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tu estas aqui",
              body: r`Coloca un mapa de un parque en el suelo en algún lugar dentro del parque, en cualquier ángulo. Brouwer dice que algún punto en el mapa se encuentra **exactamente** sobre el lugar real que representa. Arrastra el mapa por su esquina, gíralo y cambia su tamaño: el pin de coral marca ese punto.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.1, xmax: 4.1, ymin: -0.1, ymax: 4.1, grid: false, axes: false, maxWidth: 420,
                params: {
                  cx: { min: 1.5, max: 2.5, step: 0.01, value: 2.35, slider: false },
                  cy: { min: 1.5, max: 2.5, step: 0.01, value: 1.7, slider: false },
                  th: { min: 0, max: 360, step: 1, value: 40, label: "girar", color: 'violet', format: (v) => `${v}°` },
                  s: { min: 0.25, max: 0.5, step: 0.01, value: 0.4, label: "tamaño del mapa", color: 'teal', format: (v) => `${Math.round(v * 100)}%` },
                },
                extra: (ctx) => { const { plot, p, s } = ctx; const [fx, fy] = mapFixed(p); return [...parkDraw(ctx, (q) => q, false), ...parkDraw(ctx, (q) => mapPt(p, q), true), s('circle', { cx: plot.X(fx), cy: plot.Y(fy), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2.5 })]; },
                points: [{ x: (p) => mapPt(p, [4, 4])[0], y: (p) => mapPt(p, [4, 4])[1], drag: { fn: (x, y, p) => { const [qx, qy] = mapPt(p, [4, 4]); return { cx: p.cx + x - qx, cy: p.cy + y - qy }; }, key: 'cx' }, color: 'ink', r: 7 }],
                readout: (p) => { const [fx, fy] = mapFixed(p); return `El punto del mapa en $(${fx.toFixed(2)}, ${fy.toFixed(2)})$ se encuentra justo encima del punto real $(${fx.toFixed(2)}, ${fy.toFixed(2)})$.`; },
              },
              after: r`Aquí siempre hay exactamente uno de esos puntos, porque el mapa reduce las distancias: cada paso "mapa del mapa del mapa..." se acerca a él. Los mapas "Estás aquí" de los centros comerciales son un punto fijo sobre el que puedes pararte. Arrugue el mapa en lugar de dejarlo plano, y Brouwer todavía promete un punto fijo, aunque ahora podría haber varios.`,
            },
            { /*anim:topology*/
              type: 'explain',
              kicker: "Explora",
              title: "Mapas dentro de mapas",
              body: r`El parque tiene un {blue:pond} y un {coral:path}. El mapa, una copia reducida del parque, se encuentra en algún lugar de su interior. Pero luego el mapa también se muestra, así que hay un mapa más pequeño en el mapa, y otro más pequeño en ese, y así sucesivamente. A medida que se mueve el mapa, siga el {ink:punto negro}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.15, xmax: 4.15, ymin: -0.15, ymax: 3.15, grid: false, axes: false, maxWidth: 480,
                animate: { param: 't', speed: 1, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const m = parkMap(p.t), els = [];
                  const draw = (f, level) => {
                    const P = (pts) => pts.map((q, i) => { const [x, y] = f(q); return `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; }).join('');
                    const pond = []; for (let i = 0; i <= 24; i++) { const a = (2 * Math.PI * i) / 24; pond.push([2.9 + 0.55 * Math.cos(a), 2.1 + 0.4 * Math.sin(a)]); }
                    const path = []; for (let i = 0; i <= 24; i++) { const x = (4 * i) / 24; path.push([x, 0.8 + 0.45 * Math.sin(1.6 * x)]); }
                    const w = Math.max(0.6, 2.4 - 0.5 * level);
                    els.push(s('path', { d: P([[0, 0], [4, 0], [4, 3], [0, 3]]) + 'Z', class: level ? 'fl-card' : 'fl-teal-soft', stroke: 'var(--ink-2)', 'stroke-width': w }));
                    els.push(s('path', { d: P(pond) + 'Z', class: 'fl-blue', opacity: 0.6 }));
                    els.push(s('path', { d: P(path), fill: 'none', stroke: 'var(--coral)', 'stroke-width': w + 0.6 }));
                  };
                  let f = (q) => q;
                  for (let level = 0; level < 6; level++) { draw(f, level); const g = f; f = (q) => g(parkT(m, q)); }
                  const [zx, zy] = parkFixed(m);
                  els.push(s('circle', { cx: plot.X(zx), cy: plot.Y(zy), r: 5, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => { const [zx, zy] = parkFixed(parkMap(p.t)); return `el único lugar que es exactamente donde el mapa dice que está: (${fix(zx, 2)}, ${fix(zy, 2)})`; },
              },
              after: r`Cada mapa se encuentra dentro del anterior, reduciéndose hacia un solo punto. Ese punto está en cada mapa, y en cada mapa marca su propia ubicación, por lo que es el punto "tú estás aquí", el punto fijo del mapa. Dondequiera que coloques el mapa, las copias anidadas se acercan a una: para mapas reducidos como este, hay exactamente uno, y repetir el mapa desde cualquier punto de partida se concentra en él.`,
            },
            {
              type: 'numeric',
              title: "Encontrar el punto fijo",
              prompt: r`Se imprime un mapa de una carretera de 10 km a media escala y luego se coloca 3 km a lo largo de la carretera. En el mapa aparece un punto $x$ km a lo largo de la carretera en la posición $\tfrac{x}{2} + 3$. ¿Qué punto se encuentra sobre su propia imagen?`,
              hint: r`Resuelve $x = \frac{x}{2} + 3$.`,
              lhs: r`$x =$`,
              unit: 'km',
              answer: 6,
              wrong: [{ v: 3, why: r`Verificar: en $x = 3$, el mapa muestra $1.5 + 3 = 4.5$. Resuelve $x = \tfrac x2 + 3$.` }, { v: 2, why: r`Resuelve $x = \tfrac x2 + 3$: resta $\tfrac x2$ de ambos lados.` }],
              explain: r`$x = \tfrac x2 + 3$ da $\tfrac x2 = 3$, por lo que $x = 6$ km: el mapa muestra el punto de 6 km en $3 + 3 = 6$. La aplicación repetida del mapa desde cualquier inicio (0, 3, 4,5, 5,25,…) da como resultado 6, que es la cantidad de métodos numéricos que encuentran soluciones.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cuando Brouwer falla",
              prompt: r`El teorema de Brouwer necesita la forma para tener **no agujeros**. ¿Cuál de estos mapas continuos tiene **no** punto fijo?`,
              choices: [
                { t: "Girar un anillo (un anillo) 90° alrededor de su centro", ok: true },
                { t: "Girar un disco sólido 90° alrededor de su centro.", why: "El centro del disco permanece quieto: ese es un punto fijo." },
                { t: "Reducir un cuadrado hacia una esquina", why: "El rincón hacia el que se encoge permanece donde está." },
                { t: "Doblar un segmento por la mitad sobre sí mismo", why: "El teorema del valor intermedio garantiza un punto fijo para cualquier segmento." },
              ],
              explain: r`Cada punto del anillo se mueve un cuarto de vuelta y el único punto que podía permanecer quieto (el centro) ha sido cortado. El agujero es exactamente lo que rompe el teorema, por eso Brouwer es un hecho **topológico**: depende de que la forma no tenga agujeros, no de su tamaño o forma exacta.`,
            },
          ],
          recap: [
            "Brouwer: cada mapa continuo de un disco (o bola) consigo mismo tiene un punto fijo.",
            "En una dimensión se sigue del teorema del valor intermedio.",
            "Las formas con agujeros, como un anillo, se pueden girar sin ningún punto fijo.",
          ],
        },
      ],
    },
  ],
};
