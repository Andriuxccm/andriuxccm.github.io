import { fix } from '../lib/svg.js';

const r = String.raw;
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;
const D = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;
const L2 = (P, Q, t) => [lerp(P[0], Q[0], t), lerp(P[1], Q[1], t)];

// ---------- pixels ----------
// DDA: the pixels lit by a line between two pixel centres
function dda(x0, y0, x1, y1) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  const out = [];
  for (let i = 0; i <= n; i++) out.push([Math.round(x0 + ((x1 - x0) * i) / (n || 1)), Math.round(y0 + ((y1 - y0) * i) / (n || 1))]);
  return out;
}
// anti-aliased: split each step's ink between the two nearest pixels
function aa(x0, y0, x1, y1) {
  const steep = Math.abs(y1 - y0) > Math.abs(x1 - x0);
  const out = [];
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let i = 0; i <= n; i++) {
    const u = n ? i / n : 0, x = lerp(x0, x1, u), y = lerp(y0, y1, u);
    if (steep) { const f = x - Math.floor(x); out.push([Math.floor(x), y, 1 - f], [Math.floor(x) + 1, y, f]); }
    else { const f = y - Math.floor(y); out.push([x, Math.floor(y), 1 - f], [x, Math.floor(y) + 1, f]); }
  }
  return out.filter((q) => q[2] > 0.02);
}
const pix = ({ plot, s }, x, y, op = 1, cls = 'fl-ink') => s('rect', { x: plot.X(x - 0.5) + 1, y: plot.Y(y + 0.5) + 1, width: plot.X(1) - plot.X(0) - 2, height: plot.Y(0) - plot.Y(1) - 2, rx: 2, class: cls, opacity: op });

// ---------- colour swatches ----------
const swatch = ({ plot, s }, x, y, w, ht, fill, label) => [
  s('rect', { x: plot.X(x), y: plot.Y(y + ht), width: plot.X(x + w) - plot.X(x), height: plot.Y(y) - plot.Y(y + ht), rx: 12, fill, stroke: 'var(--line-2)', 'stroke-width': 2 }),
  label ? s('text', { x: plot.X(x + w / 2), y: plot.Y(y) + 22, 'text-anchor': 'middle', class: 'lbl halo-text', style: FS(15), text: label }) : null,
];
const rgb = (c) => `rgb(${c.map((v) => Math.round(v)).join(',')})`;

// ---------- Bézier helpers ----------
function bez(P, t) {
  let pts = P;
  while (pts.length > 1) pts = pts.slice(1).map((q, i) => L2(pts[i], q, t));
  return pts[0];
}
const bezPath = (plot, P, n = 80) => 'M' + Array.from({ length: n + 1 }, (_, i) => { const [x, y] = bez(P, i / n); return `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; }).join('L');
const poly = (plot, P) => 'M' + P.map(([x, y]) => `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('L');
// de Casteljau construction lines for one value of t
function casteljau({ plot, s }, P, t) {
  const els = [];
  const cols = ['muted', 'blue', 'coral'];
  let pts = P, lvl = 0;
  while (pts.length > 1) {
    els.push(s('path', { d: poly(plot, pts), fill: 'none', stroke: `var(--${cols[lvl] === 'muted' ? 'ink-3' : cols[lvl]})`, 'stroke-width': lvl ? 2.2 : 1.6, 'stroke-dasharray': lvl ? null : '6 5' }));
    if (lvl) for (const [x, y] of pts) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: `fl-${cols[lvl]}` }));
    pts = pts.slice(1).map((q, i) => L2(pts[i], q, t));
    lvl++;
  }
  els.push(s('circle', { cx: plot.X(pts[0][0]), cy: plot.Y(pts[0][1]), r: 8, class: 'fl-violet', stroke: 'var(--card)', 'stroke-width': 3 }));
  return els;
}

// ---------- 2D shapes ----------
const HOUSE = [[-1, -1], [1, -1], [1, 0.6], [0, 1.6], [-1, 0.6]];
const rot = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const shapePath = (plot, pts) => poly(plot, [...pts, pts[0]]) + 'Z';
const ORDERS = [
  { name: "rotar → desplazar −c → desplazar +c", f: (q, c, a) => [rot(q, a)[0], rot(q, a)[1]] },
  { name: "mayúsculas −c → rotar → mayúsculas +c", f: (q, c, a) => { const m = rot([q[0] - c[0], q[1] - c[1]], a); return [m[0] + c[0], m[1] + c[1]]; } },
  { name: "mayús +c → rotar → mayúsculas −c", f: (q, c, a) => { const m = rot([q[0] + c[0], q[1] + c[1]], a); return [m[0] - c[0], m[1] - c[1]]; } },
  { name: "mayúsculas −c → mayúsculas +c → rotar", f: (q, c, a) => rot(q, a) },
];

// ---------- 3D cube ----------
const CUBE = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
function project(p, yaw, pitch, dist, f) {
  let [x, y, z] = p;
  [x, z] = [x * Math.cos(yaw) + z * Math.sin(yaw), -x * Math.sin(yaw) + z * Math.cos(yaw)];
  [y, z] = [y * Math.cos(pitch) - z * Math.sin(pitch), y * Math.sin(pitch) + z * Math.cos(pitch)];
  const zz = z + dist;
  return [(f * x) / zz, (f * y) / zz, zz];
}
function cubeDraw({ plot, s }, yaw, pitch, dist, f, scale = 1) {
  const P = CUBE.map((q) => project(q, yaw, pitch, dist, f));
  return EDGES.map(([a, b]) => {
    const near = (P[a][2] + P[b][2]) / 2 < dist;
    return s('line', { x1: plot.X(P[a][0] * scale), y1: plot.Y(P[a][1] * scale), x2: plot.X(P[b][0] * scale), y2: plot.Y(P[b][1] * scale), stroke: near ? 'var(--blue)' : 'var(--ink-3)', 'stroke-width': near ? 3.5 : 2, 'stroke-linecap': 'round' });
  });
}

// ---------- shading ----------
function sphere({ plot, s }, light, { shine = 0, R = 1, n = 30, base = [80, 130, 255] } = {}) {
  const els = [];
  const [lx, ly, lz] = light;
  const cell = (2 * R) / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = -R + (i + 0.5) * cell, y = -R + (j + 0.5) * cell;
    if (x * x + y * y > R * R) continue;
    const z = Math.sqrt(R * R - x * x - y * y);
    const nx = x / R, ny = y / R, nz = z / R;
    const d = nx * lx + ny * ly + nz * lz;
    let b = 0.07 + 0.93 * Math.max(0, d);
    let spec = 0;
    if (shine) { const rz = 2 * d * nz - lz; spec = Math.pow(Math.max(0, rz), shine); }
    const c = base.map((v) => Math.min(255, v * b + 255 * spec));
    els.push(s('rect', { x: plot.X(x - cell / 2), y: plot.Y(y + cell / 2), width: plot.X(cell) - plot.X(0), height: plot.Y(0) - plot.Y(cell), fill: rgb(c), stroke: rgb(c), 'stroke-width': 0.8 }));
  }
  return els;
}
const lightDir = (az, el) => [Math.cos(el * D) * Math.sin(az * D), Math.sin(el * D), Math.cos(el * D) * Math.cos(az * D)];

// a tiny ray tracer: a sphere on a floor, one light, 48 × 32 pixels, each brightness worked out once
const RT_W = 48, RT_H = 32;
const RT_IMG = (() => {
  const C = [0, 0, 5], R = 1.4, floorY = -1.4, f = 1.5, Lr = [-1, 1.1, -0.15], Ln = Math.hypot(...Lr), L = Lr.map((v) => v / Ln);
  const hitSphere = (o, d) => { const oc = [o[0] - C[0], o[1] - C[1], o[2] - C[2]], b = oc[0] * d[0] + oc[1] * d[1] + oc[2] * d[2], c = oc[0] ** 2 + oc[1] ** 2 + oc[2] ** 2 - R * R, h = b * b - c; if (h < 0) return -1; const t = -b - Math.sqrt(h); return t > 1e-4 ? t : -1; };
  const img = [];
  for (let j = 0; j < RT_H; j++) for (let i = 0; i < RT_W; i++) {
    const x = ((i + 0.5) / RT_W - 0.5) * 3, y = (0.5 - (j + 0.5) / RT_H) * 2, n = Math.hypot(x, y, f), d = [x / n, y / n, f / n];
    let v = 0.06, kind = 'sky';
    const ts = hitSphere([0, 0, 0], d), tf = d[1] < 0 ? floorY / d[1] : -1;
    if (ts > 0 && (tf < 0 || ts < tf)) {
      const P = d.map((q) => q * ts), N = [(P[0] - C[0]) / R, (P[1] - C[1]) / R, (P[2] - C[2]) / R];
      v = Math.max(0, N[0] * L[0] + N[1] * L[1] + N[2] * L[2]) * 0.9 + 0.08; kind = "Bola";
    } else if (tf > 0) {
      const P = d.map((q) => q * tf), shadow = hitSphere(P, L) > 0, check = (Math.floor(P[0]) + Math.floor(P[2])) % 2 === 0;
      v = (shadow ? 0.2 : 0.9) * (check ? 1 : 0.7); kind = 'floor';
    }
    img.push({ v, kind, y, ray: [d[1] / d[2], kind === 'ball' ? ts * d[2] : kind === 'floor' ? tf * d[2] : 9] });
  }
  return img;
})();

