import { seg, label } from './_geo.js';
import * as Dw from '../lib/draw.js';
import { fix } from '../lib/svg.js';

const r = String.raw;
const G = 9.8;
const TAU = 2 * Math.PI;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v, d = 2) => fix(v, d);

// zig-zag spring between two points (math coords) as an SVG path
function spring(plot, s, x, y1, y2, coils = 9, w = 0.28) {
  const pts = [[x, y1]];
  const n = coils * 2;
  for (let i = 1; i < n; i++) pts.push([x + (i % 2 ? w : -w), y1 + ((y2 - y1) * i) / n]);
  pts.push([x, y2]);
  return s('path', { d: pts.map((q, i) => `${i ? 'L' : 'M'}${plot.X(q[0])} ${plot.Y(q[1])}`).join(''), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
}

const springSim = (extra = {}) => ({
  kind: 'graph', xmin: -2.4, xmax: 10.6, ymin: -2.4, ymax: 3.6, grid: false, axes: false, height: 330,
  animate: { param: 't', speed: 1, max: 10, autoplay: true },
  params: {
    m: { min: 1, max: 4, step: 0.5, value: 1, label: '$m$', color: 'coral', format: (v) => `${fix(v, 1)} kg` },
    k: { min: 2, max: 16, step: 1, value: 4, label: '$k$', color: 'teal', format: (v) => `${v} N/m` },
    A: { min: 0.5, max: 2, step: 0.25, value: 1.5, label: '$A$', color: 'blue', format: (v) => `${fix(v, 2)} m` },
  },
  extra: ({ plot, p, s }) => {
    const w = Math.sqrt(p.k / p.m);
    const y = -p.A * Math.cos(w * p.t); // released from below equilibrium
    const els = [
      seg(plot, s, [-2.3, 3.3], [-0.7, 3.3], { stroke: 'var(--ink)', 'stroke-width': 4 }),
      seg(plot, s, [-2.3, 0], [10.4, 0], { stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '5 6' }),
      spring(plot, s, -1.5, 3.3, y + 0.32),
      s('rect', { x: plot.X(-1.95), y: plot.Y(y + 0.32), width: plot.X(0.9) - plot.X(0), height: plot.Y(0) - plot.Y(0.64), rx: 6, class: 'fl-coral' }),
      seg(plot, s, [0.4, -2.3], [0.4, 2.3], { stroke: 'var(--axis)', 'stroke-width': 1.5 }),
      label(plot, s, [10.2, 0], 't', 0, -8, { class: 'axis-label' }),
    ];
    const pts = [];
    const tt = Math.min(p.t, 10);
    for (let i = 0; i <= 300 && (i / 30) <= tt; i++) { const tau = i / 30; pts.push(`${i ? 'L' : 'M'}${plot.X(0.4 + tau)} ${plot.Y(-p.A * Math.cos(w * tau))}`); }
    if (pts.length > 1) els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }));
    els.push(seg(plot, s, [-1.05, y], [0.4 + tt, y], { stroke: 'var(--blue)', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }));
    els.push(s('circle', { cx: plot.X(0.4 + tt), cy: plot.Y(y), r: 6, class: 'fl-blue', stroke: 'var(--card)', 'stroke-width': 2 }));
    return els;
  },
  readout: (p) => r`$T = 2\pi\sqrt{m/k} = ${f2(TAU * Math.sqrt(p.m / p.k))}$ s`,
  ...extra,
});

// damped oscillator (natural frequency 1 Hz), released from x = 1 at rest; zeta = damping ratio
const W0 = TAU;
function damped(z, t) {
  if (Math.abs(z - 1) < 1e-9) return (1 + W0 * t) * Math.exp(-W0 * t);
  if (z < 1) {
    const wd = W0 * Math.sqrt(1 - z * z);
    return Math.exp(-z * W0 * t) * (Math.cos(wd * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * t));
  }
  const q = Math.sqrt(z * z - 1), r1 = -W0 * (z - q), r2 = -W0 * (z + q);
  return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}
const settleTime = (z) => {
  let last = 0;
  for (let t = 0; t <= 6; t += 0.005) if (Math.abs(damped(z, t)) > 0.02) last = t;
  return last;
};
const overshoot = (z) => {
  let m = 0;
  for (let t = 0; t <= 6; t += 0.005) m = Math.min(m, damped(z, t));
  return -m;
};
// reflection at a boundary between impedances 1 and r: amplitude ratio
const reflAmp = (r) => (1 - r) / (1 + r);
// pulse on a string travelling right towards an end at x = 10 (fixed: inverted image; free: upright image)
const pulse = (x) => Math.exp(-((x) ** 2) / 0.6);
const stringAt = (x, t, free) => pulse(x - (2 + t)) + (free ? 1 : -1) * pulse(20 - x - (2 + t));
// coupled pendulums: in-phase mode at 1 Hz, out-of-phase mode at 1 Hz × sqrt(1 + 2k)
const w2 = (k) => W0 * Math.sqrt(1 + 2 * k);
const transferTime = (k) => Math.PI / (w2(k) - W0);

// θ1 = ½(cos ω1t + cos ω2t), θ2 = ½(cos ω1t − cos ω2t), with ω1 = 2π (1 Hz) and ω2 = ω1·√(1 + 2κ), κ = 0.2
const CP_W1 = 2 * Math.PI, CP_W2 = 2 * Math.PI * Math.sqrt(1.4);
const cpAngles = (t) => [0.5 * (Math.cos(CP_W1 * t) + Math.cos(CP_W2 * t)), 0.5 * (Math.cos(CP_W1 * t) - Math.cos(CP_W2 * t))];

