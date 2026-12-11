import { fix } from '../lib/svg.js';

const r = String.raw;
const G = 9.8;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f1 = (v) => fix(v, 1);
const f2 = (v) => fix(v, 2);
const vec = (plot, arrow, x0, y0, x1, y1, color, w = 4) => arrow(plot.X(x0), plot.Y(y0), plot.X(x1), plot.Y(y1), { color: `var(--${color})`, width: w, head: 13 });

// ball on a string: remembers when the string was cut
let release = null;
const whirl = {
  kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -4.6, ymax: 4.6, grid: 1, axes: false, maxWidth: 560,
  animate: { param: 't', speed: 1, autoplay: true },
  params: {
    t: { min: 0, max: 1e9, step: 0.001, value: 0, slider: false },
    r: { min: 1.5, max: 4, step: 0.5, value: 3, label: "radio", color: 'teal', format: (v) => `${f1(v)} m` },
    v: { min: 1, max: 6, step: 0.5, value: 3, label: "velocidad", color: 'blue', format: (v) => `${f1(v)} m/s` },
    cut: { min: 0, max: 1, step: 1, value: 0, label: "cuerda", color: 'coral', format: (v) => (v ? "corte!" : "adjunto") },
  },
  extra: ({ plot, p, s, arrow }) => {
    const pos = (t) => {
      const a = (p.v * t) / p.r;
      return [p.r * Math.cos(a), p.r * Math.sin(a), -Math.sin(a), Math.cos(a)];
    };
    if (!p.cut) release = null;
    else if (release == null || p.t < release) release = p.t;
    const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(p.r) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 6' })];
    els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-ink' }));
    if (release == null) {
      const [x, y, tx, ty] = pos(p.t);
      const a = (p.v * p.v) / p.r;
      els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(y), stroke: 'var(--ink)', 'stroke-width': 2 }));
      els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 11, class: 'fl-ink', stroke: 'var(--card)', 'stroke-width': 3 }));
      els.push(vec(plot, arrow, x, y, x + 0.6 * p.v * tx, y + 0.6 * p.v * ty, 'blue'));
      const la = Math.min(0.4 * a, p.r * 0.85);
      els.push(vec(plot, arrow, x, y, x - (la * x) / p.r, y - (la * y) / p.r, 'coral'));
    } else {
      const [x0, y0, tx, ty] = pos(release);
      const d = p.v * (p.t - release);
      const x = x0 + d * tx, y = y0 + d * ty;
      els.push(s('line', { x1: plot.X(x0), y1: plot.Y(y0), x2: plot.X(x), y2: plot.Y(y), stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-dasharray': '4 6' }));
      els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 11, class: 'fl-ink', stroke: 'var(--card)', 'stroke-width': 3 }));
      els.push(vec(plot, arrow, x, y, x + 0.6 * p.v * tx, y + 0.6 * p.v * ty, 'blue'));
    }
    return els;
  },
  readout: (p) => (p.cut ? r`Corte de cuerda: no más fuerza hacia adentro, por lo que la pelota sale volando en **línea recta**.` : r`$\blue{v = ${f1(p.v)}}$ m/s, $\;\coral{a = \dfrac{v^2}{r} = ${f2((p.v * p.v) / p.r)}}$ m/s² hacia el centro`),
};

// loop-the-loop: car inside a vertical loop of radius R
const RL = 10;
const loop = {
  kind: 'graph', equal: true, xmin: -15, xmax: 15, ymin: -2, ymax: 23, grid: false, axes: false, maxWidth: 520,
  params: {
    vb: { min: 10, max: 30, step: 0.5, value: 18, label: "velocidad en la parte inferior", color: 'blue', format: (v) => `${f1(v)} m/s` },
    phi: { min: 0, max: 360, step: 5, value: 0, label: "posición", color: 'violet', format: (v) => `${v}°` },
  },
  extra: ({ plot, p, s, arrow }) => {
    const cy = RL;
    const els = [s('circle', { cx: plot.X(0), cy: plot.Y(cy), r: plot.X(RL) - plot.X(0), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 6 })];
    els.push(s('line', { x1: plot.X(-15), x2: plot.X(15), y1: plot.Y(0) + 3, y2: plot.Y(0) + 3, stroke: 'var(--ink)', 'stroke-width': 6 }));
    const a = (p.phi * Math.PI) / 180;
    // angle measured from the bottom, counterclockwise
    const x = RL * Math.sin(a), y = cy - RL * Math.cos(a);
    const v2 = p.vb * p.vb - 2 * G * y;
    const N = v2 < 0 ? -1 : v2 / RL + G * Math.cos(a);
    const fell = loopFails(p.vb, p.phi);
    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 12, class: fell ? 'fl-coral' : 'fl-ink', stroke: 'var(--card)', 'stroke-width': 3 }));
    if (!fell) {
      const L = Math.min(9, 0.45 * N);
      if (L > 0.3) els.push(vec(plot, arrow, x, y, x - (L * x) / RL, y + (L * (cy - y)) / RL, 'teal'));
      els.push(vec(plot, arrow, x, y, x, y - 0.45 * G, 'coral'));
    }
    return els;
  },
  readout: (p) => {
    if (loopFails(p.vb, p.phi)) return r`¡El coche **pierde contacto** con la pista antes de llegar aquí y cae!`;
    const a = (p.phi * Math.PI) / 180;
    const h = RL * (1 - Math.cos(a));
    const v2 = p.vb * p.vb - 2 * G * h;
    const N = v2 / RL + G * Math.cos(a);
    return r`velocidad aquí: $${f1(Math.sqrt(v2))}$ m/s, $\;$ $\teal{\text{fuerza normal}} = ${f2(N / G)}\times$ peso $\;$ ($\coral{\text{gravedad}}$ es 1×)`;
  },
  goal: (p) => !loopFails(p.vb, 180),
  hint: r`En la cima, la gravedad por sí sola no debe ser mayor que la fuerza hacia adentro necesaria: $v_{\text{parte superior}}^2 \geq gR$.`,
  solution: { vb: 22.5 },
};
// does the car lose contact somewhere between the bottom and angle phi?
function loopFails(vb, phi) {
  for (let d = 0; d <= Math.min(phi, 360); d += 1) {
    const a = (d * Math.PI) / 180;
    const v2 = vb * vb - 2 * G * RL * (1 - Math.cos(a));
    if (v2 < 0 || v2 / RL + G * Math.cos(a) < -1e-9) return true;
  }
  return false;
}

// centrifuge: g-force at radius r (m) for rpm
const gForce = (rpm, rad) => ((rpm * 2 * Math.PI / 60) ** 2 * rad) / G;
// conical pendulum (string 1 m): angle from vertical for period T
const conicalAngle = (T) => { const c = (G * T * T) / (4 * Math.PI * Math.PI * 1); return c >= 1 ? 0 : Math.acos(c) * 180 / Math.PI; };