export default {
  id: 'graphics',
  subject: 'math',
  title: "Las matemáticas de los gráficos por ordenador",
  level: "Intermedio",
  cover: 'graphics',
  tagline: "Píxeles, combinación de colores, curvas de Bézier, transformaciones, proyección 3D e iluminación.",
  description: r`Cada juego, película y fuente en tu pantalla se construye a partir de un poco de matemáticas. Ilumine píxeles para dibujar líneas, combine colores con promedios ponderados, dibuje suaves curvas de Bézier mediante interpolación repetida, mueva formas con matrices, aplane mundos 3D en una pantalla 2D dividiéndolos por profundidad y sombree superficies con productos de puntos.`,
  prereq: "Vectores y matrices",
  chapters: [
    {
      title: "Píxeles y color",
      summary: "Rejillas de luz de colores.",
      lessons: [
        {
          id: 'pixels',
          title: "Dibujar con píxeles",
          summary: "Líneas en una cuadrícula",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Qué cuadrados llenar?",
              body: r`Una pantalla es una cuadrícula de pequeños cuadrados, **píxeles**, cada uno de los cuales muestra un color. Para dibujar una línea, la computadora debe decidir qué píxeles iluminar. Un método sencillo recorre la dirección más larga, un píxel a la vez, y redondea la otra coordenada. Arrastra el final de la línea.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 15.5, ymin: -0.5, ymax: 9.5, grid: false, axes: false, maxWidth: 560,
                params: { bx: { min: 0, max: 15, step: 1, value: 13, slider: false }, by: { min: 0, max: 9, step: 1, value: 6, slider: false } },
                under: (ctx) => {
                  const els = [];
                  for (let x = 0; x <= 15; x++) for (let y = 0; y <= 9; y++) els.push(pix(ctx, x, y, 1, 'fl-surface'));
                  for (const [x, y] of dda(1, 1, ctx.p.bx, ctx.p.by)) els.push(pix(ctx, x, y, 0.85, 'fl-ink'));
                  return els;
                },
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(1), y1: plot.Y(1), x2: plot.X(p.bx), y2: plot.Y(p.by), stroke: 'var(--coral)', 'stroke-width': 2.5 })],
                points: [{ x: () => 1, y: () => 1, color: 'coral', r: 6 }, { x: (p) => p.bx, y: (p) => p.by, drag: { x: 'bx', y: 'by' }, color: 'coral' }],
                readout: (p) => `de (1, 1) a (${p.bx}, ${p.by}): **${dda(1, 1, p.bx, p.by).length}** píxeles iluminados`,
              },
              after: r`La línea ideal (coral) es infinitamente delgada; los píxeles sólo pueden aproximarse a él. Se ilumina un píxel en cada columna (o en cada fila, para líneas pronunciadas), por lo que una línea que cubre las columnas $\Delta x$ y las filas $\Delta y$ ilumina los píxeles $\max(|\Delta x|, |\Delta y|) + 1$. Las pendientes poco profundas dan largos recorridos llanos con pasos repentinos: los **jaggies**.`,
            },
            {
              type: 'numeric',
              title: "Contando píxeles",
              prompt: r`Se dibuja una línea desde el píxel $(0, 0)$ al píxel $(12, 5)$ iluminando un píxel por columna. ¿Cuántos píxeles están iluminados?`,
              unit: "píxeles",
              answer: 13,
              wrong: [{ v: 12, why: "Cuenta ambos extremos: columnas 0, 1,…, 12." }, { v: 18, why: "Eso pasaría por separado en x e y. Un píxel por columna es suficiente aquí, ya que la línea es poco profunda." }, { v: 6, why: "La línea es poco profunda (más larga en x), así que avanza por las columnas: hay 13." }],
              explain: r`La línea abarca las columnas $0$ a $12$: 13 columnas, un píxel cada una. Una línea que sea más larga en $y$ que en $x$ avanzaría a lo largo de las filas; de lo contrario, tendría espacios.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Suavizando los dientes",
              body: r`**Suavizado** sombrea los píxeles parcialmente: un píxel cerca del que pasa la línea se oscurece cuanto más se acerca la línea a su centro. Actívalo y arrastra el final nuevamente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 15.5, ymin: -0.5, ymax: 9.5, grid: false, axes: false, maxWidth: 560,
                params: {
                  bx: { min: 0, max: 15, step: 1, value: 14, slider: false }, by: { min: 0, max: 9, step: 1, value: 5, slider: false },
                  on: { min: 0, max: 1, step: 1, value: 1, label: 'anti-aliasing', color: 'violet', format: (v) => (v ? "en" : "apagado") },
                },
                under: (ctx) => {
                  const els = [];
                  for (let x = 0; x <= 15; x++) for (let y = 0; y <= 9; y++) els.push(pix(ctx, x, y, 1, 'fl-surface'));
                  if (ctx.p.on) for (const [x, y, w] of aa(1, 1, ctx.p.bx, ctx.p.by)) els.push(pix(ctx, x, y, 0.9 * w, 'fl-ink'));
                  else for (const [x, y] of dda(1, 1, ctx.p.bx, ctx.p.by)) els.push(pix(ctx, x, y, 0.9, 'fl-ink'));
                  return els;
                },
                points: [{ x: (p) => p.bx, y: (p) => p.by, drag: { x: 'bx', y: 'by' }, color: 'coral' }],
                readout: (p) => (p.on ? "la tinta de cada paso se comparte entre los dos píxeles más cercanos" : "cada píxel está completamente encendido o apagado"),
              },
              after: r`De cerca, las líneas suavizadas se ven borrosas, pero en tamaño normal el ojo mezcla los grises en un borde suave. El texto en su pantalla tiene suavizado de esta manera. El problema que soluciona, el **aliasing**, es el mismo que hace que las ruedas de los carros giren hacia atrás en las películas: muy pocas muestras para capturar detalles finos.`,
            },
            {
              type: 'numeric',
              title: "Una pantalla Full HD",
              prompt: r`Una pantalla "full HD" tiene 1920 píxeles de ancho y 1080 píxeles de alto. ¿Cuántos píxeles es eso?`,
              unit: "píxeles",
              answer: 1920 * 1080,
              wrong: [{ v: 3000, why: "Suma para el perímetro, multiplica para la cuadrícula: cada fila tiene 1920 píxeles y hay 1080 filas." }],
              explain: r`$1920 \times 1080 = 2{,}073{,}600$: alrededor de 2 millones de píxeles, cada uno redibujado hasta 60 o más veces por segundo.`,
            },
            {
              type: 'mcq',
              title: "Acercándose",
              prompt: "Haces zoom en una foto y en una letra de texto de un documento. La foto se convierte en cuadrados en bloques, pero la letra se mantiene perfectamente nítida. ¿Por qué?",
              choices: [
                { t: "La foto se almacena como píxeles; la letra se almacena como curvas que se vuelven a dibujar en el nuevo tamaño", ok: true },
                { t: "La carta fue fotografiada con una resolución más alta.", why: "Las fuentes no son fotografías: son contornos matemáticos que se pueden dibujar en cualquier tamaño." },
                { t: "El texto siempre se dibuja en blanco y negro.", why: "El color no tiene nada que ver con eso. Se trata de cómo se almacena la forma." },
              ],
              explain: r`Una foto es una imagen **rasterizada**: una cuadrícula fija de píxeles. Hacer zoom simplemente hace que cada píxel sea más grande. Una fuente son gráficos **vectoriales**: contornos descritos por ecuaciones (curvas de Bézier, a continuación), convertidos en píxeles frescos del tamaño que necesites.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un cuadro 4K",
              prompt: r`Un cuadro 4K tiene $3840 \times 2160$ píxeles, con 3 bytes por píxel (uno para rojo, uno verde y uno azul). ¿Cuántos megabytes (millones de bytes) ocupa una trama sin comprimir? (1 decimal).`,
              unit: 'MB',
              answer: (3840 * 2160 * 3) / 1e6,
              tol: 0.06,
              wrong: [{ v: 8.3, tol: 0.06, why: "Esa es la cantidad de píxeles en millones. Cada píxel necesita 3 bytes." }],
              explain: r`$3840 \times 2160 = 8{,}294{,}400$ píxeles, multiplicado por 3 bytes $\approx 24.9$ MB. A 60 fotogramas por segundo, eso equivale aproximadamente a 1,5 GB por segundo, razón por la cual el vídeo siempre está comprimido.`,
            },
          ],
          recap: [
            "Las pantallas son cuadrículas de píxeles; Las líneas se convierten en escaleras de plazas iluminadas.",
            "Una línea ilumina max(|Δx|, |Δy|) + 1 píxeles; El suavizado sombrea píxeles parciales.",
            "Las imágenes rasterizadas son cuadrículas de píxeles; Los gráficos vectoriales son ecuaciones redibujadas en cualquier tamaño.",
          ],
        },
        {
          id: 'colour',
          title: "Mezclando colores",
          summary: "Mezclando luz con promedios ponderados",
          icon: 'sun',
          steps: [
            {
              type: 'interactive',
              title: "Combina el cielo",
              prompt: r`Cada píxel mezcla luz roja, verde y azul, cada una de 0 a 255. Mezcla el **azul cielo** de la izquierda: coloca cada control deslizante a un paso del objetivo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4.4, grid: false, axes: false, height: 220,
                params: {
                  R: { min: 0, max: 255, step: 15, value: 255, label: "rojo", color: 'coral' },
                  G: { min: 0, max: 255, step: 15, value: 60, label: "verde", color: 'teal' },
                  B: { min: 0, max: 255, step: 15, value: 60, label: "azul", color: 'blue' },
                },
                extra: (ctx) => [...swatch(ctx, 0.6, 1, 3.8, 3, rgb([135, 195, 240]), "objetivo"), ...swatch(ctx, 5.6, 1, 3.8, 3, rgb([ctx.p.R, ctx.p.G, ctx.p.B]), "tuyo")],
                readout: (p) => `tuyo: (${p.R}, ${p.G}, ${p.B})`,
                goal: (p) => Math.abs(p.R - 135) <= 15 && Math.abs(p.G - 195) <= 15 && Math.abs(p.B - 240) <= 15,
                solution: { R: 135, G: 195, B: 240 },
                hint: "El azul claro es principalmente azul, mucho verde y también una buena cantidad de rojo (agregar los tres lo hace más pálido).",
              },
              explain: r`El objetivo es $(135, 195, 240)$. Los colores pálidos tienen los tres canales altos: cantidades iguales de rojo, verde y azul dan como resultado gris o blanco, por lo que agregar rojo a un azul **lo aclara** hacia el blanco. Mezclar luces es **aditivo**: más luz, color más brillante.`,
            },
            {
              type: 'explain',
              title: "La mezcla es un promedio",
              body: r`Los gráficos mezclan colores constantemente: una ventana semitransparente sobre un fondo, una sombra, el desvanecimiento entre dos escenas. La regla es un **promedio ponderado**, que se aplica a cada canal por separado. Un color de primer plano $F$ con **opacidad** $\alpha$ (alfa, de 0 = invisible a 1 = sólido) sobre un fondo $B$ da
$$\text{resultado} = \alpha F + (1 - \alpha) B$$
En $\alpha = 1$ solo ves $F$; en $\alpha = 0$ solo $B$; en el medio, una mezcla.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Vidrio sobre un fondo",
              body: r`Un cuadrado {coral:coral} con opacidad $\alpha$ se asienta sobre un fondo mitad blanco y mitad negro. La lectura muestra el canal rojo de cada superposición.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 240,
                params: { a: { min: 0, max: 1, step: 0.05, value: 0.6, label: '$\\alpha$', color: 'coral', format: (v) => fix(v, 2) } },
                extra: ({ plot, p, s }) => {
                  const F = [255, 107, 74], W = [255, 255, 255], K = [0, 0, 0];
                  const mix = (Bk) => F.map((v, i) => p.a * v + (1 - p.a) * Bk[i]);
                  const R = (x, y, w, ht, fill) => s('rect', { x: plot.X(x), y: plot.Y(y + ht), width: plot.X(x + w) - plot.X(x), height: plot.Y(y) - plot.Y(y + ht), fill });
                  return [R(0.5, 0.4, 4.5, 4.2, rgb(W)), R(5, 0.4, 4.5, 4.2, rgb(K)), R(2.5, 1.2, 2.5, 2.6, rgb(mix(W))), R(5, 1.2, 2.5, 2.6, rgb(mix(K))), s('rect', { x: plot.X(0.5), y: plot.Y(4.6), width: plot.X(9.5) - plot.X(0.5), height: plot.Y(0.4) - plot.Y(4.6), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2 })];
                },
                readout: (p) => `sobre blanco: rojo = ${fix(p.a * 255 + (1 - p.a) * 255, 0)}, verde = ${fix(p.a * 107 + (1 - p.a) * 255, 0)} · sobre negro: rojo = ${fix(p.a * 255, 0)}, verde = ${fix(p.a * 107, 0)}`,
              },
              after: r`Sobre el blanco, al reducir $\alpha$ el color se desvanece hacia el blanco; sobre negro, hacia negro. Cada píxel de cada menú translúcido, sombra y borde suave de su pantalla se calcula con este promedio ponderado.`,
            },
            {
              type: 'numeric',
              title: "Gris de blanco y negro.",
              prompt: r`El blanco (255) con una opacidad del 40 % ($\alpha = 0.4$) se dibuja sobre el negro (0). ¿Qué valor tiene cada canal del resultado?`,
              answer: 102,
              wrong: [{ v: 153, why: r`Eso es el 60% de 255. El blanco aporta $\alpha F = 0.4 \times 255$ y el negro no añade nada.` }, { v: 0.4, why: "Escala al rango de 0 a 255: 0,4 × 255." }],
              explain: r`$0.4 \times 255 + 0.6 \times 0 = 102$: un gris oscuro.`,
            },
            {
              type: 'numeric',
              title: "Color a gris",
              prompt: r`La conversión a blanco y negro pondera los canales según lo brillantes que se ven ante nuestros ojos: gris $= 0.2126R + 0.7152G + 0.0722B$. ¿En qué valor de gris se convierte **azul puro** $(0, 0, 255)$? (Número entero más cercano).`,
              answer: 18,
              tol: 0.6,
              wrong: [{ v: 85, why: r`Ese es un promedio simple, $255 \div 3$. El ojo es mucho menos sensible al azul, por lo que el azul recibe sólo el 7% del peso.` }, { v: 182, tol: 0.6, why: "Es un verde puro, que parece mucho más brillante." }],
              explain: r`$0.0722 \times 255 \approx 18$: ¡casi negro! El verde puro se vuelve $0.7152 \times 255 \approx 182$, casi diez veces más brillante. Nuestros ojos son más sensibles a la luz verde, por lo que una conversión de gris justa no puede tratar los tres canales por igual.`,
            },
            {
              type: 'mcq',
              title: "Luz versus pintura",
              prompt: "En una pantalla, ¿de qué color forman juntas la luz completamente roja y completamente verde (255, 255, 0)?",
              choices: [
                { t: "amarillo", ok: true },
                { t: "marrón", why: "Eso es lo que produce la **pintura** roja y verde. La pintura absorbe la luz (sustractiva); una pantalla añade luz." },
                { t: "blanco", why: "El blanco también necesita el azul: (255, 255, 255)." },
              ],
              explain: r`Agregar luz roja y verde estimula los conos sensibles al rojo y al verde del ojo, que el cerebro lee como **amarillo**. Las pinturas funcionan al revés: cada pigmento elimina longitudes de onda, por lo que al mezclar pinturas se oscurece. Las pantallas usan rojo, verde y azul; Las impresoras utilizan cian, magenta y amarillo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos capas de vidrio",
              prompt: r`Sobre un fondo blanco (255, 255, 255), primero dibuja azul puro (0, 0, 255) en $\alpha = 0.5$, luego rojo puro (255, 0, 0) en $\alpha = 0.5$ en la parte superior. ¿Cuál es el canal **rojo** del color final? (Número entero más cercano).`,
              answer: 191,
              tol: 0.6,
              wrong: [{ v: 128, tol: 1, why: r`Después de la capa azul, el canal rojo ya es $0.5 \times 0 + 0.5 \times 255 = 127.5$, no 0. Luego mezcla el rojo sobre eso.` }, { v: 255, why: "La capa roja es sólo medio opaca, por lo que se mezcla con lo que hay debajo." }],
              hint: "Hazlo en dos pasos, canal por canal: azul sobre blanco, luego rojo sobre el resultado.",
              explain: r`Azul sobre blanco: canal rojo $0.5 \times 0 + 0.5 \times 255 = 127.5$. Luego rojo sobre eso: $0.5 \times 255 + 0.5 \times 127.5 = 191.25$. El color final es aproximadamente $(191, 64, 128)$, un violeta rosado. Las capas se combinan una a la vez, de abajo hacia arriba, razón por la cual el orden del dibujo es importante.`,
            },
          ],
          recap: [
            "Las pantallas agregan luz roja, verde y azul, cada una de 0 a 255.",
            "Mezcla: α·F + (1 − α)·B, canal por canal.",
            "El ojo es más sensible al verde, por lo que la conversión al gris le da más importancia.",
          ],
        },
      ],
    },
    {
      title: "Curvas",
      summary: "Interpolación y curvas de Bézier.",
      lessons: [
        {
          id: 'lerp',
          title: "En el medio",
          summary: "Interpolación y relajación",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: 'Lerp',
              body: r`Los animadores dibujan fotogramas clave y dejan que la computadora complete los fotogramas intermedios. La herramienta básica es **interpolación lineal**, apodada **lerp**:
$$\text{lerp}(A, B, t) = A + t(B - A) = (1 - t)A + tB$$
En $t = 0$ estás en $A$, en $t = 1$ en $B$ y $t = 0.5$ está a mitad de camino. Arrastra $A$ y $B$ y deslice $t$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: 1, axes: false, maxWidth: 520,
                params: {
                  ax: { min: 0, max: 10, step: 1, value: 1, slider: false }, ay: { min: 0, max: 6, step: 1, value: 1, slider: false },
                  bx: { min: 0, max: 10, step: 1, value: 9, slider: false }, by: { min: 0, max: 6, step: 1, value: 5, slider: false },
                  t: { min: 0, max: 1, step: 0.05, value: 0.25, label: '$t$', color: 'violet', format: (v) => fix(v, 2) },
                },
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.ax), y1: plot.Y(p.ay), x2: plot.X(p.bx), y2: plot.Y(p.by), stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' })],
                points: [
                  { x: (p) => p.ax, y: (p) => p.ay, drag: { x: 'ax', y: 'ay' }, color: 'blue', label: 'A' },
                  { x: (p) => p.bx, y: (p) => p.by, drag: { x: 'bx', y: 'by' }, color: 'coral', label: 'B' },
                  { x: (p) => lerp(p.ax, p.bx, p.t), y: (p) => lerp(p.ay, p.by, p.t), color: 'violet' },
                ],
                readout: (p) => `lerp(A, B, ${fix(p.t, 2)}) = (${fix(lerp(p.ax, p.bx, p.t), 2)}, ${fix(lerp(p.ay, p.by, p.t), 2)})`,
              },
              after: r`Lerp funciona con cualquier cosa que puedas agregar y escalar: posiciones, colores (la fórmula de fusión es un lerp con $t = \alpha$), tamaños, ángulos, volúmenes. Es una de las fórmulas más utilizadas en todos los gráficos por computadora.`,
            },
            {
              type: 'numeric',
              title: "Un cuarto del camino",
              prompt: r`¿Qué es $\text{lerp}(10, 50, 0.25)$?`,
              answer: 20,
              wrong: [{ v: 12.5, why: r`Ese es $0.25 \times 50$. Comience en 10 y agregue una cuarta parte del espacio: $10 + 0.25 \times 40$.` }, { v: 40, why: "Eso es tres cuartos del camino. t = 0,25 está cerca del inicio." }],
              explain: r`$10 + 0.25 \times (50 - 10) = 10 + 10 = 20$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Facilitando",
              body: r`Moverse a velocidad constante de un fotograma clave al siguiente parece robótico: los objetos reales aceleran y desaceleran. Los animadores usan **curvas de relajación**: en lugar de $t$, alimenta a lerp con un valor remodelado $e(t)$. Reproduzca la animación para comparar tres puntos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: 0.25, height: 320, axes: { xlabel: "tiempo", ylabel: "progreso", xticks: 0.25, yticks: 0.25 },
                params: { u: { min: 0, max: 1.6, step: 0.01, value: 0.5, slider: false } },
                animate: { param: 'u', speed: 0.5, max: 1.6, loop: true },
                curves: [{ f: (x) => x, color: 'muted', width: 2.5 }, { f: (x) => x * x, color: 'coral', width: 3 }, { f: (x) => x * x * (3 - 2 * x), color: 'blue', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const u = Math.min(1, p.u);
                  const pts = [[u, 'ink-3', 'fl-muted'], [u * u, 'coral', 'fl-coral'], [u * u * (3 - 2 * u), 'blue', 'fl-blue']];
                  return [s('line', { x1: plot.X(u), x2: plot.X(u), y1: plot.Y(0), y2: plot.Y(1), stroke: 'var(--violet)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }), ...pts.map(([v, , cls]) => s('circle', { cx: plot.X(u), cy: plot.Y(v), r: 7, class: cls, stroke: 'var(--card)', 'stroke-width': 2 }))];
                },
                readout: (p) => { const u = Math.min(1, p.u); return `tiempo ${fix(u, 2)} · lineal ${fix(u, 2)} · facilidad de entrada ${fix(u * u, 2)} · paso suave ${fix(u * u * (3 - 2 * u), 2)}`; },
              },
              after: r`{coral:Ease-in} $e(t) = t^2$ comienza lentamente y termina rápido, como si algo cayera. {blue:Smoothstep} $e(t) = 3t^2 - 2t^3$ comienza **y** termina suavemente, con pendiente cero en ambos extremos, como un automóvil que se aleja y estaciona. Esa es la sensación predeterminada de la mayoría de las animaciones de interfaz.`,
            },
            {
              type: 'numeric',
              title: "Paso suave",
              prompt: r`¿Qué es Smoothstep $3t^2 - 2t^3$ en $t = 0.25$? (Dé un decimal).`,
              answer: 0.15625,
              tol: 0.002,
              wrong: [{ v: 0.25, why: "Eso es progreso lineal. Smoothstep comienza más lento." }, { v: 0.1875, tol: 0.002, why: r`Eso es sólo $3t^2$. Resta $2t^3 = 0.03125$.` }],
              explain: r`$3(0.0625) - 2(0.015625) = 0.1875 - 0.03125 = 0.15625$. En una cuarta parte del tiempo, el objeto ha realizado sólo alrededor del 16% de su viaje: todavía está acercándose. Por simetría, en $t = 0.75$ ha realizado alrededor del 84%.`,
            },
            {
              type: 'interactive',
              title: "Diseñe una entrada fácil",
              prompt: r`Una curva de entrada gradual $e(t) = t^k$ debería llegar a **la mitad** ($e = 0.5$) el 80% del tiempo ($t = 0.8$). Elige $k$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: 0.25, height: 300, axes: { xlabel: "tiempo", ylabel: "progreso", xticks: 0.25, yticks: 0.25 },
                params: { k: { min: 1, max: 5, step: 0.1, value: 2, label: '$k$', color: 'coral', format: (v) => fix(v, 1) } },
                curves: [{ f: (x, p) => x ** p.k, color: 'coral', width: 3 }],
                points: [{ x: () => 0.8, y: () => 0.5, color: 'green', r: 8 }, { x: () => 0.8, y: (p) => 0.8 ** p.k, color: 'coral' }],
                readout: (p) => `$e(0.8) = 0.8^{${fix(p.k, 1)}} = ${fix(0.8 ** p.k, 3)}$`,
                goal: (p) => Math.abs(0.8 ** p.k - 0.5) < 0.012,
                solution: { k: 3.1 },
                hint: "Un k mayor hace que la curva se hunda hacia abajo, por lo que llega a la mitad más tarde.",
              },
              explain: r`$0.8^k = 0.5$ da $k = \frac{\ln 0.5}{\ln 0.8} \approx 3.1$. Los poderes superiores entran más dramáticamente. Los diseñadores ajustan estos exponentes (o curvas de relajación basadas en Bézier) hasta que un movimiento "se siente bien".`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Lerp inverso",
              prompt: r`Una barra de salud va de 20 (vacía) a 60 (llena). El valor actual es 38. ¿Qué fracción $t$ del camino es? (Este es el reverso de lerp.)`,
              answer: 0.45,
              tol: 0.002,
              wrong: [{ v: 0.633, tol: 0.003, why: r`Ese es $38 \div 60$. Medida desde el inicio de la gama: $(38 - 20) \div (60 - 20)$.` }, { v: 18, why: "Esa es la distancia desde el principio. Divide por la longitud del rango, 40." }],
              explain: r`$t = \dfrac{38 - 20}{60 - 20} = \dfrac{18}{40} = 0.45$. **Lerp inverso** convierte cualquier valor en una fracción de un rango; entonces un lerp puede asignar esa fracción a otro rango (por ejemplo, el ancho de píxeles de una barra). Juntos se llaman **reasignación**.`,
            },
          ],
          recap: [
            "lerp(A, B, t) = A + t(B − A): t = 0 en A, t = 1 en B.",
            "Facilitar las reformas t; smoothstep 3t² − 2t³ comienza y termina suavemente.",
            "Lerp inverso: t = (v − A)/(B − A) encuentra qué tan avanzado está un valor.",
          ],
        },
        {
          id: 'bezier',
          title: "Curvas de Bézier",
          summary: "Curvas de lerps repetidos.",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Lerp los lerps",
              body: r`Toma tres puntos. Mueve a lo largo de ambos lados de la esquina ({blue: puntos azules}), luego pase entre esos dos puntos por el mismo $t$ ({coral: línea coral}): el punto final (violeta) traza una curva suave a medida que $t$ va de 0 a 1. Arrastra los puntos y deslice $t$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 6.5, grid: 1, axes: false, maxWidth: 520,
                params: {
                  x0: { min: 0, max: 10, step: 0.5, value: 1, slider: false }, y0: { min: 0, max: 6.5, step: 0.5, value: 1, slider: false },
                  x1: { min: 0, max: 10, step: 0.5, value: 4, slider: false }, y1: { min: 0, max: 6.5, step: 0.5, value: 6, slider: false },
                  x2: { min: 0, max: 10, step: 0.5, value: 9, slider: false }, y2: { min: 0, max: 6.5, step: 0.5, value: 1.5, slider: false },
                  t: { min: 0, max: 1, step: 0.02, value: 0.4, label: '$t$', color: 'violet', format: (v) => fix(v, 2) },
                },
                extra: (ctx) => {
                  const P = [[ctx.p.x0, ctx.p.y0], [ctx.p.x1, ctx.p.y1], [ctx.p.x2, ctx.p.y2]];
                  return [ctx.s('path', { d: bezPath(ctx.plot, P), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3.5 }), ...casteljau(ctx, P, ctx.p.t)];
                },
                points: [0, 1, 2].map((i) => ({ x: (p) => p['x' + i], y: (p) => p['y' + i], drag: { x: 'x' + i, y: 'y' + i }, color: 'ink', label: `P${i}` })),
                readout: (p) => `$t = ${fix(p.t, 2)}$`,
              },
              after: r`Esta es una **curva de Bézier cuadrática**, y construirla mediante lerping repetido es **algoritmo de Casteljau**. Escribir los lerps da una fórmula:
$$B(t) = (1 - t)^2 P_0 + 2t(1 - t)P_1 + t^2 P_2$$
La curva comienza en $P_0$, termina en $P_2$ y se dirige hacia $P_1$ sin (normalmente) tocarla.`,
            },
            {
              type: 'numeric',
              title: "El punto medio",
              prompt: r`Una curva de Bézier cuadrática tiene $P_0 = (0, 0)$, $P_1 = (2, 4)$, $P_2 = (4, 0)$. ¿Cuál es la coordenada $y$ de $B(0.5)$?`,
              answer: 2,
              wrong: [{ v: 4, why: r`Ese es $P_1$, el punto de control. La curva sólo se dirige hacia él: en $t = 0.5$ los pesos son $\frac14, \frac12, \frac14$.` }, { v: 1.333, tol: 0.01, why: r`Eso promedia los tres puntos por igual. En $t = 0.5$, el punto medio adquiere el peso $2 \times 0.5 \times 0.5 = 0.5$.` }],
              explain: r`En $t = 0.5$ los pesos son $(0.5)^2 = \frac14$, $2(0.5)(0.5) = \frac12$, $\frac14$. Entonces $y = \frac14(0) + \frac12(4) + \frac14(0) = 2$: exactamente a la mitad del camino hasta el punto de control.`,
            },
            {
              type: 'interactive',
              title: "A través del objetivo",
              prompt: r`La curva va de $P_0 = (1, 1)$ a $P_2 = (9, 1)$. Arrastra el punto de control $P_1$ para que el punto medio de la curva, $B(0.5)$, aterrice en el objetivo verde $(5, 4)$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 8, grid: 1, axes: false, maxWidth: 480,
                params: { x1: { min: 0, max: 10, step: 0.5, value: 3, slider: false }, y1: { min: 0, max: 8, step: 0.5, value: 4, slider: false } },
                extra: (ctx) => {
                  const P = [[1, 1], [ctx.p.x1, ctx.p.y1], [9, 1]];
                  const m = bez(P, 0.5);
                  return [
                    ctx.s('circle', { cx: ctx.plot.X(5), cy: ctx.plot.Y(4), r: 14, class: 'fl-green', opacity: 0.3 }),
                    ctx.s('path', { d: poly(ctx.plot, P), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }),
                    ctx.s('path', { d: bezPath(ctx.plot, P), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3.5 }),
                    ctx.s('circle', { cx: ctx.plot.X(m[0]), cy: ctx.plot.Y(m[1]), r: 7, class: 'fl-violet', stroke: 'var(--card)', 'stroke-width': 2.5 }),
                  ];
                },
                points: [{ x: () => 1, y: () => 1, color: 'ink', r: 6 }, { x: () => 9, y: () => 1, color: 'ink', r: 6 }, { x: (p) => p.x1, y: (p) => p.y1, drag: { x: 'x1', y: 'y1' }, color: 'coral', label: 'P1' }],
                readout: (p) => { const m = bez([[1, 1], [p.x1, p.y1], [9, 1]], 0.5); return `$B(0.5) = (${fix(m[0], 2)}, ${fix(m[1], 2)})$`; },
                goal: (p) => p.x1 === 5 && p.y1 === 7,
                solution: { x1: 5, y1: 7 },
                hint: r`$B(0.5) = \frac{P_0 + 2P_1 + P_2}{4}$. El punto medio se mueve sólo la mitad de lo que mueve $P_1$.`,
              },
              explain: r`$B(0.5) = \frac14 P_0 + \frac12 P_1 + \frac14 P_2$. Para $y$: $\frac14 + \frac12 y_1 + \frac14 = 4$ da $y_1 = 7$; para $x$: $\frac14 + \frac12 x_1 + \frac94 = 5$ da $x_1 = 5$. Para hacer que una curva pase por un punto, el punto de control debe sobrepasarlo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Curvas de Bézier cúbicas",
              body: r`Con **cuatro** puntos, lerp tres veces. Esta curva de Bézier **cúbica** puede hacer curvas en S. Arrastra los cuatro puntos.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 6.5, grid: 1, axes: false, maxWidth: 520,
                params: {
                  x0: { min: 0, max: 10, step: 0.5, value: 1, slider: false }, y0: { min: 0, max: 6.5, step: 0.5, value: 1, slider: false },
                  x1: { min: 0, max: 10, step: 0.5, value: 2, slider: false }, y1: { min: 0, max: 6.5, step: 0.5, value: 6, slider: false },
                  x2: { min: 0, max: 10, step: 0.5, value: 7, slider: false }, y2: { min: 0, max: 6.5, step: 0.5, value: 0.5, slider: false },
                  x3: { min: 0, max: 10, step: 0.5, value: 9, slider: false }, y3: { min: 0, max: 6.5, step: 0.5, value: 5.5, slider: false },
                  t: { min: 0, max: 1, step: 0.02, value: 0.5, label: '$t$', color: 'violet', format: (v) => fix(v, 2) },
                },
                extra: (ctx) => {
                  const P = [0, 1, 2, 3].map((i) => [ctx.p['x' + i], ctx.p['y' + i]]);
                  return [ctx.s('path', { d: bezPath(ctx.plot, P, 120), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3.5 }), ...casteljau(ctx, P, ctx.p.t)];
                },
                points: [0, 1, 2, 3].map((i) => ({ x: (p) => p['x' + i], y: (p) => p['y' + i], drag: { x: 'x' + i, y: 'y' + i }, color: 'ink', label: `P${i}` })),
                readout: (p) => `$t = ${fix(p.t, 2)}$`,
              },
              after: r`$$B(t) = (1 - t)^3 P_0 + 3t(1 - t)^2 P_1 + 3t^2(1 - t) P_2 + t^3 P_3$$
En cada extremo, la curva se dirige directamente hacia el punto de control vecino, que es como funciona la "herramienta pluma" en las aplicaciones de dibujo: arrastras **controles** que establecen la dirección. Pierre Bézier (en Renault) y Paul de Casteljau (en Citroën) desarrollaron estas curvas hacia 1960 para diseñar carrocerías; hoy dibujan fuentes, logotipos e íconos SVG.`,
            },
            {
              type: 'numeric',
              title: "Punto medio cúbico",
              prompt: r`Un Bézier cúbico tiene puntos de control con coordenadas $y$ $0, 8, 8, 0$. ¿Cuál es la coordenada $y$ de $B(0.5)$?`,
              answer: 6,
              wrong: [{ v: 8, why: "La curva no llega a sus puntos de control. En t = 0,5 los pesos son 1/8, 3/8, 3/8, 1/8." }, { v: 4, why: r`Eso promedia los cuatro valores por igual. Los puntos medios obtienen un peso $\frac38$ cada uno.` }],
              explain: r`En $t = \frac12$ los pesos son $\frac18, \frac38, \frac38, \frac18$. Entonces $y = \frac{0 + 3(8) + 3(8) + 0}{8} = 6$. La curva se eleva a $\frac34$ de la altura de sus manijas de control.`,
            },
            {
              type: 'mcq',
              title: "Quedarse adentro",
              prompt: r`Los pesos de una curva de Bézier, como $(1 - t)^2$, $2t(1 - t)$ y $t^2$, nunca son negativos y siempre suman 1. ¿Qué garantiza eso?`,
              choices: [
                { t: "La curva nunca sale del polígono formado por sus puntos de control.", ok: true },
                { t: "La curva pasa por cada punto de control.", why: "Sólo el primero y el último. Los demás tiran sin ser alcanzados." },
                { t: "La curva es siempre una parábola.", why: "Sólo el caso cuadrático es una parábola; Las curvas cúbicas pueden formar curvas en S." },
              ],
              explain: r`Una combinación de puntos con pesos no negativos que suman 1 es un **promedio ponderado** y siempre se encuentra dentro de la forma abarcada por los puntos (su **casco convexo**). El software de gráficos utiliza esto: si el polígono de control está fuera de la pantalla, también lo está la curva, sin calcular ni un solo punto de la misma.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué tan alto llega?",
              prompt: r`Un Bézier cuadrático tiene $P_0 = (0, 0)$, $P_1 = (3, 10)$, $P_2 = (6, 0)$. ¿Cuál es la mayor altura ($y$) que alcanza la curva?`,
              answer: 5,
              wrong: [{ v: 10, why: "Ese es el punto de control, al que la curva nunca llega." }, { v: 2.5, why: r`$y(t) = 2t(1 - t) \times 10 = 20t(1 - t)$, que alcanza su punto máximo en $t = 0.5$.` }],
              explain: r`$y(t) = 2t(1 - t) \cdot 10 = 20t(1 - t)$, que es más grande en $t = \frac12$: $20 \times \frac14 = 5$. Un Bézier cuadrático simétrico alcanza exactamente la mitad de la altura del punto de control. (Es la misma parábola que sigue una pelota, y el punto de control es donde se encuentran las direcciones de lanzamiento y aterrizaje).`,
            },
          ],
          recap: [
            "De Casteljau: lerp entre puntos de control repetidamente para obtener un punto de curva.",
            "Cuadrático: (1 − t)²P₀ + 2t(1 − t)P₁ + t²P₂; cúbico utiliza cuatro puntos.",
            "La curva comienza y termina en los puntos finales y permanece dentro del polígono de control.",
          ],
        },
        {
          id: 'splines',
          title: "Uniones suaves",
          summary: "Encadenando curvas en formas",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Curvas en una cadena",
              body: r`Una curva de Bézier no puede dibujar una letra "S" con todos sus meneos, ni el contorno de un automóvil. Las formas reales encadenan muchas piezas curvas de extremo a extremo: una **spline**. Cada pieza comienza donde terminó la última.

Unir los extremos no es suficiente para lograr una forma atractiva. Si las dos piezas llegan y salen en diferentes ángulos, la unión tiene un **doblaje** visible. Para que sea suave, la dirección de la curva debe ser la misma en ambos lados de la unión.`,
            },
            {
              type: 'interactive',
              title: "Suavizar la unión",
              prompt: r`Dos piezas Bézier cuadráticas se encuentran en la unión $J = (5, 3)$. El primero llega desde la dirección de su punto de control $(3, 5)$. Arrastra el punto de control de la segunda pieza $Q$ para que **no haya torceduras** en $J$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: 1, axes: false, maxWidth: 480,
                params: { qx: { min: 5.5, max: 10, step: 0.5, value: 8, slider: false }, qy: { min: 0, max: 7, step: 0.5, value: 4, slider: false } },
                extra: (ctx) => {
                  const A = [[1, 2], [3, 5], [5, 3]], B = [[5, 3], [ctx.p.qx, ctx.p.qy], [9, 3.5]];
                  return [
                    ctx.s('path', { d: poly(ctx.plot, A), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }),
                    ctx.s('path', { d: poly(ctx.plot, B), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }),
                    ctx.s('path', { d: bezPath(ctx.plot, A), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3.5 }),
                    ctx.s('path', { d: bezPath(ctx.plot, B), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3.5 }),
                  ];
                },
                points: [{ x: () => 3, y: () => 5, color: 'blue', r: 6 }, { x: () => 5, y: () => 3, color: 'ink', r: 7, label: 'J' }, { x: (p) => p.qx, y: (p) => p.qy, drag: { x: 'qx', y: 'qy' }, color: 'coral', label: 'Q' }],
                readout: (p) => { const a1 = Math.atan2(3 - 5, 5 - 3), a2 = Math.atan2(p.qy - 3, p.qx - 5); let k = Math.abs(a2 - a1) / D; if (k > 180) k = 360 - k; return k < 0.5 ? "Sin dobleces: la unión es **suave**." : `torcedura en la unión: **${fix(k, 0)}°**`; },
                goal: (p) => Math.abs((p.qx - 5) + (p.qy - 3)) < 1e-9,
                solution: { qx: 7, qy: 1 },
                hint: "El identificador entrante apunta desde (3, 5) a J: abajo y hacia la derecha. Q debe continuar exactamente en esa dirección.",
              },
              explain: r`La dirección entrante es $J - (3, 5) = (2, -2)$, por lo que $Q$ debe estar en la línea que continúa por $J$ en esa dirección: $(6, 2)$, $(7, 1)$ o $(8, 0)$, por ejemplo. Las uniones suaves necesitan que los tres puntos (punto de control entrante, unión, punto de control saliente) estén **en línea recta**, con la unión entre ellos.`,
            },
            {
              type: 'numeric',
              title: "Reflejar el mango",
              prompt: r`Las aplicaciones de dibujo a menudo suavizan las uniones al **reflejar** el identificador: el punto de control saliente es el reflejo del entrante a través de la unión, $Q = 2J - P$. Con la unión $J = (4, 2)$ y el punto de control entrante $P = (1, 5)$, ¿cuál es la coordenada $x$ de $Q$?`,
              answer: 7,
              wrong: [{ v: 3, why: r`$2J - P = (8 - 1, 4 - 5)$. Duplique la unión y luego reste.` }, { v: 2.5, why: "Ese es el punto medio de J y P. En su lugar, refleja P a través de J." }],
              explain: r`$Q = 2(4, 2) - (1, 5) = (7, -1)$. $J$ está exactamente a medio camino entre $P$ y $Q$. Los controladores reflejados proporcionan velocidades iguales y direcciones iguales en ambos lados, lo cual es importante cuando se utiliza una spline como ruta de animación.`,
            },
            {
              type: 'mcq',
              title: "Misma dirección, diferente longitud",
              prompt: r`En una unión, los dos mangos apuntan en direcciones exactamente opuestas, pero uno es tres veces más largo que el otro. ¿Cómo se ve la curva?`,
              choices: [
                { t: "Suave: sin dobleces, aunque se dobla más pronunciadamente en un lado", ok: true },
                { t: "Torcido en la unión", why: "Un problema necesita que las direcciones difieran. Aquí se alinean exactamente." },
                { t: "Se divide en dos curvas separadas.", why: "Las piezas aún comparten el punto de unión; Sólo los mangos difieren en longitud." },
              ],
              explain: r`Hacer coincidir las direcciones es suficiente para evitar una esquina visible (los diseñadores llaman a esto continuidad **G1**). La coincidencia de longitudes también (continuidad **C1**) también coincide con la velocidad a través de la unión, lo cual es importante para las rutas de animación, de modo que un objeto en movimiento no se tambalee.`,
            },
            {
              type: 'mcq',
              title: "Letras hechas de curvas.",
              prompt: "La mayoría de las fuentes de su computadora almacenan cada letra como un contorno. ¿De qué está hecho ese esquema?",
              choices: [
                { t: "Líneas rectas y piezas curvas de Bézier, unidas de punta a punta", ok: true },
                { t: "Una pequeña imagen de la letra en píxeles.", why: "Así funcionaban las fuentes de pantalla muy antiguas. En su lugar, las fuentes de contorno se escalan suavemente a cualquier tamaño." },
                { t: "Arcos de círculos", why: "Los círculos no pueden formar fácilmente las variadas curvas de las letras. Las piezas Bézier pueden." },
              ],
              explain: r`Las fuentes TrueType utilizan cadenas de piezas Bézier cuadráticas; PostScript y muchas fuentes OpenType utilizan cúbicas. Cuando cambia el tamaño de fuente, la computadora escala los puntos de control (solo una multiplicación) y vuelve a dibujar las curvas en píxeles, con suavizado, para obtener un resultado nítido en cualquier tamaño.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Puntos de conteo",
              prompt: r`Una forma cerrada está hecha de 4 piezas cúbicas de Bézier en un bucle, cada pieza termina donde comienza la siguiente. ¿Cuántos puntos distintos deben almacenarse? (Cada pieza tiene 2 puntos finales y 2 asas, pero las piezas vecinas comparten sus puntos finales).`,
              unit: "puntos",
              answer: 12,
              wrong: [{ v: 16, why: "Las piezas vecinas comparten un punto final, por lo que cada punto compartido se almacena una vez." }, { v: 8, why: "Cada pieza todavía tiene sus 2 asas: 4 × 2 = 8 asas, más los puntos finales." }],
              explain: r`Cada pieza tiene 2 asas propias ($4 \times 2 = 8$) y hay 4 puntos de unión compartidos alrededor del bucle: $8 + 4 = 12$. Una letra "O" completa se puede almacenar en aproximadamente una docena de puntos, de cualquier tamaño.`,
            },
          ],
          recap: [
            "Las formas son cadenas de piezas Bézier (splines).",
            "Una unión es suave cuando las manijas de ambos lados están en línea recta a través de ella.",
            "Las manijas reflejadas (Q = 2J − P) coinciden con la dirección y la velocidad.",
          ],
        },
      ],
    },
    {
      title: "Mundos en pantalla",
      summary: "Movimiento, proyección e iluminación.",
      lessons: [
        {
          id: 'transforms',
          title: "Formas en movimiento",
          summary: "Rotaciones, orden y pivotes",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Cada vértice, la misma regla",
              body: r`Para mover una forma, un programa de gráficos aplica la misma **transformación** a cada esquina (vértice):
- **Traducir** (diapositiva) por $(a, b)$: $(x, y) \to (x + a, y + b)$.
- **Escala** por $k$: $(x, y) \to (kx, ky)$.
- **Rotar** en el ángulo $\theta$ respecto al origen: $(x, y) \to (x\cos\theta - y\sin\theta,\ x\sin\theta + y\cos\theta)$.

La rotación y el escalado son multiplicaciones de matrices. Los juegos los aplican a millones de vértices en cada cuadro, en chips gráficos diseñados para hacer poco más.`,
            },
            {
              type: 'interactive',
              title: "Ajustar el contorno",
              prompt: r`Gire la casa alrededor del origen para que encaje exactamente en el contorno discontinuo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.6, xmax: 2.6, ymin: -2.2, ymax: 2.2, grid: 0.5, axes: false, maxWidth: 440,
                params: { a: { min: 0, max: 345, step: 15, value: 30, label: "rotación", color: 'violet', format: (v) => `${v}°` } },
                under: ({ plot, s }) => [s('path', { d: shapePath(plot, HOUSE.map((q) => rot(q, 135 * D))), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' })],
                extra: ({ plot, p, s }) => [s('path', { d: shapePath(plot, HOUSE.map((q) => rot(q, p.a * D))), fill: 'var(--blue)', 'fill-opacity': 0.35, stroke: 'var(--blue)', 'stroke-width': 3 }), (() => { const [x, y] = rot([0, 1.6], p.a * D); return s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 6, class: 'fl-coral' }); })()],
                readout: (p) => `girado ${p.a}° en sentido antihorario`,
                goal: (p) => p.a === 135,
                solution: { a: 135 },
                hint: "Observa el punto de coral en el techo: debe terminar en el punto del techo del contorno.",
              },
              explain: r`$135°$ en sentido antihorario. Bajo una rotación, cada punto gira en el mismo ángulo alrededor del centro, por lo que puedes hacer coincidir un solo punto (la punta del techo) y el resto sigue.`,
            },
            {
              type: 'numeric',
              title: "Un cuarto de vuelta",
              prompt: r`Al girar el punto $(3, 1)$ por $90°$ en sentido antihorario sobre el origen se obtiene $(x, y)$. ¿Qué es $x$?`,
              answer: -1,
              wrong: [{ v: 1, why: r`$(x, y) \to (-y, x)$ un cuarto de vuelta en el sentido contrario a las agujas del reloj: el nuevo $x$ es $-1$.` }, { v: 3, why: r`Con $\cos 90° = 0$, $\sin 90° = 1$: $x' = 3 \times 0 - 1 \times 1$.` }],
              explain: r`Con $\theta = 90°$: $x' = 3\cos 90° - 1\sin 90° = -1$ y $y' = 3\sin 90° + 1\cos 90° = 3$. Un cuarto de vuelta envía $(x, y)$ a $(-y, x)$.`,
            },
            {
              type: 'interactive',
              title: "Girar en su lugar",
              prompt: r`Una rotación gira las formas alrededor del **origen**, por lo que una forma alejada del origen gira formando un gran arco. Para girar la casa en su lugar alrededor de su propio centro $c = (3, 2)$, elija la **secuencia** de pasos correcta.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 6, ymin: -4, ymax: 5, grid: 1, axes: { xticks: 1, yticks: 1 }, maxWidth: 480,
                params: {
                  k: { min: 0, max: 3, step: 1, value: 0, label: "secuencia", color: 'violet', format: (v) => ORDERS[v].name },
                  a: { min: 0, max: 90, step: 5, value: 90, label: "ángulo", color: 'coral', format: (v) => `${v}°` },
                },
                under: ({ plot, s }) => [s('path', { d: shapePath(plot, HOUSE.map(([x, y]) => [x + 3, y + 2])), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' })],
                extra: ({ plot, p, s }) => [
                  s('path', { d: shapePath(plot, HOUSE.map(([x, y]) => ORDERS[p.k].f([x + 3, y + 2], [3, 2], p.a * D))), fill: 'var(--blue)', 'fill-opacity': 0.35, stroke: 'var(--blue)', 'stroke-width': 3 }),
                  s('circle', { cx: plot.X(3), cy: plot.Y(2), r: 5, class: 'fl-coral' }),
                ],
                readout: (p) => { const c = ORDERS[p.k].f([3, 2], [3, 2], p.a * D); return `el centro (3, 2) termina en (${fix(c[0], 2)}, ${fix(c[1], 2)})`; },
                goal: (p) => p.k === 1,
                solution: { k: 1 },
                hint: "Antes de girar, el pivote debe asentarse en el origen; después, vuelva a colocarlo.",
              },
              explain: r`Mueve la forma para que su centro quede en el origen (resta $c$), gírala y luego muévela hacia atrás (suma $c$). El centro permanece quieto y la casa gira en su lugar. Este sándwich de **traducir, rotar, traducir hacia atrás** es cómo se realiza cada rotación alrededor de un pivote: bisagras, ruedas, el codo de un personaje.`,
            },
            {
              type: 'mcq',
              title: "El orden importa",
              prompt: r`Comience con un punto en $(1, 0)$. Camino A: escala en 2, luego muévete a la derecha en 1. Camino B: muévete a la derecha en 1, luego escala en 2. ¿Dónde terminan?`,
              choices: [
                { t: "A en (3, 0), B en (4, 0)", ok: true },
                { t: "Ambos en (3, 0)", why: "En el camino B, el movimiento ocurre primero, por lo que la escala también duplica el movimiento." },
                { t: "A en (4, 0), B en (3, 0)", why: "La ruta A escala primero: (1, 0) → (2, 0), luego se mueve a (3, 0)." },
              ],
              explain: r`R: $(1, 0) \to (2, 0) \to (3, 0)$. B: $(1, 0) \to (2, 0) \to (4, 0)$. Las transformaciones generalmente no se **conmutan**: realizarlas en un orden diferente da un resultado diferente. En el código, equivocarse en el orden de las multiplicaciones de matrices es un error clásico que hace que los objetos salgan volando de la pantalla.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sprite giratorio",
              prompt: r`Un juego rota un sprite $5°$ en cada cuadro, a 60 cuadros por segundo. ¿Cuántos segundos toma una vuelta completa?`,
              unit: 's',
              answer: 1.2,
              wrong: [{ v: 72, why: "Ese es el número de cuadros para un turno completo. Convierte fotogramas a segundos a 60 por segundo." }, { v: 6, why: r`En un segundo el sprite gira $60 \times 5 = 300°$, un poco menos de una vuelta completa.` }],
              explain: r`Un giro completo requiere fotogramas $360 \div 5 = 72$, que a 60 fotogramas por segundo son $72 \div 60 = 1.2$ s. En cambio, los juegos generalmente escalan el movimiento según el tiempo transcurrido desde el último fotograma, de modo que la velocidad no cambia cuando la velocidad de fotogramas cae.`,
            },
          ],
          recap: [
            "Las transformaciones aplican una regla a cada vértice: trasladar, escalar, rotar.",
            "Para rotar alrededor de un pivote c: moverse por −c, rotar, moverse por +c.",
            "El orden importa: las transformaciones no suelen conmutarse.",
          ],
        },
        {
          id: 'projection',
          title: "Del 3D al 2D",
          summary: "Dividir por profundidad",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Dividir por distancia",
              body: r`Se dibuja una escena 3D en una pantalla plana de la misma manera que funciona una cámara estenopeica: un punto en la posición $(x, y, z)$, con $z$ a su distancia frente a la cámara, aterriza en la pantalla en
$$x' = \frac{f\,x}{z}, \qquad y' = \frac{f\,y}{z}$$
donde $f$ es la **distancia focal** (a qué distancia se encuentra la pantalla del ojo). Dividir por $z$ es todo el secreto de la perspectiva: las cosas que están dos veces más lejos parecen la mitad de grandes.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un cubo de estructura alámbrica",
              body: r`Un cubo de lado 2, visto desde lejos. Gíralo y cambia la cámara. Los bordes cercanos se dibujan en {blue:blue}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 440, clipExtra: true,
                params: {
                  yaw: { min: 0, max: 90, step: 5, value: 30, label: "girar", color: 'violet', format: (v) => `${v}°` },
                  d: { min: 2.5, max: 12, step: 0.5, value: 4, label: "distancia", color: 'blue', format: (v) => fix(v, 1) },
                  f: { min: 0.5, max: 4, step: 0.25, value: 2, label: "distancia focal", color: 'coral', format: (v) => fix(v, 2) },
                },
                extra: (ctx) => cubeDraw(ctx, ctx.p.yaw * D, 20 * D, ctx.p.d, ctx.p.f, 1.6),
                readout: (p) => `centrar en la profundidad ${fix(p.d, 1)}: una cara 1 unidad más cerca parece **${fix((p.d + 1) / (p.d - 1), 2)}×** el tamaño de una cara 1 unidad más lejos`,
              },
              after: r`De cerca, la cara posterior es mucho más pequeña que la frontal (perspectiva fuerte). Mueve la cámara lejos y amplíe (levante $f$) para mantener el cubo del mismo tamaño en la pantalla: las caras se vuelven casi iguales y el dibujo parece plano. Cambiar $f$ solo solo hace zoom; nunca cambia la perspectiva, que depende sólo de la distancia.`,
            },
            {
              type: 'numeric',
              title: "Más lejos y más pequeño",
              prompt: r`Un árbol a 20 m de la cámara aparece en la pantalla con 3 cm de altura. ¿Qué altura tiene el mismo árbol a 60 m de distancia?`,
              unit: 'cm',
              answer: 1,
              wrong: [{ v: 9, why: "Los objetos más lejanos parecen más pequeños: el tamaño se divide por la distancia." }, { v: 0.333, tol: 0.01, why: "Tres veces la distancia significa un tercio del tamaño: 3 cm ÷ 3." }],
              explain: r`El tamaño de la pantalla es proporcional a $\frac{1}{z}$. Tres veces la distancia da un tercio del tamaño: 1 cm.`,
            },
            {
              type: 'interactive',
              title: "Aplanar la perspectiva",
              prompt: r`Para el cubo de lado 2, la cara posterior parece $\frac{d + 1}{d - 1}$ veces más pequeña que la frontal, donde $d$ es la distancia a su centro. Mueve la cámara hacia atrás hasta que la cara posterior sea solo **10 %** más pequeña (una proporción de 1,10).`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 440, clipExtra: true,
                params: { d: { min: 3, max: 30, step: 1, value: 5, label: "distancia $d$", color: 'blue' } },
                extra: (ctx) => cubeDraw(ctx, 30 * D, 20 * D, ctx.p.d, ctx.p.d * 0.7, 1),
                readout: (p) => `Relación de tamaño frontal/posterior: **${fix((p.d + 1) / (p.d - 1), 3)}** (la cámara hace zoom para mantener el cubo del mismo tamaño)`,
                goal: (p) => Math.abs((p.d + 1) / (p.d - 1) - 1.1) < 0.006,
                solution: { d: 21 },
                hint: r`Resuelve $\frac{d + 1}{d - 1} = 1.1$.`,
              },
              explain: r`$\frac{d + 1}{d - 1} = 1.1$ da $d + 1 = 1.1d - 1.1$, entonces $d = 21$. Cuanto más lejos esté la cámara, más plana será la apariencia, razón por la cual las tomas largas con teleobjetivo hacen que los objetos distantes parezcan apilados, y por qué algunos juegos usan una cámara lejana con una visión estrecha.`,
            },
            {
              type: 'numeric',
              title: "Campo de visión",
              prompt: r`La pantalla abarca desde $x' = -1$ hasta $x' = 1$. ¿Qué distancia focal $f$ da un campo de visión horizontal de $60°$ (por lo que los bordes de la pantalla están $30°$ a ambos lados del frente)? (2 decimales.)`,
              answer: 1 / Math.tan(30 * D),
              tol: 0.01,
              wrong: [{ v: 0.577, tol: 0.01, why: r`Ese es $\tan 30°$. El borde de la pantalla está en $x' = 1 = f\tan 30°$, por lo tanto $f = \frac{1}{\tan 30°}$.` }, { v: 1, why: r`$f = 1$ ofrece un campo de visión $90°$ ($\tan 45° = 1$).` }],
              explain: r`Un rayo en $30°$ al lado tiene $\frac{x}{z} = \tan 30°$, por lo que aterriza en $x' = f\tan 30°$. Estableciendo eso en 1: $f = \frac{1}{\tan 30°} = \sqrt3 \approx 1.73$. Una distancia focal más larga significa un campo de visión más estrecho: acercar.`,
            },
            {
              type: 'mcq',
              title: "¿Quién está al frente?",
              prompt: "Dos objetos se superponen en la pantalla. ¿Cómo decide el renderizador cuál mostrar en cada píxel?",
              choices: [
                { t: "Mantiene, para cada píxel, la profundidad z de la superficie más cercana dibujada hasta el momento, y sólo dibuja una nueva superficie allí si está más cerca.", ok: true },
                { t: "Siempre dibuja el objeto más grande encima.", why: "Un objeto grande que está lejos puede estar detrás de uno pequeño que está cerca. La profundidad decide, no el tamaño." },
                { t: "Dibuja objetos en el orden en que fueron creados.", why: "Entonces, qué objeto se esconde dependerá del orden del programa, no de dónde están las cosas." },
              ],
              explain: r`Este es el **z-buffer** (búfer de profundidad): un número adicional por píxel que almacena la profundidad de lo que hay actualmente allí. Se dibuja una nueva superficie en ese píxel sólo si su $z$ es más pequeño. Todos los juegos 3D lo utilizan, a costa de un número más por píxel. El **algoritmo del pintor** más antiguo clasifica objetos y los acerca de lejos a cerca, como un pintor, pero falla cuando los objetos se superponen en un ciclo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Rieles hacia el horizonte",
              prompt: r`Un carril corre recto, a lo largo de los puntos $(2, -1, z)$ para $z$ cada vez más grande. ¿Hacia dónde se dirige en la pantalla como $z \to \infty$?`,
              choices: [
                { t: r`Hacia el centro de la pantalla $(0, 0)$`, ok: true },
                { t: r`Hacia el punto $(2, -1)$`, why: r`Ahí es donde estaría en $z = f$. A medida que $z$ crece, $\frac{2f}{z}$ y $\frac{-f}{z}$ se reducen.` },
                { t: "Fuera del borde de la pantalla", why: "Dividir por una z cada vez mayor empuja el punto hacia adentro, no hacia afuera." },
              ],
              explain: r`$x' = \frac{2f}{z} \to 0$ y $y' = \frac{-f}{z} \to 0$. Cada línea paralela a la dirección de visión se dirige al mismo **punto de fuga** en el centro, razón por la cual ambos rieles y los bordes de un corredor parecen encontrarse allí. (El curso Perspectiva y Geometría Proyectiva explora más a fondo los puntos de fuga).`,
            },
          ],
          recap: [
            "Perspectiva: x′ = fx/z, y′ = fy/z: dividir por profundidad.",
            "La distancia establece la fuerza de la perspectiva; La distancia focal solo hace zoom.",
            "Un búfer z almacena la profundidad más cercana de cada píxel para decidir qué hay delante.",
          ],
        },
        {
          id: 'shading',
          title: "Luz y sombra",
          summary: "Iluminación con productos punto",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "La ley del coseno",
              body: r`¿Por qué el lado de una pelota que mira al sol es brillante y el borde oscuro? Un rayo de luz que incide sobre una superficie inclinada se extiende sobre un área más grande, por lo que cada trozo de superficie tiene menos tamaño. **Ley del coseno de Lambert**: el brillo de una superficie mate es proporcional a
$$\cos\theta = \mathbf n \cdot \mathbf l$$
donde $\mathbf n$ es la **normal** de la superficie (un vector unitario que apunta directamente desde ella), $\mathbf l$ apunta hacia la luz y $\theta$ es el ángulo entre ellos. Las caras alejadas de la luz ($\mathbf n \cdot \mathbf l < 0$) no reciben luz: el brillo es $\max(0, \mathbf n \cdot \mathbf l)$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Iluminando una esfera",
              body: r`Cada pequeña porción de esta esfera está sombreada por $\max(0, \mathbf n \cdot \mathbf l)$, además de un poco de luz ambiental para que el lado oscuro no sea negro puro. Mueve la luz.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 360,
                params: {
                  az: { min: -150, max: 150, step: 10, value: -40, label: "luz desde el lado", color: 'amber', format: (v) => `${v}°` },
                  el: { min: -60, max: 80, step: 10, value: 30, label: "altura de la luz", color: 'coral', format: (v) => `${v}°` },
                },
                under: (ctx) => sphere(ctx, lightDir(ctx.p.az, ctx.p.el)),
                readout: (p) => { const l = lightDir(p.az, p.el); return `brillo del parche frente a usted ($\\mathbf n = (0, 0, 1)$): **${fix(Math.max(0, l[2]) * 100, 0)}%**`; },
              },
              after: r`La zona más brillante es donde la superficie mira de frente a la luz; el brillo cae hacia la línea **terminadora**, más allá de la cual la esfera está en sombra. Gira la luz detrás de la esfera (más de $90°$ hacia un lado) y el lado que mira hacia ti se oscurece: esa es la luna creciente.`,
            },
            {
              type: 'numeric',
              title: "Un producto escalar",
              prompt: r`Un suelo tiene $\mathbf n = (0, 1, 0)$ normal. La luz proviene de la dirección $\mathbf l = (0.6, 0.8, 0)$. ¿Qué fracción de brillo total obtiene el piso?`,
              answer: 0.8,
              wrong: [{ v: 0.6, why: r`$\mathbf n \cdot \mathbf l = 0 \times 0.6 + 1 \times 0.8 + 0 \times 0 = 0.8$.` }, { v: 1.4, why: "Multiplica los componentes coincidentes y suma: solo los componentes y son distintos de cero." }],
              explain: r`$\mathbf n \cdot \mathbf l = 0(0.6) + 1(0.8) + 0(0) = 0.8$. La luz llega aproximadamente $37°$ desde abajo, por lo que el piso recibe el 80% de lo que recibiría de una luz directamente arriba.`,
            },
            {
              type: 'interactive',
              title: "Medio brillo",
              prompt: r`Incline la luz de modo que el panel plano reciba exactamente **la mitad** del brillo que obtiene de una luz que brilla directamente sobre él.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -0.6, ymax: 3.4, grid: false, axes: false, maxWidth: 440,
                params: { th: { min: 0, max: 85, step: 5, value: 20, label: "ángulo de luz", color: 'amber', format: (v) => `${v}°` } },
                extra: ({ plot, p, s, arrow }) => {
                  const els = [];
                  const v = Math.max(0, Math.cos(p.th * D));
                  els.push(s('rect', { x: plot.X(-2.2), y: plot.Y(0.2), width: plot.X(2.2) - plot.X(-2.2), height: plot.Y(0) - plot.Y(0.2), fill: rgb([90 * v + 20, 140 * v + 25, 255 * v + 30]), stroke: 'var(--ink)', 'stroke-width': 2 }));
                  for (const off of [-1.4, -0.4, 0.6, 1.6]) {
                    const tx = off, ty = 0.2, sx = tx + 2.8 * Math.sin(p.th * D), sy = ty + 2.8 * Math.cos(p.th * D);
                    els.push(arrow(plot.X(sx), plot.Y(sy), plot.X(tx), plot.Y(ty) - 4, { color: 'var(--amber)', width: 3, head: 10 }));
                  }
                  els.push(s('line', { x1: plot.X(0), y1: plot.Y(0.2), x2: plot.X(0), y2: plot.Y(1.6), stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }));
                  return els;
                },
                readout: (p) => `$\\cos ${p.th}° = ${fix(Math.cos(p.th * D), 3)}$ de brillo total`,
                goal: (p) => p.th === 60,
                solution: { th: 60 },
                hint: r`Necesitas $\cos\theta = 0.5$.`,
              },
              explain: r`$\cos 60° = 0.5$. El mismo haz, inclinado $60°$, se extiende sobre el doble del área del panel. También es la razón por la que el sol invernal (bajo en el cielo) calienta menos el suelo y por la que los paneles solares están inclinados para mirar al sol.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Destacados brillantes",
              body: r`Las superficies brillantes también muestran un **resaltado** brillante donde la luz se refleja directamente en el ojo. Un modelo popular (el de Phong) agrega $(\mathbf r \cdot \mathbf v)^s$, donde $\mathbf r$ es el reflejo especular de la dirección de la luz, $\mathbf v$ apunta al espectador y el **brillo** $s$ establece qué tan intenso es el punto culminante.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 360,
                params: {
                  sh: { min: 2, max: 120, step: 2, value: 30, label: "brillo $s$", color: 'violet' },
                  az: { min: -80, max: 80, step: 10, value: -30, label: "luz desde el lado", color: 'amber', format: (v) => `${v}°` },
                },
                under: (ctx) => sphere(ctx, lightDir(ctx.p.az, 30), { shine: ctx.p.sh, base: [220, 70, 60] }),
                readout: (p) => `brillo ${p.sh}: ${p.sh < 10 ? "un brillo amplio y opaco" : p.sh < 60 ? "un punto culminante suave" : "un punto culminante apretado y brillante"}`,
              },
              after: r`Un brillo bajo extiende el brillo (plástico, satinado); el alto brillo lo concentra en una pequeña mancha (metal pulido, piel húmeda). Este modelo es una aproximación barata, pero fue la forma estándar de sombrear gráficos 3D durante décadas.`,
            },
            { /*anim:graphics*/
              type: 'explain',
              kicker: "Explora",
              title: "Trazado de rayos",
              body: r`Junta todo y podrás dibujar una escena desde cero. Por cada píxel, dispara un rayo desde el ojo a través de ese píxel hacia la escena, encuentra lo primero que impacta y sombrea ese punto con la ley del coseno. Para comprobar si hay sombra, dispara un segundo rayo desde el punto hacia la luz: si golpea la bola primero, el punto está en la sombra.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4.6, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 220, max: RT_W * RT_H + 300, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = Math.min(RT_W * RT_H, Math.floor(p.t)), els = [];
                  // the image being built, on the right
                  const x0 = plot.X(5.2), y0 = plot.Y(4.3), cw = (plot.X(9.8) - plot.X(5.2)) / RT_W, paths = {};
                  els.push(s('rect', { x: x0, y: y0, width: cw * RT_W, height: cw * RT_H, fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1 }));
                  for (let k = 0; k < n; k++) {
                    // each pixel: its object's colour, darkened by a night-coloured layer where the light is weak
                    const px = RT_IMG[k], cls = px.kind === 'ball' ? 'blue' : px.kind === 'floor' ? 'amber' : 'surface', dark = px.kind === 'sky' ? 0 : Math.round((1 - Math.min(1, px.v)) * 6) / 6;
                    const sq = `M${(x0 + (k % RT_W) * cw).toFixed(1)} ${(y0 + Math.floor(k / RT_W) * cw).toFixed(1)}h${(cw + 0.3).toFixed(2)}v${(cw + 0.3).toFixed(2)}h${(-cw - 0.3).toFixed(2)}z`;
                    paths[cls] = (paths[cls] || '') + sq;
                    if (dark > 0) paths[`night:${dark}`] = (paths[`night:${dark}`] || '') + sq;
                  }
                  // the colours first, then the darkening layers on top
                  for (const [key, d] of Object.entries(paths).sort(([a], [b]) => a.startsWith('night:') - b.startsWith('night:'))) {
                    if (key.startsWith('night:')) els.push(s('path', { d, fill: 'var(--night)', opacity: (0.85 * +key.slice(6)).toFixed(2) }));
                    else els.push(s('path', { d, class: `fl-${key}` }));
                  }
                  // side view on the left: eye, screen, ball and floor, with the current ray
                  const ex = 0.4, ey = 2.3, sx = 1.4, sc = 0.55, Y = (yy) => plot.Y(ey + yy * sc), X = (zz) => plot.X(ex + zz * 0.8);
                  els.push(s('line', { x1: X(0), x2: X(6.3), y1: Y(-1.4), y2: Y(-1.4), stroke: 'var(--amber)', 'stroke-width': 3 }));
                  els.push(s('circle', { cx: X(5), cy: Y(0), r: Math.abs(Y(1.4) - Y(0)), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }));
                  els.push(s('line', { x1: X(sx), x2: X(sx), y1: Y(1.2), y2: Y(-1.2), stroke: 'var(--ink-3)', 'stroke-width': 3 }));
                  els.push(s('circle', { cx: X(0), cy: Y(0), r: 5, class: 'fl-ink' }));
                  if (n < RT_W * RT_H) {
                    const px = RT_IMG[n], z = Math.min(px.ray[1], 6.3);
                    els.push(s('line', { x1: X(0), y1: Y(0), x2: X(z), y2: Y(px.ray[0] * z), stroke: 'var(--coral)', 'stroke-width': 2 }));
                    if (px.kind !== 'sky') els.push(s('circle', { cx: X(z), cy: Y(px.ray[0] * z), r: 5, class: 'fl-coral' }));
                  }
                  return els;
                },
                readout: (p) => { const n = Math.min(RT_W * RT_H, Math.floor(p.t)); return `píxeles rastreados: ${n} de ${RT_W * RT_H}${n < RT_W * RT_H ? ` · este rayo golpea ${{ ball: "la pelota", floor: "el piso", sky: "nada" }[RT_IMG[n].kind]}` : " · hecho"}`; },
              },
              after: r`Cada píxel requiere un cálculo de línea y esfera (una ecuación cuadrática), un producto escalar para el brillo y un rayo más para la sombra. Los trazadores de rayos reales hacen lo mismo, además de reflejos especulares (hacen rebotar el rayo y trazan nuevamente) y luz suave desde muchas direcciones, millones de veces por fotograma. El panel izquierdo muestra cada rayo desde un lado: el ojo, la pantalla, la pelota y el suelo.`,
            },
            {
              type: 'numeric',
              title: "El rayo reflejado",
              prompt: r`Un reflejo especular de una dirección de luz $\mathbf l$ sobre un $\mathbf n$ normal es $\mathbf r = 2(\mathbf n \cdot \mathbf l)\mathbf n - \mathbf l$. En 2D, con $\mathbf n = (0, 1)$ y $\mathbf l = (0.6, 0.8)$, ¿cuál es el componente $x$ de $\mathbf r$?`,
              answer: -0.6,
              wrong: [{ v: 0.6, why: r`$\mathbf r = 2(0.8)(0, 1) - (0.6, 0.8) = (0 - 0.6, 1.6 - 0.8)$: el signo de inversión de la pieza $x$.` }, { v: 0.8, why: "Esa es la componente y de r." }],
              explain: r`$\mathbf n \cdot \mathbf l = 0.8$, entonces $\mathbf r = (0, 1.6) - (0.6, 0.8) = (-0.6, 0.8)$. La parte de $\mathbf l$ a lo largo de la normal permanece y la parte a lo largo de la superficie se voltea: el ángulo de incidencia es igual al ángulo de reflexión.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Justo fuera de lo más destacado",
              prompt: r`Con brillo $s = 50$, ¿qué tan brillante es el punto culminante cuando el espectador está $10°$ alejado de la dirección de reflexión exacta, como una fracción de su pico? Ese es $(\cos 10°)^{50}$. (2 decimales.)`,
              answer: Math.cos(10 * D) ** 50,
              tol: 0.006,
              wrong: [{ v: Math.cos(10 * D), tol: 0.006, why: "Elévalo al poder del brillo: 50." }, { v: 0.98, tol: 0.006, why: r`$\cos 10° \approx 0.985$, pero el término más destacado es elevado a la potencia 50.` }],
              explain: r`$\cos 10° \approx 0.985$ y $0.985^{50} \approx 0.47$: solo $10°$, el brillo se ha reducido a aproximadamente la mitad. Con $s = 500$ sería casi nada ($\approx 0.0005$): un alto brillo crea un brillo pequeño y nítido porque una potencia amplifica las pequeñas diferencias.`,
            },
          ],
          recap: [
            "Lambert: brillo mate = max(0, n · l) = cos del ángulo con la luz.",
            "Phong destaca: (r · v)^s, donde r = 2(n · l)n − l.",
            "Un mayor brillo proporciona reflejos más pequeños y nítidos.",
          ],
        },
      ],
    },
  ],
};