export default {
  id: 'waves',
  subject: 'physics',
  title: "Ondas y oscilaciones",
  level: "Intermedio",
  cover: 'waves',
  tagline: "Resortes, péndulos, música, amortiguación, reflexión y osciladores acoplados: la física de las cosas que se repiten.",
  description: r`Haga rebotar resortes y balancee péndulos para descubrir movimientos armónicos simples. Luego envía ondas por una cuerda, haz que interfieran, encuentra las notas de una guitarra y escucha el efecto Doppler. Finalmente, vea por qué las oscilaciones desaparecen, cómo las ondas se reflejan en los límites y cómo los péndulos acoplados intercambian energía.`,
  prereq: "Energía, y Trigonometría",
  chapters: [
    {
      title: "Oscilaciones",
      summary: "De ida y vuelta, una y otra vez.",
      lessons: [
        {
          id: 'shm',
          title: "Resortes",
          summary: "Movimiento armónico simple",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Rebote",
              body: r`Una masa cuelga de un resorte. Tira de él hacia abajo y suéltalo, y rebota hacia arriba y hacia abajo. El gráfico registra su posición a lo largo del tiempo. Intenta cambiar la masa, la rigidez $k$ y la amplitud $A$ (hasta dónde se tira).`,
              widget: springSim(),
              after: "La traza es una onda coseno perfecta. Las masas más pesadas rebotan más lentamente y los resortes más rígidos rebotan más rápido.",
            },
            {
              type: 'mcq',
              title: "Tiralo más lejos",
              prompt: "Si tiras la masa el doble antes de soltarla, ¿qué pasa con el tiempo de un rebote (el período)?",
              choices: [
                { t: "sigue igual", ok: true },
                { t: "se duplica", why: "Viaja el doble de distancia, pero el resorte tira con el doble de fuerza, por lo que se mueve el doble de rápido. Los dos efectos se cancelan." },
                { t: "se reduce a la mitad", why: "Pruébelo en la simulación: cambiar A no cambia el período." },
              ],
              explain: r`Un resorte retrocede con más fuerza cuanto más se estira ($F = -kx$). Duplica la distancia, duplica la fuerza, duplica la velocidad: el viaje dura el mismo tiempo. Esto es lo que hace que los resortes (y los péndulos) sean buenos relojes.`,
            },
            {
              type: 'explain',
              title: "Movimiento armónico simple",
              body: r`Una fuerza restauradora proporcional al desplazamiento, $F = -kx$, siempre produce este movimiento suave y sinusoidal, llamado **movimiento armónico simple**:
$$x(t) = A\cos(\omega t), \qquad \omega = \sqrt{\frac{k}{m}}$$
Un ciclo completo toma el **período**
$$T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}}$$
Más masa lo hace más lento (más lento). Un resorte más rígido lo hace más ágil (más rápido). La amplitud no aparece en absoluto.`,
            },
            {
              type: 'numeric',
              title: "Calcular un periodo",
              prompt: "Una masa de 2 kg cuelga de un resorte con k = 8 N/m. ¿Cuál es el período de su rebote?",
              unit: 's',
              answer: Math.PI,
              tol: 0.02,
              wrong: [
                { v: 0.5, tol: 0.01, why: r`Ese es $\sqrt{m/k}$. Multiplica por $2\pi$.` },
                { v: 4 * Math.PI, tol: 0.05, why: r`Es $\sqrt{m/k}$, no $\sqrt{k/m}$: $\sqrt{2/8} = 0.5$.` },
              ],
              explain: r`$T = 2\pi\sqrt{2/8} = 2\pi \times 0.5 = \pi \approx 3.14$ s.`,
            },
            {
              type: 'mcq',
              title: "Cuatro veces la masa",
              prompt: "Se reemplaza la masa por una 4 veces más pesada. ¿Qué pasa con el período?",
              cols: 2,
              choices: [
                { t: "se duplica", ok: true },
                { t: "Se vuelve 4 veces más largo", why: r`El período es $\sqrt{m}$ y $\sqrt4 = 2$.` },
                { t: "se reduce a la mitad", why: "Más masa hace que el movimiento sea más lento, por lo que el período se hace más largo." },
                { t: "sigue igual", why: "La masa afecta el período de un resorte (a diferencia del de un péndulo)." },
              ],
              explain: r`$T \propto \sqrt{m}$, entonces 4 veces la masa da $\sqrt4 = 2$ veces el período.`,
            },
            {
              type: 'mcq',
              title: "Punto más rápido",
              prompt: "¿Dónde se mueve más rápido la masa que rebota?",
              choices: [
                { t: "Pasando por el medio (equilibrio)", ok: true },
                { t: "En la parte superior e inferior del rebote", why: "En los extremos se detiene un instante antes de regresar." },
                { t: "Su velocidad es la misma en todas partes.", why: "Se acelera hacia el medio y se desacelera hacia los extremos." },
              ],
              explain: r`La energía chapotea de un lado a otro. En los extremos, toda la energía se almacena en el resorte ($\tfrac12 kA^2$) y la masa permanece momentáneamente quieta. En el medio, el resorte está relajado y toda la energía es cinética, por lo que la rapidez es mayor.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Velocidad máxima",
              body: r`La velocidad máxima en movimiento armónico simple es $v_\text{máx} = A\omega$.`,
              prompt: "Una masa de 0,5 kg sobre un resorte con k = 50 N/m oscila con una amplitud de 0,1 m. ¿Cuál es su velocidad máxima?",
              unit: 'm/s',
              answer: 1,
              wrong: [
                { v: 10, why: r`Ese es $\omega$. Multiplica por la amplitud.` },
                { v: 0.1, why: r`Multiplica la amplitud por $\omega = \sqrt{50/0.5} = 10$ rad/s.` },
              ],
              explain: r`$\omega = \sqrt{k/m} = \sqrt{100} = 10$ rad/s, entonces $v_\text{máx} = A\omega = 0.1 \times 10 = 1$ m/s.

Consultar con energía: $\tfrac12 kA^2 = \tfrac12 (50)(0.01) = 0.25$ J y $\tfrac12 m v^2 = \tfrac12 (0.5)(1)^2 = 0.25$ J. ✓`,
            },
          ],
          recap: [
            r`Una fuerza restauradora $F = -kx$ da un movimiento armónico simple: $x = A\cos(\omega t)$.`,
            r`Periodo $T = 2\pi\sqrt{m/k}$. No depende de la amplitud.`,
            "La velocidad es mayor en el equilibrio y cero en los puntos de inflexión.",
          ],
        },
        {
          id: 'pendulum',
          title: "Péndulos",
          summary: "El reloj de la naturaleza",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Columpio",
              body: r`Cambia la longitud y el ángulo inicial y observa el período.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.2, xmax: 2.2, ymin: -2.6, ymax: 0.3, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 1, autoplay: true },
                params: {
                  L: { min: 0.25, max: 2.25, step: 0.25, value: 1, label: '$L$', color: 'blue', format: (v) => `${fix(v, 2)} m` },
                  a: { min: 5, max: 20, step: 1, value: 15, label: r`$\theta_0$`, color: 'violet', format: (v) => `${v}°` },
                },
                extra: ({ plot, p, s }) => {
                  // small-angle solution
                  const th = (p.a * Math.PI) / 180 * Math.cos(Math.sqrt(G / p.L) * p.t);
                  const bx = p.L * Math.sin(th), by = -p.L * Math.cos(th);
                  return [
                    seg(plot, s, [-0.8, 0], [0.8, 0], { stroke: 'var(--ink)', 'stroke-width': 4 }),
                    seg(plot, s, [0, 0], [0, -p.L - 0.15], { stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '4 5' }),
                    seg(plot, s, [0, 0], [bx, by], { stroke: 'var(--ink-2)', 'stroke-width': 2 }),
                    s('circle', { cx: plot.X(bx), cy: plot.Y(by), r: 14, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => r`$T = 2\pi\sqrt{L/g} = ${f2(TAU * Math.sqrt(p.L / G))}$ s`,
              },
            },
            {
              type: 'explain',
              title: "La fórmula del péndulo",
              body: r`Para oscilaciones pequeñas, un péndulo de longitud $L$ tiene período
$$T = 2\pi\sqrt{\frac{L}{g}}$$
Sólo importa la longitud (y $g$). La masa y el tamaño del columpio no aparecen.

Cuenta la leyenda que un joven Galileo se dio cuenta de esto en 1583 al medir el ritmo de una lámpara de catedral que se balanceaba en función de su pulso. Los relojes de péndulo, inventados por Christiaan Huygens en 1656, fueron los cronometradores más precisos del mundo durante casi 300 años.`,
            },
            {
              type: 'mcq',
              title: "Sacudida más pesada",
              prompt: "Dos péndulos tienen la misma longitud. Una libra pesa el doble. ¿Cuál se balancea hacia adelante y hacia atrás más rápido?",
              choices: [
                { t: "Se balancean al mismo ritmo", ok: true },
                { t: "el mas pesado", why: "La gravedad lo empuja con más fuerza, pero también es más difícil acelerar. Los efectos se cancelan, como en caída libre." },
                { t: "el mas ligero", why: "La masa no afecta la velocidad de oscilación de un péndulo." },
              ],
              explain: r`Es la misma razón por la que los objetos pesados ​​y ligeros caen juntos: la fuerza de gravedad adicional coincide exactamente con la inercia adicional. El período de un péndulo no depende de su masa.`,
            },
            {
              type: 'numeric',
              title: "Un metro",
              prompt: "¿Cuál es el período de un péndulo de 1 m de largo?",
              unit: 's',
              answer: TAU * Math.sqrt(1 / G),
              tol: 0.02,
              wrong: [
                { v: Math.sqrt(1 / G), tol: 0.01, why: r`No te olvides del $2\pi$.` },
                { v: TAU * Math.sqrt(G), tol: 0.1, why: r`Es $\sqrt{L/g}$, no $\sqrt{g/L}$.` },
              ],
              explain: r`$T = 2\pi\sqrt{1/9.8} \approx 2\pi \times 0.319 \approx 2.01$ s. Un péndulo de 1 m tarda aproximadamente un segundo en oscilar en cada sentido.`,
            },
            {
              type: 'mcq',
              title: "El doble de lento",
              prompt: "¿Cómo se debe cambiar la longitud de un péndulo para duplicar su período?",
              cols: 2,
              choices: [
                { t: "Hazlo 4 veces más largo", ok: true },
                { t: "Hazlo el doble de largo", why: r`$T \propto \sqrt{L}$, por lo que duplicar $L$ solo multiplica $T$ por $\sqrt2 \approx 1.41$.` },
                { t: "Hazlo la mitad de largo", why: "Un péndulo más corto oscila más rápido." },
                { t: "Usa un bob más pesado", why: "La masa no afecta el período." },
              ],
              explain: r`$T \propto \sqrt{L}$, por lo que duplicar $T$ necesita que $L$ crezca en $2^2 = 4$.`,
            },
            {
              type: 'numeric',
              title: "Reloj de pie",
              prompt: "El péndulo de un reloj de pie tiene un período de exactamente 2 s (1 s por oscilación). ¿Cuánto dura?",
              unit: 'm',
              answer: G / (Math.PI * Math.PI),
              tol: 0.005,
              wrong: [{ v: 1, tol: 0.004, why: r`Cerca, pero no del todo. Resuelva $2 = 2\pi\sqrt{L/9.8}$ para $L$.` }],
              explain: r`$\sqrt{L/g} = \frac{T}{2\pi} = \frac{1}{\pi}$, entonces $L = \frac{g}{\pi^2} = \frac{9.8}{9.87} \approx 0.993$ m. En 1791, Francia consideró definir el metro como la longitud de este "péndulo de segundos" antes de elegir una fracción del meridiano de la Tierra.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "En la luna",
              prompt: r`Llevas un reloj de péndulo a la Luna, donde $g \approx 1.6$ m/s². ¿Cómo cambia su período?`,
              choices: [
                { t: "Se hace más largo, aproximadamente 2,5 veces", ok: true },
                { t: "Se acorta, aproximadamente 2,5 veces", why: r`Una gravedad más débil empuja la masa hacia atrás con más suavidad, por lo que oscila más lentamente.` },
                { t: "Se vuelve aproximadamente 6 veces más largo.", why: r`El período es $1/\sqrt{g}$: $\sqrt{9.8/1.6} \approx 2.5$, no $9.8/1.6$.` },
                { t: "no cambia", why: r`$g$ está en la fórmula, por lo que cambiar la gravedad cambia el período.` },
              ],
              explain: r`$T \propto \frac{1}{\sqrt{g}}$. La gravedad de la Luna es aproximadamente 6 veces más débil, por lo que el período es $\sqrt{9.8/1.6} \approx 2.5$ veces más largo. El reloj correría muy lento.`,
            },
          ],
          recap: [
            r`Para columpios pequeños, $T = 2\pi\sqrt{L/g}$: depende sólo de la longitud y de la gravedad.`,
            r`$T \propto \sqrt{L}$: cuatro veces la longitud da el doble del período.`,
            "La masa y la (pequeña) amplitud no importan, razón por la cual los péndulos son buenos relojes.",
          ],
        },
      ],
    },
    {
      title: "Olas",
      summary: "Perturbaciones que viajan.",
      lessons: [
        {
          id: 'traveling-waves',
          title: "Olas viajeras",
          summary: "Longitud de onda, frecuencia, velocidad.",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una ola en una cuerda",
              body: r`La onda viaja hacia la derecha, pero el {coral:punto naranja} (un bit de la cuerda) solo se mueve hacia arriba y hacia abajo. Cambia la longitud de onda y la frecuencia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: -1.8, ymax: 1.8, grid: 1, gridY: 1, height: 260, axes: { xlabel: 'x (m)', ylabel: 'y' },
                animate: { param: 't', speed: 1, autoplay: true },
                params: {
                  lam: { min: 1, max: 6, step: 0.5, value: 4, label: r`$\lambda$`, color: 'blue', format: (v) => `${fix(v, 1)} m` },
                  f: { min: 0.25, max: 2, step: 0.25, value: 0.5, label: '$f$', color: 'violet', format: (v) => `${fix(v, 2)} Hz` },
                },
                curves: [{ f: (x, p) => Math.sin(TAU * (x / p.lam - p.f * p.t)), color: 'blue' }],
                points: [{ x: () => 6, y: (p) => Math.sin(TAU * (6 / p.lam - p.f * p.t)), color: 'coral' }],
                extra: ({ plot, p, s }) => {
                  // wavelength marker between two crests
                  const shift = (p.f * p.t * p.lam) % p.lam;
                  const x1 = p.lam / 4 + shift, x2 = x1 + p.lam;
                  if (x2 > 11.8) return [];
                  return [
                    seg(plot, s, [x1, 1.45], [x2, 1.45], { stroke: 'var(--ink-3)', 'stroke-width': 1.5 }),
                    label(plot, s, [(x1 + x2) / 2, 1.45], 'λ', 0, -6, { class: 'lbl' }),
                  ];
                },
                readout: (p) => r`$v = f\lambda = ${fix(p.f, 2)} \times ${fix(p.lam, 1)} = ${f2(p.f * p.lam)}$ m/s`,
              },
            },
            {
              type: 'mcq',
              title: "Corcho en un estanque",
              prompt: "Las ondas se extienden por un estanque y pasan bajo un corcho flotante. ¿Qué hace el corcho?",
              choices: [
                { t: "Se mueve hacia arriba y hacia abajo, permaneciendo aproximadamente en el mismo lugar.", ok: true },
                { t: "Se deja llevar por las olas", why: "La ola se mueve a través del estanque, pero el agua en sí se mueve principalmente hacia arriba y hacia abajo." },
                { t: "Se queda completamente quieto", why: "La onda que pasa lo eleva y lo baja." },
              ],
              explain: r`Una onda transporta **energía** de un lugar a otro, no materia. Cada trozo de agua simplemente se mueve hacia arriba y hacia abajo a medida que pasa la ola, como el punto naranja en la cuerda.`,
            },
            {
              type: 'explain',
              title: "Describiendo una ola",
              body: r`- **Longitud de onda** $\lambda$: la distancia de una cresta a la siguiente.
- **Frecuencia** $f$: cuantas crestas pasan por un punto cada segundo, en hercios (Hz).
- **Periodo** $T = 1/f$: el tiempo entre crestas.

En un período, la onda avanza una longitud de onda, por lo que su velocidad es
$$v = f\lambda$$

Las ondas en una cuerda, como las ondas del agua, son **transversas**: la cuerda se mueve en la dirección en que viaja la onda. El sonido es **longitudinal**: el aire se contrae y se estira a lo largo de la dirección de viaje.`,
            },
            {
              type: 'numeric',
              title: "Velocidad de onda",
              prompt: "Una onda tiene una longitud de onda de 2 m y una frecuencia de 3 Hz. ¿Qué tan rápido viaja?",
              unit: 'm/s',
              answer: 6,
              wrong: [{ v: 1.5, tol: 0.01, why: r`Multiplicar: $v = f\lambda$.` }, { v: 0.67, tol: 0.01, why: r`Multiplicar: $v = f\lambda = 3 \times 2$.` }],
              explain: r`$v = f\lambda = 3 \times 2 = 6$ m/s.`,
            },
            {
              type: 'numeric',
              title: "Concierto A",
              prompt: "La nota La sobre el Do central tiene una frecuencia de 440 Hz. El sonido viaja a 343 m/s en el aire. ¿Cuál es su longitud de onda?",
              unit: 'm',
              answer: 343 / 440,
              tol: 0.005,
              wrong: [{ v: 440 / 343, tol: 0.01, why: r`$\lambda = v / f$, no $f / v$.` }],
              explain: r`$\lambda = \frac{v}{f} = \frac{343}{440} \approx 0.78$ m, aproximadamente la longitud de tu brazo.`,
            },
            {
              type: 'mcq',
              title: "Tono más alto",
              prompt: "Un altavoz toca una nota al doble de frecuencia, en el mismo aire. ¿Qué pasa con la longitud de onda?",
              cols: 2,
              choices: [
                { t: "se reduce a la mitad", ok: true },
                { t: "se duplica", why: r`La velocidad la fija el aire. Si $f$ se duplica en $v = f\lambda$, entonces $\lambda$ debe reducirse a la mitad.` },
                { t: "sigue igual", why: r`La velocidad es fija, por lo que $\lambda = v/f$ tiene que cambiar.` },
              ],
              explain: r`La velocidad del sonido la establece el medio (el aire), no la fuente. Con $v$ fijo, $\lambda = v/f$: el doble de frecuencia significa la mitad de la longitud de onda.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: 'Radio',
              prompt: r`Una estación de radio FM transmite a 100 MHz ($10^8$ Hz). Las ondas de radio viajan a la velocidad de la luz, $3 \times 10^8$ m/s. ¿Cuál es la longitud de onda?`,
              unit: 'm',
              answer: 3,
              wrong: [{ v: 0.33, tol: 0.01, why: r`$\lambda = v/f = \frac{3 \times 10^8}{10^8}$.` }],
              explain: r`$\lambda = \frac{3 \times 10^8}{1 \times 10^8} = 3$m. Por eso las antenas de FM miden alrededor de un metro de largo, una fracción de la longitud de onda.`,
            },
          ],
          recap: [
            "Las ondas transportan energía, no materia.",
            r`$v = f\lambda$, y el período es $T = 1/f$.`,
            "El medio determina la velocidad de la onda. Cambiar la frecuencia cambia la longitud de onda.",
          ],
        },
        {
          id: 'interference',
          title: "Interferencia",
          summary: "Cuando las ondas se suman o se cancelan",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Añadiendo ondas",
              body: r`Cuando dos ondas se encuentran, simplemente se **suman**: los desplazamientos se suman punto por punto. Cambia la {violet:segunda onda} en relación con la {blue:first} y observe su {coral:sum}.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4 * Math.PI, ymin: -2.3, ymax: 2.3, grid: false, height: 300, axes: { xlabel: 'x', ylabel: 'y', xticks: 100 },
                params: { ph: { min: 0, max: 360, step: 15, value: 60, label: r`turno`, color: 'violet', format: (v) => `${v}°` } },
                curves: [
                  { f: (x) => Math.sin(x), color: 'blue', width: 2 },
                  { f: (x, p) => Math.sin(x + (p.ph * Math.PI) / 180), color: 'violet', width: 2 },
                  { f: (x, p) => Math.sin(x) + Math.sin(x + (p.ph * Math.PI) / 180), color: 'coral', width: 4 },
                ],
                readout: (p) => r`amplitud de la suma $= ${f2(Math.abs(2 * Math.cos((p.ph * Math.PI) / 360)))}$`,
              },
            },
            {
              type: 'mcq',
              title: "Cancelar",
              prompt: "¿Qué desplazamiento hace que las dos ondas se cancelen por completo?",
              cols: 2,
              choices: [
                { t: "180° (media longitud de onda)", ok: true },
                { t: '0°', why: "Sin desplazamiento, las crestas se alinean y la suma es el doble." },
                { t: '90°', why: r`A 90° la suma es menor que 2, aproximadamente $\sqrt2 \approx 1.41$, pero no cero.` },
                { t: '360°', why: "Una longitud de onda completa de desplazamiento alinea las crestas nuevamente." },
              ],
              explain: r`Si se cambia media longitud de onda (180°), cada cresta de una onda se encuentra con el valle de la otra. Cancelan en todas partes.`,
            },
            {
              type: 'explain',
              title: "Constructivo y destructivo",
              body: r`- **Interferencia constructiva:** crestas se encuentran con crestas (en fase). Las olas se refuerzan entre sí.
- **Interferencia destructiva:** las crestas se encuentran con los valles (desplazados media longitud de onda). Las ondas se cancelan.

Los auriculares con cancelación de ruido utilizan interferencias destructivas. Un micrófono escucha el ruido exterior y el altavoz reproduce el mismo sonido desplazado medio ciclo, de modo que los dos se cancelan en su oído.`,
            },
            { /*anim:waves*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos fuentes",
              body: r`Dos buceadores golpean un estanque al mismo tiempo, generando ondas. Los anillos son **crestas** de ondas de la fuente {blue:left} y {teal:right}. Observa los {amber:dots} donde se encuentran dos crestas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -0.3, ymax: 7, grid: false, axes: false, clipExtra: true,
                animate: { param: 't', speed: 0.6, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const c = 1.5, lam = 1, ph = (p.t % 1) * lam, els = [], R = (r) => plot.X(r) - plot.X(0);
                  const radii = Array.from({ length: 10 }, (_, n) => ph + n * lam);
                  // nodal lines: |r1 − r2| = (m + ½)λ, hyperbolas with the sources as foci
                  const show = Math.min(1, Math.max(0, (p.t - 3) / 2));
                  if (show > 0) for (const D of [0.5, 1.5, 2.5]) for (const sg of [-1, 1]) {
                    const a = D / 2, b = Math.sqrt(c * c - a * a), pts = [];
                    for (let i = 0; i <= 60; i++) { const u = (3 * i) / 60; pts.push([sg * a * Math.cosh(u), b * Math.sinh(u)]); }
                    els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 6', opacity: show }));
                  }
                  for (const [x0, col] of [[-c, 'blue'], [c, 'teal']]) for (const r of radii) els.push(s('circle', { cx: plot.X(x0), cy: plot.Y(0), r: R(r), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 1.5, opacity: 0.55 }));
                  for (const r1 of radii) for (const r2 of radii) {
                    const x = (r1 * r1 - r2 * r2) / (4 * c), y2 = r1 * r1 - (x + c) ** 2;
                    if (y2 > 0) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(Math.sqrt(y2)), r: 4, class: 'fl-amber' }));
                  }
                  for (const x0 of [-c, c]) els.push(s('circle', { cx: plot.X(x0), cy: plot.Y(0), r: 7, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => (p.t < 3 ? "puntos: cresta se encuentra con cresta, por lo que el agua sube el doble" : "líneas discontinuas: aquí las crestas siempre se encuentran con los valles, por lo que el agua permanece quieta"),
              },
              after: r`Los puntos de cresta y cresta se deslizan hacia afuera a lo largo de líneas fijas: líneas de interferencia **constructiva**, donde el agua se eleva dos veces más alto. En el medio corren las líneas discontinuas donde siempre llega una cresta de una fuente con un valle de la otra: **líneas nodales** de agua tranquila. Cada una es una hipérbola, el conjunto de puntos cuyas distancias a las dos fuentes difieren en $\tfrac12\lambda$, $1\tfrac12\lambda$, $2\tfrac12\lambda$,…. Dos altavoces producen el mismo patrón de sonido: se camina por una habitación y la nota se desvanece y regresa.`,
            },
            {
              type: 'explain',
              title: "Latidos",
              body: r`Añade dos notas con frecuencias **ligeramente diferentes** y entrarán y saldrán del ritmo. El volumen aumenta y se desvanece: estos son **ritmos**. El número de latidos por segundo es la diferencia entre las frecuencias:
$$f_\text{pulsación} = |f_1 - f_2|$$`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2, ymin: -2.3, ymax: 2.3, grid: 0.25, gridY: 1, height: 260, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: 't (s)', ylabel: 'y' },
                params: { f2: { min: 10, max: 14, step: 0.5, value: 11, label: '$f_2$', color: 'violet', format: (v) => `${fix(v, 1)} Hz` } },
                curves: [{ f: (t, p) => Math.sin(TAU * 10 * t) + Math.sin(TAU * p.f2 * t), color: 'coral', width: 2 }, { f: (t, p) => 2 * Math.abs(Math.cos(Math.PI * (p.f2 - 10) * t)), color: 'ink', dash: true, width: 1.5 }],
                readout: (p) => r`$f_1 = 10$ Hz: $\;$ supera a $= |10 - ${fix(p.f2, 1)}| = ${f2(Math.abs(p.f2 - 10), 1)}$ por segundo`,
              },
            },
            {
              type: 'mcq',
              title: "Afinar una guitarra",
              body: r`Un guitarrista toca una cuerda junto con un diapasón de 440 Hz y escucha 3 latidos por segundo.`,
              prompt: "¿Cuál podría ser la frecuencia de la cuerda?",
              choices: [
                { t: "Ya sea 437 Hz o 443 Hz", ok: true },
                { t: "Exactamente 443 Hz", why: r`La frecuencia del latido es el **tamaño** de la diferencia. Una cuerda de 3 Hz demasiado baja también produce ritmos.` },
                { t: "1320Hz", why: r`Ese es $3 \times 440$. Los ritmos provienen de la *diferencia* entre las dos frecuencias.` },
              ],
              explain: r`$|f - 440| = 3$, entonces $f = 437$ o $443$ Hz. Tense ligeramente la cuerda: si los latidos disminuyen, vas en el camino correcto. Cuando los ritmos desaparecen, está afinado.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dos oradores",
              body: r`Dos altavoces reproducen el mismo tono de 343 Hz, perfectamente sincronizados. El sonido viaja a 343 m/s, por lo que la longitud de onda es 1 m. Usted está exactamente 0,5 m más lejos de un altavoz que del otro.`,
              widget: {
                kind: 'figure', h: 230, label: "Dos altavoces tocando al mismo tiempo, con un oyente a 0,5 m de distancia de uno de ellos", maxWidth: 480,
                draw: () => {
                  const S1 = [90, 70], S2 = [90, 170], L = [470, 105];
                  const spk = (P) => [Dw.box(P[0] - 34, P[1] - 22, 30, 44, 'ink-3', { rx: 4 }), Dw.poly([[P[0] - 4, P[1] - 12], [P[0] + 14, P[1] - 26], [P[0] + 14, P[1] + 26], [P[0] - 4, P[1] + 12]], { fill: 'ink-3', soft: false, stroke: 'ink', width: 2 })];
                  return [...spk(S1), ...spk(S2), Dw.seg([S1[0] + 16, S1[1]], L, { color: 'blue', width: 2.5, dash: '7 5' }), Dw.seg([S2[0] + 16, S2[1]], L, { color: 'teal', width: 2.5, dash: '7 5' }),
                    Dw.circle([L[0] + 14, L[1] - 6], 11, { fill: 'amber', stroke: 'ink', width: 2 }), Dw.label(L[0] + 32, L[1] + 32, "tu", { size: 14, anchor: 'start' }),
                    Dw.label(280, 72, 'd', { size: 16, color: 'blue', italic: true }), Dw.label(280, 160, 'd + 0.5 m', { size: 15, color: 'teal' }), Dw.label(90, 215, "ambos reproducen 343 Hz, en paso", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: "¿Qué oyes?",
              hint: "El sonido a 343 Hz en el aire (343 m/s) tiene una longitud de onda de 1 m. ¿A qué longitud de onda equivalen los 0,5 m adicionales?",
              choices: [
                { t: "Muy poco: las olas (casi) se anulan", ok: true },
                { t: "Un tono más fuerte que cualquiera de los altavoces por sí solos.", why: "Eso sucede cuando la diferencia de trayectoria es un número entero de longitudes de onda: 0, 1 m, 2 m…" },
                { t: "Latidos", why: "Los ritmos necesitan dos frecuencias *diferentes*. Estos parlantes reproducen el mismo." },
              ],
              explain: r`Los 0,5 m adicionales son media longitud de onda. Las ondas del hablante más lejano llegan con medio ciclo de retraso, por lo que las crestas se encuentran con los valles: interferencia destructiva. (En una habitación real, los ecos impiden que la cancelación sea perfecta).`,
            },
          ],
          recap: [
            "Las ondas superpuestas se suman (superposición).",
            "En fase: interferencia constructiva. Media longitud de onda desfasada: interferencia destructiva.",
            r`Dos frecuencias cercanas producen latidos a $|f_1 - f_2|$ por segundo.`,
          ],
        },
        {
          id: 'standing-waves',
          title: "Cuerdas y música",
          summary: "Ondas estacionarias y armónicos.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una cuerda vibrante",
              body: r`Una cuerda atada en ambos extremos solo puede vibrar en ciertos patrones, llamados **ondas estacionarias**. Elige el número armónico $n$.`,
              widget: {
                kind: 'graph', xmin: -0.05, xmax: 1.05, ymin: -1.4, ymax: 1.4, grid: false, axes: false, height: 230,
                animate: { param: 't', speed: 1, autoplay: true },
                params: { n: { min: 1, max: 6, step: 1, value: 2, label: '$n$', color: 'coral', format: (v) => `${v}` } },
                curves: [
                  { f: (x, p) => Math.sin(p.n * Math.PI * x) * Math.cos(TAU * 0.6 * p.n * p.t), color: 'coral', from: () => 0, to: () => 1 },
                  { f: (x, p) => Math.sin(p.n * Math.PI * x), color: 'muted', dash: true, width: 1.5, from: () => 0, to: () => 1 },
                  { f: (x, p) => -Math.sin(p.n * Math.PI * x), color: 'muted', dash: true, width: 1.5, from: () => 0, to: () => 1 },
                ],
                extra: ({ plot, p, s }) => {
                  const els = [s('rect', { x: plot.X(-0.04), y: plot.Y(1.2), width: 6, height: plot.Y(-1.2) - plot.Y(1.2), class: 'fl-ink' }), s('rect', { x: plot.X(1) + 1, y: plot.Y(1.2), width: 6, height: plot.Y(-1.2) - plot.Y(1.2), class: 'fl-ink' })];
                  for (let k = 0; k <= p.n; k++) els.push(s('circle', { cx: plot.X(k / p.n), cy: plot.Y(0), r: 5, class: 'fl-blue' }));
                  return els;
                },
                readout: (p) => r`Nodos $\lambda = \frac{2L}{${p.n}}$, $\quad f_${p.n} = ${p.n} f_1$, $\quad$ (azul) $= ${p.n + 1}$`,
              },
            },
            {
              type: 'numeric',
              title: "Contar los nodos",
              body: r`Los puntos que nunca se mueven se llaman **nodos**.`,
              prompt: "¿Cuántos nodos tiene el 3er armónico contando los dos extremos fijos?",
              answer: 4,
              wrong: [
                { v: 2, why: "No olvides los nodos entre los extremos." },
                { v: 3, why: "Cuenta también los extremos: el tercer armónico tiene 3 bucles, separados por 2 nodos internos." },
              ],
              explain: r`El armónico $n$th tiene bucles $n$ y nodos $n + 1$. Entonces el tercero tiene 4 nodos: dos extremos más dos en el medio.`,
            },
            {
              type: 'explain',
              title: "Armónicos",
              body: r`Los extremos deben ser nodos, por lo que debe caber un número entero de medias longitudes de onda a lo largo de la cuerda de longitud $L$:
$$\lambda_n = \frac{2L}{n}, \qquad f_n = \frac{v}{\lambda_n} = n\,\frac{v}{2L} = n f_1$$
La frecuencia más baja, $f_1$, es la **fundamental**. Los demás son múltiplos de números enteros: los **armónicos**. Una cuerda real vibra en muchos armónicos a la vez, y su mezcla es la razón por la que una guitarra y un violín suenan diferentes al tocar la misma nota.`,
            },
            {
              type: 'numeric',
              title: "Cuerda de guitarra",
              prompt: "La cuerda de una guitarra tiene 0,65 m de largo y las ondas viajan a través de ella a 143 m/s. ¿Cuál es su frecuencia fundamental?",
              unit: 'Hz',
              answer: 110,
              tol: 0.5,
              wrong: [
                { v: 220, tol: 0.5, why: r`La longitud de onda fundamental es $2L$, no $L$.` },
                { v: 93, tol: 0.5, why: r`$f_1 = \frac{v}{2L} = \frac{143}{1.3}$.` },
              ],
              explain: r`$f_1 = \frac{v}{2L} = \frac{143}{2 \times 0.65} = \frac{143}{1.3} = 110$ Hz. Esa es la nota A2, la quinta cuerda al aire de una guitarra.`,
            },
            {
              type: 'mcq',
              title: "El duodécimo traste",
              prompt: "Al presionar una cuerda en su punto medio (el duodécimo traste) se reduce a la mitad su longitud de vibración. ¿Qué pasa con la nota?",
              choices: [
                { t: "Su frecuencia se duplica: una octava más alta", ok: true },
                { t: "Su frecuencia se reduce a la mitad: una octava más baja.", why: r`Una cuerda más corta significa una longitud de onda más corta y, por tanto, una frecuencia **más alta**.` },
                { t: "El tono no cambia", why: r`$f_1 = v/(2L)$ depende de la longitud.` },
              ],
              explain: r`$f_1 = v/(2L)$: reduce a la mitad los dobles $L$ y $f$. Duplicar una frecuencia es lo que los músicos llaman subir una **octava**. Las notas separadas por una octava suenan como "la misma nota, más alta".`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Apretar",
              prompt: "Apretar la cuerda de una guitarra hace que las ondas viajen más rápido. ¿Qué le hace eso al campo?",
              cols: 2,
              choices: [
                { t: "lo levanta", ok: true },
                { t: "lo baja", why: r`$f_1 = v/(2L)$: $v$ más grande, $f$ más grande.` },
                { t: "Sin cambios", why: "La velocidad de la onda está en la fórmula de la frecuencia." },
              ],
              explain: r`La longitud es fija, por lo que la longitud de onda $2L$ es fija. Las ondas más rápidas significan que $f = v/\lambda$ sube. Así es como funcionan las clavijas: más apretadas significa más altas.`,
            },
          ],
          recap: [
            r`Una cuerda fijada en ambos extremos soporta ondas estacionarias con $\lambda_n = 2L/n$.`,
            r`Armónicos: $f_n = n f_1$, donde $f_1 = v/(2L)$.`,
            "La mitad de la duración o el doble de la frecuencia forman una octava. Las cuerdas más apretadas suenan más alto.",
          ],
        },
        {
          id: 'doppler',
          title: "El efecto Doppler",
          summary: "¿Por qué las sirenas cambian de tono?",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Sirena de paso",
              prompt: "Una ambulancia pasa junto a ti con la sirena encendida. ¿Qué oyes?",
              choices: [
                { t: "Tono más alto a medida que se acerca, más bajo a medida que se aleja", ok: true },
                { t: "Tono más bajo a medida que se acerca, más alto a medida que se aleja", why: "Es al revés. Piense en las ondas sonoras que se acumulan frente a la ambulancia." },
                { t: "El mismo tono, sólo que más alto y luego más bajo.", why: "El volumen cambia, pero también el tono. ¡Escuche la próxima vez que pase!" },
              ],
              explain: r`Ese familiar "neee-oooow" es el **efecto Doppler**, llamado así en honor a Christian Doppler, quien lo describió en 1842. La siguiente pantalla muestra por qué sucede.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Agrupándose",
              body: r`La fuente envía un frente de onda circular a intervalos regulares y cada uno se propaga a la velocidad del sonido. Acelera la fuente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -3.2, ymax: 3.2, grid: false, axes: false,
                animate: { param: 't', speed: 1, autoplay: true, max: 6 },
                params: { u: { min: 0, max: 1.2, step: 0.1, value: 0.5, label: "velocidad", color: 'coral', format: (v) => `${Math.round(v * 100)}% del sonido` } },
                extra: ({ plot, p, s }) => {
                  const c = 1.6, period = 0.5, x0 = -4.5;
                  const els = [];
                  const R = (rr) => plot.X(rr) - plot.X(0);
                  for (let k = 0; k * period <= p.t; k++) {
                    const te = k * period;
                    const cx = x0 + p.u * c * te;
                    const rr = c * (p.t - te);
                    els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(0), r: Math.max(0, R(rr)), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2, opacity: Math.max(0.15, 1 - rr / 9) }));
                  }
                  const sx = x0 + p.u * c * p.t;
                  els.push(s('circle', { cx: plot.X(sx), cy: plot.Y(0), r: 9, class: 'fl-coral' }));
                  els.push(label(plot, s, [5.2, 2.6], 'ahead', 0, 0, { class: 'tick' }), label(plot, s, [-5.2, 2.6], 'behind', 0, 0, { class: 'tick' }));
                  return els;
                },
              },
              after: r`Delante de la fuente, los frentes de onda están comprimidos: longitud de onda más corta, frecuencia **más alta**. Detrás, están extendidos: frecuencia **inferior**. Al 100% de la velocidad del sonido, los frentes se acumulan formando una **onda de choque**.`,
            },
            {
              type: 'explain',
              title: "La formula",
              body: r`Para una fuente que se mueve a una velocidad $v_s$ hacia un oyente estacionario, en un medio donde el sonido viaja a una velocidad $v$:
$$f' = f\,\frac{v}{v - v_s} \quad\text{(en aproximación)}, \qquad f' = f\,\frac{v}{v + v_s} \quad\text{(en alejamiento)}$$`,
            },
            {
              type: 'numeric',
              title: "Acercándose",
              prompt: "La sirena de una ambulancia suena a 700 Hz. La ambulancia se acerca a usted a 30 m/s y el sonido viaja a 343 m/s. ¿Qué frecuencia escuchas?",
              unit: 'Hz',
              answer: (700 * 343) / 313,
              tol: 1,
              wrong: [
                { v: (700 * 343) / 373, tol: 1, why: "Ésa es la fórmula para que una fuente se aleje. Cuando se acerque, reste la velocidad en el denominador." },
                { v: 730, tol: 1, why: r`El cambio no es sólo $f + v_s$. Utilice $f' = f \cdot v/(v - v_s)$.` },
              ],
              explain: r`$f' = 700 \times \frac{343}{343 - 30} = 700 \times \frac{343}{313} \approx 767$ Hz.`,
            },
            {
              type: 'numeric',
              title: "Alejándose",
              prompt: "Una vez que ha pasado ¿qué frecuencia escuchas al alejarse a 30 m/s?",
              unit: 'Hz',
              answer: (700 * 343) / 373,
              tol: 1,
              wrong: [{ v: (700 * 343) / 313, tol: 1, why: "Esa es la frecuencia que se acerca. Alejándonos, sumamos la velocidad en el denominador." }],
              explain: r`$f' = 700 \times \frac{343}{343 + 30} = 700 \times \frac{343}{373} \approx 644$ Hz. A medida que pasa, el tono cae de aproximadamente 767 Hz a aproximadamente 644 Hz.`,
            },
            {
              type: 'mcq',
              title: "Barrera del sonido",
              prompt: "¿Qué sucede cuando un avión vuela más rápido que la velocidad del sonido?",
              choices: [
                { t: "Sus frentes de onda se acumulan en una onda de choque en forma de cono, que se escucha en el suelo como un estallido sónico.", ok: true },
                { t: "Se vuelve completamente silencioso", why: "Todavía emite sonido, pero su propio sonido no puede superarlo. Las olas se amontonan detrás de él formando un cono." },
                { t: "Su sonido te llega antes que el avión.", why: "El avión deja atrás su propio sonido, por lo que es al revés." },
              ],
              explain: r`El avión supera sus propias ondas sonoras, que se superponen a lo largo de un cono que se arrastra detrás de él. Cuando ese cono pasa sobre ti, escuchas un repentino **estruendo sónico**. Intenta la simulación nuevamente al 110-120%.`,
            },
            {
              type: 'explain',
              kicker: "Panorama general",
              title: "Corrimiento al rojo",
              body: r`El efecto Doppler también funciona con la luz. La luz de una fuente que se aleja se estira a longitudes de onda más largas y se desplaza hacia el extremo rojo del espectro: un **desplazamiento al rojo**.

En la década de 1920, los astrónomos descubrieron que la luz de las galaxias distantes está desplazada al rojo, y que las galaxias más lejanas están más desplazadas al rojo. Esa fue la primera evidencia de que el **universo se está expandiendo**.`,
            },
          ],
          recap: [
            "Una fuente en movimiento aprieta las ondas que tiene delante (frecuencia más alta) y estira las ondas detrás de ella (frecuencia más baja).",
            r`$f' = f\,v/(v \mp v_s)$ para una fuente que se acerca (-) o se aleja (+).`,
            "Más rápido que el sonido, los frentes de onda se acumulan formando un estallido sónico. Para la luz, el mismo efecto produce un corrimiento al rojo.",
          ],
        },
      ],
    },
    {
      title: "Energía, límites y acoplamiento",
      summary: "Modos de amortiguación, reflexión y normal.",
      lessons: [
        {
          id: 'damping',
          title: "Amortiguación",
          summary: "¿Por qué las oscilaciones desaparecen?",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Perdiendo energía",
              body: r`Los osciladores reales pierden energía debido a la fricción y la resistencia del aire. Con amortiguación proporcional a la velocidad, la amplitud decae **exponencialmente**:
$$x(t) = A_0\, e^{-t/\tau} \cos(\omega t)$$
Cada intervalo de tiempo igual elimina la misma **fracción** de la amplitud, al igual que la desintegración radiactiva.`,
            },
            {
              type: 'numeric',
              title: "Columpios que se desvanecen",
              prompt: r`La amplitud de un swing se reduce a la mitad cada 10 segundos. ¿Qué fracción de la amplitud original queda después de 30 segundos?`,
              answer: 0.125,
              wrong: [{ v: 0.25, why: "30 s son tres mitades, no dos." }, { v: 1 / 6, tol: 0.002, why: r`Reducir a la mitad tres veces da $\left(\frac12\right)^3$.` }],
              explain: r`Tres mitades: $\left(\frac12\right)^3 = \frac18$. Dado que la energía se expresa como amplitud al cuadrado, solo queda $\frac{1}{64}$ de la energía.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Sintoniza la suspensión",
              prompt: r`Un coche choca contra un bache y su carrocería se desplaza 1 unidad. Los resortes de suspensión tienen una frecuencia natural de 1 Hz. Ajusta la relación de amortiguación $\zeta$ de los amortiguadores para encontrar la configuración que devuelva el automóvil al nivel **lo más rápido posible sin sobrepasarse**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3, ymin: -1, ymax: 1.1, grid: 0.5, gridY: 0.5, height: 270, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: "tiempo(s)", ylabel: "desplazamiento" },
                params: { z: { min: 0.05, max: 3, step: 0.05, value: 0.2, label: r`amortiguación $\zeta$`, color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (t, p) => damped(p.z, t), color: 'violet', width: 3 }, { f: () => 0.02, color: 'muted', dash: true, width: 1 }, { f: () => -0.02, color: 'muted', dash: true, width: 1 }],
                readout: (p) => r`sobrepasa $${(100 * overshoot(p.z)).toFixed(1)}\%$, $\;$ se estabiliza dentro del 2% después de $${settleTime(p.z).toFixed(2)}$ s ${p.z < 1 ? "(subamortiguado)" : p.z > 1.0001 ? "(sobreamortiguado)" : "(críticamente amortiguado)"}`,
                goal: (p) => Math.abs(p.z - 1) < 1e-9,
                hint: "Muy poca amortiguación y el coche rebota; demasiado y retrocede lentamente. Encuentra el límite.",
                solution: { z: 1 },
              },
              explain: r`$\zeta = 1$ es **amortiguación crítica**: el retorno más rápido sin exceso. Debajo, el coche rebota más allá del nivel (subamortiguado); encima, los amortiguadores son tan rígidos que rezuma lentamente (sobreamortiguado). Los autos reales generalmente están configurados un poco por debajo del nivel crítico, alrededor de $\zeta \approx 0.2$-$0.4$ para mayor comodidad: un pequeño exceso es aceptable si la marcha se siente más suave.`,
            },
            {
              type: 'mcq',
              title: "Amortiguadores desgastados",
              prompt: r`Un automóvil con amortiguadores desgastados sigue rebotando después de cada golpe. En términos de amortiguación, ¿qué ha pasado?`,
              choices: [
                { t: "Está muy subamortiguado: muy poca amortiguación.", ok: true },
                { t: "Se ha sobreamortiguado", why: "Los sistemas sobreamortiguados nunca rebotan. Regresan lentamente sin oscilar." },
                { t: "Su frecuencia natural ha caído a cero.", why: "Los resortes todavía marcan la frecuencia. El ingrediente que falta es la amortiguación." },
              ],
              explain: r`Los resortes aún almacenan y liberan energía, pero los amortiguadores desgastados apenas la eliminan, por lo que el automóvil oscila varias veces. Los mecánicos prueban esto empujando hacia abajo en cada esquina: un auto sano rebota una vez y se asienta.`,
            },
            {
              type: 'numeric',
              title: "El factor calidad",
              prompt: r`El **factor de calidad** de un oscilador es $Q = 2\pi \times \frac{\text{energía almacenada}}{\text{energía perdida por ciclo}}$. Un péndulo pierde el 1% de su energía en cada oscilación. ¿Cuál es su $Q$? (Número entero más cercano).`,
              answer: Math.round(TAU / 0.01),
              tol: 1,
              wrong: [{ v: 100, why: r`No olvides el factor de $2\pi$.` }],
              explain: r`$Q = 2\pi \times 100 \approx 628$. Aproximadamente, $Q$ es el número de radianes de oscilación antes de que desaparezca la mayor parte de la energía. Un buen reloj de péndulo tiene $Q$ por miles; la suspensión de un automóvil, cercana a 1.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Relojes de cristal",
              prompt: r`El cristal de cuarzo de un reloj tiene un $Q$ de entre 10.000 y 100.000. ¿Por qué un $Q$ muy alto lo convierte en un excelente cronometrador?`,
              choices: [
                { t: "Suena a una frecuencia claramente definida y sólo necesita una pequeña recarga de energía en cada ciclo, por lo que las perturbaciones apenas lo afectan.", ok: true },
                { t: "Q alto significa que vibra más rápido", why: "Q mide qué tan lentamente se pierde la energía, no qué tan rápido vibra." },
                { t: "Un Q alto lo hace inmune a la temperatura", why: "La temperatura todavía importa un poco. La ventaja es la resonancia nítida y estable." },
              ],
              explain: r`Un oscilador alto $Q$ responde sólo dentro de una banda de frecuencias muy estrecha, por lo que "insiste" en su propia frecuencia. Los relojes de cuarzo utilizan un cristal de 32.768 Hz ($2^{15}$ Hz, conveniente para reducir a la mitad 15 veces hasta 1 tic por segundo), con una precisión de unos pocos segundos al mes.`,
            },
          ],
          recap: [
            "La amortiguación hace que la amplitud decaiga exponencialmente.",
            "La amortiguación crítica (ζ = 1) regresa más rápido sin sobrepasarse.",
            "El factor de calidad Q mide la lentitud con la que se pierde energía.",
          ],
        },
        {
          id: 'reflection',
          title: "Reflexión e impedancia",
          summary: "¿Qué pasa al final de la línea?",
          icon: 'left',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Golpear la pared",
              body: r`Envía un pulso a lo largo de una cuerda hacia un extremo en $x = 10$. Avanza el tiempo y prueba ambos tipos de extremos: **fijo** (atado a una pared) y **libre** (un anillo suelto en un poste).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10.5, ymin: -1.6, ymax: 1.6, grid: 1, gridY: 1, height: 220, axes: false,
                params: {
                  t: { min: 0, max: 14, step: 0.1, value: 0, label: "tiempo", color: 'blue', format: (v) => v.toFixed(1) },
                  e: { min: 0, max: 1, step: 1, value: 0, label: "fin", color: 'violet', format: (v) => (v ? "gratis" : "fijo") },
                },
                curves: [{ f: (x, p) => stringAt(x, p.t, p.e === 1), from: 0, to: 10, color: 'blue', width: 3.5 }],
                extra: ({ plot, p, s }) => [
                  s('line', { x1: plot.X(0), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--line-2)', 'stroke-width': 1 }),
                  p.e ? s('line', { x1: plot.X(10), x2: plot.X(10), y1: plot.Y(-1.5), y2: plot.Y(1.5), stroke: 'var(--ink-3)', 'stroke-width': 3 }) : s('rect', { x: plot.X(10), y: plot.Y(1.5), width: 14, height: plot.Y(-1.5) - plot.Y(1.5), class: 'fl-ink' }),
                  p.e ? s('circle', { cx: plot.X(10), cy: plot.Y(stringAt(10, p.t, true)), r: 7, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }) : null,
                ].filter(Boolean),
              },
              after: r`En un extremo **fijo**, el pulso vuelve **al revés**. En un extremo **libre**, vuelve **en posición vertical** y, mientras refleja, el extremo libre se mueve brevemente hasta el doble de la altura del pulso.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué al revés?",
              prompt: r`¿Por qué un pulso se refleja invertido desde un extremo fijo?`,
              choices: [
                { t: "La cuerda tira de la pared hacia arriba; Según la tercera ley de Newton, la pared tira de la cuerda hacia abajo, lanzando un pulso invertido.", ok: true },
                { t: "El pulso pierde energía en la pared.", why: "Un extremo fijo ideal refleja toda la energía. La inversión proviene de la fuerza que ejerce la pared." },
                { t: "Las ondas siempre se invierten cuando se reflejan.", why: "En un extremo libre, el reflejo está vertical." },
              ],
              explain: r`El extremo fijo no puede moverse, por lo que los pulsos entrantes y reflejados siempre deben cancelarse allí. Eso requiere que la reflexión se invierta. En un extremo libre, no hay fuerza que lo sujete, por lo que se sobrepasa y lanza un pulso vertical.`,
            },
            {
              type: 'explain',
              title: "Impedancia",
              body: r`La mayoría de los límites están en el medio: una cuerda liviana atada a otra pesada, el sonido que pasa del aire al agua, los ultrasonidos que ingresan al cuerpo. Lo que decide cuánto se refleja es la **impedancia** $Z$ de cada medio (para una cuerda, $Z = \sqrt{T\mu}$: tensión multiplicada por masa por longitud).

La amplitud reflejada, como fracción de la entrante, es
$$\frac{Z_1 - Z_2}{Z_1 + Z_2}$$
y la fracción de **energía** reflejada es su cuadrado. Las impedancias coincidentes ($Z_1 = Z_2$) significan que no hay reflexión alguna.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mitad y mitad",
              prompt: r`Una onda pasa de un medio con impedancia 1 a uno con impedancia $Z_2$. Encuentra el valor de $Z_2$ (mayor que 1) para el cual **exactamente la mitad** de la energía se refleja.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 10, ymin: 0, ymax: 1, grid: 1, gridY: 0.1, height: 260, axes: { xlabel: "relación de impedancia Z₂ / Z₁", ylabel: "fracción de energía", xAt: 1, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { r: { min: 1, max: 10, step: 0.01, value: 2, slider: false } },
                curves: [{ f: (r) => reflAmp(r) ** 2, color: 'coral', width: 3 }, { f: (r) => 1 - reflAmp(r) ** 2, color: 'teal', width: 3 }],
                points: [{ x: (p) => p.r, y: (p) => reflAmp(p.r) ** 2, drag: { x: 'r' }, color: 'coral' }],
                readout: (p) => r`$Z_2 = ${p.r.toFixed(2)}$: $${(100 * reflAmp(p.r) ** 2).toFixed(1)}\%$ reflejado (coral), $${(100 * (1 - reflAmp(p.r) ** 2)).toFixed(1)}\%$ transmitido (verde azulado)`,
                goal: (p) => Math.abs(reflAmp(p.r) ** 2 - 0.5) < 0.005,
                hint: "Encuentra dónde se cruzan las curvas de coral y verde azulado.",
                solution: { r: 5.83 },
              },
              explain: r`$\left(\frac{1 - Z_2}{1 + Z_2}\right)^2 = \frac12$ da $Z_2 = \frac{1 + 1/\sqrt2}{1 - 1/\sqrt2} = 3 + 2\sqrt2 \approx 5.83$. Incluso un gran desajuste transmite una buena parte de la energía, pero un gran desajuste refleja casi todo.`,
            },
            {
              type: 'numeric',
              title: "Por qué la ecografía necesita gel",
              prompt: r`La impedancia acústica de la piel y los tejidos es de aproximadamente 1,6 millones de unidades; la del aire es aproximadamente 400. Si se colocara una fina capa de aire entre la sonda y la piel, ¿qué porcentaje de la energía del ultrasonido se reflejaría? (1 decimal).`,
              unit: '%',
              answer: 100 * ((1.6e6 - 400) / (1.6e6 + 400)) ** 2,
              tol: 0.06,
              wrong: [{ v: 50, why: r`Calcula $\left(\frac{Z_1 - Z_2}{Z_1 + Z_2}\right)^2$ con estos valores tan diferentes.` }],
              explain: r`$\left(\frac{1{,}600{,}000 - 400}{1{,}600{,}400}\right)^2 \approx 0.999$: 99,9% rebota directamente. El gel reemplaza el aire con un material cuya impedancia es cercana a la de la piel, por lo que el sonido entra. La misma falta de coincidencia es la razón por la que apenas puedes escuchar a la gente hablando encima de ti cuando estás bajo el agua.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cuerda ligera, cuerda pesada.",
              prompt: r`Una cuerda liviana está atada a una cuerda 4 veces más pesada por metro, bajo la misma tensión, por lo que su impedancia es $\sqrt4 = 2$ veces mayor. ¿Qué porcentaje de la energía de un pulso se refleja en el nudo? (1 decimal).`,
              unit: '%',
              answer: 100 / 9,
              tol: 0.06,
              wrong: [{ v: 100 / 3, tol: 0.1, why: r`Esa es la fracción de amplitud, $\frac13$. La energía se expresa como amplitud al cuadrado.` }, { v: 36, tol: 0.1, why: r`La relación de impedancia es 2, no 4: $Z = \sqrt{T\mu}$.` }],
              explain: r`Relación de amplitud $\frac{1 - 2}{1 + 2} = -\frac13$ (invertida, ya que la segunda cuerda es más pesada, más parecida a una pared). Energía reflejada: $\frac19 \approx 11.1\%$; el otro 88,9% continúa en la cuerda pesada.`,
            },
          ],
          recap: [
            "Los extremos fijos reflejan ondas invertidas; los extremos libres los reflejan en posición vertical.",
            r`Fracción de amplitud reflejada $\frac{Z_1 - Z_2}{Z_1 + Z_2}$; la fracción de energía es su cuadrado.`,
            "La adaptación de impedancia (como el gel de ultrasonido) permite que las ondas atraviesen los límites.",
          ],
        },
        {
          id: 'coupled',
          title: "Osciladores acoplados",
          summary: "Energía que se intercambia de un lado a otro",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Dos péndulos y un resorte",
              body: r`Cuelga dos péndulos idénticos uno al lado del otro y conéctalos con un resorte débil. Empiece a balancearse y mantenga quieto al otro. Gradualmente, el primero se desacelera hasta detenerse mientras el segundo oscila completamente, luego la energía fluye nuevamente, una y otra vez.

En 1665, Christiaan Huygens notó que dos relojes de péndulo que colgaban de la misma viga terminaban oscilando al mismo tiempo: acoplados a través de las pequeñas vibraciones de la viga.`,
            },
            {
              type: 'explain',
              title: "Modos normales",
              body: r`El movimiento es simple en términos de dos **modos normales**, patrones en los que ambos péndulos oscilan a una sola frecuencia:
- **En fase**: ambos oscilan juntos, el resorte nunca se estira, por lo que la frecuencia es la misma que la de un péndulo solitario, $\omega_0$.
- **Fuera de fase**: oscilan en direcciones opuestas; el resorte agrega una fuerza de restauración, por lo que la frecuencia es mayor, $\omega_0\sqrt{1 + 2\kappa}$, donde $\kappa$ mide la fuerza del resorte.

Iniciar un péndulo solo es una combinación 50-50 de ambos modos. Las dos frecuencias entran y salen del ritmo, formando **latidos**: la energía se mueve de un péndulo al otro.`,
            },
            { /*anim2:waves*/
              type: 'explain',
              kicker: "Explora",
              title: "La entrega",
              body: r`Dos péndulos idénticos unidos por un resorte ($\kappa = 0.2$). El {blue:izquierdo} comienza a balancearse; el {coral:derecho} comienza en reposo. Las barras muestran cómo se comparte la energía.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.6, xmax: 2.6, ymin: -3.9, ymax: 0.3, grid: false, axes: false, maxWidth: 380,
                animate: { param: 't', speed: 1, max: 2 * Math.PI / ((CP_W2 - CP_W1) / 2), autoplay: true },
                extra: ({ plot, p, s }) => {
                  const [a1, a2] = cpAngles(p.t), L = 2.6, amp = 0.35, els = [];
                  els.push(s('line', { x1: plot.X(-2), x2: plot.X(2), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-2)', 'stroke-width': 4 }));
                  const bob = (x0, a) => [x0 + L * Math.sin(amp * a), -L * Math.cos(amp * a)];
                  const b1 = bob(-0.9, a1), b2 = bob(0.9, a2);
                  // the spring joins the two rods 60% of the way down
                  const s1 = [-0.9 + 0.6 * (b1[0] + 0.9), 0.6 * b1[1]], s2 = [0.9 + 0.6 * (b2[0] - 0.9), 0.6 * b2[1]], zig = [];
                  for (let i = 0; i <= 12; i++) { const f = i / 12, x = s1[0] + (s2[0] - s1[0]) * f, y = s1[1] + (s2[1] - s1[1]) * f + (i % 12 && i % 2 ? 0.07 : i % 12 ? -0.07 : 0); zig.push(`${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`); }
                  els.push(s('path', { d: zig.join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.8 }));
                  for (const [x0, b, col] of [[-0.9, b1, 'blue'], [0.9, b2, 'coral']]) {
                    els.push(s('line', { x1: plot.X(x0), y1: plot.Y(0), x2: plot.X(b[0]), y2: plot.Y(b[1]), stroke: 'var(--ink-2)', 'stroke-width': 2 }));
                    els.push(s('circle', { cx: plot.X(b[0]), cy: plot.Y(b[1]), r: 11, class: `fl-${col}` }));
                  }
                  // energy shares: cos² and sin² of half the difference of the mode frequencies
                  const e1 = Math.cos(((CP_W2 - CP_W1) / 2) * p.t) ** 2, bw = plot.X(1.6) - plot.X(0);
                  for (const [y, e, col] of [[-3.35, e1, 'blue'], [-3.7, 1 - e1, 'coral']]) {
                    els.push(s('rect', { x: plot.X(-0.8), y: plot.Y(y + 0.1), width: bw, height: plot.Y(0) - plot.Y(0.2), rx: 3, class: 'fl-surface', stroke: 'var(--line-2)' }));
                    els.push(s('rect', { x: plot.X(-0.8), y: plot.Y(y + 0.1), width: bw * e, height: plot.Y(0) - plot.Y(0.2), rx: 3, class: `fl-${col}`, opacity: 0.8 }));
                  }
                  return els;
                },
                readout: (p) => { const e1 = Math.cos(((CP_W2 - CP_W1) / 2) * p.t) ** 2; return `${fix(p.t, 1)} s · energía: {blue:izquierda ${fix(100 * e1, 0)}%} · {coral:derecha ${fix(100 * (1 - e1), 0)}%}`; },
              },
              after: r`La energía drena completamente de un péndulo al otro y viceversa. Ninguno de los péndulo oscila por sí solo a una sola frecuencia, pero cada uno es una suma de los dos modos normales, en fase (1 Hz) y desfasado (aquí 1,18 Hz). Los modos se desvían lentamente y la oscilación se mueve hacia el péndulo que refuerzan actualmente: un ritmo. Con estos números, el traspaso completo tarda $\frac{1}{2 \times 0.18}$, unos 2,7 segundos; un resorte más débil lo haría más lento.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un traspaso de cinco segundos",
              prompt: r`El péndulo 1 (azul) comienza a oscilar a 1 Hz; el péndulo 2 (coral) comienza en reposo. Ajusta el acoplamiento $\kappa$ hasta que la energía atraviese completamente el péndulo 2 en **5 segundos**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: -2.4, ymax: 2.4, grid: 1, gridY: 1.2, height: 270, axes: false,
                params: { k: { min: 0.02, max: 0.3, step: 0.005, value: 0.05, label: r`acoplamiento $\kappa$`, color: 'violet', format: (v) => v.toFixed(3) } },
                curves: [
                  { f: (t, p) => 1.2 + 0.5 * (Math.cos(W0 * t) + Math.cos(w2(p.k) * t)) * 0.95, color: 'blue', width: 2 },
                  { f: (t, p) => -1.2 + 0.5 * (Math.cos(W0 * t) - Math.cos(w2(p.k) * t)) * 0.95, color: 'coral', width: 2 },
                ],
                extra: ({ plot, p, s }) => {
                  const T = transferTime(p.k), els = [];
                  for (let x = T; x < 12; x += 2 * T) els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(-2.3), y2: plot.Y(2.3), stroke: 'var(--violet)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
                  for (let k = 1; k <= 12; k++) els.push(s('text', { x: plot.X(k), y: plot.Y(-2.35) + 2, 'text-anchor': 'middle', class: 'tick', text: `${k}` }));
                  return els;
                },
                readout: (p) => r`frecuencias de modo 1 Hz y $${(w2(p.k) / W0).toFixed(3)}$ Hz: traspaso completo después de $${transferTime(p.k).toFixed(2)}$ s (líneas discontinuas)`,
                goal: (p) => Math.abs(transferTime(p.k) - 5) < 0.15,
                hint: r`El tiempo de transferencia es de medio latido: $\frac{1}{2(f_2 - f_1)}$. Necesitas $f_2 = 1.1$ Hz.`,
                solution: { k: 0.105 },
              },
              explain: r`Una transferencia completa requiere medio latido, $\frac{1}{2(f_2 - f_1)}$. Durante 5 s necesitas $f_2 - f_1 = 0.1$ Hz, entonces $\sqrt{1 + 2\kappa} = 1.1$ y $\kappa = 0.105$. Un acoplamiento más débil significa traspasos más lentos, pero la energía aún se transfiere por completo.`,
            },
            {
              type: 'numeric',
              title: "Frecuencias cercanas",
              prompt: r`Dos péndulos acoplados tienen frecuencias de modo normal de 1,00 Hz y 1,05 Hz. ¿Cuánto tiempo tarda la energía en pasar completamente de un péndulo al otro?`,
              unit: 's',
              answer: 10,
              wrong: [{ v: 20, why: "Ese es el período completo: ida y vuelta. Una entrega ocupa la mitad." }, { v: 0.05, why: "Esa es la diferencia de frecuencia. Tiempo de entrega = 1 ÷ (2 × 0,05)." }],
              explain: r`$\frac{1}{2 \times 0.05} = 10$ s. Cuanto menor sea la diferencia de frecuencia, más lento será el intercambio.`,
            },
            {
              type: 'mcq',
              title: "Modos en todas partes",
              prompt: r`¿Dónde más importan los modos normales de osciladores acoplados?`,
              choices: [
                { t: "Todo esto: moléculas que vibran, edificios altos que se balancean y el sonido de instrumentos musicales.", ok: true },
                { t: "Solo péndulos", why: "Cualquier sistema de partes oscilantes conectadas tiene modos normales." },
                { t: "Solo circuitos electricos", why: "Los circuitos acoplados también tienen modos normales, pero también los tienen las moléculas, los edificios y los instrumentos." },
              ],
              explain: r`Una molécula de CO₂ tiene modos de estiramiento simétrico y asimétrico, y la asimétrica absorbe luz infrarroja, razón por la cual el CO₂ es un gas de efecto invernadero. Los rascacielos tienen modos de balanceo que los ingenieros controlan con amortiguadores de masa sintonizados. Los modos del cuerpo de un violín le dan su tono.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Balanceándose juntos",
              prompt: r`Un solo péndulo tiene un período de 2 s. Está acoplado mediante un resorte a un péndulo idéntico. En el modo normal **en fase**, ¿cuál es el período?`,
              unit: 's',
              answer: 2,
              wrong: [{ v: 1, why: "En el modo en fase, el resorte nunca se estira, por lo que no tiene ningún efecto." }, { v: 1.8, tol: 0.15, why: "Ese sería el modo desfasado, que es más rápido. En fase, el manantial permanece en su longitud natural." }],
              explain: r`Moviéndose al paso, los dos péndulos mantienen el resorte en su longitud natural, de modo que no ejerce fuerza: cada uno oscila exactamente como si estuviera solo, con un período de 2 s. Sólo el modo desfasado siente el resorte.`,
            },
          ],
          recap: [
            "Los osciladores acoplados comparten energía de un lado a otro.",
            "Su movimiento es una mezcla de modos normales, cada uno con su propia frecuencia.",
            "La energía se transfiere en medio período de latido: 1/(2Δf).",
          ],
        },
      ],
    },
  ],
};
