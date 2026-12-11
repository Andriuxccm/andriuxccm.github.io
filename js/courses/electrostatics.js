import * as Dw from '../lib/draw.js';
const r = String.raw;
const K = 8.99e9;

// field lines for two point charges at (cx ± a, cy) with charges q1, q2 (signs/magnitudes)
function drawField(s, plot, q1, q2) {
  const W = 600, H = 320, cx = 300, cy = 160, a = 90;
  const charges = [[cx - a, cy, q1], [cx + a, cy, q2]];
  const field = (x, y) => {
    let fx = 0, fy = 0;
    for (const [px, py, q] of charges) {
      const dx = x - px, dy = y - py, d3 = Math.hypot(dx, dy) ** 3 || 1;
      fx += (q * dx) / d3; fy += (q * dy) / d3;
    }
    return [fx, fy];
  };
  const els = [];
  for (const [px, py, q] of charges) {
    if (q === 0) continue;
    const n = Math.round(8 * Math.abs(q));
    for (let i = 0; i < n; i++) {
      const ang = (2 * Math.PI * (i + 0.5)) / n;
      let x = px + 10 * Math.cos(ang), y = py + 10 * Math.sin(ang);
      const dir = q > 0 ? 1 : -1; // trace outward from + (along E), inward from − (against E)
      let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
      let mid = null;
      for (let k = 0; k < 700; k++) {
        const [fx, fy] = field(x, y);
        const m = Math.hypot(fx, fy) || 1;
        x += dir * (fx / m) * 2.5; y += dir * (fy / m) * 2.5;
        if (k % 3 === 0) d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
        if (k === 40) mid = [x, y, (dir * fx) / m, (dir * fy) / m];
        if (charges.some(([qx, qy, qq]) => qq !== 0 && (qx !== px || qy !== py) && Math.hypot(x - qx, y - qy) < 10)) break;
        if (x < -40 || x > W + 40 || y < -40 || y > H + 40) break;
      }
      // when both charges trace, opposite-sign lines get drawn twice: only trace from the positive one then
      if (q < 0 && charges.some(([, , qq]) => qq > 0)) continue;
      els.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 1.8, opacity: 0.7 }));
      if (mid) {
        const [mx, my, ux, uy] = mid;
        const sgnU = q > 0 ? 1 : -1;
        const tx = ux * sgnU, ty = uy * sgnU; // arrow points along E
        els.push(s('path', { d: `M${mx + tx * 6} ${my + ty * 6} L${mx - tx * 4 - ty * 4} ${my - ty * 4 + tx * 4} L${mx - tx * 4 + ty * 4} ${my - ty * 4 - tx * 4} Z`, class: 'fl-violet' }));
      }
    }
  }
  for (const [px, py, q] of charges) {
    if (q === 0) continue;
    els.push(s('circle', { cx: px, cy: py, r: 16, class: q > 0 ? 'fl-coral' : 'fl-blue' }));
    els.push(s('text', { x: px, y: py + 7, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800;font-size:20px', text: q > 0 ? '+' : '−' }));
  }
  return els;
}

// field along a line from +1 at x = 0 and +4 at x = 3 (arbitrary units, positive = to the right)
const lineField = (x) => 1 / (x * x) * Math.sign(x) - 9 / ((3 - x) ** 2) * Math.sign(3 - x);
// Millikan: drop of mass M carrying 3e, plates 1 cm apart
const QE = 1.6e-19, MDROP = (3 * QE * 500) / (9.8 * 0.01);
const dropAccel = (V) => 9.8 - (3 * QE * V) / (MDROP * 0.01);

// 60 charges let loose inside a teardrop-shaped conductor (a flat, two-dimensional model)
const DROP = (() => {
  const tipX = 4, al = Math.acos(1 / tipX), poly = [];
  for (let i = 0; i <= 60; i++) { const a = al + ((2 * Math.PI - 2 * al) * i) / 60; poly.push([Math.cos(a), Math.sin(a)]); }
  poly.push([tipX, 0]);
  return poly;
})();
let DROP_FRAMES = null;
const dropFrames = () => DROP_FRAMES || (DROP_FRAMES = (() => {
  const poly = DROP;
  const inside = ([x, y]) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  const nearest = ([x, y]) => { let best = null, bd = 1e9; for (let i = 0; i < poly.length; i++) { const [ax, ay] = poly[i], [bx, by] = poly[(i + 1) % poly.length], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))), px = ax + t * dx, py = ay + t * dy, d = (px - x) ** 2 + (py - y) ** 2; if (d < bd) { bd = d; best = [px, py]; } } return best; };
  let a = 3;
  const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647;
  let P = Array.from({ length: 60 }, () => [0.2 + 0.6 * (rnd() - 0.5), 0.6 * (rnd() - 0.5)]);
  const frames = [P];
  for (let it = 1; it <= 1500; it++) {
    // each charge is pushed away from all the others (force ∝ 1/r in two dimensions), but can't leave the metal
    P = P.map((pi, i) => {
      let fx = 0, fy = 0;
      P.forEach((pj, j) => { if (i === j) return; const dx = pi[0] - pj[0], dy = pi[1] - pj[1], r2 = dx * dx + dy * dy + 1e-6; fx += dx / r2; fy += dy / r2; });
      const k = 0.004, m = Math.hypot(fx, fy) * k, sc = m > 0.05 ? 0.05 / m : 1;
      let q = [pi[0] + fx * k * sc, pi[1] + fy * k * sc];
      if (!inside(q)) q = nearest(q);
      return q;
    });
    if (it % 10 === 0) frames.push(P);
  }
  return frames;
})());

