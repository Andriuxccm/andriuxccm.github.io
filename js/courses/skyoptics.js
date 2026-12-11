import * as Dw from '../lib/draw.js';
const r = String.raw;
const DEG = 180 / Math.PI;
// angle from the antisolar point for a ray with impact parameter b (0–1) through a drop of index n, after one internal reflection
const bowAngle = (b, n) => 180 - (180 + 2 * Math.asin(b) * DEG - 4 * Math.asin(b / n) * DEG);
const peakCache = new Map();
const peak = (n) => {
  if (peakCache.has(n)) return peakCache.get(n);
  let best = 0;
  for (let b = 0.001; b < 1; b += 0.001) best = Math.max(best, bowAngle(b, n));
  peakCache.set(n, best);
  return best;
};
const colourOf = (n) => (n <= 1.3315 ? 'red' : n <= 1.3335 ? 'orange–yellow' : n <= 1.337 ? 'green' : n <= 1.34 ? 'blue' : 'violet');

const rayleigh = (lam) => (700 / lam) ** 4; // scattering relative to 700 nm red
const coronaDeg = (dum) => (1.22 * 550e-9 / (dum * 1e-6)) * DEG; // first dark ring, 550 nm light, droplet diameter in µm
const hueOf = (nm) => Math.max(0, Math.min(270, (270 * (700 - nm)) / 300));

// Descartes' calculation: parallel sunlight entering a drop at height b (radius 1), one reflection inside
const DROP_N = 1.333;
const dropRay = (b) => {
  const refract = (d, nrm, eta) => { const ci = -(d[0] * nrm[0] + d[1] * nrm[1]), k = 1 - eta * eta * (1 - ci * ci); const f = eta * ci - Math.sqrt(Math.max(0, k)); return [eta * d[0] + f * nrm[0], eta * d[1] + f * nrm[1]]; };
  const next = (P, u) => { const sc = -2 * (P[0] * u[0] + P[1] * u[1]); return [P[0] + sc * u[0], P[1] + sc * u[1]]; };
  const E = [-Math.sqrt(1 - b * b), b], u1 = refract([1, 0], E, 1 / DROP_N), Q = next(E, u1);
  const u2 = [u1[0] - 2 * (u1[0] * Q[0] + u1[1] * Q[1]) * Q[0], u1[1] - 2 * (u1[0] * Q[0] + u1[1] * Q[1]) * Q[1]], R = next(Q, u2);
  const out = refract(u2, [-R[0], -R[1]], DROP_N), ang = (Math.acos(Math.max(-1, Math.min(1, -out[0]))) * 180) / Math.PI;
  return { E, Q, R, out, ang };
};