export default {
  id: 'circular',
  subject: 'physics',
  title: "Movimiento circular",
  level: "Intermedio",
  cover: 'circular',
  tagline: "Fuerza centrípeta, curvas peraltadas, bucles, gravedad artificial, centrífugas y atracciones de feria.",
  description: r`¿Por qué te tambaleas de lado en una curva cerrada? ¿Qué mantiene una montaña rusa en la pista al revés? ¿Cómo podría una estación espacial giratoria crear gravedad? Descubra la aceleración interna detrás de todo movimiento circular y las fuerzas cotidianas que la generan, desde las centrífugas hasta las sillas oscilantes.`,
  prereq: "Fuerzas y leyes de Newton",
  chapters: [
    {
      title: "Dando vueltas",
      summary: "Aceleración hacia el centro.",
      lessons: [
        {
          id: 'uniform',
          title: "Moviéndose en círculos",
          summary: "Velocidad constante, velocidad cambiante.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿En qué dirección está la aceleración?",
              body: r`La flecha $\blue{\text{azul}}$ es la velocidad, siempre **tangente** al círculo. La flecha $\coral{\text{corales}}$ es la aceleración. Cambia la velocidad y el radio, luego intenta cortar la cuerda.`,
              widget: whirl,
              after: r`La aceleración apunta directamente al **centro**: se llama aceleración **centrípeta** ("búsqueda del centro"). Cuando se corta la cuerda, ya nada tira de la pelota hacia adentro, por lo que, según la primera ley de Newton, continúa en **línea recta** a lo largo de la tangente.`,
            },
            {
              type: 'mcq',
              title: "¿Se está acelerando?",
              prompt: r`Una pelota gira sobre una cuerda a una **velocidad constante**. ¿Se está acelerando?`,
              choices: [
                { t: "Sí: su dirección sigue cambiando", ok: true },
                { t: "No: su velocidad es constante", why: "La aceleración es cualquier cambio en la velocidad y la velocidad incluye la dirección." },
                { t: "Sólo cuando se acelera", why: "Cambiar de dirección también es un cambio de velocidad, por lo que cuenta como aceleración." },
              ],
              explain: r`La velocidad es un vector: tiene un tamaño (velocidad) **y** una dirección. Al girar en círculo, la dirección cambia constantemente, por lo que la velocidad cambia, por lo que la pelota **está** acelerando, incluso a velocidad constante.`,
            },
            {
              type: 'mcq',
              title: "Liberado",
              prompt: r`Un lanzador de martillo gira y suelta cuando el martillo se mueve hacia el norte. ¿Hacia dónde vuela el martillo?`,
              choices: [
                { t: "Hacia el norte, en línea recta (luego cae)", ok: true },
                { t: "Hacia afuera desde el centro del giro.", why: "No hay fuerza hacia afuera sobre el martillo. Mantiene la velocidad que tenía en el momento de la liberación: hacia el norte." },
                { t: "Por un camino curvo, continuando el círculo.", why: "Sin la atracción hacia adentro, nada se curva hacia los lados." },
              ],
              explain: r`En el momento del lanzamiento, el martillo mantiene su velocidad: hacia el norte, tangente al círculo. Los lanzadores calculan su lanzamiento de modo que esta tangente apunte hacia el campo.`,
            },
            {
              type: 'explain',
              title: "¿Qué tan grande es la aceleración?",
              body: r`Para un objeto que se mueve con velocidad $v$ alrededor de un círculo de radio $r$:
$$a = \frac{v^2}{r}$$
dirigido hacia el centro. Ir más rápido lo aumenta mucho (depende de $v^2$), y los giros más cerrados ($r$ más pequeño) también lo aumentan. Según la segunda ley de Newton, algo debe proporcionar una fuerza hacia adentro:
$$F = \frac{mv^2}{r}$$`,
            },
            {
              type: 'numeric',
              title: "El lanzamiento de martillo",
              prompt: r`Justo antes de soltarlo, el martillo de un lanzador de martillo se mueve a 25 m/s alrededor de un círculo de 2 m de radio. ¿Cuál es su aceleración centrípeta, en m/s²?`,
              unit: 'm/s²',
              answer: 312.5,
              tol: 0.5,
              wrong: [{ v: 12.5, why: r`Cuadrar la velocidad: $a = \frac{v^2}{r} = \frac{25^2}{2}$.` }],
              explain: r`$a = \frac{v^2}{r} = \frac{625}{2} = 312.5$ m/s², aproximadamente 32 veces $g$. El lanzador se inclina hacia atrás para que su peso ayude a proporcionar la enorme tracción hacia adentro del cable.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una rotonda",
              prompt: r`Un automóvil recorre una rotonda de 20 m de radio a 10 m/s. ¿Cuál es su aceleración centrípeta?`,
              unit: 'm/s²',
              answer: 5,
              wrong: [{ v: 0.5, why: r`$a = v^2 / r$: primero eleva al cuadrado la velocidad. $100 / 20$.` }, { v: 2000, why: r`Dividir por $r$: $\frac{10^2}{20}$.` }, { v: 200, why: r`Ese es $v \times r$. Utilice $v^2 / r$.` }],
              explain: r`$a = \dfrac{v^2}{r} = \dfrac{10^2}{20} = 5$ m/s², aproximadamente la mitad de $g$.`,
            },
          ],
          recap: [
            "Moverse en círculo significa acelerar, incluso a velocidad constante.",
            r`La aceleración centrípeta apunta al centro: $a = v^2/r$.`,
            "Elimina la fuerza hacia adentro y el objeto se mueve a lo largo de la tangente.",
          ],
        },
        {
          id: 'periods',
          title: "Períodos y velocidad angular",
          summary: "Revoluciones por segundo",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Describiendo un giro",
              body: r`El **período** $T$ es el tiempo de un turno completo. En ese tiempo, el objeto recorre la circunferencia $2\pi r$, por lo que
$$v = \frac{2\pi r}{T}$$
La **velocidad angular** $\omega$ (omega) es la rapidez con la que cambia el ángulo, en radianes por segundo: $\omega = \dfrac{2\pi}{T}$, por lo que $v = \omega r$ y
$$a = \frac{v^2}{r} = \omega^2 r$$`,
            },
            {
              type: 'numeric',
              title: "Un tiovivo",
              prompt: r`Un niño está sentado a 2 m del centro de un tiovivo que gira una vez cada 4 s. ¿Cuál es la velocidad del niño? (2 decimales.)`,
              unit: 'm/s',
              answer: Math.PI,
              tol: 0.01,
              wrong: [{ v: 0.5, why: r`Ese es $2/4$. En un período el niño recorre toda la circunferencia, $2\pi r$.` }, { v: 1.57, tol: 0.01, why: r`La circunferencia es $2\pi r = 4\pi$ m, no $\pi r$.` }],
              explain: r`$v = \dfrac{2\pi r}{T} = \dfrac{2\pi \times 2}{4} = \pi \approx 3.14$ m/s.`,
            },
            {
              type: 'mcq',
              title: "Carril exterior",
              prompt: r`Dos niños viajan en el mismo tiovivo, uno a 1 m del centro y otro a 3 m. ¿Cómo se comparan sus aceleraciones?`,
              cols: 2,
              choices: [
                { t: "El niño exterior es 3 veces más grande.", ok: true },
                { t: "lo mismo", why: r`Comparten el mismo $\omega$, pero $a = \omega^2 r$ crece con $r$.` },
                { t: "El niño exterior es 9 veces más grande.", why: r`Sería 9× si la **velocidad** se triplicara en el mismo radio. Aquí $\omega$ es el mismo, por lo que $a = \omega^2 r$ es 3×.` },
                { t: "El niño interior es más grande.", why: r`Un círculo más cerrado a la **misma velocidad** significaría más aceleración, pero aquí el niño exterior se mueve más rápido.` },
              ],
              explain: r`Ambos giran con la misma velocidad angular $\omega$. Con $a = \omega^2 r$, triplicar $r$ triplica la aceleración. (El niño exterior también se mueve 3 veces más rápido). Por eso, el exterior de un tiovivo es el lugar más aterrador para agarrarse.`,
            },
            {
              type: 'numeric',
              title: "Un disco giratorio",
              prompt: r`Un LP de vinilo gira a $33\tfrac13$ revoluciones por minuto. ¿Cuál es su velocidad angular en radianes por segundo? (2 decimales.)`,
              unit: 'rad/s',
              answer: 33.3333 * 2 * Math.PI / 60,
              tol: 0.01,
              wrong: [{ v: 200, tol: 1, why: r`Convierte minutos a segundos y revoluciones a radianes: × 2π ÷ 60.` }],
              explain: r`$33\tfrac13 \times \frac{2\pi}{60} \approx 3.49$ rad/s. El borde exterior (15 cm hacia afuera) se mueve a aproximadamente 0,52 m/s, los surcos internos son mucho más lentos, por lo que la música cerca del centro se comprime en menos surcos y pierde calidad.`,
            },
            {
              type: 'interactive',
              title: "Mismo giro, diferentes velocidades",
              body: r`Dos niños viajan en un tiovivo, uno a 1,5 m del centro y otro en el borde, a 4 m de distancia. Ambos dan una vuelta por período $T$, por lo que ambos tienen la misma velocidad angular, pero el niño exterior cubre más terreno. Establezca el período para que el niño **exterior** se mueva a **2 m/s**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5.5, xmax: 5.5, ymin: -5, ymax: 5, grid: false, axes: false, maxWidth: 380,
                params: { T: { min: 4, max: 30, step: 0.01, value: 8, label: "período", color: 'coral', format: (v) => `${v.toFixed(2)} s` } },
                extra: ({ plot, p, s, arrow }) => { const w = (2 * Math.PI) / p.T, k = 1.2, out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(4) - plot.X(0), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2 }), s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(4), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4' })]; for (const [r, c] of [[1.5, 'teal'], [4, 'violet']]) out.push(arrow(plot.X(r), plot.Y(0), plot.X(r), plot.Y(k * w * r), { color: `var(--${c})`, width: 3 }), s('circle', { cx: plot.X(r), cy: plot.Y(0), r: 9, class: `fl-${c}` })); return out; },
                readout: (p) => { const w = (2 * Math.PI) / p.T; return `ω = ${w.toFixed(3)} rad/s · interior ${(w * 1.5).toFixed(2)} m/s · exterior **${(w * 4).toFixed(2)} m/s**`; },
                goal: (p) => Math.abs((2 * Math.PI * 4) / p.T - 2) < 0.01,
                hint: "v = 2πr / T, entonces T = 2π × 4 / 2.",
                solution: { T: 12.57 },
              },
              explain: r`$T = \frac{2\pi \times 4}{2} \approx 12.6$ s, una velocidad angular de $0.5$ rad/s. Entonces el niño interior se mueve a sólo $0.75$ m/s. La velocidad es $v = \omega r$: la misma $\omega$, por lo que la velocidad crece en proporción a la distancia desde el centro.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tierra giratoria",
              prompt: r`La Tierra gira una vez al día ($T = 86{,}400$ s) y su radio es de 6.400 km. ¿Cuál es la aceleración centrípeta de una persona en el ecuador? (3 cifras significativas.)`,
              unit: 'm/s²',
              answer: 0.0338,
              tol: 0.0004,
              wrong: [{ v: 465, tol: 3, why: r`Esa es la **velocidad**, unos 465 m/s. La aceleración es $v^2/r$.` }, { v: 9.8, why: "Eso es gravedad. La aceleración del giro de la Tierra es mucho menor." }],
              explain: r`$v = \dfrac{2\pi \times 6.4 \times 10^6}{86{,}400} \approx 465$ m/s, entonces $a = \dfrac{465^2}{6.4 \times 10^6} \approx 0.034$ m/s², aproximadamente el 0,3% de $g$. Entonces pesas un poco menos en el ecuador que en los polos.`,
            },
          ],
          recap: [
            r`$v = 2\pi r / T$ y $\omega = 2\pi / T$, entonces $v = \omega r$.`,
            r`$a = v^2/r = \omega^2 r$.`,
            "En un objeto que gira, los puntos más alejados se mueven más rápido y aceleran más.",
          ],
        },
      ],
    },
    {
      title: "Fuerzas en círculos",
      summary: "¿Qué significa el tirón?",
      lessons: [
        {
          id: 'curves',
          title: "Tomando esquinas",
          summary: "Fricción y curvas peraltadas",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "No es una nueva fuerza",
              body: r`La "fuerza centrípeta" no es un tipo nuevo de fuerza. Es un **trabajo** que tiene que hacer alguna fuerza real:

- Una pelota atada a una cuerda: la **tensión** la tira hacia adentro.
- La Luna orbitando la Tierra: **gravedad**.
- Un coche en una curva plana: **fricción** entre los neumáticos y la carretera.

Si esa fuerza no puede proporcionar $\dfrac{mv^2}{r}$, el objeto no puede seguir el círculo.`,
            },
            {
              type: 'numeric',
              title: "Velocidad máxima en curvas",
              prompt: r`En una carretera plana, la fricción puede proporcionar como máximo $\mu mg$, donde $\mu = 0.8$ para asfalto seco. Con $\mu m g = \dfrac{mv^2}{r}$, ¿cuál es la velocidad máxima a la que un automóvil puede tomar una curva de 50 m de radio? (Utilice $g = 9.8$ m/s².)`,
              unit: 'm/s',
              answer: Math.sqrt(0.8 * 9.8 * 50),
              tol: 0.15,
              wrong: [{ v: 392, why: r`Ese es $v^2$. Saca la raíz cuadrada.` }, { v: 22.1, tol: 0.15, why: r`No olvides $\mu$: $v = \sqrt{\mu g r} = \sqrt{0.8 \times 9.8 \times 50}$.` }],
              explain: r`La masa se cancela: $v = \sqrt{\mu g r} = \sqrt{0.8 \times 9.8 \times 50} = \sqrt{392} \approx 19.8$ m/s (unos 71 km/h). En hielo, $\mu$ podría ser 0,1 y la velocidad segura cae a unos 7 m/s.`,
            },
            {
              type: 'mcq',
              title: "Coches mas pesados",
              prompt: r`Un camión pesado y un automóvil liviano toman la misma curva plana. Haciendo caso omiso de otros efectos, ¿cuál tiene la velocidad máxima segura más alta?`,
              cols: 3,
              choices: [
                { t: "son lo mismo", ok: true },
                { t: "el camion", why: r`Más peso significa más fricción, pero también necesita más fuerza hacia adentro. La masa se cancela.` },
                { t: "el auto", why: r`El automóvil necesita menos fuerza hacia adentro, pero también sufre menos fricción. La masa se cancela.` },
              ],
              explain: r`La fricción $\mu mg$ y la fuerza requerida $\dfrac{mv^2}{r}$ crecen en proporción a $m$, por lo que $v_{\max} = \sqrt{\mu g r}$ no depende de la masa. (Los camiones reales son peores en las curvas por otras razones, como un centro de masa alto que los hace volcar).`,
            },
            {
              type: 'explain',
              title: "Curvas peraltadas",
              body: r`Los circuitos de carreras y las rampas de autopistas están **peraltadas**: inclinadas hacia adentro. Luego, la fuerza normal del camino se inclina hacia el centro y realiza algunos giros, sin depender de la fricción. Sin fricción alguna, el ángulo de inclinación ideal satisface
$$\tan\theta = \frac{v^2}{rg}$$`,
            },
            {
              type: 'interactive',
              title: "Lluvia en la curva",
              body: r`En una curva de 50 m de radio, la fricción necesaria es $\mu = \frac{v^2}{gr}$. El asfalto mojado sólo ofrece sobre $\mu = 0.4$. Encuentra la velocidad segura **más rápida** en mojado.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 120, ymin: 0, ymax: 1.2, grid: false, height: 260, axes: { xlabel: "velocidad (km/h)", ylabel: "fricción necesaria μ", xticks: 20, yticks: 0.2 },
                params: { v: { min: 10, max: 120, step: 0.5, value: 80, label: "velocidad", color: 'coral', format: (v) => `${v.toFixed(1)} kilómetros por hora` } },
                curves: [{ f: (x) => (x / 3.6) ** 2 / (9.8 * 50), color: 'violet', width: 3 }, { f: () => 0.8, color: 'teal', dash: true }, { f: () => 0.4, color: 'blue', dash: true }, { f: () => 0.1, color: 'muted', dash: true }],
                points: [{ x: (p) => p.v, y: (p) => (p.v / 3.6) ** 2 / (9.8 * 50), color: 'coral' }],
                readout: (p) => { const mu = (p.v / 3.6) ** 2 / (9.8 * 50); return `necesidades μ = **${mu.toFixed(3)}** · seco 0.8 ${mu <= 0.8 ? '✓' : '✗'} · húmedo 0.4 ${mu <= 0.4 ? '✓' : '✗'} · hielo 0.1 ${mu <= 0.1 ? '✓' : '✗'}`; },
                goal: (p) => Math.abs((p.v / 3.6) ** 2 / (9.8 * 50) - 0.4) < 0.008,
                hint: "v = √(μgr) = √(0,4 × 9,8 × 50) m/s; multiplicar por 3,6 para km/h.",
                solution: { v: 50.5 },
              },
              explain: r`$v = \sqrt{0.4 \times 9.8 \times 50} = 14$ m/s, unos **50 km/h**, frente a los 71 km/h en seco. Debido a que el $\mu$ necesario crece con el $v^2$, reducir a la mitad el agarre solo reduce la velocidad segura en un factor $\sqrt2$. Sobre hielo ($\mu \approx 0.1$) la velocidad desciende a 25 km/h.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Diseñar un banco",
              prompt: r`Una pista tiene un radio de 100 m. ¿En qué ángulo de inclinación pueden soportarlo los automóviles a 30 m/s sin **no** necesitar fricción? (Utilice $g = 9.8$ m/s².)`,
              unit: '°',
              answer: (Math.atan(900 / 980) * 180) / Math.PI,
              tol: 0.3,
              wrong: [{ v: 0.92, tol: 0.02, why: r`Ese es $\tan\theta$. Ahora busque $\theta$: $\tan^{-1}(0.918)$.` }, { v: 1.7, tol: 0.2, why: r`$\tan\theta = \frac{v^2}{rg}$: eleva al cuadrado la velocidad. $\frac{900}{980}$.` }],
              explain: r`$\tan\theta = \dfrac{30^2}{100 \times 9.8} = \dfrac{900}{980} \approx 0.918$, entonces $\theta \approx 42.6°$. Los velódromos para ciclismo en pista tienen una pendiente de hasta 45° en las curvas.`,
            },
          ],
          recap: [
            "La fuerza centrípeta es un papel que desempeñan la tensión, la gravedad, la fricción o una fuerza normal.",
            r`Curva plana: $v_{\max} = \sqrt{\mu g r}$, independiente de la masa.`,
            r`Curva peraltada sin fricción: $\tan\theta = v^2/(rg)$.`,
          ],
        },
        {
          id: 'loops',
          title: "Bucles y fuerzas g",
          summary: "Al revés sin caer",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "En la parte superior e inferior",
              body: r`En un circuito vertical, dos fuerzas actúan sobre un ciclista: la gravedad $mg$ (siempre hacia abajo) y la fuerza normal de la pista $N$ (empujando hacia el centro).

- **En la parte inferior**, el centro está arriba: $N - mg = \dfrac{mv^2}{r}$, por lo tanto $N = m\left(g + \dfrac{v^2}{r}\right)$. Te sientes **más pesado**.
- **En la parte superior**, el centro está debajo: $N + mg = \dfrac{mv^2}{r}$, por lo tanto $N = m\left(\dfrac{v^2}{r} - g\right)$. Te sientes **más ligero**.

La fuerza normal es lo que sientes como tu peso.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hazlo alrededor del bucle",
              prompt: r`Un automóvil sin fricción entra en un circuito de 10 m de radio. Encuentra una velocidad en la parte inferior que sea suficiente para rodear la **parte superior** sin caerte. Utilice el control deslizante de posición para observar las fuerzas en todos los sentidos.`,
              widget: loop,
              explain: r`En la parte superior, la pista debe empujar hacia abajo (o al menos no tirar), por lo que $N \geq 0$, que necesita $v_{\text{parte superior}}^2 \geq gr$. La conservación de energía suma la subida de $2r$: $v_{\text{parte inferior}}^2 = v_{\text{parte superior}}^2 + 2g(2r) \geq 5gr$. Entonces $v_{\text{parte inferior}} \geq \sqrt{5 \times 9.8 \times 10} \approx 22.1$ m/s.`,
            },
            {
              type: 'numeric',
              title: "Sentirse pesado",
              prompt: r`En la parte inferior del circuito, un ciclista se mueve a 20 m/s y el radio es de 10 m. ¿Cuántas veces su peso normal se sienten? (Utilice $g = 9.8$ m/s².)`,
              unit: "× peso",
              answer: 1 + 400 / 98,
              tol: 0.05,
              wrong: [{ v: 4.08, tol: 0.05, why: r`Eso es solo $\frac{v^2}{rg}$. En la parte inferior, la gravedad añade 1: $N = m(g + v^2/r)$.` }, { v: 3.08, tol: 0.05, why: r`En la **abajo** agregas $g$; en la parte superior lo restarías.` }],
              explain: r`$\dfrac{N}{mg} = 1 + \dfrac{v^2}{rg} = 1 + \dfrac{400}{98} \approx 5.1$: un momento "5 g". Los bucles de montaña rusa reales tienen forma de lágrima (más apretados en la parte superior, más anchos en la parte inferior) para mantener estas fuerzas cómodas.`,
            },
            {
              type: 'mcq',
              title: "Bucles en forma de lágrima",
              prompt: r`Los circuitos de las montañas rusas modernas no son círculos: son más altos que anchos, con una curva cerrada en la parte superior. ¿Por qué?`,
              choices: [
                { t: r`Una parte superior ajustada permite que el tren gire lentamente sin caerse, mientras que la suave curvatura inferior evita aplastantes fuerzas G.`, ok: true },
                { t: r`Son más baratos de construir.`, why: r`La forma se elige según el cuerpo de los ciclistas, no el coste.` },
                { t: r`Los círculos son imposibles de construir.`, why: r`Las primeras montañas rusas usaban bucles circulares y daban a los pasajeros un latigazo cervical.` },
              ],
              explain: r`En un círculo, un tren lo suficientemente rápido como para permanecer en la vía en la parte superior llega al fondo con aproximadamente 6 g. Un bucle **clotoide**, con un radio que se reduce hacia la parte superior, mantiene baja la velocidad necesaria en la parte superior y las fuerzas en la parte inferior son suaves: alrededor de 3 a 4 g como máximo.`,
            },
            {
              type: 'numeric',
              title: "Pesado en el fondo",
              prompt: r`Un automóvil entra en un circuito circular vertical con la velocidad suficiente para rodearlo. En la parte inferior, su velocidad es $\sqrt{5gr}$. Los ciclistas sienten allí que $1 + \frac{v^2}{gr}$ multiplica su peso. ¿Cuántos g es eso?`,
              answer: 6,
              explain: r`$1 + 5 = 6$ g, demasiado para la comodidad. Ésa es una de las razones por las que los circuitos reales de las montañas rusas tienen forma de lágrima, con una curva más cerrada en la parte superior y curvas más suaves en la parte inferior.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿A qué altura empezar?",
              prompt: r`Una montaña rusa sin fricción parte del reposo sobre una colina y luego entra en un circuito de 10 m de radio. ¿Cuál es la altura inicial mínima (por encima de la parte inferior del bucle) para desplazarse de forma segura?`,
              hint: r`Dos pasos. En la parte superior del bucle necesitas $v^2 = gr$. Luego energía: $mgh = mg(2r) + \tfrac12 mv^2$, ya que la parte superior del bucle está $2r$ por encima de la parte inferior.`,
              unit: 'm',
              answer: 25,
              wrong: [{ v: 20, why: r`Llegar a la cima (altura $2r = 20$ m) no es suficiente: el coche debe seguir moviéndose allí en $\sqrt{gr}$.` }, { v: 22.1, tol: 0.2, why: "Esa es la velocidad mínima en el fondo en m/s. Conviértalo a una altura con conservación de energía." }],
              explain: r`En la parte superior necesitas $v^2 = gr$. Conservación de energía desde el principio: $mgh = mg(2r) + \tfrac12 m(gr)$, entonces $h = 2r + \tfrac12 r = 2.5r = 25$ m. Este es un resultado clásico.`,
            },
          ],
          recap: [
            r`Parte inferior de un bucle: $N = m(g + v^2/r)$. Te sientes más pesado.`,
            r`Arriba: $N = m(v^2/r - g)$. Te sientes más ligero y necesitas $v^2 \geq gr$.`,
            r`Un bucle sin fricción necesita un inicio al menos $2.5r$ alto.`,
          ],
        },
        {
          id: 'artificial-gravity',
          title: "Gravedad artificial",
          summary: "Estaciones espaciales giratorias",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Girar para pesar",
              body: r`En una estación espacial con forma de anillo giratorio, el suelo es la pared exterior. Empuja a los astronautas hacia el centro, proporcionando su fuerza centrípeta. Para los astronautas, ese empujón se siente exactamente como estar sobre el suelo bajo la gravedad.

Para sentir el peso normal de la Tierra, el piso debe acelerarlos en $g$:
$$\omega^2 r = g \quad\Rightarrow\quad \omega = \sqrt{g/r}$$`,
            },
            { /*anim:circular*/
              type: 'explain',
              kicker: "Explora",
              title: "Lanzar una pelota en una estación espacial",
              body: r`Un astronauta se para en el suelo de un anillo giratorio y suelta una pelota sostenida a la altura del pecho. **Izquierda:** visto desde afuera, por alguien que no gira. **Derecha:** visto por el astronauta, que gira con la estación.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.15, xmax: 3.55, ymin: -1.15, ymax: 1.15, grid: false, axes: false,
                animate: { param: 't', speed: 0.5, max: 1.6, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const tHit = Math.sqrt(1 - 0.49) / 0.7, t = Math.min(p.t, tHit), els = [];
                  const ball = (tt) => [0.7 * Math.min(tt, tHit), -0.7]; // straight line in the outside view
                  const rot = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
                  [[0, true], [2.4, false]].forEach(([cx, outside]) => {
                    const turn = outside ? p.t : 0, X = ([x, y]) => [plot.X(cx + x), plot.Y(y)];
                    els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 4 }));
                    for (let k = 0; k < 8; k++) { const [x1, y1] = X(rot([0.95, 0], turn + (k * Math.PI) / 4)), [x2, y2] = X(rot([1.05, 0], turn + (k * Math.PI) / 4)); els.push(s('line', { x1, y1, x2, y2, stroke: 'var(--ink-3)', 'stroke-width': 3 })); }
                    // the astronaut stands on the floor at the bottom of the ring (and turns with it)
                    const feet = rot([0, -1], turn), head = rot([0, -0.62], turn), [fx, fy] = X(feet), [hx, hy] = X(head);
                    els.push(s('line', { x1: fx, y1: fy, x2: hx, y2: hy, stroke: 'var(--teal)', 'stroke-width': 7, 'stroke-linecap': 'round' }));
                    // the ball's path so far
                    const pts = [];
                    for (let i = 0; i <= 40; i++) { const tt = (t * i) / 40; pts.push(X(outside ? ball(tt) : rot(ball(tt), -tt))); }
                    els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
                    // once it lands, the ball rides round with the floor
                    const [bx, by] = outside && p.t > tHit ? X(rot(ball(tHit), p.t - tHit)) : pts[pts.length - 1];
                    els.push(s('circle', { cx: bx, cy: by, r: 7, class: 'fl-coral' }));
                    els.push(s('text', { x: plot.X(cx), y: plot.Y(0) + 5, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--ink-3)', text: outside ? "vista exterior" : "vista de astronauta" }));
                  });
                  return els;
                },
                readout: (p) => (p.t < Math.sqrt(1 - 0.49) / 0.7 ? "la pelota esta cayendo..." : "aterrizó: **detrás** de los pies del astronauta"),
              },
              after: r`Desde fuera, nada tira de la pelota: una vez soltada, simplemente mantiene la velocidad lateral que tenía y vuela en **línea recta**, mientras el suelo gira para encontrarse con ella. El astronauta ve el mismo evento que la pelota "cayendo", pero curvándose hacia atrás para aterrizar detrás de sus pies, porque sus pies, más lejos del centro, se movían más rápido que la pelota. En una estación de spinning, la "gravedad" es sólo el suelo que te empuja en círculos.`,
            },
            {
              type: 'numeric',
              title: "Diseñar una estación",
              prompt: r`Una estación circular tiene un radio de 100 m. ¿Cuánto tiempo debe tomar una rotación para que los astronautas en el borde sientan $g = 9.8$ m/s²? (El segundo más cercano).`,
              unit: 's',
              answer: 2 * Math.PI * Math.sqrt(100 / 9.8),
              tol: 0.6,
              wrong: [{ v: 0.31, tol: 0.02, why: r`Eso es $\omega$ en rad/s. El período es $T = 2\pi/\omega$.` }, { v: 3.2, tol: 0.1, why: r`Ese es $\sqrt{r/g}$. Multiplica por $2\pi$ para obtener el período.` }],
              explain: r`$\omega = \sqrt{9.8/100} \approx 0.313$ rad/s, entonces $T = \dfrac{2\pi}{\omega} \approx 20$ s: aproximadamente 3 rotaciones por minuto.`,
            },
            {
              type: 'mcq',
              title: "Cabeza y pies",
              prompt: r`En una pequeña estación giratoria (de 5 m de radio), ¿qué nota un astronauta parado en el borde?`,
              choices: [
                { t: "Sus pies se sienten notablemente más pesados que su cabeza.", ok: true },
                { t: "Nada inusual", why: r`Con un radio pequeño, $a = \omega^2 r$ cambia mucho con la altura de una persona.` },
                { t: "Su cabeza se siente más pesada que sus pies.", why: r`La cabeza está más cerca del centro ($r$ más pequeña), por lo que tiene la aceleración **menor**.` },
              ],
              explain: r`Con $a = \omega^2 r$, una cabeza 1,8 m más cerca del centro (a 3,2 m en lugar de 5 m) recibe sólo alrededor del 64% de la "gravedad" en los pies. Las estaciones pequeñas que giran rápidamente también provocan mareos al girar la cabeza. Por eso los diseños favorecen radios grandes y giros lentos.`,
            },
            {
              type: 'numeric',
              title: "Un giro cómodo",
              prompt: r`La mayoría de las personas se marean en una sala de hilado que gira a más de 2 revoluciones por minuto ($\omega \approx 0.209$ rad/s). Una estación de 100 m de radio gira a 2 rpm. ¿Qué aceleración da su borde, como fracción de $g = 9.8$ m/s²? (2 decimales.)`,
              answer: (0.2094 ** 2 * 100) / 9.8,
              tol: 0.01,
              wrong: [{ v: 0.21, tol: 0.01, why: r`Ese es $\omega r / g$. La aceleración es $\omega^2 r$: cuadrado $\omega$ primero.` }],
              explain: r`$\omega^2 r = 0.0439 \times 100 \approx 4.4$ m/s², aproximadamente **0,45 g**: menos de la mitad de la gravedad de la Tierra. A una velocidad de giro cómoda, la gravedad total necesita una rueda mucho más grande, como muestra la siguiente pantalla.`,
            },
            {
              type: 'interactive',
              title: "Un giro suave",
              body: r`La mayoría de las personas se marean si una estación gira a más de **2 revoluciones por minuto**. A 2 rpm, encuentre el radio que da un $g = 9.8$ m/s² completo en la llanta, usando $a = \omega^2 r$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -420, xmax: 420, ymin: -420, ymax: 420, grid: false, axes: false, maxWidth: 340,
                params: { r: { min: 20, max: 400, step: 1, value: 80, label: "radio", color: 'violet', format: (v) => `${v} m` } },
                extra: ({ plot, p, s }) => { const out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(p.r) - plot.X(0), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 10, opacity: 0.6 })]; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.4; out.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(p.r * Math.cos(a)), y2: plot.Y(p.r * Math.sin(a)), stroke: 'var(--ink-3)', 'stroke-width': 2 })); } out.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 10, class: 'fl-amber' })); return out; },
                readout: (p) => { const w = (2 * 2 * Math.PI) / 60, a = w * w * p.r; return `ω = ${w.toFixed(3)} rad/s · gravedad del borde **${a.toFixed(2)} m/s² = ${(a / 9.8).toFixed(3)} g** · a la altura de la cabeza (2 m in): ${((100 * (p.r - 2)) / p.r).toFixed(1)}% de los pies`; },
                goal: (p) => { const w = (4 * Math.PI) / 60; return Math.abs((w * w * p.r) / 9.8 - 1) < 0.003; },
                hint: "r = g / ω², con ω = 2 × 2π / 60 rad/s.",
                solution: { r: 223 },
              },
              explain: r`$\omega = 0.209$ rad/s, por lo que $r = 9.8 / 0.209^2 \approx 223$ m, un anillo de casi medio kilómetro de diámetro. Un radio grande también mantiene pequeña la diferencia entre la cabeza y los pies (aquí menos del 1%), lo que una estación pequeña y de giro rápido no puede lograr.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Fuerza centrífuga?",
              prompt: r`En un coche que gira bruscamente a la izquierda, te sientes empujado hacia la derecha, contra la puerta. ¿Qué está pasando realmente?`,
              choices: [
                { t: "Tu cuerpo tiende a enderezarse; El auto gira a la izquierda debajo de ti hasta que la puerta te empuja hacia adentro.", ok: true },
                { t: "Una verdadera fuerza “centrífuga” hacia afuera te empuja hacia la derecha", why: "Nada te empuja hacia afuera. Visto desde fuera del coche, sigues recto hasta que la puerta te empuja por la curva." },
                { t: "El cinturón de seguridad te tira bien", why: "El cinturón de seguridad y la puerta tiran o empujan hacia la izquierda, hacia el centro de la curva." },
              ],
              explain: r`Desde afuera, la única fuerza horizontal sobre ti apunta **hacia adentro**: la puerta que te empuja por la curva. La "fuerza centrífuga" es una **fuerza ficticia** que aparece sólo cuando se describe el movimiento desde el interior del automóvil que gira, un marco de referencia giratorio. Es un truco contable útil, pero no un verdadero empujón.`,
            },
          ],
          recap: [
            r`Una estación giratoria proporciona gravedad artificial $a = \omega^2 r$.`,
            "Los radios grandes y los giros lentos se sienten más naturales.",
            "La fuerza centrífuga es ficticia: aparece sólo en un marco giratorio.",
          ],
        },
      ],
    },
    {
      title: "Máquinas de hilar",
      summary: "Centrífugas, columpios y rotores.",
      lessons: [
        {
          id: 'centrifuge',
          title: "Centrífugas",
          summary: "Miles de g en un laboratorio",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Ordenar por giro",
              body: r`Una **centrífuga** hace girar muestras a alta velocidad. Para seguir moviéndose en círculo, todo lo que hay en el tubo necesita una gran fuerza hacia adentro, proporcionada por el líquido que lo rodea. Las partículas más densas necesitan más fuerza de la que el líquido puede dar en su posición, por lo que se desplazan **hacia afuera** y se acumulan en el fondo del tubo.

La fuerza se expresa como un múltiplo de la gravedad, la **fuerza centrífuga relativa**:
$$\text{RCF} = \frac{\omega^2 r}{g}$$`,
            },
            {
              type: 'numeric',
              title: "Una centrifugadora de ensaladas",
              prompt: r`La canasta de una centrifugadora de ensaladas (radio de 0,12 m) gira 10 veces por segundo ($\omega = 20\pi$ rad/s). ¿Cuántos g siente la lechuga? (Número entero más cercano).`,
              unit: 'g',
              answer: Math.round(((20 * Math.PI) ** 2 * 0.12) / G),
              tol: 1,
              wrong: [{ v: Math.round((20 * Math.PI * 0.12) / G), tol: 1, why: r`Cuadrado $\omega$: la aceleración es $\omega^2 r$.` }],
              explain: r`$\frac{(20\pi)^2 \times 0.12}{9.8} \approx 48$ g. Las paredes de la cesta empujan la lechuga, pero las gotas de agua se deslizan por los agujeros y salen volando en línea recta.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mil gramos",
              prompt: r`Una centrífuga de laboratorio sostiene tubos a 10 cm del eje. Establezca la velocidad (en revoluciones por minuto) para que las muestras se sientan **1000 g**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6000, ymin: 0, ymax: 4000, grid: 1000, gridY: 500, height: 260, padL: 52, axes: { xlabel: 'rpm', ylabel: 'g-force' },
                params: { rpm: { min: 500, max: 6000, step: 10, value: 1500, slider: false } },
                curves: [{ f: (x) => gForce(x, 0.1), color: 'violet', width: 3 }, { f: () => 1000, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.rpm, y: (p) => gForce(p.rpm, 0.1), drag: { x: 'rpm' }, color: 'teal' }],
                readout: (p) => r`${p.rpm} rpm: $\omega = ${(p.rpm * 2 * Math.PI / 60).toFixed(0)}$ rad/s, RCF $= ${gForce(p.rpm, 0.1).toFixed(0)}$ g`,
                goal: (p) => Math.abs(gForce(p.rpm, 0.1) - 1000) < 5,
                hint: r`Necesitas $\omega = \sqrt{1000 \times 9.8 / 0.1} \approx 313$ rad/s.`,
                solution: { rpm: 2990 },
              },
              explain: r`Aproximadamente **2990 rpm**. Debido a que la fuerza g crece a medida que $\omega^2$, duplicar la velocidad la cuadriplica: las ultracentrífugas alcanzan más de 100.000 rpm y un millón de g, suficiente para separar moléculas individuales por masa.`,
            },
            {
              type: 'numeric',
              title: "Un ciclo de centrifugado",
              prompt: r`El tambor de una lavadora de 0,25 m de radio gira a 1200 rpm. ¿Qué fuerza g siente la ropa? (Los 10 g más cercanos).`,
              unit: 'g',
              answer: Math.round(gForce(1200, 0.25) / 10) * 10,
              tol: 10,
              wrong: [{ v: Math.round((1200 * 0.25) / G), tol: 2, why: "Convierte rpm a rad/s y eleva al cuadrado." }],
              explain: r`$\omega = \frac{1200 \times 2\pi}{60} \approx 126$ rad/s, entonces RCF $= \frac{126^2 \times 0.25}{9.8} \approx 400$ g. El agua sale disparada a través de los agujeros del tambor; las paredes del tambor sujetan la ropa.`,
            },
            {
              type: 'numeric',
              title: "Una centrífuga de laboratorio",
              prompt: r`Una centrífuga gira a 10.000 rpm con muestras a 10 cm del eje. Su fuerza centrífuga relativa es $\frac{\omega^2r}{g}$. ¿Cuántos g es eso? (Cien más cercano.)`,
              unit: 'g',
              answer: (2 * Math.PI * 10000 / 60) ** 2 * 0.1 / 9.81,
              tol: 60,
              explain: r`$\omega \approx 1047$ rad/s, entonces $\frac{1047^2 \times 0.1}{9.81} \approx 11{,}200$ g. Las ultracentrífugas alcanzan más de un millón de g, suficiente para clasificar moléculas por masa.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Separando la sangre",
              prompt: r`Al girar en una centrífuga, la sangre se separa en una capa de glóbulos rojos en la parte inferior, plasma pálido en la parte superior y una fina capa de glóbulos blancos en el medio. ¿Por qué los glóbulos rojos terminan en el fondo?`,
              choices: [
                { t: "Son más densos: el fluido circundante no puede suministrar suficiente fuerza hacia adentro para mantenerlos en su círculo, por lo que se desplazan hacia afuera.", ok: true },
                { t: "son los mas pequeños", why: "El tamaño afecta la rapidez con la que se mueven, pero la densidad decide la dirección." },
                { t: "Son arrastrados por la gravedad.", why: "En una centrífuga, la gravedad es insignificante en comparación con el efecto de giro: cientos o miles de g." },
              ],
              explain: r`Es como la sedimentación en un frasco, pero miles de veces más rápida. El enriquecimiento de uranio utiliza el mismo principio con las centrífugas de gas, separando moléculas de hexafluoruro de uranio que difieren en masa en menos del 1%.`,
            },
          ],
          recap: [
            r`Fuerza centrífuga relativa $= \omega^2 r / g$.`,
            "Duplicar la velocidad de giro cuadriplica la fuerza G.",
            "Las partículas más densas se mueven hacia afuera, separando las mezclas.",
          ],
        },
        {
          id: 'conical',
          title: "Columpios y rotores",
          summary: "Péndulos cónicos y atracciones de feria",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "El péndulo cónico",
              body: r`Haga girar una pelota atada a una cuerda en un círculo horizontal y la cuerda traza un cono. Actúan dos fuerzas: la **tensión** a lo largo de la cuerda y el **peso** hacia abajo. La parte vertical de la tensión equilibra el peso; su parte horizontal proporciona la fuerza centrípeta:
$$T\cos\theta = mg, \qquad T\sin\theta = m\omega^2 r$$
Al dividir se obtiene $\tan\theta = \frac{\omega^2 r}{g}$: gira más rápido y la cuerda se balancea más.`,
            },
            {
              type: 'mcq',
              title: "Jinetes más pesados",
              prompt: r`En un columpio, ¿la silla de un adulto pesado se balancea en un ángulo diferente que la silla de un niño liviano a la misma velocidad?`,
              choices: [
                { t: "No: la masa se cancela, por lo que el ángulo depende sólo de la velocidad y la geometría.", ok: true },
                { t: "Sí, la silla pesada se abre aún más.", why: "Más masa necesita más fuerza centrípeta, pero también tiene más peso que equilibrar: se cancelan." },
                { t: "Sí, la silla pesada cuelga más abajo.", why: "La masa se cancela en ambas ecuaciones." },
              ],
              explain: r`En $\tan\theta = \frac{\omega^2 r}{g}$ no hay masa. Todas las sillas en la atracción se abren en abanico, al igual que todos los objetos caen al mismo ritmo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Sesenta grados",
              prompt: r`Una pelota gira sobre una cuerda de 1 m. Ajusta el tiempo de una revolución para que la cuerda forme **60°** con la vertical.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.3, ymax: 0.25, grid: false, axes: false, maxWidth: 420,
                params: { T: { min: 1, max: 2, step: 0.01, value: 1.8, label: "período", color: 'violet', format: (v) => `${v.toFixed(2)} s` } },
                extra: ({ plot, p, s }) => {
                  const th = conicalAngle(p.T) * Math.PI / 180, rr = Math.sin(th), h = Math.cos(th);
                  return [
                    s('line', { x1: plot.X(-0.4), x2: plot.X(0.4), y1: plot.Y(0.1), y2: plot.Y(0.1), stroke: 'var(--ink)', 'stroke-width': 4 }),
                    s('ellipse', { cx: plot.X(0), cy: plot.Y(-h), rx: plot.X(rr) - plot.X(0), ry: (plot.X(rr) - plot.X(0)) * 0.25, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0.1), x2: plot.X(0), y2: plot.Y(-1.2), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '3 4' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0.1), x2: plot.X(rr), y2: plot.Y(-h), stroke: 'var(--ink)', 'stroke-width': 2.5 }),
                    s('circle', { cx: plot.X(rr), cy: plot.Y(-h), r: 11, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => r`período ${p.T.toFixed(2)} s: cadena en $${conicalAngle(p.T).toFixed(1)}°$ desde la vertical`,
                goal: (p) => Math.abs(conicalAngle(p.T) - 60) < 0.5,
                hint: r`Para un péndulo cónico, $T = 2\pi\sqrt{\frac{L\cos\theta}{g}}$.`,
                solution: { T: 1.42 },
              },
              explain: r`$T = 2\pi\sqrt{\frac{1 \times \cos 60°}{9.8}} \approx 1.42$ s. Sorprendentemente, el período depende sólo de la **altura** del cono, $L\cos\theta$, no de la longitud de la cuerda ni de la masa.`,
            },
            {
              type: 'numeric',
              title: "Tensión",
              prompt: r`A 60°, ¿cuántas veces el peso de la pelota es la tensión en la cuerda? ($T\cos\theta = mg$.)`,
              unit: '×',
              answer: 2,
              wrong: [{ v: 0.5, why: r`$T = \frac{mg}{\cos 60°}$: dividir por ½ lo duplica.` }],
              explain: r`$T = \frac{mg}{\cos 60°} = 2mg$. En ángulos más pronunciados, la tensión se dispara: a 80° es casi 6 veces el peso, por lo que hacer girar algo casi horizontalmente requiere una cuerda fuerte.`,
            },
            {
              type: 'explain',
              title: "El paseo del rotor",
              body: r`En el **rotor** del recinto ferial, los pasajeros se paran contra la pared de un tambor giratorio; luego el suelo se cae y quedan pegados a la pared. La pared empuja hacia adentro (la fuerza normal $N = m\omega^2 r$, que proporciona la fuerza centrípeta), y la **fricción** $\mu N$ mantiene a los ciclistas contra su peso. Se quedan quietos mientras
$$\mu m \omega^2 r \ge mg$$`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Velocidad segura",
              prompt: r`Un rotor tiene un radio de 2,5 m y el coeficiente de fricción de la pared con la ropa es 0,4. ¿Cuál es la velocidad angular mínima para que los ciclistas se mantengan levantados cuando el piso baja? (2 decimales, rad/s.)`,
              unit: 'rad/s',
              answer: Math.sqrt(G / (0.4 * 2.5)),
              tol: 0.01,
              wrong: [{ v: G / (0.4 * 2.5), tol: 0.02, why: "Saque la raíz cuadrada: ω² = g/(μr)." }],
              explain: r`$\omega \ge \sqrt{\frac{g}{\mu r}} = \sqrt{\frac{9.8}{1}} \approx 3.13$ rad/s, aproximadamente una vuelta cada 2 segundos. La masa se cancela nuevamente, por lo que todos los ciclistas se mantienen igual de bien.`,
            },
          ],
          recap: [
            r`Péndulo cónico: $\tan\theta = \omega^2 r / g$, independiente de la masa.`,
            r`Su período $2\pi\sqrt{L\cos\theta/g}$ depende únicamente de la altura del cono.`,
            r`Los paseos en rotor necesitan $\mu\omega^2 r \ge g$.`,
          ],
        },
      ],
    },
  ],
};