export default {
  id: 'electrostatics',
  subject: 'physics',
  title: "Carga y campo eléctricos",
  level: "Intermedio",
  cover: 'electrostatics',
  tagline: "Estática, ley de Coulomb, líneas de campo, voltaje, superposición y caída de aceite de Millikan.",
  description: r`Frota un globo en tu cabello y estarás haciendo electrostática. Aprenda cómo empujan y tiran las cargas, qué tan fuertes son esas fuerzas (ley de Coulomb), cómo representarlas con líneas de campo eléctrico, qué significa realmente el voltaje, cómo se combinan los campos de muchas cargas y cómo Millikan midió la carga de un solo electrón.`,
  prereq: "Fuerzas y leyes de Newton",
  chapters: [
    {
      title: "Carga y fuerza",
      summary: "Atracción, repulsión y ley de Coulomb.",
      lessons: [
        {
          id: 'charge',
          title: "Electricidad estática",
          summary: "Más, menos, atraer, repeler.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Cargar",
              body: r`- La carga se presenta en dos tipos: **positiva** (protones) y **negativa** (electrones).
- **Las cargas iguales se repelen, las cargas opuestas se atraen.**
- La carga se **conserva**: nunca se crea ni se destruye, solo se mueve.
- La carga se mide en culombios (C). Un electrón transporta $-1.6 \times 10^{-19}$ C.

Los objetos se cargan al ganar o perder electrones. Los protones están encerrados dentro de los núcleos y no se mueven.`,
            },
            {
              type: 'mcq',
              title: "Globo y pelo",
              body: r`Te frotas un globo en el pelo. Luego, tu cabello se eriza y se extiende hacia el globo.`,
              prompt: "¿Qué pasó?",
              choices: [
                { t: "Los electrones se movieron desde tu cabello hasta el globo, dejando cargas opuestas que se atraen.", ok: true },
                { t: "El globo creó una nueva carga.", why: "La carga nunca se crea ni se destruye. El roce simplemente mueve electrones de un objeto a otro." },
                { t: "El globo se volvió magnético.", why: "Es carga eléctrica, no magnetismo. Un imán no levantaría el pelo." },
              ],
              explain: r`Al frotar se transfieren electrones: el globo gana carga negativa y tu cabello queda positivo. **Las cargas opuestas se atraen**, por lo que tu cabello alcanza el globo. Cada cabello también repele a los demás (como se repelen las cargas), razón por la cual se destacan.`,
            },
            {
              type: 'mcq',
              title: "Atracción neutral",
              prompt: "Un globo cargado también se adhiere a una pared neutra. ¿Cómo puede un objeto cargado atraer a uno neutro?",
              choices: [
                { t: "Separa ligeramente las cargas de la pared, dejando la carga opuesta más cerca, lo que atrae más de lo que repele la carga lejana.", ok: true },
                { t: "El muro secretamente tiene una carga.", why: "La pared puede ser perfectamente neutra en general. Sus cargas simplemente se reorganizan un poco." },
                { t: "La presión del aire lo mantiene", why: "La presión del aire actúa por igual en ambos lados del globo. La atracción es eléctrica." },
              ],
              explain: r`El globo negativo aleja ligeramente los electrones de las moléculas de la pared, dejando sus lados positivos un poco más cerca. Dado que la fuerza eléctrica se debilita con la distancia, las cargas positivas cercanas se atraen con más fuerza que las negativas más alejadas se repelen. Esto se llama **polarización**.`,
            },
            {
              type: 'mcq',
              title: "Chispas",
              prompt: "Después de arrastrar los pies sobre una alfombra, tocas el pomo de una puerta de metal y sientes una pequeña chispa. ¿Qué es la chispa?",
              choices: [
                { t: "Exceso de electrones saltando entre usted y la perilla a través del aire", ok: true },
                { t: "Calor por fricción", why: "La chispa es un flujo repentino de carga, una corriente eléctrica a través del aire." },
                { t: "Luz del metal", why: "La luz proviene del aire que se calienta e ioniza mediante la carga saltarina." },
              ],
              explain: r`Acumulaste una carga frotándote con la alfombra. A medida que tu mano se acerca al metal, el campo eléctrico se vuelve lo suficientemente fuerte como para arrancar electrones de las moléculas de aire y la carga salta formando un pequeño rayo. Las descargas estáticas pueden implicar miles de voltios, pero con tan poca carga que son inofensivas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Por qué se atraen las cosas neutrales",
              body: r`Una varilla positiva atrae los electrones de una bola neutra hacia su lado cercano, dejando el lado lejano positivo. Se retiran las cargas cercanas, se empujan las cargas lejanas. Mueve la pelota y compara.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 4.4, ymin: -1.7, ymax: 1.2, grid: false, axes: false, maxWidth: 520,
                params: { d: { min: 0.3, max: 3, step: 0.05, value: 1, label: "brecha", color: 'blue', format: (v) => `${v.toFixed(2)}` } },
                extra: ({ plot, p, s, arrow }) => { const c = p.d + 0.6, pull = 1 / (c - 0.35) ** 2, push = 1 / (c + 0.35) ** 2, k = 3, len = (f) => Math.min(2.2, k * f); const out = [s('rect', { x: plot.X(-1.4), y: plot.Y(0.5), width: plot.X(0) - plot.X(-1.4), height: plot.Y(-0.5) - plot.Y(0.5), rx: 8, class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2 }), s('circle', { cx: plot.X(c), cy: plot.Y(0), r: plot.X(0.6) - plot.X(0), class: 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 2 })]; for (const x of [-1.1, -0.7, -0.3]) out.push(s('text', { x: plot.X(x), y: plot.Y(0) + 7, 'text-anchor': 'middle', style: 'font-size:22px;font-weight:700', fill: 'var(--coral)', text: '+' })); for (const y of [0.25, -0.25]) out.push(s('text', { x: plot.X(c - 0.35), y: plot.Y(y) + 6, 'text-anchor': 'middle', style: 'font-size:20px;font-weight:700', fill: 'var(--blue)', text: '−' }), s('text', { x: plot.X(c + 0.35), y: plot.Y(y) + 6, 'text-anchor': 'middle', style: 'font-size:20px;font-weight:700', fill: 'var(--coral)', text: '+' })); out.push(arrow(plot.X(c), plot.Y(-0.95), plot.X(c - len(pull)), plot.Y(-0.95), { color: 'var(--blue)', width: 3 }), arrow(plot.X(c), plot.Y(-1.25), plot.X(c + len(push)), plot.Y(-1.25), { color: 'var(--coral)', width: 3 })); return out; },
                readout: (p) => { const c = p.d + 0.6, pull = 100 / (c - 0.35) ** 2, push = 100 / (c + 0.35) ** 2; return `tirar del lado cercano ${pull.toFixed(1)} · empujar del lado lejano ${push.toFixed(1)} · neto **atracción ${(pull - push).toFixed(1)}**`; },
              },
              after: r`El lado cercano siempre está más cerca, por lo que el tirón siempre vence al empujón y la bola es atraída, sea cual sea el signo de la varilla. La fuerza neta se desvanece rápidamente con la distancia (aproximadamente como $1/d^3$ a lo lejos), razón por la cual un globo cargado sólo agarra trozos de papel desde cerca.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contando electrones",
              prompt: r`Un globo frotado podría llevar una carga de $-1\ \mu$C ($10^{-6}$ C). Cada electrón lleva $1.6 \times 10^{-19}$ C. ¿Cuántos electrones extra son eso? (En unidades de $10^{12}$, 1 decimal.)`,
              unit: '$\\times 10^{12}$',
              answer: 1e-6 / 1.602e-19 / 1e12,
              tol: 0.06,
              explain: r`Electrones $\frac{10^{-6}}{1.6 \times 10^{-19}} \approx 6.2 \times 10^{12}$: billones, pero una fracción cada vez más pequeña de los electrones aproximadamente $10^{24}$ del globo. Las cargas estáticas son pequeños desequilibrios.`,
            },
          ],
          recap: [
            "Así como las cargas se repelen, las cargas opuestas se atraen.",
            "La carga se conserva. Los objetos se cargan ganando o perdiendo electrones.",
            "Los objetos cargados pueden atraer a los neutros polarizándolos.",
          ],
        },
        {
          id: 'coulomb',
          title: "Ley de Coulomb",
          summary: "¿Qué tan fuerte es la fuerza?",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Ley de coulomb",
              body: r`La fuerza entre dos cargas puntuales $q_1$ y $q_2$, separadas por una distancia $r$, es
$$F = k\,\frac{q_1 q_2}{r^2}, \qquad k \approx 9 \times 10^9\ \text{N·m}^2/\text{C}^2$$
Tiene la misma forma de cuadrado inverso que la gravedad, pero puede repeler y atraer, y es mucho más fuerte.`,
            },
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Reducir a la mitad la distancia",
              prompt: "Dos cargas se separan a la mitad de su distancia original. ¿Qué sucede con la fuerza entre ellos?",
              cols: 2,
              choices: [
                { t: "Se vuelve 4 veces más fuerte", ok: true },
                { t: "se duplica", why: r`Es **cuadrado** inverso: $\frac{1}{(1/2)^2} = 4$.` },
                { t: "se reduce a la mitad", why: "Las cargas más cercanas empujan o tiran con más fuerza, no más débiles." },
              ],
              explain: r`$F \propto 1/r^2$: reducir a la mitad $r$ hace que la fuerza $2^2 = 4$ sea veces mayor.`,
            },
            {
              type: 'numeric',
              title: "Calcular una fuerza",
              prompt: r`Dos cargas de $+2\ \mu\text{C}$ ($2 \times 10^{-6}$ C) están separadas 0,3 m cada una. ¿Cuál es la fuerza entre ellos? ($k = 9 \times 10^9$)`,
              unit: 'N',
              answer: (9e9 * 2e-6 * 2e-6) / 0.09,
              tol: 0.01,
              wrong: [{ v: (9e9 * 4e-12) / 0.3, tol: 0.01, why: "Cuadra la distancia: r² = 0,09." }],
              explain: r`$F = \frac{9 \times 10^9 \times (2 \times 10^{-6})^2}{0.3^2} = \frac{0.036}{0.09} = 0.4$ N, una fuerza repulsiva, ya que ambas cargas son positivas.`,
            },
            {
              type: 'numeric',
              title: "Dentro del hidrógeno",
              prompt: r`En un átomo de hidrógeno, el electrón está aproximadamente a $5.3 \times 10^{-11}$ m del protón. ¿Cuál es la fuerza de Coulomb entre ellos, $\frac{ke^2}{r^2}$, con $k = 9.0 \times 10^9$ y $e = 1.6 \times 10^{-19}$ C? (En unidades de $10^{-8}$ N, 1 decimal.)`,
              unit: '$\\times 10^{-8}$ N',
              answer: 8.988e9 * (1.602e-19) ** 2 / (0.053e-9) ** 2 / 1e-8,
              tol: 0.06,
              wrong: [{ v: 2.7e-18, relTol: 0.5, why: r`Cuadra la distancia en el denominador.` }],
              explain: r`Aproximadamente $8.2 \times 10^{-8}$ N. Diminuto en términos cotidianos, pero actuando sobre un electrón de masa $9.1 \times 10^{-31}$ kg produce una aceleración de aproximadamente $10^{23}$ m/s².`,
            },
            {
              type: 'interactive',
              title: "El punto de equilibrio",
              body: r`Una carga $+q$ se encuentra a 0 my una carga $+4q$ a 3 m. Una pequeña carga de prueba positiva entre ellos se aleja de ambos. Encuentra el punto donde los dos empujan **cancelar**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3.4, ymin: -12, ymax: 12, grid: false, height: 280, axes: { xlabel: 'x (m)', ylabel: "fuerza neta (→ positiva)", xticks: 0.5, yticks: 4, xfmt: (v) => (v === 0 || v === 3 || v > 3 ? '' : String(v)) },
                params: { x: { min: 0.2, max: 2.8, step: 0.01, value: 2, label: "carga de prueba en", color: 'violet', format: (v) => `${v.toFixed(2)} m` } },
                curves: [{ f: (x) => 1 / (x * x) - 4 / ((3 - x) * (3 - x)), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.x, y: (p) => 1 / (p.x * p.x) - 4 / ((3 - p.x) * (3 - p.x)), color: 'coral' }],
                extra: ({ plot, s }) => [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 9, class: 'fl-coral' }), s('circle', { cx: plot.X(3), cy: plot.Y(0), r: 14, class: 'fl-coral' }), s('text', { x: plot.X(0) + 14, y: plot.Y(0) - 12, class: 'lbl halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: "+q a 0m" }), s('text', { x: plot.X(3) - 18, y: plot.Y(0) - 14, 'text-anchor': 'end', class: 'lbl halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: "+4q a 3m" })],
                readout: (p) => `empujar desde +q: ${(1 / p.x ** 2).toFixed(2)} · empujar desde +4q: ${(4 / (3 - p.x) ** 2).toFixed(2)} · neto **${(1 / p.x ** 2 - 4 / (3 - p.x) ** 2).toFixed(2)}**`,
                goal: (p) => Math.abs(p.x - 1) < 0.015,
                hint: "La carga +4q es 4 veces más fuerte, por lo que debe estar 2 veces más lejos.",
                solution: { x: 1 },
              },
              explain: r`A **1 m**: $\frac{1}{1^2} = \frac{4}{2^2}$. La fuerza cae con el cuadrado de la distancia, por lo que una carga cuatro veces más fuerte se equilibra al doble de la distancia. (El equilibrio es inestable a lo largo de la línea: empuja la carga de prueba y se empuja más hacia el lado más débil).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Eléctrico versus gravedad",
              body: r`En un átomo de hidrógeno, el electrón y el protón están separados aproximadamente $5.3 \times 10^{-11}$ m. La atracción eléctrica entre ellos es aproximadamente $8.2 \times 10^{-8}$ N, y su atracción gravitacional es aproximadamente $3.6 \times 10^{-47}$ N.`,
              prompt: r`¿Cuántas veces más fuerte es la fuerza eléctrica? Da la potencia de 10 (redondeada a un número entero).`,
              lhs: r`$10^{?}$, $\; ? =$`,
              answer: 39,
              tol: 0.5,
              wrong: [{ v: 47, why: r`Dividir: $\frac{8.2 \times 10^{-8}}{3.6 \times 10^{-47}} \approx 2.3 \times 10^{39}$.` }],
              explain: r`$\frac{8.2 \times 10^{-8}}{3.6 \times 10^{-47}} \approx 2 \times 10^{39}$. La gravedad sólo domina a gran escala porque los objetos grandes son casi perfectamente eléctricamente neutros, por lo que las enormes fuerzas eléctricas se anulan.`,
            },
          ],
          recap: [
            r`Ley de Coulomb: $F = kq_1q_2/r^2$, con $k \approx 9 \times 10^9$ N·m²/C².`,
            "Es un cuadrado inverso como la gravedad, pero aproximadamente 10³⁹ veces más fuerte entre un protón y un electrón.",
            "La materia es casi perfectamente neutral, razón por la cual la gravedad gobierna el cosmos.",
          ],
        },
      ],
    },
    {
      title: "Campos y voltaje",
      summary: "Representando fuerzas en el espacio.",
      lessons: [
        {
          id: 'fields',
          title: "Campos eléctricos",
          summary: "Líneas de campo",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Líneas de campo",
              body: r`Una carga crea un **campo eléctrico** a su alrededor: la fuerza que sentiría una pequeña carga de prueba positiva en cada punto. **Las líneas de campo** apuntan en dirección opuesta a las cargas $+$ y hacia las cargas $-$. Cambia la segunda carga.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 320, grid: false, axes: false, height: 320, pad: 0,
                params: { q2: { min: -2, max: 2, step: 1, value: -1, label: r`$q_2$`, color: 'blue', format: (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0') } },
                extra: ({ plot, p, s }) => drawField(s, plot, 1, p.q2),
                readout: (p) => (p.q2 < 0 ? "Cargas opuestas: las líneas van de + a −. Se atraen." : p.q2 > 0 ? "Como cargas: las líneas se alejan unas de otras, dejando una región vacía entre ellas. Se repelen." : "Una sola carga: líneas distribuidas uniformemente en todas direcciones."),
              },
              after: "Donde las líneas del campo se apiñan, el campo es fuerte. Las líneas de campo nunca se cruzan.",
            },
            {
              type: 'explain',
              title: "Fuerza de campo",
              body: r`El campo de una carga puntual $Q$ tiene fuerza.
$$E = \frac{kQ}{r^2}$$
medido en newtons por culombio (N/C). Una carga $q$ colocada en el campo siente una fuerza $F = qE$. Las cargas positivas son empujadas a lo largo de las líneas de campo y las negativas contra ellas.`,
            },
            {
              type: 'numeric',
              title: "Fuerza de un campo",
              prompt: r`Un electrón (carga $-1.6 \times 10^{-19}$ C) se encuentra en un campo uniforme de 1000 N/C. ¿Cuál es el tamaño de la fuerza sobre él, en unidades de $10^{-16}$ N?`,
              unit: r`$\times 10^{-16}$ N`,
              answer: 1.6,
              wrong: [{ v: 1600, why: r`$F = qE = 1.6 \times 10^{-19} \times 1000 = 1.6 \times 10^{-16}$ N.` }],
              explain: r`$F = |q|E = 1.6 \times 10^{-19} \times 10^3 = 1.6 \times 10^{-16}$ N, apuntando **contra** el campo porque el electrón es negativo.`,
            },
            {
              type: 'numeric',
              title: "Campo cerca de una carga",
              prompt: r`¿Cuál es la intensidad del campo eléctrico a 10 cm de una carga puntual de 1 nC ($10^{-9}$ C)? ($E = kq/r^2$, $k = 9.0 \times 10^9$.)`,
              unit: 'N/C',
              answer: 8.988e9 * 1e-9 / 0.01,
              tol: 5,
              wrong: [{ v: 90, why: r`Cuadra la distancia: $0.1^2 = 0.01$.` }],
              explain: r`$\frac{9 \times 10^9 \times 10^{-9}}{0.1^2} = 900$ N/C. Duplica la distancia y el campo cae a un cuarto, 225 N/C.`,
            },
            {
              type: 'numeric',
              title: "Entre dos platos",
              prompt: r`Dos placas paralelas separadas 2 cm se mantienen a una diferencia de voltaje de 100 V. ¿Cuál es el campo (uniforme) entre ellas, $E = \frac{V}{d}$, en V/m?`,
              unit: 'V/m',
              answer: 5000,
              explain: r`$\frac{100}{0.02} = 5{,}000$ V/m. Los voltios por metro y los newtons por culombio son la misma unidad: una carga de 1 µC se siente como 5 mN.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dentro de un auto",
              prompt: "¿Por qué un automóvil (con carrocería de metal) es un lugar bastante seguro durante una tormenta eléctrica?",
              choices: [
                { t: "Las cargas permanecen en el exterior de una carcasa metálica, por lo que el campo interior permanece cercano a cero.", ok: true },
                { t: "Los neumáticos de goma lo aíslan.", why: "El rayo atraviesa fácilmente unos centímetros de goma después de recorrer kilómetros por el aire. La carcasa de metal es lo que te protege." },
                { t: "Los rayos nunca caen sobre los coches", why: "Los coches pueden sufrir golpes. La corriente fluye alrededor del cuerpo metálico y llega al suelo." },
              ],
              explain: r`En un conductor, las cargas se mueven hasta que el campo interior es cero, por lo que el exceso de carga se deposita en la superficie exterior. Una carcasa metálica cerrada, llamada **jaula de Faraday**, protege su interior. Por eso también es posible que su teléfono pierda la señal en un ascensor.`,
            },
          ],
          recap: [
            "Las líneas del campo eléctrico apuntan en dirección opuesta a + y hacia −. Las líneas más densas significan un campo más fuerte.",
            r`Cargo puntual: $E = kQ/r^2$. Fuerza sobre una carga: $F = qE$.`,
            "El campo dentro de un conductor cerrado es cero (jaula de Faraday).",
          ],
        },
        {
          id: 'voltage',
          title: "Voltaje y condensadores",
          summary: "Energía por carga, carga almacenada",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Cuesta arriba por los cargos",
              prompt: "Mover una carga positiva hacia otra carga positiva requiere trabajo. ¿Qué pasa con ese trabajo?",
              choices: [
                { t: "Se almacena como energía potencial eléctrica, que se libera si la sueltas.", ok: true },
                { t: "Desaparece", why: "Se conserva la energía. Suéltalo y la carga se aleja, poniendo en movimiento esa energía almacenada." },
                { t: "se vuelve calor", why: "En una situación ideal se almacena, como levantar una pelota contra la gravedad." },
              ],
              hint: "Piensa en levantar una pelota: trabajas contra la gravedad y la pelota puede devolver esa energía cuando cae. ¿Qué pasa si sueltas los dos cargos?",
              explain: r`Juntar cargas similares es como levantar un peso: el trabajo se almacena como energía potencial. **Voltaje** (diferencia de potencial) es la energía potencial por culombio de carga.`,
            },
            {
              type: 'explain',
              title: "Voltaje en un campo uniforme.",
              body: r`Entre dos placas metálicas paralelas con un voltaje $V$ entre ellas, separadas por una distancia $d$, el campo es uniforme:
$$E = \frac{V}{d}$$
Por lo tanto, la intensidad del campo también se puede medir en voltios por metro (1 V/m = 1 N/C). Mover una carga $q$ a través de un voltaje $V$ cambia su energía en $qV$.`,
            },
            {
              type: 'numeric',
              title: "Campo de placas",
              prompt: "Dos placas separadas 2 mm tienen 12 V entre ellas. ¿Cuál es el campo eléctrico entre ellos?",
              unit: 'V/m',
              answer: 6000,
              wrong: [{ v: 6, why: "Primero convierta 2 mm a 0,002 m." }, { v: 0.024, tol: 0.001, why: r`$E = V/d$: divide el voltaje por la distancia.` }],
              explain: r`$E = \frac{12}{0.002} = 6000$ V/m.`,
            },
            {
              type: 'explain',
              title: "Condensadores",
              body: r`Un **condensador** (como dos placas paralelas) almacena carga separada: $+Q$ en una placa y $-Q$ en la otra. La carga es proporcional al voltaje:
$$Q = CV$$
donde $C$ es la **capacitancia**, medida en faradios (F). La energía almacenada es $\tfrac12 CV^2$.

Los condensadores alimentan los flashes de las cámaras, suavizan el suministro de energía y almacenan cada bit en algunos tipos de memoria de computadora.`,
            },
            {
              type: 'interactive',
              title: "Antes de que chispee",
              body: r`Se conecta un suministro de 1,5 kV a través de dos placas paralelas. El campo entre ellos es $E = V/d$. El aire se descompone y produce chispas a aproximadamente **3 MV/m** (3 kV por mm). Encuentra el espacio en el que el campo alcanza ese límite.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 3.6, grid: false, axes: false, maxWidth: 460, height: 240,
                params: { d: { min: 0.2, max: 3, step: 0.05, value: 1.5, label: "brecha", color: 'blue', format: (v) => `${v.toFixed(2)} mm` } },
                extra: ({ plot, p, s, arrow }) => { const E = 1.5 / p.d, col = E > 3.0001 ? 'var(--error)' : 'var(--violet)'; const out = [s('line', { x1: plot.X(1), x2: plot.X(9), y1: plot.Y(0.3 + p.d), y2: plot.Y(0.3 + p.d), stroke: 'var(--coral)', 'stroke-width': 6 }), s('line', { x1: plot.X(1), x2: plot.X(9), y1: plot.Y(0.3), y2: plot.Y(0.3), stroke: 'var(--blue)', 'stroke-width': 6 }), s('text', { x: plot.X(0.5), y: Math.min(plot.Y(0.3 + p.d) + 6, plot.Y(0.3) - 12), /* never on top of the − sign */ 'text-anchor': 'middle', style: 'font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', fill: 'var(--coral)', text: '+' }), s('text', { x: plot.X(0.5), y: plot.Y(0.3) + 6, 'text-anchor': 'middle', style: 'font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', fill: 'var(--blue)', text: '−' })]; const n = Math.round(Math.min(14, 2 + 2.6 * E)); for (let i = 0; i < n; i++) { const x = 1.4 + (7.2 * i) / Math.max(1, n - 1); out.push(arrow(plot.X(x), plot.Y(0.3 + p.d - 0.06), plot.X(x), plot.Y(0.36), { color: col, width: 2 })); } return out; },
                readout: (p) => `campo **${(1.5 / p.d).toFixed(2)} VM/m** ${1.5 / p.d > 3.0001 ? "· ¡chispa!" : "· sostiene"}`,
                goal: (p) => Math.abs(p.d - 0.5) < 1e-6,
                hint: "E = V/d, entonces d = V/E = 1.500 V ÷ 3.000.000 V/m.",
                solution: { d: 0.5 },
              },
              explain: r`$d = \frac{1500}{3 \times 10^6} = 0.5$ mm. Si te acercas más, el aire chisporrotea. Esta es la razón por la que los capacitores empaquetan sus placas juntas pero llenan el espacio con un plástico o cerámica que resiste campos mucho más fuertes que el aire.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Flash de la cámara",
              prompt: "Un condensador de flash de cámara de 100 μF (100 × 10⁻⁶ F) se carga a 300 V. ¿Cuánta energía almacena?",
              unit: 'J',
              answer: 0.5 * 100e-6 * 300 * 300,
              tol: 0.05,
              wrong: [{ v: 9, tol: 0.05, why: r`No olvides el $\tfrac12$ en $\tfrac12 CV^2$.` }, { v: 0.03, tol: 0.005, why: r`Ese es el cargo, $Q = CV$. La energía es $\tfrac12 CV^2$.` }],
              explain: r`$\tfrac12 CV^2 = \tfrac12 \times 10^{-4} \times 300^2 = 4.5$ J. Se libera en aproximadamente una milésima de segundo, lo que es suficiente para producir un destello cegador.`,
            },
          ],
          recap: [
            "El voltaje es energía potencial eléctrica por unidad de carga.",
            r`Campo uniforme entre placas: $E = V/d$.`,
            r`Los condensadores almacenan carga ($Q = CV$) y energía ($\tfrac12 CV^2$).`,
          ],
        },
      ],
    },
    {
      title: "Combinando y midiendo la carga",
      summary: "Superposición y carga del electrón.",
      lessons: [
        {
          id: 'superposition',
          title: "Superposición",
          summary: "Los campos se suman",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Agregar campos",
              body: r`Con varias cargas, cada una produce su propio campo, y el campo total es simplemente su **suma vectorial**. Este es el **principio de superposición**. Hace que la electrostática sea manejable: calcule la contribución de cada carga por separado y luego sume.`,
            },
            {
              type: 'numeric',
              title: "Entre opuestos",
              widget: {
                kind: 'figure', h: 200, label: "Cargas de +2 µC y −2 µC, separadas por 2 m, con el punto medio marcado", maxWidth: 480,
                draw: () => {
                  const A = [140, 100], B = [460, 100], M = [300, 100];
                  return [Dw.seg(A, B, { color: 'ink-3', width: 1.5, dash: '5 5' }), Dw.circle(A, 20, { fill: 'coral', stroke: 'coral' }), Dw.label(A[0], A[1] + 7, '+2 µC', { size: 13, halo: false }),
                    Dw.circle(B, 20, { fill: 'blue', stroke: 'blue' }), Dw.label(B[0], B[1] + 7, '−2 µC', { size: 13, halo: false }), ...Dw.point(M, "¿punto medio: campo =?", { dy: -18 }),
                    Dw.seg([A[0], 150], [M[0], 150], { width: 1.5 }), Dw.label((A[0] + M[0]) / 2, 172, '1 m', { size: 14 }), Dw.seg([M[0], 150], [B[0], 150], { width: 1.5 }), Dw.label((M[0] + B[0]) / 2, 172, '1 m', { size: 14 })];
                },
              },
              prompt: r`Las cargas de $+2\ \mu$C y $-2\ \mu$C se encuentran a 2 m de distancia. Cada uno produce un campo de $\frac{kQ}{r^2} = \frac{8.99 \times 10^9 \times 2 \times 10^{-6}}{1^2}$ en el punto medio. ¿Cuál es la intensidad total del campo allí, en kN/C? (1 decimal).`,
              hint: "Una carga de prueba positiva en el punto medio se aleja de la carga + y se atrae hacia la carga -: ambas apuntan en la misma dirección, por lo que los dos campos se suman.",
              unit: 'kN/C',
              answer: (2 * K * 2e-6) / 1000,
              tol: 0.06,
              wrong: [{ v: 0, why: "La carga + empuja una carga de prueba (hacia -), y la carga - la atrae hacia sí misma: en la misma dirección, por lo que se suman." }, { v: (K * 2e-6) / 1000, tol: 0.06, why: "Ese es el campo de una carga. Ambos apuntan en la misma dirección en el punto medio." }],
              explain: r`Cada uno da aproximadamente 18,0 kN/C, ambos apuntando desde + hacia −, por lo que el total es aproximadamente **36,0 kN/C**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El punto de equilibrio",
              prompt: r`Una carga de $+1$ se encuentra en $x = 0$ y una carga de $+9$ en $x = 3$. Arrastra la carga de prueba a lo largo de la línea hasta el punto donde el campo total es **cero**.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 3.5, ymin: -6, ymax: 6, grid: 0.5, gridY: 2, height: 270, axes: { xlabel: 'x', ylabel: "campo total", xAt: -0.5 },
                params: { x: { min: 0.2, max: 2.8, step: 0.01, value: 2, slider: false } },
                curves: [{ f: (x) => (x > 0.15 && x < 2.85 ? lineField(x) : NaN), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.x, y: (p) => Math.max(-6, Math.min(6, lineField(p.x))), drag: { x: 'x' }, color: 'teal' }],
                extra: ({ plot, s }) => [
                  s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 12, class: 'fl-coral' }),
                  s('text', { x: plot.X(0), y: plot.Y(0) + 5, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800', text: '+1' }),
                  s('circle', { cx: plot.X(3), cy: plot.Y(0), r: 16, class: 'fl-coral' }),
                  s('text', { x: plot.X(3), y: plot.Y(0) + 5, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800', text: '+9' }),
                ],
                readout: (p) => r`$x = ${p.x.toFixed(2)}$: el campo de $+1$ es $${(1 / (p.x * p.x)).toFixed(2)}$ (derecha), de $+9$ es $${(9 / (3 - p.x) ** 2).toFixed(2)}$ (izquierda); total $${lineField(p.x).toFixed(2)}$`,
                goal: (p) => Math.abs(p.x - 0.75) < 0.03,
                hint: r`Ajusta $\frac{1}{x^2} = \frac{9}{(3 - x)^2}$. Saca raíces cuadradas.`,
                solution: { x: 0.75 },
              },
              explain: r`$\frac{1}{x} = \frac{3}{3 - x}$ da $3 - x = 3x$, entonces $x = 0.75$: el punto de equilibrio está **tres veces más lejos** de la carga que es 9 veces más fuerte, ya que el campo cae como $1/r^2$. Una carga colocada allí no siente fuerza (aunque es inestable a lo largo de la línea: empújala y será empujada).`,
            },
            {
              type: 'mcq',
              title: "Cargos opuestos",
              prompt: r`Ahora los cargos son $+4$ y $-1$. ¿En qué parte de la línea que pasa por ellos puede el campo ser cero?`,
              choices: [
                { t: "Fuera del par, más allá de la carga menor", ok: true },
                { t: "entre ellos", why: "Entre cargas opuestas, ambos campos apuntan en la misma dirección (de + hacia −), por lo que se suman." },
                { t: "En ninguna parte", why: "Más allá de la carga -1, su atracción hacia sí mismo puede cancelar el empuje del +4 más distante." },
              ],
              explain: r`Fuera del par, los campos apuntan en direcciones opuestas. Cerca de la carga más pequeña, su campo puede igualar al de mayor pero más distante.`,
            },
            {
              type: 'explain',
              title: "Dipolos",
              body: r`Un **dipolo** es un par de cargas iguales y opuestas muy juntas. Muchas moléculas son dipolos: en el agua, el extremo del oxígeno es ligeramente negativo y el extremo del hidrógeno es ligeramente positivo. En un campo eléctrico, los dipolos giran para alinearse con él.

Los hornos de microondas usan esto: su campo que gira rápidamente gira las moléculas de agua hacia adelante y hacia atrás, y el empujón calienta la comida.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Más allá de la pareja",
              widget: {
                kind: 'figure', h: 170, label: "Una carga +4 en x = 0 y una carga −1 en x = 3, con la región de búsqueda más allá de x = 3", maxWidth: 500,
                draw: () => {
                  const X = (x) => 80 + x * 60, y = 90;
                  return [Dw.seg([40, y], [570, y], { width: 2 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map((x) => Dw.label(X(x), y + 40, String(x), { size: 13, color: 'ink-2' })),
                    Dw.circle([X(0), y], 18, { fill: 'coral', stroke: 'coral' }), Dw.label(X(0), y + 6, '+4', { size: 13, halo: false }), Dw.circle([X(3), y], 14, { fill: 'blue', stroke: 'blue' }), Dw.label(X(3), y + 5, '−1', { size: 12, halo: false }),
                    Dw.box(X(3) + 20, y - 40, X(7.5) - X(3) - 20, 26, 'amber', { soft: true, rx: 6 }), Dw.label((X(3) + X(7.5)) / 2 + 10, y - 22, "¿campo cero en algún lugar aquí?", { size: 13 }), Dw.label(560, y + 28, 'x', { size: 14, italic: true })];
                },
              },
              prompt: r`Una carga de $+4$ está en $x = 0$ y $-1$ en $x = 3$. ¿En qué posición $x > 3$ es cero el campo total?`,
              answer: 6,
              wrong: [{ v: 1, why: "Eso es por dos cargas positivas. En el caso de cargas opuestas, el punto cero está fuera, más allá de la carga más pequeña." }, { v: 4.5, why: r`Resuelve $\frac{4}{x^2} = \frac{1}{(x - 3)^2}$: $2(x - 3) = x$.` }],
              explain: r`$\frac{4}{x^2} = \frac{1}{(x - 3)^2}$ da $2(x - 3) = x$, por lo que $x = 6$: 6 unidades del $+4$ se cargan y 3 del $-1$, la relación de distancia 2:1 nuevamente.`,
            },
          ],
          recap: [
            "Superposición: campo total = suma vectorial del campo de cada carga.",
            "Entre cargas similares hay un punto de campo cero, más cercano a la carga más débil.",
            "En el caso de cargas opuestas, el punto cero se encuentra fuera, más allá de la carga más débil.",
          ],
        },
        {
          id: 'millikan',
          title: "La gota de aceite de Millikan",
          summary: "Medir la carga de un electrón",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Una gota flotante",
              body: r`En 1909, Robert Millikan y su alumno Harvey Fletcher rociaron pequeñas gotas de aceite entre dos placas de metal horizontales. Algunas gotas captaron algunos electrones adicionales. Un voltaje $V$ a través de placas a una distancia $d$ crea un campo ascendente $E = V/d$.

Cuando la fuerza eléctrica $qE$ equilibra exactamente el peso $mg$, la gota **flota**:
$$q\frac{V}{d} = mg$$`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hazlo flotar",
              prompt: r`Una gota cargada se encuentra entre placas separadas por 1 cm. Ajusta el voltaje hasta que la gota quede inmóvil.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -0.6, ymax: 4.6, grid: false, axes: false, maxWidth: 420,
                params: { V: { min: 0, max: 1000, step: 5, value: 200, label: "voltaje", color: 'violet', format: (v) => `${v} V` } },
                extra: ({ plot, p, s, arrow }) => {
                  const a = dropAccel(p.V), up = 1.2 * (1 - a / 9.8), down = 1.2;
                  return [
                    s('rect', { x: plot.X(-2.6), y: plot.Y(4.1), width: plot.X(2.6) - plot.X(-2.6), height: 10, class: 'fl-coral' }),
                    s('rect', { x: plot.X(-2.6), y: plot.Y(0), width: plot.X(2.6) - plot.X(-2.6), height: 10, class: 'fl-blue' }),
                    s('text', { x: plot.X(2.8), y: plot.Y(4.1) + 9, class: 'lbl', text: '+' }),
                    s('text', { x: plot.X(2.8), y: plot.Y(0) + 9, class: 'lbl', text: '−' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(2), r: 9, class: 'fl-amber' }),
                    arrow(plot.X(0), plot.Y(2) + 10, plot.X(0), plot.Y(2 - down), { color: 'var(--ink)', width: 3.5, head: 11 }),
                    up > 0.05 ? arrow(plot.X(0), plot.Y(2) - 10, plot.X(0), plot.Y(2 + up), { color: 'var(--violet)', width: 3.5, head: 11 }) : null,
                    s('text', { x: plot.X(0.3), y: plot.Y(2 - down) + 4, class: 'lbl', text: "peso" }),
                    s('text', { x: plot.X(0.3), y: plot.Y(2 + Math.max(up, 0.4)) + 4, class: 'lbl fl-violet', text: "fuerza electrica" }),
                  ].filter(Boolean);
                },
                readout: (p) => {
                  const a = dropAccel(p.V);
                  return Math.abs(a) < 0.05 ? `${p.V} V: fuerzas de equilibrio, **la gota flota**.` : a > 0 ? `${p.V} V: el peso gana, la gota **cae**.` : `${p.V} V: la fuerza eléctrica gana, la gota **sube**.`;
                },
                goal: (p) => Math.abs(dropAccel(p.V)) < 0.05,
                hint: "Aumente el voltaje hasta que las dos flechas tengan la misma longitud.",
                solution: { V: 500 },
              },
              explain: r`A **500 V** las fuerzas se equilibran. Millikan midió la masa de cada gota a partir de la velocidad con la que caía con el campo apagado (la resistencia del aire establece una velocidad terminal que depende del tamaño) y luego encontró el voltaje que la mantenía quieta.`,
            },
            {
              type: 'numeric',
              title: "Contar los electrones",
              prompt: r`La masa de la gota es $2.45 \times 10^{-15}$ kg y flota a 500 V con placas separadas 0,01 m. Su carga es $q = \frac{mgd}{V}$. ¿Cuántos electrones de carga tiene esa carga ($e = 1.6 \times 10^{-19}$ C)?`,
              answer: 3,
              wrong: [{ v: 4.8, tol: 0.05, why: "Esa es la carga en unidades de 10⁻¹⁹ C. Divide por 1,6 para contar los electrones." }],
              explain: r`$q = \frac{2.45 \times 10^{-15} \times 9.8 \times 0.01}{500} \approx 4.8 \times 10^{-19}$ C $= 3e$. La gota lleva exactamente 3 electrones extra.`,
            },
            {
              type: 'mcq',
              title: "Siempre un múltiplo",
              prompt: r`Millikan encontró cargas de caída como $3.2$, $4.8$, $8.0$ y $6.4$ (×10⁻¹⁹ C), pero nunca valores como $4.0$. ¿Qué revela eso?`,
              choices: [
                { t: "La carga viene en múltiplos de números enteros de una unidad más pequeña, 1,6 × 10⁻¹⁹ C", ok: true },
                { t: "Su equipo estaba defectuoso", why: "El sorprendente patrón se mantuvo durante miles de gotas: un descubrimiento, no un error." },
                { t: "Las gotas más grandes tienen más carga", why: "El tamaño varía continuamente, pero la carga no: salta en pasos." },
              ],
              explain: r`Todos los valores son múltiplos de $1.6 \times 10^{-19}$ C: 2, 3, 5 y 4 veces. La carga está **cuantizada** y la unidad es la carga de un electrón, $e$. Millikan recibió el Premio Nobel de Física en 1923, en parte por esta medición.`,
            },
            {
              type: 'numeric',
              title: "Electrones en un culombio",
              prompt: r`¿Cuántos electrones forman un culombio de carga? Da la respuesta en unidades de $10^{18}$. (2 decimales.)`,
              unit: r`$\times 10^{18}$`,
              answer: 1 / 1.6e-19 / 1e18,
              tol: 0.01,
              wrong: [{ v: 1.6, tol: 0.01, why: "Eso es e mismo. Toma 1 ÷ e." }],
              explain: r`Electrones $\frac{1}{1.6 \times 10^{-19}} = 6.25 \times 10^{18}$. Una corriente de 1 A transporta esa misma cantidad de electrones más allá de un punto cada segundo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ciencia y honestidad",
              prompt: r`Los cuadernos de notas de Millikan mostraron más tarde que dejó algunas omisiones en los resultados publicados. ¿Por qué es importante esta historia?`,
              choices: [
                { t: "Muestra cómo los juicios de los investigadores pueden moldear los resultados, razón por la cual otros científicos deben repetir los experimentos de forma independiente.", ok: true },
                { t: "Demuestra que el valor de e es incorrecto.", why: "Mediciones independientes repetidas confirman e con una precisión extraordinaria." },
                { t: "No importa en absoluto", why: "La forma en que se seleccionan los datos es muy importante para la confianza en la ciencia." },
              ],
              explain: r`Los historiadores todavía debaten si su selección fue un juicio razonable sobre ejecuciones defectuosas o una selección sesgada. De cualquier manera, su valor de $e$ era cercano y experimentos posteriores lo refinaron. Hoy $e$ está fijo exactamente por definición: $1.602176634 \times 10^{-19}$ C, desde 2019.`,
            },
          ],
          recap: [
            r`Una gota flota cuando $qV/d = mg$.`,
            "Las cargas encontradas por Millikan son múltiplos de números enteros de e.",
            r`$e = 1.6 \times 10^{-19}$ C; un culombio son electrones $6.25 \times 10^{18}$.`,
          ],
        },
        {
          id: 'points',
          title: "Puntas afiladas y pararrayos",
          summary: "Donde la carga se aglomera",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Carga en un conductor",
              body: r`En un objeto metálico, las cargas se mueven hasta que toda la superficie tiene el mismo **potencial**. Para una esfera de radio $r$ que lleva carga $Q$, el potencial es $V = \frac{kQ}{r}$ y el campo en su superficie es
$$E = \frac{kQ}{r^2} = \frac{V}{r}.$$
Entonces, al mismo voltaje, un radio **más pequeño** significa un campo de superficie **más fuerte**. Una punta afilada es como una esfera diminuta: allí el campo es intenso.`,
            },
            { /*anim:electrostatics*/
              type: 'explain',
              kicker: "Explora",
              title: "Los cargos encuentran la ventaja",
              body: r`Coloque 60 electrones adicionales en el medio de una pieza de metal en forma de lágrima (plana). Cada uno es empujado por todos los demás, pero ninguno puede salir del metal. Mira dónde se asientan.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 4.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 30, max: 190, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const F = dropFrames(), P = F[Math.min(F.length - 1, Math.floor(p.t))];
                  const els = [s('path', { d: DROP.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' })];
                  P.forEach(([x, y]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: 'fl-blue', stroke: 'var(--card)', 'stroke-width': 1 })));
                  return els;
                },
                readout: (p) => {
                  const F = dropFrames(), P = F[Math.min(F.length - 1, Math.floor(p.t))], n = (x0, x1) => P.filter(([x]) => x >= x0 && x < x1).length;
                  return `cargas en los últimos 0,6 de la punta: **${n(3.4, 9)}** · en 0,6 de los lados rectos: **${n(1.8, 2.4)}**`;
                },
              },
              after: r`Cada carga termina en la **superficie**: en el interior, todavía sentiría un empujón y seguiría moviéndose. Y no se distribuyen uniformemente. Cerca de la punta afilada, la superficie se curva tan rápidamente que una carga tiene pocos vecinos cerca al empujarla hacia atrás, por lo que las cargas se compactan firmemente. Más carga por trozo de superficie significa un campo más fuerte en el exterior, razón por la cual las chispas, el fuego de San Telmo y los pararrayos favorecen los **puntos**.`,
            },
            {
              type: 'numeric',
              title: "Dos esferas conectadas",
              prompt: r`Una esfera de 1 cm de radio y otra de 10 cm de radio están unidas por un alambre largo, por lo que comparten el mismo potencial. ¿Cuál es la relación de sus cargas, $\frac{Q_{\text{pequeño}}}{Q_{\text{grande}}}$?`,
              answer: 0.1,
              tol: 0.001,
              explain: r`Potencial igual significa $\frac{kQ_1}{r_1} = \frac{kQ_2}{r_2}$, entonces $\frac{Q_1}{Q_2} = \frac{r_1}{r_2} = 0.1$. La pequeña esfera lleva menos carga, pero está apretada sobre una superficie mucho más pequeña.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuándo chispea?",
              prompt: r`Una bola de metal se mantiene a **100 kV**. El aire se descompone cuando el campo alcanza aproximadamente 3 MV/m. Encoja la pelota y encuentre el radio en el cual su campo superficial alcanza la ruptura.`,
              widget: {
                kind: 'graph', equal: true, xmin: -12, xmax: 12, ymin: -8, ymax: 8, grid: false, axes: false, maxWidth: 420, pad: 6,
                params: { r: { min: 1, max: 10, step: 0.01, value: 6, label: "radio de la bola", color: 'blue', format: (v) => `${v.toFixed(2)} cm` } },
                extra: ({ plot, p, s, arrow }) => { const E = 100e3 / (p.r / 100) / 1e6, spark = E >= 2.999, out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(p.r) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 })], n = 16; for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, L = Math.min(5, 1.2 * E); out.push(arrow(plot.X((p.r + 0.3) * Math.cos(a)), plot.Y((p.r + 0.3) * Math.sin(a)), plot.X((p.r + 0.3 + L) * Math.cos(a)), plot.Y((p.r + 0.3 + L) * Math.sin(a)), { color: spark ? 'var(--error)' : 'var(--violet)', width: 2 })); } return out; },
                readout: (p) => { const E = 100e3 / (p.r / 100) / 1e6; return `campo de superficie **${E.toFixed(2)} MV/m** · ${E >= 2.999 ? "el aire se rompe: ¡chispas!" : "sostiene"}`; },
                goal: (p) => Math.abs(p.r - 10 / 3) < 0.02,
                hint: 'r = V / E = 100,000 / 3,000,000 m.',
                solution: { r: 3.33 },
              },
              explain: r`$r = \frac{10^5}{3 \times 10^6} \approx 3.3$ cm. Si es más pequeño, el aire a su alrededor se ioniza y conduce. Es por eso que los equipos de alto voltaje utilizan electrodos grandes, lisos y redondeados, y por eso un generador Van de Graaff tiene una gran cúpula.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué los pararrayos son puntiagudos?",
              prompt: r`Cuando una nube de tormenta pasa por encima de nosotros, una varilla puntiaguda situada en el tejado emite un brillo tenue y una corriente de iones. ¿Por qué importa su punta afilada?`,
              choices: [
                { t: "El campo en la punta es tan fuerte que ioniza el aire, dando al rayo un camino fácil hacia la varilla en lugar de hacia el edificio.", ok: true },
                { t: "Los puntos atraen más electrones de la nube por magnetismo.", why: "Es un efecto eléctrico: campos fuertes cerca de una curvatura pronunciada." },
                { t: "La punta almacena más carga que una varilla redondeada.", why: "Lleva menos carga, pero concentrada, por lo que el campo local es mucho más fuerte." },
              ],
              explain: r`El intenso campo en un punto ioniza el aire circundante (una descarga de corona, vista en el mar como **el fuego de San Telmo**). Las varillas de Benjamin Franklin, conectadas al suelo, le dan al golpe un camino seguro hacia abajo en lugar de atravesar el edificio.`,
            },
            {
              type: 'numeric',
              title: "Una cúpula de Van de Graaff",
              prompt: r`Un generador de Van de Graaff tiene una cúpula de 20 cm de radio. ¿Cuál es el voltaje más alto que puede alcanzar antes de que el aire se descomponga a 3 MV/m? (En kV.)`,
              unit: 'kV',
              answer: 600,
              explain: r`$V = E r = 3 \times 10^6 \times 0.2 = 6 \times 10^5$ V = **600 kV**. Duplicar el radio del domo duplica el voltaje máximo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Comparando los campos",
              prompt: r`Dos esferas metálicas de 2 cm y 8 cm de radio están conectadas por un cable y cargadas. ¿Cuántas veces más intenso es el campo en la superficie de la esfera pequeña que en la grande?`,
              answer: 4,
              wrong: [{ v: 0.25, why: "La esfera más pequeña tiene el campo más fuerte: E = V/r con la misma V." }, { v: 16, why: "Comparten un potencial, por lo que E = V/r, no kQ/r² con Q igual." }],
              explain: r`Mismo potencial $V$, entonces $E = \frac{V}{r}$ y $\frac{E_{\text{pequeño}}}{E_{\text{grande}}} = \frac{8}{2} = 4$. La nitidez concentra el campo.`,
            },
          ],
          recap: [
            r`Un conductor está a un potencial; El campo superficial de una esfera es $E = V/r$.`,
            "Los radios pequeños y las puntas afiladas tienen campos fuertes, por lo que el aire se descompone allí.",
            "Los pararrayos utilizan una descarga de corona en un punto; Los equipos de alta tensión utilizan formas redondeadas.",
          ],
        },
      ],
    },
  ],
};