export default {
  id: 'skyoptics',
  subject: 'physics',
  title: "Arcoíris y óptica atmosférica",
  level: "Intermedio",
  cover: 'skyoptics',
  tagline: "Arcoíris, halos, espejismos, cielos azules y coronas.",
  description: r`El cielo es un laboratorio de óptica gigante. Trace la luz a través de las gotas de lluvia para descubrir por qué los arcoíris se encuentran exactamente a 42° de la sombra de su cabeza, por qué los arcoíris dobles están invertidos, cómo los cristales de hielo pintan anillos alrededor del Sol, por qué las carreteras calientes parecen brillar con agua, por qué el cielo es azul y las puestas de sol rojas, y cómo un anillo alrededor de la Luna revela el tamaño de las gotas de las nubes.`,
  prereq: "Luz y óptica",
  chapters: [
    {
      title: "Arcoiris",
      summary: "Luz dentro de las gotas de lluvia.",
      lessons: [
        {
          id: 'rainbow',
          title: "El ángulo del arco iris",
          summary: "¿Por qué 42°?",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Luz en una gota de lluvia",
              body: r`La luz del sol entra en una gota de lluvia esférica, se **refracta** (se dobla), **se refleja** una vez en la parte posterior y se refracta nuevamente al salir. El lugar donde sale depende de qué tan lejos del centro de la gota entró: su **parámetro de impacto** $b$ (0 en el centro, 1 en el borde).

Para ver un arco iris, el Sol debe estar detrás de ti. Los ángulos se miden desde el **punto antisolar**: la sombra de tu cabeza.`,
            },
            { /*anim:skyoptics*/
              type: 'explain',
              kicker: "Explora",
              title: "Descartes traza los rayos.",
              body: r`En 1637, René Descartes trazó a mano la luz del sol a través de una gota de lluvia, rayo a rayo. Cada rayo entra a una altura diferente, se curva, se refleja una vez en la espalda y se curva nuevamente al salir. Observa dónde salen los rayos y la cuenta a la derecha del ángulo que cada uno hace con la luz solar entrante.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 4.2, ymin: -2.3, ymax: 1.3, grid: false, axes: false,
                animate: { param: 't', speed: 9, max: 112, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.min(100, Math.floor(p.t)), els = [], hist = new Array(46).fill(0);
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }));
                  for (let i = 0; i <= k; i++) {
                    const b = (i + 0.5) / 101, r = dropRay(b), cur = i === k, near = Math.abs(r.ang - 42) < 1;
                    hist[Math.min(45, Math.round(r.ang))]++;
                    const o = [r.R[0] + 2.6 * r.out[0], r.R[1] + 2.6 * r.out[1]];
                    els.push(s('path', { d: `${cur ? `M${plot.X(-3.4)} ${plot.Y(b)}L` : 'M'}${plot.X(r.E[0])} ${plot.Y(r.E[1])}L${plot.X(r.Q[0])} ${plot.Y(r.Q[1])}L${plot.X(r.R[0])} ${plot.Y(r.R[1])}L${plot.X(o[0])} ${plot.Y(o[1])}`, fill: 'none', stroke: near ? 'var(--coral)' : 'var(--amber)', 'stroke-width': cur ? 2.5 : 1, opacity: cur ? 1 : near ? 0.6 : 0.3 }));
                  }
                  // tally of exit angles, 0° to 45°
                  const X = (a) => plot.X(1.6 + (a / 45) * 2.5), base = plot.Y(-2.0), sc = (plot.Y(0) - plot.Y(2.6)) / 22;
                  hist.forEach((c, a) => { if (c) els.push(s('rect', { x: X(a) - 2, y: base - c * sc, width: Math.max(2, X(1) - X(0) - 1), height: c * sc, class: a >= 41 && a <= 43 ? 'fl-coral' : 'fl-amber' })); });
                  els.push(s('line', { x1: X(0), x2: X(45), y1: base, y2: base, stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  for (const a of [0, 20, 42]) els.push(s('text', { x: X(a), y: base + 16, 'text-anchor': 'middle', class: 'tick', text: `${a}°` }));
                  return els;
                },
                readout: (p) => { const k = Math.min(100, Math.floor(p.t)), r = dropRay((k + 0.5) / 101); return `El rayo ${k + 1} de 101 sale a ${r.ang.toFixed(1)}° a la luz del sol.`; },
              },
              after: r`Los rayos que entran cerca del centro regresan casi directamente; los rayos que entran más alto salen en ángulos más grandes, pero **nunca más de 42°**. Cerca de ese límite, muchos rayos vecinos salen casi exactamente en el mismo ángulo, por lo que la luz se acumula allí. Cada gota envía esta luz concentrada a 42° de la luz solar entrante, por lo que se ve un anillo brillante de gotas a 42° del punto opuesto al Sol: el arco iris.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Donde la luz se acumula",
              body: r`El gráfico muestra el ángulo (desde el punto antisolar) en el que la luz sale de la gota, para cada parámetro de impacto. Cambia el índice de refracción: el del agua es aproximadamente 1,331 para la luz roja y 1,343 para la violeta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 46, grid: 0.1, gridY: 10, height: 320, axes: { xlabel: "parámetro de impacto b", ylabel: "ángulo (°)" },
                params: { n: { min: 1.331, max: 1.343, step: 0.002, value: 1.331, label: "índice de refracción", color: 'violet', format: (v) => v.toFixed(3) } },
                curves: [{ f: (b, p) => (b > 0 && b < 1 ? bowAngle(b, p.n) : NaN), color: 'coral', width: 3 }, { f: (b, p) => peak(p.n), color: 'ink', dash: true }],
                readout: (p) => r`ángulo máximo $= ${peak(p.n).toFixed(1)}°$ (luz ${colourOf(p.n)})`,
              },
              after: r`La curva sube hasta un máximo y gira. Cerca de la parte superior, toda una gama de parámetros de impacto salen casi en el **mismo** ángulo, por lo que la luz se acumula allí: aproximadamente **42°** para el rojo. Esa concentración de luz, alrededor del punto antisolar, es el arco iris. La luz violeta se curva más, por lo que su máximo es más pequeño, alrededor de 40,6°: el violeta está en el **interior** del arco y el rojo en el exterior.`,
            },
            {
              type: 'mcq',
              title: "Persiguiendo el arcoiris",
              prompt: r`¿Por qué nunca puedes llegar al final de un arcoíris?`,
              choices: [
                { t: "No es un lugar: es un conjunto de direcciones a 42° de tu propio punto antisolar, por lo que se mueve contigo", ok: true },
                { t: "esta demasiado lejos", why: "La distancia no es el problema: las gotas que hacen que tu arcoíris cambien a medida que te mueves." },
                { t: "Se desvanece cuando te acercas", why: "El arco mantiene el mismo ángulo con respecto a ti, sea cual sea la distancia." },
              ],
              explain: r`Tu arcoíris está formado por las gotas que se encuentran a 42° de **tu** punto antisolar. Muévete y diferentes gotas harán el trabajo. Cada uno ve su propio arcoíris personal.`,
            },
            {
              type: 'mcq',
              title: "Mañana y tarde",
              prompt: r`¿Por qué se ven arcoíris temprano en la mañana o al final de la tarde, pero rara vez alrededor del mediodía en verano?`,
              choices: [
                { t: "Cuando el Sol está a más de 42°, el punto antisolar está a más de 42° por debajo del horizonte, por lo que todo el arco está bajo el suelo.", ok: true },
                { t: "No llueve al mediodía", why: "Llueve a cualquier hora. La geometría es el problema." },
                { t: "La luz del sol es demasiado brillante al mediodía.", why: "El brillo no es el problema. La posición del arco es." },
              ],
              explain: r`El punto antisolar está tan por debajo del horizonte como el Sol por encima de él. Con el Sol por encima de los 42°, todo el círculo del arco iris se encuentra debajo del horizonte. Sin embargo, desde un avión a veces se puede ver un arco iris **circular completo**.`,
            },
            {
              type: 'numeric',
              title: "¿Qué altura tiene el arco?",
              widget: {
                kind: 'figure', h: 260, label: "El círculo del arco iris de 42° de radio alrededor del punto opuesto al Sol, que está a 20° por debajo del horizonte.", maxWidth: 500,
                draw: () => {
                  const k = 3.6, H = 180, O = [300, H + 20 * k], R = 42 * k, top = [300, O[1] - R];
                  const arc = [...Array(61)].map((_, i) => Dw.onCircle(O, R, 30 + i * 2)).filter(([, y]) => y <= H);
                  return [Dw.box(40, H, 520, 80, 'teal', { soft: true, rx: 0 }), Dw.seg([40, H], [560, H], { width: 2.5 }), Dw.label(552, H + 22, "horizonte", { size: 13, anchor: 'end', color: 'ink-2' }),
                    Dw.curve([...Array(91)].map((_, i) => Dw.onCircle(O, R, i * 4)), { color: 'ink-3', width: 1.5, dash: '5 6' }), Dw.curve(arc, { color: 'violet', width: 6 }),
                    ...Dw.point(O, "punto opuesto al sol", { dx: 10, dy: 5, anchor: 'start' }), Dw.seg(O, [300, H], { color: 'coral', width: 2.5 }), Dw.label(290, H + 40, '20°', { size: 14, anchor: 'end', color: 'coral' }),
                    Dw.seg(O, top, { color: 'violet', width: 1.5, dash: '4 4' }), Dw.label(310, (H + top[1]) / 2, "¿parte superior del arco: ?", { size: 14, anchor: 'start', color: 'violet' }),
                    Dw.label(420, 70, "42° desde el centro", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`El arco iris es un círculo de radio $42°$ centrado en el punto directamente opuesto al Sol. Si el Sol está $20°$ sobre el horizonte, ¿a qué altura sobre el horizonte está la parte superior del arco?`,
              hint: "El arco es un círculo de radio 42° alrededor del punto opuesto al Sol. Ese centro está a 20° por debajo del horizonte, por lo que la parte superior de la proa está a 42° por encima del centro.",
              unit: '°',
              answer: 22,
              explain: r`El punto antisolar está $20°$ **debajo** del horizonte, por lo que la parte superior de la proa está $42° - 20° = 22°$ arriba. A medida que el Sol asciende, la proa se hunde y desaparece cuando el Sol pasa por $42°$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "No hay arcoíris al mediodía",
              prompt: r`El arco iris es un círculo de 42° de radio alrededor del punto antisolar (directamente opuesto al Sol, debajo del horizonte cuando el Sol está arriba). ¿Por encima de qué altitud solar (en grados) está todo el arco primario debajo del horizonte, por lo que no se puede ver desde un terreno plano?`,
              unit: '°',
              answer: 42,
              wrong: [{ v: 48, why: "El punto antisolar está tan por debajo del horizonte como el Sol por encima de él; la proa alcanza los 42° por encima de ese punto." }],
              explain: r`Cuando el Sol tiene más de 42° de altura, la parte superior del arco está por debajo del horizonte. Por eso los arcoíris aparecen por la mañana o al final de la tarde, nunca alrededor del mediodía en verano (a menos que estés en una montaña o en un avión, donde a veces puedes ver el círculo completo).`,
            },
          ],
          recap: [
            "La luz se acumula en el ángulo máximo de salida: aproximadamente 42° desde el punto antisolar.",
            "El rojo es el exterior (42,4°) y el violeta el interior (40,6°).",
            "El arcoíris es un conjunto de direcciones, no un objeto: se mueve contigo.",
          ],
        },
        {
          id: 'double',
          title: "Arcoiris doble",
          summary: "Dos reflexiones",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "El arco secundario",
              body: r`Parte de la luz se refleja **dos veces** dentro de la gota antes de salir. Forma un **arco iris secundario** más débil a aproximadamente **51°** del punto antisolar, fuera del arco primario. El reflejo adicional invierte el orden de los colores: el lazo secundario tiene rojo en el **interior**.

Entre las dos proas, el cielo se oscurece notablemente. Ninguna luz procedente de uno o dos reflejos puede salir en ese rango de ángulos. Esta es la **banda oscura de Alejandro**, llamada así en honor a Alejandro de Afrodisias, quien la describió alrededor del año 200 d.C.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál es más tenue?",
              prompt: r`¿Por qué el arco iris secundario es más tenue que el primario?`,
              choices: [
                { t: "Algo de luz se escapa en cada reflexión interna, por lo que menos luz sobrevive a dos reflexiones.", ok: true },
                { t: "esta mas lejos", why: "Ambos arcos provienen de caídas a distancias similares. La diferencia está dentro de las gotas." },
                { t: "Utiliza solo luz roja.", why: "El arco secundario tiene todos los colores, sólo que en orden inverso." },
              ],
              explain: r`En cada reflexión interna, la mayor parte de la luz sale de la gota y sólo una pequeña fracción se refleja. Dos reflejos dejan mucha menos luz que uno, por lo que el arco secundario es más tenue.`,
            },
            {
              type: 'mcq',
              title: "Órdenes superiores",
              prompt: r`La luz que se refleja tres o cuatro veces dentro de las gotas forma los arcoíris terciarios y cuaternarios. ¿En qué parte del cielo aparecen?`,
              choices: [
                { t: "Alrededor del Sol, a unos 40° y 45° de él, donde quedan ahogados por la luz solar.", ok: true },
                { t: "Fuera del arco secundario, a unos 60° del punto antisolar", why: "Los reflejos adicionales devuelven la luz hacia el lado del cielo donde está el Sol." },
                { t: "ellos no existen", why: "Existen y finalmente fueron fotografiados en 2011." },
              ],
              explain: r`Cada reflejo adicional gira la luz unos 100° más, por lo que los arcos de tercer y cuarto orden se forman en el lado del cielo del Sol, débiles contra el resplandor. No fueron fotografiados hasta 2011.`,
            },
            {
              type: 'numeric',
              title: "¿Qué altura tiene el arco?",
              prompt: r`El arco secundario es un círculo de radio aproximadamente $51°$ alrededor del punto directamente opuesto al Sol. Si el Sol está $30°$ sobre el horizonte, ¿a qué altura sobre el horizonte está la parte superior del arco **secundario**?`,
              unit: '°',
              answer: 21,
              wrong: [{ v: 81, why: r`El arco está centrado en el punto antisolar, que está debajo del horizonte.` }, { v: 12, why: r`Ese es el arco principal (42°). El arco secundario tiene un radio de aproximadamente 51°.` }],
              explain: r`El centro está $30°$ **debajo** del horizonte, por lo que la parte superior del arco secundario está en $51° - 30° = 21°$, mientras que el primario está en $42° - 30° = 12°$. El arco secundario sobrevive a un Sol más alto, pero también desaparece una vez que el Sol pasa aproximadamente $51°$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "De donde vienen los dos arcos",
              body: r`La luz entra en una gota de lluvia a una distancia $b$ de su línea central (como una fracción del radio). Después de **una** reflexión interna, regresa al ángulo $\theta_1$ desde el punto opuesto al Sol; después de **dos**, en $\theta_2$. Deslice $b$ a través de la caída.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 90, grid: false, height: 280, axes: { xlabel: "punto de entrada b (fracción de radio)", ylabel: "ángulo desde el punto antisolar (°)", xticks: 0.2, yticks: 15 },
                params: { b: { min: 0.01, max: 0.99, step: 0.01, value: 0.5, label: "punto de entrada", color: 'ink', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => (180 / Math.PI) * (4 * Math.asin(x / 1.333) - 2 * Math.asin(x)), color: 'coral', width: 3 }, { f: (x) => 180 + (180 / Math.PI) * (2 * Math.asin(x) - 6 * Math.asin(x / 1.333)), color: 'blue', width: 3 }, { f: () => 42, color: 'coral', dash: true }, { f: () => 51, color: 'blue', dash: true }],
                points: [{ x: (p) => p.b, y: (p) => (180 / Math.PI) * (4 * Math.asin(p.b / 1.333) - 2 * Math.asin(p.b)), color: 'coral' }, { x: (p) => p.b, y: (p) => 180 + (180 / Math.PI) * (2 * Math.asin(p.b) - 6 * Math.asin(p.b / 1.333)), color: 'blue' }],
                extra: ({ plot, s }) => [s('rect', { x: plot.X(0), y: plot.Y(51), width: plot.X(1) - plot.X(0), height: plot.Y(42) - plot.Y(51), fill: 'var(--ink)', opacity: 0.12 })],
                readout: (p) => `una reflexión: **${((180 / Math.PI) * (4 * Math.asin(p.b / 1.333) - 2 * Math.asin(p.b))).toFixed(1)}°** · dos reflexiones: **${(180 + (180 / Math.PI) * (2 * Math.asin(p.b) - 6 * Math.asin(p.b / 1.333))).toFixed(1)}°**`,
              },
              after: r`Un reflejo nunca envía luz más allá de $42°$, y el ángulo permanece allí durante un amplio rango de $b$: la luz se acumula en ese borde, formando el arco principal. Dos reflejos nunca regresan dentro del $51°$ y se acumulan en la proa secundaria. Entre ellos (sombreados) ninguno envía luz: la banda oscura de Alejandro.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La banda oscura",
              prompt: r`El borde rojo del arco primario está a aproximadamente 42° y el borde rojo del arco secundario está a aproximadamente 50°. ¿Qué tan ancha es aproximadamente la banda oscura de Alejandro, en grados?`,
              unit: '°',
              answer: 8,
              wrong: [{ v: 92, why: "Resta los ángulos: 50 − 42." }, { v: 51, why: "Esa es aproximadamente la posición del arco secundario. La banda es el espacio entre los dos bordes rojos." }],
              explain: r`Aproximadamente $50° - 42° = 8°$ de cielo más oscuro, aproximadamente el ancho de su puño con el brazo extendido.`,
            },
          ],
          recap: [
            "Dos reflexiones internas forman un arco secundario de aproximadamente 51°.",
            "Sus colores están invertidos y es más tenue.",
            "La banda oscura de Alejandro se encuentra entre los dos arcos.",
          ],
        },
      ],
    },
    {
      title: "Hielo y aire",
      summary: "Halos y espejismos.",
      lessons: [
        {
          id: 'halos',
          title: "Halos y perros del sol",
          summary: "Prismas de cristal de hielo",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Prismas de seis caras",
              body: r`Las nubes altas y delgadas están hechas de pequeños **cristales de hielo hexagonales**. La luz que entra por una cara lateral y sale por la siguiente pasa a través de un prisma de 60°. Al igual que el arco iris, la luz se acumula en el ángulo de **desviación mínima**: para el hielo, aproximadamente **22°**. Los cristales orientados aleatoriamente lo extienden formando un anillo alrededor del Sol o la Luna: el **halo de 22°**.`,
            },
            {
              type: 'numeric',
              title: "Desviación mínima",
              prompt: r`Para un prisma con ángulo de vértice $A$, la desviación mínima $\delta$ satisface $n\sin\tfrac{A}{2} = \sin\tfrac{A + \delta}{2}$. Para hielo ($n = 1.31$) y $A = 60°$, encuentre $\delta$ en grados. (Grado más cercano).`,
              unit: '°',
              answer: 22,
              tol: 0.5,
              wrong: [{ v: 82, why: r`Ese es $A + \delta$. Resta el ángulo del vértice: $\delta = 2\arcsin(0.655) - 60°$.` }, { v: 41, why: r`$\frac{A + \delta}{2} = \arcsin(1.31 \times 0.5) \approx 40.9°$, entonces $\delta = 81.8° - 60°$.` }],
              explain: r`$\sin\tfrac{60° + \delta}{2} = 1.31 \times \sin 30° = 0.655$, entonces $\tfrac{60° + \delta}{2} \approx 40.9°$ y $\delta \approx 21.8°$. Ese es el radio del halo: aproximadamente el tamaño de la mano extendida con el brazo extendido.`,
            },
            {
              type: 'numeric',
              title: "El halo de 46°",
              prompt: r`La luz también puede atravesar la cara lateral de un cristal y salir por su extremo plano: un prisma de 90°. Usando $n\sin 45° = \sin\frac{90° + \delta}{2}$ con $n = 1.31$, encuentre la desviación mínima. (Grado más cercano).`,
              unit: '°',
              answer: Math.round(2 * Math.asin(1.31 * Math.sin(Math.PI / 4)) * DEG - 90),
              tol: 0.6,
              wrong: [{ v: 22, why: "Ese es el prisma de 60°. Utilice A = 90°." }],
              explain: r`$\sin\frac{90° + \delta}{2} = 1.31 \times 0.707 = 0.926$, entonces $\frac{90° + \delta}{2} \approx 67.9°$ y $\delta \approx 46°$: el **halo de 46°** más raro y más débil.`,
            },
            {
              type: 'mcq',
              title: "Perros del sol",
              prompt: r`A veces, en lugar de un anillo completo, aparecen dos puntos brillantes a 22° a la izquierda y a la derecha de un Sol bajo: **sundogs**. ¿Qué tienen de diferente los cristales?`,
              choices: [
                { t: "Los cristales de placas planas caen horizontalmente, como hojas que caen, por lo que sus prismas apuntan en una sola dirección.", ok: true },
                { t: "Los cristales son mucho más grandes.", why: "El tamaño no es la clave. La orientación es: los cristales alineados envían luz a puntos específicos en lugar de a un anillo completo." },
                { t: "Los cristales giran rápidamente.", why: "Lo que importa es la orientación constante y alineada de las placas que caen." },
              ],
              explain: r`Los cristales en forma de placa caen con sus caras planas horizontales, por lo que sus caras laterales verticales actúan como prismas sólo para la luz que entra horizontalmente. Eso concentra la luz del halo en dos puntos al nivel del Sol: los perros del sol (parhelia).`,
            },
            {
              type: 'interactive',
              title: "Amontonándose a 22°",
              body: r`La luz pasa a través de dos caras de un cristal de hielo hexagonal que se encuentran en $60°$, como un prisma. La desviación depende del ángulo en el que entra. Encuentra el ángulo de entrada que desvía la luz **menos**.`,
              widget: {
                kind: 'graph', xmin: 14, xmax: 90, ymin: 15, ymax: 50, grid: false, height: 260, axes: { xlabel: "ángulo de entrada (°)", ylabel: "desviación (°)", xticks: 10, yticks: 5, xAt: 14, yAt: 15 },
                params: { i: { min: 14, max: 90, step: 0.5, value: 70, label: "ángulo de entrada", color: 'teal', format: (v) => `${v.toFixed(1)}°` } },
                curves: [{ f: (x) => { const r = Math.PI / 180, a = Math.asin(Math.sin(x * r) / 1.31); return x + Math.asin(1.31 * Math.sin(60 * r - a)) / r - 60; }, color: 'violet', width: 3 }, { f: () => 21.84, color: 'teal', dash: true }],
                points: [{ x: (p) => p.i, y: (p) => { const r = Math.PI / 180, a = Math.asin(Math.sin(p.i * r) / 1.31); return p.i + Math.asin(1.31 * Math.sin(60 * r - a)) / r - 60; }, color: 'coral' }],
                readout: (p) => { const r = Math.PI / 180, a = Math.asin(Math.sin(p.i * r) / 1.31), e = Math.asin(1.31 * Math.sin(60 * r - a)) / r; return `salidas en ${e.toFixed(1)}° · desviación **${(p.i + e - 60).toFixed(2)}°**`; },
                goal: (p) => Math.abs(p.i - 40.9) < 0.7,
                hint: "El mínimo es por donde la luz pasa simétricamente: sale con el mismo ángulo por el que entró.",
                solution: { i: 41 },
              },
              explain: r`Aproximadamente en $41°$ la luz pasa simétricamente y se desvía al mínimo, aproximadamente $22°$. Cerca del mínimo, la curva es plana, por lo que una amplia gama de ángulos de entrada dan casi $22°$: los cristales inclinados aleatoriamente envían mucha luz a ese ángulo y ninguna a los más pequeños, formando un anillo con bordes afilados de radio $22°$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Halo en anchos de Luna",
              prompt: r`El halo común tiene un radio de $22°$. La Luna aparece alrededor de $0.5°$ de ancho. ¿Cuántos anchos de Luna tiene el radio del halo?`,
              unit: "Anchos de luna",
              answer: 44,
              explain: r`$\frac{22}{0.5} = 44$ Diámetros de la Luna: mucho mayores de lo que la mayoría de la gente espera. Una mano con el brazo extendido y los dedos extendidos (del pulgar al meñique) abarca aproximadamente 20°, una forma práctica de reconocer el halo de 22°.`,
            },
          ],
          recap: [
            "Los cristales de hielo hexagonales actúan como prismas de 60°.",
            "Una desviación mínima de aproximadamente 22° crea el halo de 22°.",
            "Las placas alineadas horizontalmente forman perros solares al lado del Sol.",
          ],
        },
        {
          id: 'mirages',
          title: "Espejismos",
          summary: "Doblando la luz en el aire",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Rayos que vuelven a subir",
              body: r`El aire justo encima de una carretera caliente es más fino, por lo que la luz se curva **hacia arriba** a medida que roza la carretera. Trace los rayos desde un ojo a 1,5 m de altura, mirando hacia la carretera en ángulos pequeños (la altura se estira enormemente). Sube la calefacción.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 300, ymin: 0, ymax: 3, grid: false, height: 260, axes: { xlabel: "distancia a lo largo del camino (m)", ylabel: "altura (m)", xticks: 50, yticks: 1 },
                params: { k: { min: 0, max: 3, step: 0.05, value: 1, label: "calentar (doblar)", color: 'coral', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => { const out = [], K = p.k * 1e-4; for (let deg = 0.2; deg <= 1.81; deg += 0.2) { const a = Math.tan((deg * Math.PI) / 180); let d = '', hit = false; for (let x = 0; x <= 300; x += 2) { const y = 1.5 - a * x + 0.5 * K * x * x; if (y < 0) { hit = true; break; } if (y > 3) break; d += (d ? 'L' : 'M') + plot.X(x).toFixed(1) + ' ' + plot.Y(y).toFixed(1); } out.push(s('path', { d, fill: 'none', stroke: hit ? 'var(--amber)' : 'var(--blue)', 'stroke-width': 2 })); } out.push(s('circle', { cx: plot.X(0), cy: plot.Y(1.5), r: 6, class: 'fl-ink' })); return out; },
                readout: (p) => { if (p.k === 0) return "sin doblarse: cada rayo descendente llega a la carretera (ámbar)"; const ac = Math.sqrt(2 * p.k * 1e-4 * 1.5); return `los rayos apuntan a menos de **${((ac * 180) / Math.PI).toFixed(2)}°** curva hacia abajo y regresan al cielo (azul) · “agua” aparece desde aproximadamente ${(1.5 / ac).toFixed(0)} m de distancia`; },
              },
              after: r`Un rayo azul comenzó hacia abajo pero terminó en el cielo, por lo que cuando miras hacia abajo ves el cielo, aparentemente tendido en el camino: parece un charco. Cuanto más caliente es el camino, más pronunciados son los ángulos que giran hacia atrás y más cerca aparece el “agua”. El agua de los espejismos siempre retrocede a medida que te acercas, porque en realidad es sólo el cielo.`,
            },
            {
              type: 'mcq',
              title: "Agua en el camino",
              prompt: r`En un día caluroso, un camino más adelante parece tener charcos de agua relucientes que desaparecen a medida que te acercas. ¿Qué estás viendo realmente?`,
              choices: [
                { t: "Luz del cielo, inclinada hacia arriba por el aire caliente cerca de la carretera, para que puedas ver el cielo reflejado.", ok: true },
                { t: "Charcos reales que se evaporan rápidamente.", why: "Retroceden a medida que te acercas, lo que los charcos reales no servirían." },
                { t: "Radiación de calor brillando", why: "La radiación de calor de la carretera es infrarroja e invisible. Lo que ves es un tragaluz doblado." },
              ],
              explain: r`El aire justo encima de una carretera caliente es más caliente y menos denso, por lo que la luz viaja un poco más rápido allí. La luz del cielo que desciende en un ángulo poco profundo se curva gradualmente **hacia arriba**, como una bola que rueda sobre un recipiente poco profundo, y llega al ojo desde abajo. Tu cerebro lo interpreta como el cielo reflejado en el agua: un **espejismo inferior**.`,
            },
            {
              type: 'mcq',
              title: "Barcos en el cielo",
              prompt: r`Sobre un mar frío, con aire más cálido arriba, los barcos y las costas distantes a veces parecen elevados, estirados o incluso al revés sobre el horizonte. ¿Qué causa esto?`,
              choices: [
                { t: "Un espejismo superior: la luz se inclina hacia el aire frío más denso, por lo que los objetos parecen más altos de lo que son", ok: true },
                { t: "Reflejos de las nubes", why: "Las nubes no se reflejan como espejos. Las capas de temperatura del aire desvían la luz." },
                { t: "Un espejismo inferior, como un camino caliente.", why: "Debajo del objeto aparecen espejismos inferiores; aquí el aire cerca de la superficie es más frío, no más caliente." },
              ],
              hint: "La luz se inclina hacia un aire más frío y denso, lo opuesto a la carretera caliente. Sobre un mar frío, el aire denso está en el fondo, por lo que la luz de un barco lejano se curva hacia abajo en su camino hacia usted. Mirando hacia atrás a lo largo de ese rayo curvo, ¿dónde parece estar el barco?",
              explain: r`Cuando el aire frío y denso se encuentra bajo aire cálido, la luz se curva hacia abajo, siguiendo la curva de la Tierra, y los objetos más allá del horizonte pueden aparecer a la vista. Las versiones complejas y cambiantes se llaman **Fata Morgana**, en honor a que la hechicera decía que conjuraba castillos en el aire.`,
            },
            {
              type: 'numeric',
              title: "Luz diurna adicional",
              prompt: r`Cerca del ecuador el Sol se hunde a aproximadamente 0,25° por minuto. Si la refracción eleva su imagen 0,5°, ¿cuántos minutos extra de luz solar se añade eso al atardecer?`,
              unit: "minutos",
              answer: 2,
              wrong: [{ v: 0.5, why: "Divide el ascensor por la tarifa: 0,5 ÷ 0,25." }],
              explain: r`$\frac{0.5}{0.25} = 2$ minutos, al amanecer y al atardecer cada uno, por lo que la refracción añade unos 4 minutos de luz al día. Cerca de los polos, donde el Sol cruza el horizonte con una inclinación poco profunda, el efecto puede durar mucho más.`,
            },
            {
              type: 'mcq',
              title: "Ver el sol después del atardecer",
              prompt: r`La atmósfera de la Tierra desvía la luz de los objetos cercanos al horizonte aproximadamente 0,5°, aproximadamente el ancho del Sol. ¿Qué significa eso al atardecer?`,
              choices: [
                { t: "Cuando ves que el borde inferior del Sol toca el horizonte, el Sol ya está geométricamente justo debajo de él.", ok: true },
                { t: "Las puestas de sol ocurren 0,5° antes de lo que deberían", why: "La refracción eleva la imagen, por lo que el Sol es visible durante más tiempo, no durante menos tiempo." },
                { t: "Nada: el efecto es demasiado pequeño para notarlo.", why: "Medio grado equivale aproximadamente a todo el ancho del Sol, lo que añade un par de minutos de luz diurna." },
              ],
              explain: r`La refracción eleva la imagen del Sol aproximadamente en su propio diámetro, por lo que permanece visible unos minutos más de lo que lo haría de otra manera. Debido a que el borde inferior está más elevado que el superior, el Sol poniente también parece **aplastado**. Y en aire muy claro, la última astilla puede destellar en verde: el famoso destello verde.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El destello verde",
              prompt: r`Justo cuando el último rayo del Sol se pone sobre un horizonte marino despejado, a veces parpadea en verde durante uno o dos segundos. ¿Qué causa esto?`,
              choices: [
                { t: r`La atmósfera desvía la luz azul-verde un poco más que la roja, por lo que la imagen verde del borde superior del Sol se pone en último lugar.`, ok: true },
                { t: r`El océano refleja luz verde.`, why: r`El efecto está en el aire, no en el agua: también se ve en horizontes desérticos.` },
                { t: r`Es una imagen residual en el ojo.`, why: r`Ha sido fotografiada, por lo que es luz real, no una ilusión.` },
              ],
              explain: r`La refracción (que eleva el Sol poniente más de medio grado) es ligeramente más fuerte para longitudes de onda más cortas, por lo que las imágenes del Sol en diferentes colores se apilan, con el verde en la parte superior. El azul generalmente se dispersa, dejando al verde como el último color visible, especialmente cuando un espejismo magnifica el efecto.`,
            },
          ],
          recap: [
            "Los gradientes de temperatura en el aire desvían la luz.",
            "Los espejismos de la carretera son imágenes distorsionadas del cielo.",
            "La refracción atmosférica eleva y aplasta el Sol poniente.",
          ],
        },
      ],
    },
    {
      title: "Dispersión y Difracción",
      summary: "Cielos azules y anillos alrededor de la Luna.",
      lessons: [
        {
          id: 'bluesky',
          title: "Por qué el cielo es azul",
          summary: "Dispersión de Rayleigh",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Dispersión por moléculas",
              body: r`Las moléculas de aire son mucho más pequeñas que la longitud de onda de la luz. Cuando la luz pasa, sus electrones oscilan y estos vuelven a irradiar luz en todas direcciones: **dispersión**. Lord Rayleigh demostró en 1871 que la fuerza de esta dispersión es tan
$$\text{dispersión} \propto \frac{1}{\lambda^4}$$
Las longitudes de onda cortas (azul) se dispersan mucho más que las largas (rojas). El cielo azul es la luz del sol dispersada hacia nosotros desde toda la atmósfera.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cuatro veces más fuerte",
              prompt: r`En comparación con la luz roja a 700 nm, encuentre la longitud de onda que se dispersa **cuatro veces** más fuertemente.`,
              widget: {
                kind: 'graph', xmin: 380, xmax: 720, ymin: 0, ymax: 12, grid: 40, gridY: 2, height: 260, axes: { xlabel: "longitud de onda (nm)", ylabel: "dispersión (rojo = 1)", xAt: 380 },
                params: { lam: { min: 380, max: 700, step: 1, value: 600, slider: false } },
                curves: [{ f: (x) => rayleigh(x), color: 'blue', width: 3 }, { f: () => 4, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.lam, y: (p) => rayleigh(p.lam), drag: { x: 'lam' }, color: 'violet' }],
                extra: ({ plot, s }) => Array.from({ length: 80 }, (_, i) => { const lam = 380 + i * 4; return s('rect', { x: plot.X(lam), y: plot.Y(0.6), width: plot.X(lam + 4) - plot.X(lam) + 0.5, height: plot.Y(0) - plot.Y(0.6), fill: `hsl(${hueOf(Math.max(400, Math.min(700, lam)))}, 85%, 55%)` }); }),
                readout: (p) => r`${p.lam} nm: $\left(\frac{700}{${p.lam}}\right)^4 = ${rayleigh(p.lam).toFixed(2)}$ disperso veces más fuerte que el rojo`,
                goal: (p) => Math.abs(rayleigh(p.lam) - 4) < 0.03,
                hint: r`Necesitas $\frac{700}{\lambda} = \sqrt[4]{4} = \sqrt2$.`,
                solution: { lam: 495 },
              },
              explain: r`$\lambda = \frac{700}{\sqrt2} \approx 495$ nm, azul verdoso. Reducir a la mitad la longitud de onda multiplicaría la dispersión por 16. Esa marcada dependencia es la razón por la que el cielo despejado es azul en lugar de blanco.`,
            },
            {
              type: 'numeric',
              title: "Violeta versus rojo",
              prompt: r`¿Cuántas veces más se dispersa la luz violeta (400 nm) que la roja (700 nm)? (1 decimal).`,
              unit: '×',
              answer: rayleigh(400),
              tol: 0.06,
              wrong: [{ v: 1.75, tol: 0.01, why: "Eleva la relación a la cuarta potencia." }],
              explain: r`$\left(\frac{700}{400}\right)^4 \approx 9.4$. Entonces, ¿por qué el cielo no es violeta? La luz del sol contiene menos violeta que azul, algo de violeta se absorbe en las partes altas de la atmósfera y nuestros ojos son mucho menos sensibles al violeta. La mezcla que vemos parece azul cielo.`,
            },
            {
              type: 'mcq',
              title: "Atardeceres rojos",
              prompt: r`¿Por qué los atardeceres son rojos y naranjas?`,
              choices: [
                { t: "La luz del sol atraviesa mucho más aire cerca del horizonte, por lo que la mayor parte del azul se dispersa fuera del haz antes de llegar a ti.", ok: true },
                { t: "El sol es más fresco por la tarde.", why: "La temperatura del Sol no cambia durante un día; el camino a través del aire lo hace." },
                { t: "El polvo en el aire es rojo.", why: "El polvo puede realzar los colores, pero incluso el aire perfectamente limpio produce atardeceres rojos." },
              ],
              explain: r`Al atardecer, la luz atraviesa aproximadamente 40 veces más atmósfera que al mediodía. Con el azul disperso (para hacer que el cielo azul de otra persona esté más al oeste), lo que queda es rojo y naranja. Las erupciones volcánicas, como la del Krakatoa en 1883, han provocado espectaculares atardeceres en todo el mundo.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no violeta?",
              prompt: r`La luz violeta se dispersa incluso con más fuerza que la azul. Entonces, ¿por qué el cielo se ve azul en lugar de violeta?`,
              choices: [
                { t: r`La luz del sol contiene menos violeta, parte se absorbe en las partes altas de la atmósfera y nuestros ojos son menos sensibles a ella.`, ok: true },
                { t: r`La luz violeta no se puede dispersar`, why: r`Está más disperso que el azul; Otros factores inclinan la balanza.` },
                { t: r`El cielo realmente es violeta`, why: r`Un espectrómetro encuentra la mayor parte de la energía dispersa en el azul, y nuestros ojos contribuyen al efecto.` },
              ],
              explain: r`El espectro disperso alcanza su punto máximo en azul-violeta, pero los sensores de color de nuestros ojos responden a la mezcla informando "azul cielo", una mezcla de azul con algo de verde y un poco de violeta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Nubes blancas",
              prompt: r`Si el azul se dispersa más, ¿por qué las nubes son blancas en lugar de azules?`,
              choices: [
                { t: "Las gotas de las nubes son mucho más grandes que la longitud de onda de la luz y dispersan todos los colores aproximadamente por igual.", ok: true },
                { t: "Las nubes contienen pigmento blanco.", why: "Las nubes son sólo gotas de agua; su color proviene de cómo dispersan la luz." },
                { t: "Las nubes absorben la luz azul", why: "El agua absorbe muy poca luz visible en distancias tan cortas." },
              ],
              explain: r`La ley $1/\lambda^4$ de Rayleigh sólo es válida para partículas mucho más pequeñas que la longitud de onda. Las gotas de alrededor de 10 µm de diámetro dispersan todas las longitudes de onda de manera similar (dispersión de Mie), por lo que las nubes parecen blancas o grises cuando son lo suficientemente gruesas como para bloquear la luz.`,
            },
          ],
          recap: [
            r`La dispersión de Rayleigh por moléculas es $1/\lambda^4$: el azul es el que más se dispersa.`,
            "Largos caminos por el aire al atardecer dejan rojos y naranjas.",
            "Las gotas grandes dispersan todos los colores por igual, por lo que las nubes son blancas.",
          ],
        },
        {
          id: 'coronas',
          title: 'Coronas',
          summary: "Medir gotas con un anillo",
          icon: 'moon',
          steps: [
            {
              type: 'explain',
              title: "Anillos cerca de la Luna",
              body: r`Una nube delgada que pasa frente a la Luna a menudo muestra un pequeño anillo de color que la abraza: una **corona**. Es mucho más pequeño que un halo de 22° y proviene de la **difracción** de pequeñas gotas de agua, cada una de las cuales actúa como un pequeño obstáculo circular.

El ángulo con el primer anillo oscuro es de aproximadamente
$$\theta \approx 1.22\,\frac{\lambda}{d}$$
donde $d$ es el diámetro de la gota. Las gotas más pequeñas dan coronas más grandes.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mide las gotas",
              prompt: r`Una corona alrededor de la Luna tiene su primer anillo oscuro a **2°**. Encuentra el diámetro de la gota (para luz verde, 550 nm).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 8, grid: 5, gridY: 1, height: 260, axes: { xlabel: "diámetro de la gota (μm)", ylabel: "radio de la corona (°)" },
                params: { d: { min: 4, max: 60, step: 0.1, value: 40, slider: false } },
                curves: [{ f: (x) => (x > 3 ? coronaDeg(x) : NaN), color: 'violet', width: 3 }, { f: () => 2, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.d, y: (p) => Math.min(8, coronaDeg(p.d)), drag: { x: 'd' }, color: 'teal' }],
                readout: (p) => r`gotas $${p.d.toFixed(1)}\ \mu$m: radio de corona $${coronaDeg(p.d).toFixed(2)}°$`,
                goal: (p) => Math.abs(coronaDeg(p.d) - 2) < 0.02,
                hint: r`$d = \frac{1.22\lambda}{\theta}$, con $\theta$ en radianes ($2° = 0.0349$ rad).`,
                solution: { d: 19.2 },
              },
              explain: r`$d = \frac{1.22 \times 550 \times 10^{-9}}{0.0349} \approx 19\ \mu$m, típico de las gotas de las nubes. Los meteorólogos alguna vez usaron coronas para estimar el tamaño de las gotas del suelo.`,
            },
            {
              type: 'mcq',
              title: "¿Qué color afuera?",
              prompt: r`El borde exterior de cada anillo de corona es rojo y el borde interior azulado. ¿Por qué?`,
              choices: [
                { t: "Las longitudes de onda más largas se difractan en ángulos más grandes", ok: true },
                { t: "La luz roja se refracta más", why: "En refracción (arcoíris) el violeta se curva más. La difracción favorece longitudes de onda largas para ángulos amplios." },
                { t: "La luz roja es más brillante.", why: "El orden proviene de la longitud de onda, no del brillo." },
              ],
              explain: r`Desde $\theta \propto \lambda$, los anillos rojos (700 nm) se encuentran aproximadamente 1,6 veces más lejos que los violetas (430 nm). Los arcoíris y los halos surgen de la refracción; las coronas y las glorias provienen de la difracción, por lo que sus órdenes de color difieren.`,
            },
            {
              type: 'numeric',
              title: "Coronas de polen",
              prompt: r`En primavera, pueden aparecer coronas en cielos despejados a partir de granos de polen. Una corona de polen de abedul tiene su primer anillo a aproximadamente 1,4°. Al tratar el polen como si fuera gotitas, estime el tamaño del grano en µm. (Número entero más cercano).`,
              unit: 'µm',
              answer: Math.round((1.22 * 550e-9) / ((1.4 * Math.PI) / 180) * 1e6),
              tol: 1,
              wrong: [{ v: 19, why: "Una corona más pequeña significa partículas más grandes: use 1,4°." }],
              explain: r`$d = \frac{1.22 \times 550 \times 10^{-9}}{0.0244} \approx 27\ \mu$m, cercano al polen de abedul real (alrededor de 20 a 30 µm). Las coronas de polen suelen ser ovaladas porque los granos no son esferas.`,
            },
            {
              type: 'mcq',
              title: "¿Corona o halo?",
              prompt: r`Un pequeño anillo de color que abraza la Luna, de unos pocos grados de ancho, frente a un anillo grande de 22° de afuera. ¿Qué causa cada uno?`,
              choices: [
                { t: r`La pequeña corona es la difracción de pequeñas gotas de agua; el halo de 22° es la refracción a través de cristales de hielo`, ok: true },
                { t: r`Ambos son refracción del hielo.`, why: r`El halo de 22° es; una corona proviene de la difracción de las gotas.` },
                { t: r`Ambos son reflejos de las nubes.`, why: r`Tampoco es un reflejo.` },
              ],
              explain: r`Las coronas se hacen más grandes a medida que las gotas se hacen más pequeñas (ángulo $\propto \lambda/d$), por lo que varían de una noche a otra. Los halos son siempre de 22° porque dependen únicamente del ángulo de 60° de los cristales de hielo y del índice de refracción del hielo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Nubes iridiscentes",
              prompt: r`A veces, los finos bordes de las nubes cerca del Sol brillan con rosas y verdes pastel. ¿Qué te dice esto sobre las gotas que hay allí?`,
              choices: [
                { t: "Son pequeños y de tamaño similar, por lo que sus anillos de difracción están alineados; diferentes tamaños en diferentes parches dan diferentes colores", ok: true },
                { t: "Hay petróleo en las nubes", why: "Parece una película de aceite, pero los colores provienen de la difracción de las gotas." },
                { t: "La nube está hecha de prismas de hielo.", why: "Los prismas de hielo forman halos a 22°; La iridiscencia proviene de la difracción de pequeñas gotas." },
              ],
              explain: r`Las nubes frescas y recién formadas tienen gotas pequeñas y uniformes: perfectas para la difracción de colores. Cada parche muestra el color difractado hacia usted por su propio tamaño de gota, pintando la nube como nácar.`,
            },
          ],
          recap: [
            "Las coronas son anillos de difracción de pequeñas gotas o granos.",
            r`Ángulo del anillo $\theta \approx 1.22\lambda/d$: gotas más pequeñas, anillos más grandes.`,
            "La difracción pone el rojo afuera, lo contrario de los arcos basados ​​en la refracción.",
          ],
        },
        {
          id: 'polarised-sky',
          title: "El cielo polarizado",
          summary: "Un patrón oculto que las abejas pueden ver",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "La luz dispersa se clasifica",
              body: r`Cuando la luz solar se dispersa en las moléculas del aire, la luz dispersada se **polariza**: su campo eléctrico vibra principalmente en una dirección. El efecto depende del ángulo $\theta$ entre la luz del sol y la dirección en la que miras. Para la dispersión Rayleigh ideal, el **grado de polarización** es
$$P = \frac{\sin^2\theta}{1 + \cos^2\theta},$$
cero mirando hacia (o directamente lejos de) el Sol, y mayor en $90°$ de él.`,
            },
            {
              type: 'mcq',
              title: "Al atardecer",
              prompt: r`El sol se pone en el horizonte. ¿En qué parte del cielo está la luz más polarizada?`,
              choices: [
                { t: "En una banda que pasa por encima, a 90° del Sol", ok: true },
                { t: "Cerca del sol poniente", why: r`Mirando cerca del Sol, $\theta$ es pequeño y la polarización es débil.` },
                { t: "Igualmente en todas partes", why: "La polarización depende en gran medida del ángulo del Sol." },
              ],
              explain: r`La banda de máxima polarización es un gran círculo a 90° del Sol. Al atardecer, atraviesa el cenit, de norte a sur (si el sol se pone por el oeste). Gire las gafas de sol polarizadas mientras mira hacia arriba y el cielo se oscurecerá y aclarará.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Medio polarizado",
              prompt: r`Encuentra el ángulo desde el Sol en el que la luz está exactamente **50%** polarizada (en el lado entre el Sol y la banda de 90°).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 180, ymin: 0, ymax: 1.05, grid: false, height: 260, axes: { xlabel: "ángulo desde el Sol (°)", ylabel: "grado de polarización", xticks: 30, yticks: 0.25 },
                params: { th: { min: 0, max: 180, step: 0.1, value: 30, label: "ángulo", color: 'blue', format: (v) => `${v.toFixed(1)}°` } },
                curves: [{ f: (x) => { const t = (x * Math.PI) / 180; return Math.sin(t) ** 2 / (1 + Math.cos(t) ** 2); }, color: 'violet', width: 3 }, { f: () => 0.5, color: 'muted', dash: true }],
                points: [{ x: (p) => p.th, y: (p) => { const t = (p.th * Math.PI) / 180; return Math.sin(t) ** 2 / (1 + Math.cos(t) ** 2); }, color: 'blue' }],
                readout: (p) => { const t = (p.th * Math.PI) / 180; return `polarización **${((100 * Math.sin(t) ** 2) / (1 + Math.cos(t) ** 2)).toFixed(1)}%**`; },
                goal: (p) => Math.abs(p.th - 54.74) < 0.3,
                hint: r`$\sin^2\theta = \frac12(1 + \cos^2\theta)$ conduce a $\cos^2\theta = \frac13$.`,
                solution: { th: 54.7 },
              },
              explain: r`$\cos^2\theta = \frac13$ da $\theta \approx 54.7°$ (y $125.3°$ en el otro lado). En el cielo real, la dispersión múltiple y la neblina reducen la polarización: incluso a 90°, en un día despejado sólo alcanza aproximadamente el 75%.`,
            },
            {
              type: 'mcq',
              title: "Navegando por el patrón",
              prompt: r`Las abejas pueden ver la polarización. ¿Por qué es útil cuando el Sol está escondido detrás de una nube?`,
              choices: [
                { t: "Un trozo de cielo azul revela el patrón de polarización, a partir del cual se puede calcular la dirección del Sol.", ok: true },
                { t: "La luz polarizada es más brillante, por lo que pueden ver a través de las nubes.", why: "No es más brillante. El patrón de direcciones codifica dónde está el Sol." },
                { t: "Les permite ver flores ultravioleta.", why: "Esa es una habilidad diferente (visión UV). La polarización ayuda con la navegación." },
              ],
              explain: r`El patrón de direcciones de polarización en el cielo se organiza alrededor del Sol, por lo que incluso una pequeña porción de cielo azul revela su posición. Algunos historiadores piensan que los marineros vikingos pueden haber usado "piedras solares" de calcita de la misma manera.`,
            },
            {
              type: 'numeric',
              title: "Sesenta grados",
              prompt: r`¿Cuál es el grado ideal de polarización en $60°$ del Sol? (Porcentaje).`,
              unit: '%',
              answer: 60,
              tol: 0.5,
              explain: r`$\sin^2 60° = 0.75$ y $1 + \cos^2 60° = 1.25$, entonces $P = \frac{0.75}{1.25} = 60\%$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cuarenta y cinco grados",
              prompt: r`¿Cuál es el grado ideal de polarización en $45°$ del Sol? (Porcentaje, 1 decimal).`,
              unit: '%',
              answer: 100 / 3,
              tol: 0.1,
              explain: r`$\sin^2 45° = \cos^2 45° = \frac12$, entonces $P = \frac{0.5}{1.5} = \frac13 \approx 33.3\%$.`,
            },
          ],
          recap: [
            "La claraboya dispersa está polarizada, más fuertemente a 90° del Sol.",
            r`Grado ideal de polarización: $P = \sin^2\theta / (1 + \cos^2\theta)$.`,
            "Los insectos (y quizás los vikingos) se guían por ese patrón.",
          ],
        },
      ],
    },
  ],
};
