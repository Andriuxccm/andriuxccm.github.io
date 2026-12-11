import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);

// field lines of a bar magnet modelled as two opposite "poles" at (±a, 0): N at +a, S at -a
function fieldLines({ s, w, h }) {
  const a = 60, cx = w / 2, cy = h / 2;
  const field = (x, y) => {
    const dxn = x - (cx + a), dyn = y - cy, rn = Math.hypot(dxn, dyn) ** 3;
    const dxs = x - (cx - a), dys = y - cy, rs = Math.hypot(dxs, dys) ** 3;
    return [dxn / rn - dxs / rs, dyn / rn - dys / rs];
  };
  const els = [];
  const n = 14;
  // trace forward from N, and backward from S, so lines leaving the frame still look symmetric
  for (const dir of [1, -1]) {
    const startX = dir > 0 ? cx + a : cx - a, endX = dir > 0 ? cx - a : cx + a;
    for (let i = 0; i < n; i++) {
      const ang = (2 * Math.PI * (i + 0.5)) / n;
      let x = startX + 8 * Math.cos(ang), y = cy + 8 * Math.sin(ang);
      let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
      let closed = false;
      for (let k = 0; k < 900; k++) {
        const [fx, fy] = field(x, y);
        const m = Math.hypot(fx, fy) || 1;
        x += dir * (fx / m) * 2.5;
        y += dir * (fy / m) * 2.5;
        if (k % 3 === 0) d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
        if (Math.hypot(x - endX, y - cy) < 8) { closed = true; break; }
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) break;
      }
      // closed loops were already drawn by the forward pass
      if (dir < 0 && closed) continue;
      els.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 1.8, opacity: 0.7 }));
    }
  }
  els.push(s('rect', { x: cx - a - 30, y: cy - 22, width: a + 30, height: 44, rx: 6, class: 'fl-blue' }));
  els.push(s('rect', { x: cx, y: cy - 22, width: a + 30, height: 44, rx: 6, class: 'fl-coral' }));
  els.push(s('text', { x: cx - a / 2 - 8, y: cy + 8, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800;font-size:22px', text: 'S' }));
  els.push(s('text', { x: cx + a / 2 + 8, y: cy + 8, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800;font-size:22px', text: 'N' }));
  // a few compasses
  for (const [px, py] of [[cx, cy - 95], [cx + 170, cy - 40], [cx - 170, cy + 45], [cx + 60, cy + 95]]) {
    const [fx, fy] = field(px, py);
    const ang = Math.atan2(fy, fx);
    const ux = Math.cos(ang) * 14, uy = Math.sin(ang) * 14;
    els.push(s('circle', { cx: px, cy: py, r: 17, class: 'fl-card', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
    els.push(s('path', { d: `M${px + ux} ${py + uy} L${px - uy * 0.3} ${py + ux * 0.3} L${px - uy * -0.3} ${py + ux * -0.3} Z`, class: 'fl-coral' }));
    els.push(s('path', { d: `M${px - ux} ${py - uy} L${px - uy * 0.3} ${py + ux * 0.3} L${px + uy * 0.3} ${py - ux * 0.3} Z`, class: 'fl-muted' }));
  }
  return els;
}

// flux through a coil at x = 0 from a magnet at x (bell-shaped), and its derivative
const flux = (x) => 1 / (1 + x * x) ** 1.5;
const dflux = (x) => (-3 * x) / (1 + x * x) ** 2.5;

// hysteresis model: magnetisation on the rising and falling branches, for coercivity hc
const mUp = (H, hc) => Math.tanh((H - hc) / 0.3), mDown = (H, hc) => Math.tanh((H + hc) / 0.3);

// 1 m pipes; free fall y = 4.9t², or with eddy-current drag a = g - v/τ (terminal speed 0.25 m/s, so τ = 0.0255 s)
const pipeDrop = (t) => { const tau = 0.25 / 9.8, v = 0.25 * (1 - Math.exp(-t / tau)), y = 0.25 * (t - tau * (1 - Math.exp(-t / tau))); return { y: Math.min(1, y), v: y >= 1 ? 0 : v }; };

// a bar magnet from x = -1.5 to 1.5 (N on the right), modelled as two poles at x = ±1.2
const barField = (x, y) => {
  const dxn = x - 1.2, dxs = x + 1.2, rn = Math.hypot(dxn, y) ** 3, rs = Math.hypot(dxs, y) ** 3;
  return [dxn / rn - dxs / rs, y / rn - y / rs];
};
const inBar = (x, y) => Math.abs(x) < 1.9 && Math.abs(y) < 0.75;
let BAR_LINES = null;
// faint field lines: traced forward from the N pole, and backward from the S pole for lines that never reach N
const barTrace = (x0, dir, stopX) => {
  let x = x0[0], y = x0[1], closed = false;
  const pts = [[x, y]];
  for (let k = 0; k < 1500; k++) {
    const [fx, fy] = barField(x, y), m = Math.hypot(fx, fy) || 1;
    x += dir * (fx / m) * 0.02;
    y += dir * (fy / m) * 0.02;
    if (k % 4 === 0) pts.push([x, y]);
    if (Math.hypot(x - stopX, y) < 0.15) { closed = true; break; }
    if (Math.abs(x) > 6 || Math.abs(y) > 4) break;
  }
  return { pts, closed };
};
const barLines = () => BAR_LINES || (BAR_LINES = [1, -1].flatMap((dir) => Array.from({ length: 12 }, (_, i) => {
  const ang = (2 * Math.PI * (i + 0.5)) / 12, px = dir * 1.2;
  const { pts, closed } = barTrace([px + 0.15 * Math.cos(ang), 0.15 * Math.sin(ang)], dir, -px);
  return dir < 0 && closed ? null : pts;
}).filter(Boolean)));

export default {
  id: 'magnetism',
  subject: 'physics',
  title: "Magnetismo e inducción",
  level: "Avanzado",
  cover: 'magnetism',
  tagline: "Imanes, electroimanes, motores, generadores, direccionadores de partículas y materiales magnéticos.",
  description: r`Mapee los campos magnéticos, descubra que las corrientes eléctricas generan magnetismo, vea por qué las cargas en movimiento se curvan en los campos magnéticos y descubra el gran descubrimiento de Faraday: cambiar el magnetismo genera electricidad. Ese es el principio detrás de cada generador y transformador. Luego, dirige las partículas en espectrómetros y ciclotrones, y explora por qué algunos materiales son buenos imanes.`,
  prereq: "Electricidad y circuitos",
  chapters: [
    {
      title: "Campos magnéticos",
      summary: "Imanes, corrientes y fuerzas.",
      lessons: [
        {
          id: 'magnets',
          title: "Imanes y campos",
          summary: "Postes y líneas de campo.",
          icon: 'atom',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Coloca un imán",
              prompt: "Rompes una barra magnética por la mitad. ¿Qué obtienes?",
              choices: [
                { t: "Dos imanes más pequeños, cada uno con su propio polo N y S.", ok: true },
                { t: "Un polo N separado y un polo S separado", why: "Es una suposición natural, pero los polos magnéticos siempre vienen en pares. Nadie ha encontrado nunca un polo norte o sur solitario." },
                { t: "Dos piezas no magnéticas", why: "Cada pieza sigue siendo un imán completo." },
              ],
              hint: "Piensa en una barra magnética como una larga fila de innumerables imanes pequeños, todos apuntando en la misma dirección. Parte la línea en dos: ¿cómo es cada mitad?",
              explain: r`Cada pieza, por pequeña que sea, tiene un polo norte y un polo sur. Un imán está formado por innumerables imanes atómicos diminutos alineados, por lo que al cortarlo solo se forman grupos alineados más pequeños. Nunca se han observado polos magnéticos aislados ("monopolos").`,
            },
            {
              type: 'explain',
              title: "Líneas de campo",
              body: r`El espacio alrededor de un imán contiene un **campo magnético**. Las líneas de campo muestran su dirección (la dirección que señalaría el extremo norte de la aguja de una brújula). Fuera del imán van de **N a S**. Donde las líneas se juntan, el campo es fuerte.`,
              widget: { kind: 'figure', w: 600, h: 320, label: "Líneas de campo alrededor de una barra magnética", draw: fieldLines },
              after: "Los polos iguales se repelen y los polos opuestos se atraen. El extremo coralino de cada aguja de la brújula es su extremo norte y apunta a lo largo del campo.",
            },
            {
              type: 'mcq',
              title: "El imán de la Tierra",
              prompt: "El extremo norte de la aguja de una brújula apunta hacia el polo norte geográfico de la Tierra. ¿Qué tipo de polo magnético se encuentra ahí arriba?",
              choices: [
                { t: "Un polo sur magnético", ok: true },
                { t: "Un polo norte magnético", why: "Los opuestos se atraen. El extremo norte de la aguja es atraído hacia un polo magnético *sur*." },
                { t: "No hay ningún polo magnético allí.", why: "La Tierra tiene un polo magnético cerca del Polo Norte geográfico (se desplaza lentamente). Su tipo se deriva de la atracción de los opuestos." },
              ],
              explain: r`Los polos opuestos se atraen, por lo que el polo que atrae el extremo norte de una brújula debe ser un polo magnético **sur**, aunque geográficamente lo llamamos el "polo norte magnético". El campo de la Tierra proviene de la agitación del hierro fundido en su núcleo externo.`,
            },
            {
              type: 'mcq',
              title: "Campo dentro",
              prompt: "Fuera de una barra magnética, las líneas de campo van de N a S. ¿En qué dirección van dentro del imán?",
              cols: 2,
              choices: [
                { t: "De S a N, cerrando el círculo", ok: true },
                { t: "De N a S también", why: "Las líneas del campo magnético nunca comienzan ni se detienen. Forman bucles cerrados, por lo que hacia dentro deben regresar de S a N." },
                { t: "No hay campo dentro", why: "En realidad, el campo es más fuerte en el interior, donde las líneas están más apretadas." },
              ],
              explain: r`Las líneas de campo magnético siempre forman **bucles cerrados**: nunca comienzan ni terminan, porque no hay monopolos. Dentro del imán, las líneas van desde S hasta N.`,
            },
            { /*ix:magnetism.magnets*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Llevar una brújula",
              body: r`Arrastra la brújula alrededor del imán. Su extremo {coral:coral} es el extremo norte de la aguja. Dentro del imán el campo va de S a N, hacia la derecha, como acabas de ver. Busca un lugar fuera del imán donde la aguja apunte en el sentido **opuesto**, directamente hacia la izquierda.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -2.6, ymax: 2.6, grid: false, axes: false, maxWidth: 560, clipExtra: true,
                params: { cx: { min: -3.4, max: 3.4, step: 0.05, value: 2.6, slider: false }, cy: { min: -2, max: 2, step: 0.05, value: 1.3, slider: false } },
                under: ({ plot, s }) => barLines().map((pts) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 1.5, opacity: 0.35 })),
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), u = X(1) - X(0);
                  const els = [
                    s('rect', { x: X(-1.5), y: Y(0.3), width: X(0) - X(-1.5), height: Y(-0.3) - Y(0.3), rx: 6, class: 'fl-blue' }),
                    s('rect', { x: X(0), y: Y(0.3), width: X(1.5) - X(0), height: Y(-0.3) - Y(0.3), rx: 6, class: 'fl-coral' }),
                    s('text', { x: X(-0.75), y: Y(0) + 8, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800;font-size:max(calc(20px * var(--fs, 1)), var(--fmin, 0px))', text: 'S' }),
                    s('text', { x: X(0.75), y: Y(0) + 8, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800;font-size:max(calc(20px * var(--fs, 1)), var(--fmin, 0px))', text: 'N' }),
                  ];
                  const px = X(p.cx), py = Y(p.cy);
                  els.push(s('circle', { cx: px, cy: py, r: 0.6 * u, class: 'fl-card', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  if (!inBar(p.cx, p.cy)) {
                    const [fx, fy] = barField(p.cx, p.cy), m = Math.hypot(fx, fy) || 1, ux = (fx / m) * 0.5 * u, uy = (-fy / m) * 0.5 * u, w = 0.22;
                    els.push(s('path', { d: `M${px + ux} ${py + uy} L${px - uy * w} ${py + ux * w} L${px + uy * w} ${py - ux * w} Z`, class: 'fl-coral' }));
                    els.push(s('path', { d: `M${px - ux} ${py - uy} L${px - uy * w} ${py + ux * w} L${px + uy * w} ${py - ux * w} Z`, class: 'fl-muted' }));
                  }
                  return els;
                },
                points: [{ x: (p) => p.cx, y: (p) => p.cy, drag: { x: 'cx', y: 'cy' }, color: 'ink', r: 4 }],
                readout: (p) => {
                  if (inBar(p.cx, p.cy)) return "La brújula está encima del imán: retírala.";
                  const [fx, fy] = barField(p.cx, p.cy), ang = (Math.atan2(fy, fx) * 180) / Math.PI;
                  return `la aguja apunta ${fix(Math.abs(ang), 0)}° en dirección opuesta a la dirección S a N del imán`;
                },
                goal: (p) => { if (inBar(p.cx, p.cy)) return false; const [fx, fy] = barField(p.cx, p.cy); return Math.abs(Math.atan2(fy, fx)) > (174 * Math.PI) / 180; },
                hint: "Prueba el espacio al lado del imán en lugar de en sus extremos.",
                solution: { cx: 0, cy: 1.5 },
              },
              explain: r`En cualquier lugar al nivel del **centro** del imán, encima o debajo de él, la aguja apunta desde N hacia S: las líneas de campo que salen del extremo N se curvan y corren a lo largo del imán. En cualquier **extremo**, en el eje del imán, la aguja se alinea con el imán, apuntando en la misma dirección que su flecha S a N. Cada línea de campo es un circuito cerrado: sale de N, se redondea hacia S y regresa por el interior.`,
            },
            {
              type: 'mcq',
              title: "En el polo magnético",
              prompt: r`Una aguja de brújula que puede inclinarse libremente en cualquier dirección (una **aguja de inmersión**) es llevada al polo norte magnético de la Tierra, en el Ártico. ¿Qué hace allí?`,
              choices: [
                { t: r`Apunta directamente al suelo`, ok: true },
                { t: r`Apunta al norte, como siempre.`, why: r`Ya no queda ningún "norte" al que señalar: las líneas de campo se sumergen allí verticalmente en la Tierra y la aguja las sigue.` },
                { t: r`Da vueltas y vueltas`, why: r`La aguja se sitúa a lo largo del campo, que es vertical en el polo magnético.` },
              ],
              explain: r`Las líneas de campo salen del hemisferio sur y vuelven a sumergirse cerca del Polo Norte Magnético, donde son verticales. En 1831, James Clark Ross alcanzó el polo y encontró su aguja de inmersión a un minuto del arco vertical. En Gran Bretaña, el campo desciende aproximadamente a 66°, por lo que incluso la aguja de una brújula ordinaria se mueve ligeramente hacia abajo; Las brújulas están equilibradas para evitar que se inclinen.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Imán de nevera versus Tierra",
              prompt: r`El campo magnético de la Tierra en la superficie es de aproximadamente 50 µT. El campo de un imán de nevera cerca de su superficie es de unos 5 mT. ¿Cuántas veces más fuerte es el campo del imán del frigorífico?`,
              unit: '×',
              answer: 100,
              wrong: [{ v: 0.1, tol: 0.01, why: r`Convertir: 5 mT = 5.000 µT.` }],
              explain: r`$\frac{5\ \text{mT}}{50\ \mu\text{T}} = \frac{5000\ \mu\text{T}}{50\ \mu\text{T}} = 100$. Sin embargo, el débil campo de la Tierra se extiende hacia el espacio y dirige las agujas de las brújulas a todas partes, mientras que el campo del imán del refrigerador se desvanece en centímetros.`,
            },
          ],
          recap: [
            "Los imanes siempre tienen dos polos. Así como los polos se repelen, los polos opuestos se atraen.",
            "Las líneas de campo corren N → S fuera de un imán y forman bucles cerrados.",
            "La Tierra es un imán gigante, con un polo sur magnético cerca del polo norte geográfico.",
          ],
        },
        {
          id: 'currents-fields',
          title: "Las corrientes crean campos",
          summary: "Electroimanes",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "La sorpresa de Ørsted",
              body: r`En 1820, durante una conferencia, Hans Christian Ørsted notó que la aguja de una brújula se movía cada vez que encendía corriente en un cable cercano.`,
              prompt: "¿Qué mostró esto?",
              choices: [
                { t: "Las corrientes eléctricas crean campos magnéticos.", ok: true },
                { t: "El alambre estaba hecho de hierro.", why: "Incluso los cables de cobre lo hacen. Lo que importa es la corriente, no el metal." },
                { t: "Las brújulas son sensibles al calor.", why: "La aguja se movía sólo mientras fluía corriente, no cuando el cable simplemente estaba caliente." },
              ],
              explain: r`La electricidad y el magnetismo están conectados: una corriente produce un campo magnético. Este descubrimiento inició la ciencia del **electromagnetismo**.`,
            },
            {
              type: 'explain',
              title: "Círculos alrededor de un alambre",
              body: r`El campo alrededor de un cable recto que transporta corriente forma **círculos** centrados en el cable. Se debilita con la distancia:
$$B = \frac{\mu_0 I}{2\pi r}$$
**Regla de la mano derecha:** apunta con el pulgar derecho a lo largo de la corriente y tus dedos curvados mostrarán la dirección en la que gira el campo.

Enrolle el cable en un **solenoide** y los círculos se suman en un campo fuerte y uniforme en el interior, como el de una barra magnética. Pon un núcleo de hierro dentro y tendrás un **electroimán** que puedes encender y apagar.`,
            },
            {
              type: 'mcq',
              title: "Electroimán más fuerte",
              prompt: "¿Qué cambio hace que un electroimán sea más fuerte?",
              choices: [
                { t: "Más vueltas de cable o más corriente", ok: true },
                { t: "Usando un cable más delgado con la misma corriente", why: "El espesor no importa para el campo. La corriente y el número de vueltas lo hacen." },
                { t: "Quitar el núcleo de hierro", why: "Un núcleo de hierro fortalece enormemente el campo." },
              ],
              explain: r`El campo dentro de un solenoide es proporcional a (vueltas por metro) × corriente, y un núcleo de hierro lo multiplica cientos de veces. Los electroimanes levantan coches desguazados, hacen funcionar escáneres de resonancia magnética y tocan timbres viejos.`,
            },
            {
              type: 'numeric',
              title: "Campo cerca de un cable",
              prompt: r`El campo alrededor de un alambre largo y recto es $B = \frac{\mu_0 I}{2\pi r}$, con $\mu_0 = 4\pi \times 10^{-7}$ T·m/A. ¿Cuál es el campo a 1 cm de un cable que transporta 10 A, en microteslas?`,
              unit: 'µT',
              answer: 2e-7 * 10 / 0.01 * 1e6,
              tol: 1,
              wrong: [{ v: 2e-4, tol: 1e-5, why: r`Eso es en teslas. Convertir a microteslas.` }],
              explain: r`$B = \frac{2 \times 10^{-7} \times 10}{0.01} = 2 \times 10^{-4}$ T $= 200\ \mu$T: cuatro veces el campo de la Tierra. Eso es suficiente para hacer girar la aguja de una brújula sostenida cerca del cable, según el descubrimiento de Ørsted.`,
            },
            {
              type: 'interactive',
              title: "Engañando a una brújula",
              body: r`Un cable largo que transporta 10 A forma un campo $B = \frac{\mu_0 I}{2\pi r}$ que lo rodea. El campo de la Tierra (alrededor de 50 µT) apunta al norte. Aleje una brújula del cable y encuentre la distancia donde el campo del cable **es igual** al de la Tierra, girando la aguja 45°.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 12, ymin: -3, ymax: 3, grid: false, axes: false, maxWidth: 520,
                params: { r: { min: 0.5, max: 11, step: 0.1, value: 2, label: "distancia", color: 'teal', format: (v) => `${v.toFixed(1)} cm` } },
                extra: ({ plot, p, s }) => { const Bw = (2e-7 * 10) / (p.r / 100), ang = Math.atan2(Bw, 5e-5), out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 9, class: 'fl-coral' })]; for (const rr of [1, 2, 4, 7, 10.5]) out.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(rr) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-dasharray': '4 5' })); const L = 1.6, cx = p.r, dx = L * Math.sin(ang), dy = L * Math.cos(ang); out.push(s('circle', { cx: plot.X(cx), cy: plot.Y(0), r: plot.X(1.9) - plot.X(0), class: 'fl-card', stroke: 'var(--ink-3)', 'stroke-width': 2 }), s('line', { x1: plot.X(cx), y1: plot.Y(0), x2: plot.X(cx + dx), y2: plot.Y(dy), stroke: 'var(--coral)', 'stroke-width': 5, 'stroke-linecap': 'round' }), s('line', { x1: plot.X(cx), y1: plot.Y(0), x2: plot.X(cx - dx), y2: plot.Y(-dy), stroke: 'var(--blue)', 'stroke-width': 5, 'stroke-linecap': 'round' })); return out; },
                readout: (p) => { const Bw = (2e-7 * 10) / (p.r / 100); return `campo del alambre **${(Bw * 1e6).toFixed(1)} µT** · aguja girada **${((Math.atan2(Bw, 5e-5) * 180) / Math.PI).toFixed(1)}°** desde el norte`; },
                goal: (p) => Math.abs(p.r - 4) < 0.05,
                hint: 'r = μ₀I / (2πB) = 2×10⁻⁷ × 10 / (5×10⁻⁵) m.',
                solution: { r: 4 },
              },
              explain: r`A **4 cm**, los 50 µT del cable coinciden con el campo de la Tierra y la aguja apunta a la mitad del camino. Más cerca, el cable gana; a un metro de distancia se reduce a 2 µT. Este es el descubrimiento de Ørsted en 1820, y también la razón por la que las brújulas se comportan mal cerca del cableado de los automóviles o de los imanes de los altavoces.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Mas lejos",
              prompt: "El campo magnético a 2 cm de un alambre largo y recto es de 50 μT. ¿Cuál es el campo a 10 cm del cable?",
              hint: r`$B = \frac{\mu_0 I}{2\pi r}$ cae como $\frac1r$. 10 cm es 5 veces más que 2 cm.`,
              unit: 'μT',
              answer: 10,
              wrong: [{ v: 2, why: r`El campo cae como $1/r$, no $1/r^2$: 5 veces más lejos significa $\frac15$ el campo.` }, { v: 250, why: "Más lejos, el campo es más débil." }],
              explain: r`$B \propto \frac{1}{r}$: pasar de 2 cm a 10 cm es 5 veces la distancia, entonces $\frac{50}{5} = 10$ μT.`,
            },
          ],
          recap: [
            "Las corrientes producen campos magnéticos (Ørsted, 1820).",
            r`Alrededor de un cable recto el campo forma círculos, con $B \propto I/r$ (regla de la mano derecha).`,
            "Las bobinas (solenoides) con núcleos de hierro forman electroimanes potentes y conmutables.",
          ],
        },
        {
          id: 'magnetic-force',
          title: "Fuerzas magnéticas",
          summary: "Motores y auroras",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cargas circulares",
              body: r`Una fuerza lateral constante produce **movimiento circular**. Configurar $qvB = \frac{mv^2}{r}$ da el radio:
$$r = \frac{mv}{qB}$$
Cambia la intensidad del campo y la velocidad.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3.5, ymax: 3.5, grid: 1, axes: false, maxWidth: 480,
                animate: { param: 't', speed: 1, autoplay: true },
                params: { B: { min: 1, max: 3, step: 0.25, value: 1, label: '$B$', color: 'violet' }, v: { min: 0.5, max: 3, step: 0.25, value: 2, label: '$v$', color: 'coral' } },
                extra: ({ plot, p, s }) => {
                  const R = p.v / p.B; // m = q = 1
                  const w = p.v / R;
                  const ang = w * p.t;
                  const cx = 0, cy = 0; // centred, so even the widest orbit (r = 3) stays inside the field
                  const els = [];
                  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) els.push(s('circle', { cx: plot.X(i + 0.5), cy: plot.Y(j), r: 2.5, class: 'fl-muted' }));
                  els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: plot.X(R) - plot.X(0), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '6 5', opacity: 0.6 }));
                  const px = cx + R * Math.sin(ang), py = cy + R * Math.cos(ang);
                  els.push(s('circle', { cx: plot.X(px), cy: plot.Y(py), r: 8, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => r`radio $r = \dfrac{mv}{qB} = ${f2(p.v / p.B)}$ $\quad$ (puntos: campo que apunta fuera de la pantalla)`,
              },
              after: r`Un campo más intenso o una partícula más lenta dan como resultado un círculo más cerrado. Los aceleradores de partículas, los espectrómetros de masas y los viejos tubos de televisión dirigen las cargas en esta dirección.`,
            },
            {
              type: 'mcq',
              title: "Empuje lateral",
              prompt: "Una partícula cargada se mueve a través de un campo magnético perpendicular a ella. ¿Hacia dónde lo empuja la fuerza magnética?",
              choices: [
                { t: "De lado: perpendicular tanto a su movimiento como al campo.", ok: true },
                { t: "A lo largo de las líneas de campo", why: "Las fuerzas magnéticas nunca están a lo largo del campo. Empujan hacia los lados." },
                { t: "De frente, acelerándolo", why: "Una fuerza magnética siempre es perpendicular a la velocidad, por lo que no puede cambiar la velocidad, sólo la dirección." },
              ],
              explain: r`La fuerza magnética sobre una carga en movimiento es $F = qvB$ (para movimiento perpendicular al campo) y apunta perpendicularmente a **tanto** $v$ como $B$. Como siempre está de lado, dobla el camino sin cambiar la velocidad.`,
            },
            {
              type: 'mcq',
              title: "Aurora boreal",
              prompt: "¿Por qué las auroras se ven principalmente cerca de los polos?",
              choices: [
                { t: "El campo magnético de la Tierra guía las partículas cargadas del Sol hacia las regiones polares.", ok: true },
                { t: "hace mas frio ahi", why: "La temperatura no tiene nada que ver. Las auroras ocurren a unos 100 kilómetros de altura y la clave es la forma del campo magnético de la Tierra." },
                { t: "Los polos están más cerca del Sol.", why: "Los polos no están más cerca del Sol. Las líneas de campo canalizan las partículas allí." },
              ],
              explain: r`Las partículas cargadas del viento solar giran en espiral a lo largo de las líneas del campo magnético de la Tierra, que se sumergen en la atmósfera cerca de los polos. Allí, las partículas chocan con los átomos de oxígeno y nitrógeno y los hacen brillar de color verde y rojo.`,
            },
            {
              type: 'explain',
              title: "Fuerzas sobre los cables: motores.",
              body: r`Una corriente mueve una carga, por lo que un cable que transporta corriente en un campo magnético siente una fuerza:
$$F = B I L$$
(para un cable de longitud $L$ perpendicular al campo). En un **motor eléctrico**, una bobina se encuentra entre imanes. Los lados opuestos de la bobina se empujan en direcciones opuestas, por lo que gira. Un interruptor llamado conmutador invierte la corriente cada media vuelta para que siga girando de la misma manera.`,
            },
            {
              type: 'numeric',
              title: "El círculo de un electrón",
              prompt: r`Un electrón que se mueve a $10^6$ m/s en ángulo recto con un campo de 1 mT gira en círculos con radio $r = \frac{mv}{qB}$ ($m = 9.11 \times 10^{-31}$ kg, $q = 1.6 \times 10^{-19}$ C). ¿Cuál es el radio, en milímetros? (1 decimal).`,
              hint: r`Pon los números en: $r = \frac{9.11 \times 10^{-31} \times 10^6}{1.6 \times 10^{-19} \times 10^{-3}}$ metros. 1 mT $= 10^{-3}$ T. Luego convertir a milímetros.`,
              unit: 'mm',
              answer: 9.11e-31 * 1e6 / (1.6e-19 * 1e-3) * 1000,
              tol: 0.1,
              explain: r`$r = \frac{9.11 \times 10^{-31} \times 10^6}{1.6 \times 10^{-19} \times 10^{-3}} \approx 5.7$ mm. Los viejos tubos de televisión dirigían haces de electrones con campos como éste.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Fuerza sobre un alambre",
              prompt: "Un cable de 0,5 m transporta 4 A en ángulo recto con respecto a un campo magnético de 0,2 T. ¿Qué fuerza actúa sobre él?",
              unit: 'N',
              answer: 0.4,
              wrong: [{ v: 10, why: r`Multiplicar: $F = BIL = 0.2 \times 4 \times 0.5$.` }, { v: 1.6, why: r`$0.2 \times 4 \times 0.5 = 0.4$.` }],
              explain: r`$F = BIL = 0.2 \times 4 \times 0.5 = 0.4$ N.`,
            },
          ],
          recap: [
            r`Una carga en movimiento se siente $F = qvB$, de lado tanto de su movimiento como del campo.`,
            r`Las partículas cargadas giran en un campo magnético, con radio $r = mv/(qB)$.`,
            r`Un cable que transporta corriente se siente $F = BIL$. Así funcionan los motores.`,
          ],
        },
      ],
    },
    {
      title: "Induccion",
      summary: "El cambio del magnetismo genera electricidad.",
      lessons: [
        {
          id: 'faraday',
          title: "Ley de Faraday",
          summary: "Electricidad del movimiento",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Empuje el imán a través",
              body: r`El imán se mueve hacia adelante y hacia atrás a través de la bobina. El gráfico superior muestra el **flujo** magnético (cuánto campo pasa a través de la bobina). El gráfico inferior muestra el voltaje inducido. Cambia la velocidad.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -3.2, ymax: 3.6, grid: false, axes: false, height: 330,
                animate: { param: 't', speed: 1, autoplay: true, max: 10 },
                params: { w: { min: 0.5, max: 3, step: 0.25, value: 1, label: "velocidad", color: 'coral' } },
                extra: ({ plot, p, s }) => {
                  const A = 2.5;
                  const xm = (t) => A * Math.sin(p.w * t);
                  const vm = (t) => A * p.w * Math.cos(p.w * t);
                  const emf = (t) => -dflux(xm(t)) * vm(t);
                  const els = [];
                  // coil + magnet strip at top (y in 2.4..3.4), x maps -4..4 -> 1..9
                  const X = (x) => plot.X(5 + x);
                  els.push(s('ellipse', { cx: X(0), cy: plot.Y(2.9), rx: 10, ry: plot.Y(2.3) - plot.Y(2.9), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 4 }));
                  const mx = xm(p.t);
                  els.push(s('rect', { x: X(mx - 0.8), y: plot.Y(3.15), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), class: 'fl-blue' }));
                  els.push(s('rect', { x: X(mx), y: plot.Y(3.15), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), class: 'fl-coral' }));
                  // traces over the last 10 s: flux (y 0.6..2) and emf (y -3..0.2)
                  const trace = (f, y0, sc, cls) => {
                    const pts = [];
                    for (let i = 0; i <= 200; i++) { const t = (p.t * i) / 200; pts.push(`${i ? 'L' : 'M'}${plot.X(t)} ${plot.Y(y0 + sc * f(t))}`); }
                    return s('path', { d: pts.join(''), fill: 'none', stroke: `var(--${cls})`, 'stroke-width': 2.5 });
                  };
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(10), y1: plot.Y(0.7), y2: plot.Y(0.7), stroke: 'var(--axis)', 'stroke-width': 1 }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(10), y1: plot.Y(-1.4), y2: plot.Y(-1.4), stroke: 'var(--axis)', 'stroke-width': 1 }));
                  els.push(trace((t) => flux(xm(t)), 0.7, 1.2, 'violet'));
                  els.push(trace(emf, -1.4, 0.32, 'teal'));
                  els.push(s('text', { x: plot.X(0.1), y: plot.Y(1.9), class: 'lbl fl-violet', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "flujo a través de la bobina" }));
                  els.push(s('text', { x: plot.X(0.1), y: plot.Y(-0.2), class: 'lbl fl-teal', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "voltaje inducido" }));
                  return els;
                },
                readout: (p) => {
                  // peak induced voltage over one cycle (arbitrary units)
                  let peak = 0;
                  for (let i = 0; i <= 400; i++) {
                    const t = (2 * Math.PI * i) / (400 * p.w);
                    peak = Math.max(peak, Math.abs(dflux(2.5 * Math.sin(p.w * t)) * 2.5 * p.w * Math.cos(p.w * t)));
                  }
                  return r`voltaje pico $= ${f2(peak)}$ (unidades arbitrarias): crece en proporción a la velocidad`;
                },
              },
              after: r`El voltaje aumenta cuando el flujo cambia más rápido y es cero por un instante cuando el imán gira (sin cambios). Muévete más rápido y obtendrás picos más grandes.`,
            },
            {
              type: 'mcq',
              title: "Un imán inmóvil",
              body: r`Una bobina de cable está conectada a un medidor de corriente sensible. Un potente imán se encuentra inmóvil dentro de la bobina.`,
              prompt: "¿Fluye corriente?",
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "Si, constantemente", why: "Un imán estacionario no produce corriente. Algo tiene que cambiar." },
              ],
              explain: r`Ninguna corriente fluye mientras nada cambia. En 1831, Michael Faraday descubrió que la corriente fluye sólo mientras el campo magnético a través de la bobina **cambia**: cuando el imán se mueve hacia adentro o hacia afuera.`,
            },
            {
              type: 'explain',
              title: "La ley de faraday",
              body: r`El voltaje inducido (EMF) en una bobina de $N$ vueltas es igual a la **tasa de cambio** del flujo magnético $\Phi$ a través de ella:
$$\mathcal{E} = -N\,\frac{\Delta \Phi}{\Delta t}$$
El signo menos es la **ley de Lenz**: la corriente inducida fluye en la dirección que **se opone** al cambio que la provocó. Empuje el polo norte de un imán hacia una bobina, y la bobina también se convierte en un polo norte, empujando hacia atrás.`,
            },
            {
              type: 'mcq',
              title: "Más voltaje",
              prompt: "¿Qué cambio NO aumentaría el voltaje inducido?",
              choices: [
                { t: "Manteniendo el imán todavía dentro de la bobina", ok: true },
                { t: "Moviendo el imán más rápido", why: "Eso aumenta la tasa de cambio de flujo, lo que aumenta el voltaje." },
                { t: "Usando una bobina con más vueltas", why: "Más vueltas multiplican el voltaje por el factor N." },
                { t: "Usando un imán más fuerte", why: "Un imán más fuerte significa un cambio mayor en el flujo, por lo tanto, más voltaje." },
              ],
              explain: r`Sólo importa el **cambio**. Un imán quieto, por muy fuerte que sea, no induce nada.`,
            },
            {
              type: 'numeric',
              title: "El voltaje de una bobina",
              prompt: r`En una bobina de 100 vueltas el flujo magnético que la atraviesa cambia en 0,01 Wb en 0,1 s. Según la ley de Faraday, ¿qué voltaje promedio se induce?`,
              unit: 'V',
              answer: 10,
              explain: r`$\mathcal{E} = N\frac{\Delta\Phi}{\Delta t} = 100 \times \frac{0.01}{0.1} = 10$ V. Más vueltas o cambio más rápido, más voltaje.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El imán lento",
              body: r`Se deja caer un imán potente por un tubo de cobre vertical. El cobre no es magnético, pero el imán cae notablemente lentamente.`,
              prompt: "¿Por qué?",
              choices: [
                { t: "El imán que cae induce corrientes en el tubo, cuyos campos magnéticos se oponen a su movimiento (ley de Lenz).", ok: true },
                { t: "El cobre es secretamente magnético.", why: "El cobre no se siente atraído por los imanes. El efecto necesita movimiento." },
                { t: "Resistencia del aire dentro del tubo estrecho.", why: "Un objeto no magnético de la misma forma cae rápidamente. El efecto es electromagnético." },
              ],
              explain: r`A medida que el imán cae, el flujo a través de cada anillo de la tubería cambia, induciendo **corrientes parásitas** arremolinadas. Según la ley de Lenz, crean campos que se oponen al movimiento y frenan el imán. Algunos trenes y montañas rusas utilizan el mismo efecto para un frenado suave y sin contacto.`,
            },
            { /*anim:magnetism*/
              type: 'explain',
              kicker: "Explora",
              title: "Un imán en un tubo de cobre.",
              body: r`Dos tubos de 1 m: {tinta:plástico} a la izquierda, {amber:copper} a la derecha. Se deja caer un imán potente dentro de cada uno de ellos al mismo tiempo (como se muestra en cámara lenta). En el cobre, el campo cambiante del imán que cae impulsa anillos de corriente alrededor del tubo: {coral:ona debajo} y {blue:ona arriba}, circulando en direcciones opuestas.`,
              widget: {
                kind: 'graph', xmin: -2.1, xmax: 2.1, ymin: -1.15, ymax: 0.12, grid: false, axes: false, height: 400, maxWidth: 380,
                animate: { param: 't', speed: 0.5, max: 4.8, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const t = p.t, yf = Math.min(1, 4.9 * t * t), { y } = pipeDrop(t), els = [], R = (q) => plot.X(q) - plot.X(0);
                  const pipe = (cx, cls, col) => els.push(s('rect', { x: plot.X(cx - 0.17), y: plot.Y(0), width: R(0.34), height: plot.Y(-1) - plot.Y(0), class: cls, stroke: `var(--${col})`, 'stroke-width': 2, opacity: 0.8 }));
                  pipe(-1, 'fl-surface', 'ink-3');
                  pipe(1, 'fl-amber-soft', 'amber');
                  const magnet = (cx, yy) => { els.push(s('rect', { x: plot.X(cx - 0.11), y: plot.Y(-yy + 0.04), width: R(0.22), height: plot.Y(0) - plot.Y(0.04), class: 'fl-coral' })); els.push(s('rect', { x: plot.X(cx - 0.11), y: plot.Y(-yy), width: R(0.22), height: plot.Y(0) - plot.Y(0.04), class: 'fl-blue' })); };
                  if (yf < 1) magnet(-1, Math.min(0.96, yf));
                  if (y < 1) magnet(1, Math.min(0.96, y));
                  if (y < 0.96 && t > 0) for (const [dy, col] of [[-0.09, 'coral'], [0.13, 'blue']]) {
                    if (-y + dy > -0.01) continue; // no ring above the top of the pipe
                    const cy = plot.Y(-y + dy);
                    els.push(s('ellipse', { cx: plot.X(1), cy, rx: R(0.2), ry: 5, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5 }));
                    const dir = col === 'coral' ? 1 : -1, ax = plot.X(1), ay = cy + 5;
                    els.push(s('path', { d: `M${ax - 6 * dir} ${ay - 4}L${ax} ${ay}L${ax - 6 * dir} ${ay + 4}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
                  }
                  els.push(s('text', { x: plot.X(-1), y: plot.Y(-1) + 18, 'text-anchor': 'middle', class: 'tick', text: "plastico" }));
                  els.push(s('text', { x: plot.X(1), y: plot.Y(-1) + 18, 'text-anchor': 'middle', class: 'tick', text: "cobre" }));
                  return els;
                },
                readout: (p) => { const t = p.t, d = pipeDrop(t); return `${fix(t, 2)} s · plástico: ${t < 0.452 ? `cayendo a ${fix(9.8 * t, 2)} m/s` : "sale después de 0,45 s"} · cobre: ${d.y >= 1 ? "fuera después de 4,03 s" : `cayendo a ${fix(d.v, 2)} m/s`}`; },
              },
              after: r`En el tubo de plástico, el imán cae libremente y sale en menos de medio segundo. En el cobre, los anillos de corriente actúan como electroimanes que se oponen al cambio (ley de Lenz): el anillo de abajo empuja el imán hacia arriba, el anillo de arriba lo tira hacia arriba. En una décima de segundo, la resistencia equilibra la gravedad y el imán desciende a un ritmo constante (en este caso 0,25 m/s, típico de un imán fuerte de cobre grueso). La energía se destina a calentar la tubería. Los frenos magnéticos de trenes y montañas rusas funcionan de la misma manera.`,
            },
          ],
          recap: [
            "Un flujo magnético cambiante induce un voltaje (Faraday, 1831).",
            r`$\mathcal{E} = -N\,\Delta\Phi/\Delta t$: cambios más rápidos y más vueltas dan más voltaje.`,
            "Ley de Lenz: las corrientes inducidas se oponen al cambio que las realizó.",
          ],
        },
        {
          id: 'generators',
          title: "Generadores y Transformadores",
          summary: "Impulsando el mundo",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "De donde viene la electricidad",
              prompt: "En última instancia, las centrales de carbón, gas, energía nuclear, hidráulica y eólica producen electricidad de la misma manera. ¿Cómo?",
              choices: [
                { t: "Hacen girar bobinas e imanes entre sí en generadores.", ok: true },
                { t: "Reacciones químicas, como en una batería.", why: "Las baterías funcionan de esa manera, pero las centrales eléctricas utilizan generadores: imanes y bobinas giratorios." },
                { t: "Captan relámpagos", why: "La mayoría de las centrales eléctricas hacen girar una turbina conectada a un generador." },
              ],
              hint: "Recuerda la ley de Faraday: mover un imán cerca de una bobina de alambre genera voltaje. ¿Qué terminan haciendo girar el vapor, el agua y el viento en una central eléctrica?",
              explain: r`Casi toda la electricidad del mundo proviene de **generadores**: una turbina (impulsada por vapor, agua o viento) hace girar una bobina en un campo magnético, o un imán dentro de las bobinas. La ley de Faraday hace el resto. (Los paneles solares son la principal excepción).`,
            },
            {
              type: 'explain',
              title: "Corriente alterna",
              body: r`A medida que una bobina gira a un ritmo constante en un campo magnético, el flujo a través de ella sube y baja como una onda coseno, por lo que el voltaje inducido es una **onda sinusoidal**. La corriente fluye en un sentido y luego en el otro: **corriente alterna** (CA).

La red eléctrica alterna 50 veces por segundo (50 Hz) en la mayor parte del mundo y 60 Hz en América del Norte.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2, ymin: -1.3, ymax: 1.3, grid: 0.25, gridY: 0.5, height: 240, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: "vueltas", ylabel: '' },
                curves: [{ f: (t) => Math.cos(2 * Math.PI * t), color: 'violet', width: 2 }, { f: (t) => Math.sin(2 * Math.PI * t), color: 'teal' }],
                readout: () => r`$\violet{\text{flujo}} \propto \cos(\omega t)$, $\quad \teal{\text{tensión}} \propto \sin(\omega t)$`,
              },
            },
            { /*ix:magnetism.generators*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Girar la bobina",
              body: r`A la izquierda, una bobina vista de canto gira entre dos polos magnéticos; el campo va de N a S. A la derecha, se traza el {violet:flux} a través de la bobina y el {teal:voltage} que genera a medida que gira. Encuentra una posición donde el **voltaje** esté en su punto máximo.`,
              widget: {
                kind: 'graph', xmin: -3.7, xmax: 4.35, ymin: -1.45, ymax: 1.45, grid: false, axes: false, height: 260,
                params: { th: { min: 0, max: 720, step: 5, value: 210, label: "ángulo", color: 'violet', format: (v) => `${v}°` } },
                curves: [
                  { f: (x) => Math.cos(Math.PI * x), color: 'violet', width: 2.5, from: () => 0, to: (p) => p.th / 180 },
                  { f: (x) => Math.sin(Math.PI * x), color: 'teal', width: 3, from: () => 0, to: (p) => p.th / 180 },
                ],
                under: ({ plot, s }) => [
                  s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(4), y2: plot.Y(0), stroke: 'var(--line-2)', 'stroke-width': 1.5 }),
                  s('line', { x1: plot.X(0), y1: plot.Y(-1.2), x2: plot.X(0), y2: plot.Y(1.2), stroke: 'var(--line-2)', 'stroke-width': 1.5 }),
                  ...[1, 2, 3, 4].map((k) => s('text', { x: plot.X(k), y: plot.Y(-1.38), 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: `${180 * k}°` })),
                ],
                extra: ({ plot, p, s, arrow }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), a = (p.th * Math.PI) / 180, cx = -2.05, L = 0.75, els = [];
                  els.push(s('rect', { x: X(-3.55), y: Y(1.1), width: X(-3.15) - X(-3.55), height: Y(-1.1) - Y(1.1), rx: 5, class: 'fl-coral' }));
                  els.push(s('rect', { x: X(-0.95), y: Y(1.1), width: X(-0.55) - X(-0.95), height: Y(-1.1) - Y(1.1), rx: 5, class: 'fl-blue' }));
                  els.push(s('text', { x: X(-3.35), y: Y(0) + 7, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800;font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px))', text: 'N' }));
                  els.push(s('text', { x: X(-0.75), y: Y(0) + 7, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800;font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px))', text: 'S' }));
                  for (const y of [-0.9, -0.3, 0.3, 0.9]) els.push(arrow(X(-3.05), Y(y), X(-1.05), Y(y), { color: 'var(--ink-3)', width: 1.5 }));
                  // the coil edge-on: face-on to the field (most flux) when it stands upright
                  const ux = L * Math.sin(a), uy = L * Math.cos(a);
                  els.push(s('line', { x1: X(cx - ux), y1: Y(-uy), x2: X(cx + ux), y2: Y(uy), stroke: 'var(--ink)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
                  els.push(s('circle', { cx: X(cx + ux), cy: Y(uy), r: 6, class: 'fl-amber', stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                  const x = p.th / 180;
                  els.push(s('circle', { cx: X(x), cy: Y(Math.cos(a)), r: 6, class: 'fl-violet' }));
                  els.push(s('circle', { cx: X(x), cy: Y(Math.sin(a)), r: 7, class: 'fl-teal' }));
                  return els;
                },
                readout: (p) => { const a = (p.th * Math.PI) / 180; return `{violet:flux} ${fix(Math.cos(a), 2)} · {teal:voltage} ${fix(Math.sin(a), 2)} (como fracciones de sus picos)`; },
                goal: (p) => Math.abs(Math.sin((p.th * Math.PI) / 180)) > 0.99,
                hint: "Mira el punto verde azulado en lugar de la bobina. ¿Cuándo cambia el flujo más rápidamente?",
                solution: { th: 90 },
              },
              explain: r`El voltaje alcanza su punto máximo cuando la bobina se encuentra **a lo largo** del campo, a 90° o 270°, donde no pasa ninguna línea de campo a través de ella. Eso parece al revés hasta que recuerdas la ley de Faraday: el voltaje depende de qué tan rápido **cambia** el flujo, no de cuánto hay. De canto, los lados de la bobina cortan en línea recta las líneas de campo y el flujo cambia más rápidamente; De frente, el flujo es máximo pero, por un instante, no cambia, por lo que el voltaje es cero.`,
            },
            {
              type: 'explain',
              title: "Transformadores",
              body: r`Un **transformador** tiene dos bobinas enrolladas en un núcleo de hierro. La CA en la primera bobina crea un campo cambiante, que induce un voltaje en la segunda. Los voltajes están en relación con el número de vueltas:
$$\frac{V_s}{V_p} = \frac{N_s}{N_p}$$
Más vueltas en la bobina secundaria aumentan el voltaje **aumentando**. Menos pasos **hacia abajo**. (Los transformadores solo funcionan con CA, porque una corriente constante no cambia el flujo).`,
            },
            {
              type: 'numeric',
              title: "Cargador de teléfono",
              prompt: "El transformador de un cargador reduce la red de 230 V a 5 V. Si la bobina primaria tiene 920 vueltas, ¿cuántas vueltas tiene la secundaria?",
              hint: r`Los voltajes están en la relación de vueltas: $\frac{N_2}{920} = \frac{5}{230}$.`,
              unit: "vueltas",
              answer: 20,
              wrong: [{ v: 42320, why: "Reducir necesita *menos* vueltas en la bobina secundaria." }, { v: 46, why: r`$N_s = N_p \times \frac{V_s}{V_p} = 920 \times \frac{5}{230}$.` }],
              explain: r`$N_s = 920 \times \frac{5}{230} = 920 \times \frac{1}{46} = 20$ gira.`,
            },
            {
              type: 'numeric',
              title: "Frecuencia de red",
              prompt: r`Un generador bipolar simple produce un ciclo de CA por revolución. ¿A qué velocidad debe girar para producir 50 Hz, en revoluciones por minuto?`,
              hint: r`50 Hz significa 50 ciclos, es decir, 50 vueltas, cada segundo. ¿Cuantas vueltas dan en 60 segundos?`,
              unit: 'rpm',
              answer: 3000,
              explain: r`50 revoluciones por segundo $= 3{,}000$ rpm. Es por eso que las turbinas de las grandes centrales eléctricas giran exactamente a 3.000 rpm en Europa (3.600 rpm en países de 60 Hz).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El poder se conserva",
              prompt: "Un transformador ideal aumenta de 11.000 V a 400.000 V para una línea eléctrica. Si la corriente primaria es de 3600 A, ¿cuál es la corriente secundaria?",
              hint: r`Un transformador ideal no pierde potencia: $V_p I_p = V_s I_s$. Más voltaje significa menos corriente.`,
              unit: 'A',
              answer: (11000 * 3600) / 400000,
              tol: 0.5,
              wrong: [{ v: 130909, tol: 5, why: "Aumentar el voltaje reduce *baja* la corriente, de modo que la potencia (V × I) permanece igual." }, { v: 3600, why: r`Se conserva la energía: $V_pI_p = V_sI_s$.` }],
              explain: r`Un transformador ideal conserva energía: $V_pI_p = V_sI_s$, entonces $I_s = \frac{11{,}000 \times 3600}{400{,}000} = 99$ A. Es por eso que aumentar el voltaje reduce las pérdidas de transmisión ($I^2R$), tal como vio en el curso de Electricidad.`,
            },
          ],
          recap: [
            "Los generadores hacen girar bobinas en campos magnéticos, produciendo corriente alterna (CA).",
            r`Transformadores: $V_s/V_p = N_s/N_p$. Sólo funcionan con aire acondicionado.`,
            "Un transformador ideal conserva energía: aumentar el voltaje reduce la corriente.",
          ],
        },
      ],
    },
    {
      title: "Usando el magnetismo",
      summary: "Partículas directivas y los materiales que forman los imanes.",
      lessons: [
        {
          id: 'steering',
          title: "Cómo se desvían las partículas cargadas",
          summary: "Selectores de velocidad, espectrómetros, ciclotrones.",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿Ligero o pesado?",
              prompt: "Un electrón y un protón entran en el mismo campo magnético a la misma velocidad, en ángulo recto con respecto a él. Sus cargas son iguales en tamaño. ¿Cuál se mueve en el círculo más pequeño?",
              choices: [
                { t: "El electrón, porque es unas 1800 veces más ligero.", ok: true },
                { t: "El protón, porque es más pesado.", why: r`Una partícula más pesada es más difícil de girar: $r = \frac{mv}{qB}$ crece con la masa.` },
                { t: "Circulan con el mismo radio.", why: r`Misma carga y velocidad, pero $r = \frac{mv}{qB}$ también depende de la masa.` },
              ],
              hint: r`De la lección sobre cargas circulares: el radio es $r = \frac{mv}{qB}$. Todo es igual para ambas partículas excepto una cosa. ¿Qué partícula tiene mayor masa?`,
              explain: r`$r = \frac{mv}{qB}$, entonces, con todo lo demás igual, el radio es proporcional a la masa: el círculo del electrón es aproximadamente 1800 veces más pequeño (y se curva en sentido opuesto, teniendo la carga opuesta). Clasificar partículas según su forma de doblarse es la base de todas las máquinas de esta lección.`,
            },
            {
              type: 'explain',
              title: "El selector de velocidad.",
              body: r`Cruza un campo eléctrico $E$ (empujando un ion positivo hacia arriba, digamos) con un campo magnético $B$ (empujándolo hacia abajo con fuerza $qvB$). La fuerza eléctrica es la misma para cada ion, pero la fuerza magnética crece con la velocidad. Sólo los iones cuyas dos fuerzas se equilibran vuelan en línea recta:
$$qE = qvB \quad \Longrightarrow \quad v = \frac{E}{B}.$$
Los iones más rápidos se desvían en un sentido y los más lentos en el otro. Pon una hendidura al final y sale un haz de iones, todos a la misma velocidad.`,
            },
            {
              type: 'interactive',
              title: "Elige la velocidad",
              body: r`Los iones viajan a $2 \times 10^5$ m/s a través de un campo magnético de $0.1$ T. Ajusta el campo eléctrico para que pasen directamente a través de la rendija.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -3, ymax: 3, grid: false, height: 240, axes: false,
                params: { E: { min: 5, max: 40, step: 0.5, value: 12, label: "campo electrico", color: 'blue', format: (v) => `${fix(v, 1)} kV/m` } },
                curves: [{ f: (x, p) => { const k = 0.012 * (p.E - 20), y = x <= 8 ? k * x * x : k * 64 + 16 * k * (x - 8); return Math.abs(y) > 2.6 ? NaN : y; }, from: 0, to: 9.5, color: 'coral', width: 3, n: 400 }],
                under: ({ plot, s }) => [s('rect', { x: plot.X(1), y: plot.Y(2.6), width: plot.X(8) - plot.X(1), height: plot.Y(-2.6) - plot.Y(2.6), class: 'fl-blue-soft', opacity: 0.5 })],
                extra: ({ plot, p, s }) => [
                  s('line', { x1: plot.X(9.5), x2: plot.X(9.5), y1: plot.Y(3), y2: plot.Y(0.25), stroke: 'var(--ink)', 'stroke-width': 6 }),
                  s('line', { x1: plot.X(9.5), x2: plot.X(9.5), y1: plot.Y(-0.25), y2: plot.Y(-3), stroke: 'var(--ink)', 'stroke-width': 6 }),
                  s('text', { x: plot.X(4.5), y: plot.Y(2.15), class: 'tick', 'text-anchor': 'middle', text: "cruzó los campos E y B" }),
                  s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-coral' }),
                ],
                readout: (p) => { const v = (p.E * 1000) / 0.1; return Math.abs(p.E - 20) < 0.3 ? "Equilibrio de fuerzas: el haz pasa **directamente a través** de la rendija." : `Los iones a $${(v / 1e5).toFixed(2)} \\times 10^5$ m/s irían rectos; Estos están doblados ${p.E > 20 ? 'up' : 'down'}.`; },
                goal: (p) => Math.abs(p.E - 20) < 0.3,
                hint: r`El saldo necesita $E = vB$.`,
                solution: { E: 20 },
              },
              explain: r`$E = vB = (2 \times 10^5)(0.1) = 2 \times 10^4$ V/m $= 20$ kV/m. Observa que la respuesta no depende de la carga o masa del ion: el selector ordena únicamente por velocidad. (La curvatura de la viga en la imagen es exagerada).`,
            },
            {
              type: 'numeric',
              title: "Pesando un átomo",
              body: r`En un **espectrómetro de masas**, iones de velocidad conocida entran en un campo magnético y se curvan en un semicírculo de radio $r = \frac{mv}{qB}$, aterrizando a una distancia que revela su masa.`,
              prompt: r`Un ion carbono-12 (masa $1.99 \times 10^{-26}$ kg, carga $1.6 \times 10^{-19}$ C) ingresa a un campo de 0.5 T a $10^5$ m/s. ¿Cuál es el radio de su trayectoria, en cm? (2 decimales.)`,
              unit: 'cm',
              answer: (1.99e-26 * 1e5) / (1.6e-19 * 0.5) * 100,
              tol: 0.02,
              wrong: [{ v: (1.99e-26 * 1e5) / (1.6e-19 * 0.5), tol: 0.0002, why: "Eso está en metros. Multiplica por 100 para centímetros." }, { v: (1.99e-26 * 1e5) / (1.6e-19 * 0.5) * 50, tol: 0.02, why: r`Divide por $qB = 0.8 \times 10^{-19}$, no solo por $1.6 \times 10^{-19}$.` }],
              hint: r`$r = \frac{(1.99 \times 10^{-26})(10^5)}{(1.6 \times 10^{-19})(0.5)}$.`,
              explain: r`$r = \frac{1.99 \times 10^{-21}}{0.8 \times 10^{-19}} \approx 0.0249$ m $= 2.49$ cm. Los iones más pesados ​​oscilan más. Los espectrómetros de masas identifican moléculas en pruebas de drogas, datan objetos antiguos midiendo isótopos y analizan el aire en Marte.`,
            },
            {
              type: 'numeric',
              title: "Separando isótopos",
              prompt: r`El carbono 14 es $\frac{14}{12}$ veces más pesado que el carbono 12. En el mismo espectrómetro, cada ion aterriza un **diámetro** ($2r$) desde donde entró. ¿A qué distancia se encuentran los dos isótopos, en cm? (2 decimales.)`,
              unit: 'cm',
              answer: 2 * 2.4876 * (14 / 12 - 1),
              tol: 0.02,
              wrong: [{ v: 2.4876 * (14 / 12 - 1), tol: 0.02, why: "Esa es la diferencia de radio. Los puntos de aterrizaje están a un diámetro de la entrada, así que duplícalo." }],
              hint: r`El radio del Carbono-14 es $2.49 \times \frac{14}{12} \approx 2.90$ cm.`,
              explain: r`$r_{14} \approx 2.90$ cm, por lo que los puntos de aterrizaje están separados por $2(2.90 - 2.49) \approx 0.83$ cm: se separan fácilmente. La datación por radiocarbono hoy en día cuenta los átomos de carbono 14 directamente de esta manera (espectrometría de masas con acelerador), necesitando sólo miligramos de muestra.`,
            },
            {
              type: 'explain',
              title: "El ciclotrón",
              body: r`El tiempo para un círculo es $T = \frac{2\pi r}{v} = \frac{2\pi m}{qB}$: ¡la velocidad se cancela! Las partículas más rápidas se mueven en círculos más grandes pero tardan el mismo tiempo en cada vuelta.

En 1932, Ernest Lawrence usó esto para construir el **ciclotrón**: las partículas circulan en un campo magnético entre dos electrodos en forma de D, y un voltaje alterno les da una patada cada media vuelta, perfectamente en sintonía porque el tiempo de la vuelta nunca cambia. Giran en espiral hacia afuera, ganando energía en cada giro. Los ciclotrones de los hospitales producen isótopos radiactivos para exploraciones PET y haces para la terapia del cáncer.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Frecuencia del ciclotrón",
              prompt: r`¿Cuál es la frecuencia ciclotrón $f = \frac{qB}{2\pi m}$ de un protón (carga $1.6 \times 10^{-19}$ C, masa $1.67 \times 10^{-27}$ kg) en un campo de 1 T, en MHz? (1 decimal).`,
              unit: 'MHz',
              answer: (1.6e-19 * 1) / (2 * Math.PI * 1.67e-27) / 1e6,
              tol: 0.1,
              wrong: [{ v: (1.6e-19 * 1) / (1.67e-27) / 1e6, tol: 0.5, why: r`No olvides el $2\pi$: esa es la frecuencia angular en rad/s.` }],
              explain: r`$f = \frac{1.6 \times 10^{-19}}{2\pi \times 1.67 \times 10^{-27}} \approx 15.2$ MHz, una radiofrecuencia. La misma física, con los electrones, subyace al magnetrón en un horno de microondas y a las frecuencias precisas medidas por los escáneres de resonancia magnética (que utilizan la precesión relacionada de los protones).`,
            },
          ],
          recap: [
            r`Una fuerza magnética hace girar cargas sin cambiar su velocidad: círculos de radio $r = mv/qB$.`,
            r`Los campos cruzados seleccionan una velocidad, $v = E/B$; Luego, los espectrómetros clasifican por masa.`,
            r`El tiempo de vuelta $2\pi m/qB$ no depende de la velocidad, lo que hace que el ciclotrón funcione.`,
          ],
        },
        {
          id: 'materials',
          title: "Materiales magnéticos",
          summary: "Dominios, puntos de Curie e histéresis.",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Clip pero no papel de aluminio",
              prompt: "Un imán de nevera recoge un clip de acero pero no un trozo de papel de aluminio. ¿Por qué?",
              choices: [
                { t: "El hierro es ferromagnético: los diminutos imanes de sus átomos se alinean; el aluminio apenas responde", ok: true },
                { t: "La lámina es demasiado liviana.", why: "El papel de aluminio es más liviano que el clip, pero no se siente atraído en absoluto. Se trata del material." },
                { t: "El aluminio repele fuertemente los imanes.", why: "El aluminio responde muy débilmente a un imán constante." },
              ],
              hint: "Cada átomo con electrones desapareados es un pequeño imán. En algunos metales (hierro, níquel, cobalto), los imanes atómicos vecinos se alinean entre sí, de modo que un imán puede atraparlos. En la mayoría de los materiales, incluido el aluminio, no es así.",
              explain: r`Cada átomo con electrones desapareados es un pequeño imán. En la mayoría de los materiales, estos apuntan al azar y responden sólo débilmente a un imán. En los metales **ferromagnéticos** (hierro, níquel, cobalto y algunas aleaciones), los imanes atómicos vecinos se unen al mismo tiempo, por lo que se puede magnetizar toda una región a la vez.`,
            },
            {
              type: 'explain',
              title: "Dominios",
              body: r`Un trozo de hierro se divide en pequeñas regiones llamadas **dominios**, cada una de las cuales está completamente magnetizada pero apunta en su propia dirección. En un clavo no magnetizado, los dominios apuntan en todas direcciones y sus campos se cancelan.

Si se acerca un imán, los dominios que apuntan a lo largo de su campo crecen a expensas de los demás, de modo que el clavo se convierte en un imán y es atraído. En el hierro "blando", los dominios se relajan cuando el imán se retira; En el acero magnético "duro", muchos permanecen alineados, dejando un imán permanente.`,
            },
            {
              type: 'mcq',
              title: "Demasiado caliente",
              prompt: r`Un imán se calienta por encima de su **temperatura de Curie** (770 °C para el hierro) y luego se enfría nuevamente sin ningún otro imán cerca. ¿Qué ocurre?`,
              choices: [
                { t: "Pierde su magnetismo: el calor confunde los imanes atómicos y se pierde la alineación", ok: true },
                { t: "Se convierte en un imán más fuerte.", why: "El calor desalinea los átomos. Por encima del punto Curie, los dominios desaparecen por completo." },
                { t: "Nada: el magnetismo no se ve afectado por la temperatura.", why: "Muy afectado: por encima del punto de Curie, el hierro ya no es ferromagnético." },
              ],
              explain: r`Por encima de su temperatura de Curie (Pierre Curie, 1895), la oscilación térmica vence a la fuerza que alinea los átomos vecinos y el material deja de ser ferromagnético. Enfriado de nuevo sin campo, forma nuevos dominios orientados aleatoriamente: un bulto no magnetizado. Las rocas volcánicas que se enfrían en el campo de la Tierra, por el contrario, se fijan en su dirección, registrando antiguas inversiones de los polos magnéticos de la Tierra.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Histéresis",
              body: r`Conducir un material con un campo $H$ que sube hasta un máximo y vuelve a bajar, y trazar su magnetización $M$. La curva que sube se diferencia de la que desciende: el material "recuerda" dónde ha estado. Este bucle es un **bucle de histéresis**. Cambia la **coercitividad** del material, el campo inverso necesario para desmagnetizarlo.`,
              widget: {
                kind: 'graph', xmin: -2.4, xmax: 2.4, ymin: -1.3, ymax: 1.3, grid: false, height: 300, axes: { xlabel: "campo aplicado H", ylabel: "magnetización M", xticks: 1, yticks: 1 },
                params: { hc: { min: 0.05, max: 1.5, step: 0.05, value: 0.5, label: "coercitividad", color: 'violet', format: (v) => (v < 0.3 ? `${v.toFixed(2)} (suave)` : v > 0.9 ? `${v.toFixed(2)} (duro)` : v.toFixed(2)) } },
                curves: [
                  { f: (H, p) => mUp(H, p.hc), color: 'blue', width: 3 },
                  { f: (H, p) => mDown(H, p.hc), color: 'coral', width: 3 },
                ],
                extra: ({ plot, p, s }) => [
                  s('circle', { cx: plot.X(0), cy: plot.Y(mDown(0, p.hc)), r: 6, class: 'fl-ink' }),
                  s('circle', { cx: plot.X(-p.hc), cy: plot.Y(0), r: 6, class: 'fl-amber' }),
                ],
                readout: (p) => `Magnetización restante en campo cero (punto negro): **${mDown(0, p.hc).toFixed(2)}** · campo necesario para desmagnetizar (punto ámbar): **${p.hc.toFixed(2)}**`,
              },
              after: r`Al descender (coral) de un campo fuerte, el material mantiene gran parte de su magnetización incluso en campo cero: eso es un imán permanente. Sólo un campo inverso igual a la coercitividad lo borra. Al subir (azul) sucede lo mismo a la inversa. Un bucle ancho significa un imán duro; un lazo estrecho, uno suave.`,
            },
            {
              type: 'mcq',
              title: "Elige el núcleo",
              prompt: "El núcleo de hierro de un transformador se magnetiza 50 veces por segundo. ¿Debería estar hecho de un material magnéticamente blando o duro?",
              choices: [
                { t: "Suave (un bucle estrecho): se desperdicia poca energía al darle la vuelta en cada ciclo", ok: true },
                { t: "Duro (un bucle ancho), por lo que permanece magnetizado.", why: "Permanecer magnetizado aquí es inútil: el núcleo debe girar 50 veces por segundo, y cada vuelta de un bucle ancho desperdicia energía en forma de calor." },
                { t: "No importa", why: "La energía perdida por ciclo es igual al área del circuito, por lo que es muy importante." },
              ],
              explain: r`El área del bucle de histéresis es la energía convertida en calor en cada ciclo. Los núcleos de los transformadores utilizan acero de silicio blando con un bucle estrecho (y capas delgadas aisladas para bloquear las corrientes parásitas). Los imanes permanentes, como los imanes de neodimio de los motores y los auriculares, quieren lo contrario: un bucle lo más amplio posible.`,
            },
            {
              type: 'numeric',
              title: "Transformadores calientes",
              prompt: r`El núcleo de un transformador pierde 0,3 J por histéresis en cada ciclo magnético. A 50 ciclos por segundo, ¿qué potencia se desperdicia en forma de calor, en vatios?`,
              unit: 'W',
              answer: 15,
              wrong: [{ v: 0.006, tol: 0.001, why: "Multiplica, no dividas: 50 ciclos cada segundo, 0,3 J cada uno." }, { v: 0.3, why: "Esa es la energía por ciclo. Hay 50 ciclos cada segundo." }],
              explain: r`$50 \times 0.3 = 15$ J por segundo $= 15$ W, fluyendo continuamente, día y noche, razón por la cual los transformadores zumban y se sienten cálidos. En los millones de transformadores de una red eléctrica, las pérdidas en el núcleo suman una gran cantidad de energía, por lo que los materiales del núcleo son importantes.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Almacenamiento de bits",
              prompt: r`El disco duro de una computadora almacena cada bit como una pequeña región magnetizada en un sentido u otro. ¿El revestimiento del disco debería tener una coercitividad alta o baja?`,
              choices: [
                { t: "Alto: los campos perdidos no deben voltear los bits, pero un cabezal de escritura fuerte y enfocado puede hacerlo", ok: true },
                { t: "Bajo, por lo que los bits son fáciles de escribir.", why: "Fácil de escribir también significa fácil de borrar por accidente: los campos perdidos o el calor alterarían los datos." },
                { t: "Coercitividad cero", why: "Entonces nada permanecería magnetizado y los datos desaparecerían instantáneamente." },
              ],
              explain: r`Los datos deben sobrevivir durante años, por lo que los bits necesitan un amplio bucle de histéresis: alta coercitividad. El cabezal de escritura produce un campo intenso y muy enfocado en una región de apenas decenas de nanómetros de diámetro. Las unidades más nuevas incluso calientan cada bit con un láser mientras escriben, reduciendo brevemente su coercitividad (grabación magnética asistida por calor) y luego dejándolo enfriar hasta un estado resistente.`,
            },
          ],
          recap: [
            "Los ferromagnetos contienen dominios; un campo hace crecer los alineados, magnetizando el material.",
            "Por encima de la temperatura de Curie, el ferromagnetismo desaparece.",
            "Histéresis: materiales blandos (bucles estrechos) para núcleos, materiales duros (bucles anchos) para imanes permanentes y almacenamiento de datos.",
          ],
        },
      ],
    },
  ],
};
