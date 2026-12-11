import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);
const V_UNIT = 7.9; // km/s: circular speed at Earth's surface
const R0 = 1.08; // launch radius (Earth radii): a ~500 km mountain

const GN = 6.674e-11, ME = 5.972e24, RE = 6.371e6;
// circular orbit period (hours) at altitude h (km) above Earth
const orbitHours = (hkm) => (2 * Math.PI * Math.sqrt(((RE + hkm * 1e3) ** 3) / (GN * ME))) / 3600;
// Io's period (days) around a planet of mass M × 10^27 kg, at 421,700 km
const ioDays = (M) => (2 * Math.PI * Math.sqrt((4.217e8) ** 3 / (GN * M * 1e27))) / 86400;

// phasing: the chaser (40° behind) brakes into a lower, faster ellipse and meets the target one lap later
const PHASE = (() => {
  const gap = (40 * Math.PI) / 180, Tp = 2 * Math.PI - gap, a = (Tp / (2 * Math.PI)) ** (2 / 3), rp = 2 * a - 1, e = (1 - rp) / (1 + rp);
  const ellipse = (tt) => {
    const M = Math.PI + (2 * Math.PI * tt) / Tp;
    let E = M;
    for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)), r = a * (1 - e * Math.cos(E));
    return [r * Math.cos(Math.PI + nu), r * Math.sin(Math.PI + nu)];
  };
  return { gap, Tp, a, rp, ellipse, t0: 1.5 };
})();

export default {
  id: 'gravity',
  subject: 'physics',
  title: "Gravedad y órbitas",
  level: "Intermedio",
  cover: 'gravity',
  tagline: "De manzanas que caen a lunas en órbita: la ley universal de Newton.",
  description: r`Descubra que la fuerza que empuja una manzana hacia abajo también mantiene a la Luna en su órbita. Dispara la bala de cañón de Newton a la órbita, descubre las leyes del movimiento planetario de Kepler, calcula lo que se necesita para escapar de la Tierra por completo, coloca satélites en órbitas útiles y pesa la Tierra, Júpiter y el Sol.`,
  prereq: "Fuerzas y leyes de Newton",
  chapters: [
    {
      title: "Gravitación Universal",
      summary: "Una ley para manzanas, lunas y planetas.",
      lessons: [
        {
          id: 'newton-gravity',
          title: "La ley del cuadrado inverso",
          summary: "Cómo la gravedad se debilita con la distancia",
          icon: 'atom',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "La manzana y la luna",
              body: r`La leyenda dice que Newton vio caer una manzana y se preguntó: ¿la misma fuerza llega hasta la Luna?`,
              prompt: "Si la gravedad llega a la Luna, ¿por qué la Luna no cae sobre la Tierra?",
              choices: [
                { t: "Está cayendo, pero se mueve hacia los lados tan rápido que sigue fallando.", ok: true },
                { t: "La gravedad no llega tan lejos", why: "La gravedad se debilita con la distancia, pero nunca se apaga. Es lo que mantiene a la Luna en órbita." },
                { t: "La Luna es demasiado pesada para ser arrastrada", why: "Los objetos más pesados se tiran con más fuerza, no menos." },
              ],
              hint: "La gravedad atrae a la Luna hacia la Tierra. Pero la Luna también se mueve muy rápido hacia los lados. Pensemos en una pelota lanzada de lado: cae, pero también se desplaza.",
              explain: r`La Luna cae hacia la Tierra todo el tiempo. Pero también se mueve lateralmente a aproximadamente 1 km/s, por lo que a medida que cae, la superficie de la Tierra se curva debajo de ella. Eso es lo que es una órbita: caer para siempre y siempre desaparecer.`,
            },
            {
              type: 'explain',
              title: "La ley de gravitación de Newton.",
              body: r`Cada masa atrae a todas las demás masas con una fuerza.
$$F = \frac{G\,m_1 m_2}{r^2}$$
donde $r$ es la distancia entre sus centros y $G = 6.67 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$ es una pequeña constante universal.

La fuerza es proporcional a cada masa e **inversamente proporcional al cuadrado de la distancia**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5.2, ymin: 0, ymax: 1.1, grid: 1, gridY: 0.25, height: 280, axes: { xlabel: "distancia (×r)", ylabel: "fuerza", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { d: { min: 1, max: 5, step: 0.5, value: 2, label: "distancia", color: 'violet', format: (v) => `${fix(v, 1)}×` } },
                curves: [{ f: (x) => 1 / (x * x), color: 'violet', from: () => 0.95 }],
                points: [{ x: (p) => p.d, y: (p) => 1 / (p.d * p.d), color: 'violet' }],
                readout: (p) => r`A ${fix(p.d, 1)} veces la distancia, la fuerza es $\frac{1}{${fix(p.d, 1)}^2} = ${f2(100 / (p.d * p.d))}\%$ tan fuerte`,
              },
            },
            {
              type: 'mcq',
              title: "El doble de lejos",
              prompt: "Dos asteroides se alejan el doble de distancia. ¿Qué sucede con la fuerza gravitacional entre ellos?",
              cols: 2,
              choices: [
                { t: "Se vuelve ¼ tan fuerte", ok: true },
                { t: "Se vuelve ½ tan fuerte", why: r`La fuerza es $1/r^2$: duplicar $r$ la divide por $2^2 = 4$.` },
                { t: "sigue igual", why: "La gravedad se debilita con la distancia." },
                { t: "Se vuelve 4 veces más fuerte", why: "Al separarse se debilita la gravedad." },
              ],
              explain: r`$F \propto \frac{1}{r^2}$, por lo que duplicar $r$ da $\frac{1}{4}$ de la fuerza. La luz y el sonido se distribuyen en el mismo cuadrado inverso.`,
            },
            {
              type: 'numeric',
              title: "Prueba de la Luna de Newton",
              body: r`La Luna está aproximadamente 60 veces más lejos del centro de la Tierra que tú (estás a 1 radio de la Tierra de ella). En la superficie de la Tierra, la gravedad produce una aceleración de 9,8 m/s².`,
              prompt: "¿Qué aceleración le da la gravedad de la Tierra a la Luna, en m/s²?",
              unit: 'm/s²',
              answer: 9.8 / 3600,
              tol: 0.0001,
              wrong: [
                { v: 9.8 / 60, tol: 0.001, why: r`La gravedad disminuye con el **cuadrado** de la distancia: dividir por $60^2 = 3600$.` },
                { v: 9.8, tol: 0.01, why: "La gravedad es mucho más débil a esa distancia." },
              ],
              explain: r`$\frac{9.8}{60^2} = \frac{9.8}{3600} \approx 0.0027$ m/s². Luego, Newton calculó la aceleración necesaria para mantener la Luna en su trayectoria circular, utilizando su distancia y su órbita de 27,3 días. Era el mismo número. Esta fue la primera evidencia de que la gravedad es **universal**.`,
            },
            {
              type: 'mcq',
              title: "¿Quién tira más fuerte?",
              prompt: "La tierra te atrae. Tiras de la Tierra. ¿Qué fuerza es mayor?",
              choices: [
                { t: "son exactamente iguales", ok: true },
                { t: "La atracción de la Tierra sobre ti", why: r`La fórmula $\frac{Gm_1m_2}{r^2}$ es simétrica en las dos masas. Además, la tercera ley de Newton dice que el par debe ser igual.` },
                { t: "Tu atracción en la Tierra", why: "Las fuerzas son iguales. Sólo difieren las aceleraciones." },
              ],
              explain: r`Las fuerzas son iguales (tercera ley de Newton), pero la enorme masa de la Tierra significa que su aceleración es de aproximadamente $10^{-23}$ m/s², demasiado pequeña para notarla.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos personas",
              prompt: r`Dos personas de 70 kg se encuentran a 1 m de distancia. ¿Cuál es la fuerza gravitacional entre ellos? ($G = 6.67 \times 10^{-11}$) Da tu respuesta en micronewtons (μN, millonésimas de newton).`,
              unit: 'μN',
              answer: (6.67e-11 * 70 * 70) / 1e-6,
              tol: 0.005,
              wrong: [{ v: (6.67e-11 * 140) / 1e-6, tol: 0.0005, why: r`Multiplica las masas, no las sumes: $70 \times 70 = 4900$.` }],
              explain: r`$F = \frac{6.67 \times 10^{-11} \times 70 \times 70}{1^2} \approx 3.3 \times 10^{-7}$ N $\approx 0.33$ µN. Eso es menos que el peso de un grano de arena. La gravedad es, con diferencia, la fuerza más débil de la naturaleza. Sólo lo notamos porque la Tierra es muy masiva.`,
            },
          ],
          recap: [
            r`$F = Gm_1m_2/r^2$: cada masa atrae a todas las demás masas.`,
            "Duplica la distancia y la fuerza cae a una cuarta parte.",
            "La misma gravedad que hace caer las manzanas mantiene a la Luna en órbita.",
          ],
        },
        {
          id: 'other-worlds',
          title: "Peso en otros mundos",
          summary: 'g = GM/R²',
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Saltando a la luna",
              prompt: "Los astronautas en la Luna rebotaban fácilmente. En comparación con la Tierra, su masa en la Luna era...",
              choices: [
                { t: "lo mismo", ok: true },
                { t: "Aproximadamente ⅙ tanto", why: "Su *peso* era aproximadamente ⅙, pero la masa (la cantidad de materia) no cambia." },
                { t: "Cero", why: "La misa nunca desaparece. Y la Luna tiene gravedad, sólo que más débil." },
              ],
              explain: r`La misa es la misma en todas partes. **El peso** (la fuerza de la gravedad) depende de dónde te encuentres. La gravedad de la superficie de la Luna es aproximadamente $\tfrac16$ de la de la Tierra.`,
            },
            {
              type: 'explain',
              title: "Gravedad superficial",
              body: r`En la superficie de un planeta con masa $M$ y radio $R$, la gravedad sobre un planeta de masa $m$ es $\frac{GMm}{R^2}$. Divide por $m$ para obtener la aceleración:
$$g = \frac{GM}{R^2}$$
Un planeta más masivo atrae con más fuerza. Un radio mayor te aleja de su centro, lo que debilita la atracción.

| mundo | $g$ (m/s²) |
|---|---|
| luna | 1.6 |
| Marte | 3.7 |
| tierra | 9.8 |
| Júpiter (cimas de nubes) | 24.8 |`,
            },
            {
              type: 'numeric',
              title: "Pésate en Marte",
              prompt: r`Un astronauta de 60 kg se encuentra en Marte ($g = 3.7$ m/s²). ¿Cuál es su peso?`,
              unit: 'N',
              answer: 222,
              tol: 0.5,
              wrong: [
                { v: 588, tol: 0.5, why: "Ese es su peso en la Tierra. Utilice la gravedad de Marte." },
                { v: 60, why: "Esa es su masa, en kg. El peso es mg." },
              ],
              explain: r`$W = mg = 60 \times 3.7 = 222$ N, aproximadamente el 38% de su peso de 588 N en la Tierra.`,
            },
            {
              type: 'mcq',
              title: "Doble planeta",
              prompt: "Un planeta tiene la misma masa que la Tierra pero el doble de radio. ¿Cuál es su gravedad superficial?",
              cols: 2,
              choices: [
                { t: "Una cuarta parte de la Tierra", ok: true },
                { t: "La mitad de la Tierra", why: r`$g = GM/R^2$: duplicar $R$ divide $g$ por 4.` },
                { t: "El doble de la Tierra", why: "Un radio mayor te aleja del centro, por lo que la gravedad es más débil." },
                { t: "Lo mismo que el de la Tierra", why: r`El radio está en la fórmula, al cuadrado.` },
              ],
              explain: r`$g \propto \frac{1}{R^2}$, por lo que el doble del radio con la misma masa da $\frac14 g$.`,
            },
            {
              type: 'interactive',
              title: "Un salto a un mundo pequeño",
              body: r`Para mundos con la misma densidad que la Tierra, la gravedad superficial es proporcional al radio: $g = 9.8\ \text{m/s}^2 \times \frac{R}{6371\ \text{km}}$. Un salto que se eleva 0,5 m en la Tierra se eleva $0.5\ \text{m} \times \frac{9.8}{g}$. Encuentra el radio donde se eleva el mismo salto **1,5 m**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 1.2, ymin: -1.25, ymax: 1.55, grid: false, axes: false, maxWidth: 300,
                params: { R: { min: 500, max: 12000, step: 1, value: 4000, label: "radio", color: 'blue', format: (v) => `${v} km` } },
                extra: ({ plot, p, s }) => { const r = p.R / 12000, rE = 6371 / 12000, h = Math.min(0.5, 0.5 * (6371 / p.R) * 0.1); return [s('circle', { cx: plot.X(0), cy: plot.Y(1 - r), r: plot.X(r) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }), s('circle', { cx: plot.X(0), cy: plot.Y(1 - rE), r: plot.X(rE) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4', opacity: 0.7 }), s('circle', { cx: plot.X(0), cy: plot.Y(1 + 0.05 + h), r: 6, class: 'fl-coral' })]; },
                readout: (p) => { const g = (9.8 * p.R) / 6371; return `g = **${g.toFixed(2)} m/s²** · el salto se eleva **${((0.5 * 9.8) / g).toFixed(2)} m** (discontinuo: tamaño de la Tierra)`; },
                goal: (p) => Math.abs((0.5 * 9.8) / ((9.8 * p.R) / 6371) - 1.5) < 0.003,
                hint: "Tres veces la altura necesita un tercio de la gravedad, es decir, un tercio del radio.",
                solution: { R: 2124 },
              },
              explain: r`Un tercio del radio de la Tierra, unos **2.120 km**, proporciona un tercio de la gravedad y un salto tres veces más alto. La Luna (1.737 km) es aún más pequeña, pero también menos densa, por lo que su gravedad es sólo una sexta parte de la de la Tierra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pesar Marte",
              body: r`Desde $g = GM/R^2$, la gravedad y el tamaño de la superficie de un planeta revelan su masa: $M = gR^2/G$. (La constante $G$ fue medida por primera vez por Henry Cavendish en 1798).`,
              prompt: r`En Marte, $g = 3.71$ m/s² y $R = 3.39 \times 10^6$ m. Con $G = 6.67 \times 10^{-11}$, ¿cuál es la masa de Marte, en unidades de $10^{23}$ kg?`,
              unit: r`$\times 10^{23}$ kilos`,
              answer: (3.71 * 3.39e6 ** 2) / 6.67e-11 / 1e23,
              tol: 0.05,
              wrong: [{ v: (3.71 * 3.39e6) / 6.67e-11 / 1e23, tol: 0.0001, why: r`Cuadre el radio: $M = gR^2/G$.` }],
              explain: r`$M = \frac{gR^2}{G} = \frac{3.71 \times (3.39 \times 10^6)^2}{6.67 \times 10^{-11}} \approx 6.4 \times 10^{23}$ kg, aproximadamente una décima parte de la masa de la Tierra (el valor moderno es $6.42 \times 10^{23}$ kg). La misma fórmula pesa cualquier mundo cuyo tamaño y gravedad superficial podamos medir, incluida la propia Tierra, como lo muestra una lección posterior.`,
            },
          ],
          recap: [
            r`Gravedad superficial $g = GM/R^2$: más masa tira con más fuerza, un radio mayor tira más débil.`,
            "La misa es la misma en todas partes. Peso = mg cambia de un mundo a otro.",
            "La medición de G permitió pesar la Tierra.",
          ],
        },
      ],
    },
    {
      title: "Órbitas",
      summary: "Cayendo en todo el mundo.",
      lessons: [
        {
          id: 'cannonball',
          title: "La bala de cañón de Newton",
          summary: "Lo suficientemente rápido como para seguir perdiendo",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¡Fuego!",
              body: r`Newton imaginó un cañón en la cima de una enorme montaña. El nuestro tiene 500 kilómetros de altura, aproximadamente donde vuela la Estación Espacial, y no hay aire. Dispara a diferentes velocidades y observa hacia dónde va la bala de cañón.`,
              widget: {
                kind: 'orbit', r0: R0, unitSpeed: V_UNIT, view: 3.4, height: 420, ready: true,
                params: { v: { min: 0.3, max: 1.5, step: 0.01, value: 0.6, label: '$v$' } },
                readout: (p, res) => (res ? (res.kind === 'crash' ? "Se curvó un poco alrededor del planeta y luego golpeó el suelo." : res.kind === 'escape' ? "¡Escapó al espacio!" : `Dio la vuelta completa: ¡${res.shape === 'circle' ? "una órbita circular" : "una órbita elíptica"}!`) : "Pulsa **Fuego**."),
              },
              after: "Los tiros lentos retroceden. Los disparos más rápidos aterrizan más lejos, porque el planeta se curva debajo de ellos. Lo suficientemente rápido y el suelo se curva tan rápido como cae la pelota: nunca aterriza. Más rápido aún, se escapa.",
            },
            {
              type: 'interactive',
              title: "Un circulo perfecto",
              body: r`Encuentra la velocidad de lanzamiento que da una órbita **circular**, una que se mantiene a la misma altura en todos los sentidos.`,
              widget: {
                kind: 'orbit', r0: R0, unitSpeed: V_UNIT, view: 3.4, height: 420, needRun: true, preview: false,
                params: { v: { min: 0.7, max: 1.2, step: 0.01, value: 0.8, label: '$v$' } },
                readout: (p, res) => (res ? { crash: "Cayó de nuevo al suelo. Inténtalo más rápido.", escape: "Demasiado rápido: ¡se escapó!", circle: "¡Una órbita circular perfecta!", ellipse: "Una elipse: da toda la vuelta, pero cambia su altura." }[res.shape] : `Velocidad de lanzamiento: ${f2(p.v * V_UNIT)} km/s`),
                goal: (p, res) => (res && res.shape === 'circle' ? true : { ok: false, msg: !res ? "¡Dispara primero!" : res.shape === 'ellipse' ? (p.v > 1 / Math.sqrt(R0) ? "Elíptica: la órbita se aleja cada vez más. Prueba un poco más lento." : "Elíptica: la órbita se acerca más. Inténtalo un poco más rápido.") : res.kind === 'crash' ? "Cayó hacia atrás. Inténtalo más rápido." : "Se escapó. Inténtalo mucho más lento." }),
                solution: { v: 0.96 },
              },
              explain: r`Una órbita circular necesita exactamente la velocidad a la que la gravedad proporciona la fuerza necesaria para curvar el camino en un círculo: $v = \sqrt{GM/r}$. A 500 km de altura, eso equivale a unos **7,6 km/s**, aproximadamente 27.000 km/h.`,
            },
            {
              type: 'explain',
              title: "Velocidad orbital",
              body: r`Moverse en un círculo de radio $r$ a una velocidad $v$ necesita una aceleración **centrípeta** (centrada) de $\frac{v^2}{r}$. Para una órbita, la gravedad le proporciona:
$$\frac{GM}{r^2} = \frac{v^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}$$
Observa que la masa del satélite se cancela. Una pelota de tenis y una estación espacial a la misma altura orbitan a la misma velocidad.`,
            },
            {
              type: 'mcq',
              title: "Órbita más alta",
              prompt: "En comparación con una órbita baja, un satélite en una órbita circular más alta se mueve...",
              cols: 2,
              choices: [
                { t: "Más lentamente", ok: true },
                { t: "Más rápido", why: r`$v = \sqrt{GM/r}$: un $r$ más grande significa un $v$ más pequeño. La gravedad es más débil allí arriba, por lo que se necesita menos velocidad.` },
                { t: "A la misma velocidad", why: r`La velocidad orbital depende de $r$.` },
              ],
              explain: r`Más alto significa una gravedad más débil, por lo que una velocidad más lenta la equilibra. La Estación Espacial (a unos 400 km de altura) da una vuelta en aproximadamente 90 minutos. La Luna (a 384.000 km de distancia) tarda unos 27 días.`,
            },
            {
              type: 'numeric',
              title: "La velocidad de la estación espacial",
              prompt: r`La ISS orbita a 400 km de altura, a 6.771 km del centro de la Tierra. Su velocidad es $\sqrt{\frac{GM}{r}}$ con $GM = 3.986 \times 10^{14}$ m³/s². ¿Cuánto es, en km/s? (2 decimales.)`,
              unit: 'km/s',
              answer: Math.sqrt(3.986e14 / 6.771e6) / 1000,
              tol: 0.01,
              explain: r`Aproximadamente 7,67 km/s, una vuelta a la Tierra cada 92 minutos. Esa es la bala de cañón de Newton, disparada lo suficientemente rápido como para no tocar el suelo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Geoestacionario",
              body: r`Los satélites de comunicaciones en órbita **geoestacionaria** tardan exactamente un día en dar la vuelta, por lo que permanecen sobre el mismo lugar de la Tierra. El radio de su órbita es de unos 42.000 km.`,
              prompt: "¿Aproximadamente a qué velocidad viajan, en km/s? (Velocidad = circunferencia ÷ tiempo, y 1 día = 86,400 s.)",
              unit: 'km/s',
              answer: (2 * Math.PI * 42000) / 86400,
              tol: 0.05,
              wrong: [{ v: 42000 / 86400, tol: 0.01, why: r`La distancia alrededor es la circunferencia, $2\pi r$, no $r$.` }],
              explain: r`$v = \frac{2\pi r}{T} = \frac{2\pi \times 42{,}000}{86{,}400} \approx 3.1$ km/s, mucho más lento que los 7,7 km/s de la Estación Espacial, tal como predice $v = \sqrt{GM/r}$ para una órbita más alta.`,
            },
          ],
          recap: [
            "Una órbita es una caída libre con suficiente velocidad lateral como para no tocar el suelo.",
            r`Velocidad de órbita circular: $v = \sqrt{GM/r}$, independiente de la masa del satélite.`,
            "Las órbitas más altas son más lentas y tardan más.",
          ],
        },
        {
          id: 'kepler',
          title: "Leyes de Kepler",
          summary: "Elipses, áreas iguales y T² ∝ a³",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "No es un círculo",
              prompt: "¿Qué forma tienen las órbitas de los planetas alrededor del Sol?",
              cols: 2,
              choices: [
                { t: "elipses", ok: true },
                { t: "círculos perfectos", why: "La mayoría están cerca de círculos, pero no exactamente. Johannes Kepler demostró en 1609 que Marte se mueve en una elipse." },
                { t: "Espirales", why: "Los planetas vuelven al mismo camino en cada órbita." },
              ],
              hint: "Mediciones cuidadosas muestran que cada planeta está un poco más cerca del Sol en algunas épocas del año que en otras. ¿Qué forma se ajusta a eso?",
              explain: r`**Primera ley** de Kepler (1609): los planetas se mueven en elipses, con el Sol en un **foco** (no en el centro). La órbita de la Tierra es casi circular, pero la de Marte está notablemente alargada.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Áreas iguales en tiempos iguales",
              body: r`Lancen un planeta desde su punto más lejano. Las cuñas de colores son barridas en la **misma cantidad de tiempo**.`,
              widget: {
                kind: 'orbit', r0: 4, view: 4.6, height: 420, sun: true, planetClass: 'fl-amber', showKepler: true, sweepEvery: 3.5, speed: 6, ready: true,
                params: { v: { min: 0.32, max: 0.5, step: 0.01, value: 0.36, label: '$v$', format: (v) => `${v.toFixed(2)}` } },
                readout: () => "Las cuñas cercanas al Sol son cortas y anchas. A lo lejos son largos y delgados.",
              },
              after: r`**Segunda ley** de Kepler: una línea que va del Sol a un planeta barre áreas iguales en tiempos iguales. Entonces, los planetas se mueven **más rápido cuando están más cerca** del Sol y más lento cuando están más lejos. La Tierra es más rápida a principios de enero, en su punto más cercano.`,
            },
            {
              type: 'mcq',
              title: "Velocidad del cometa",
              prompt: "Un cometa en una órbita larga y alargada se acerca al Sol y luego se aleja mucho. ¿Dónde se mueve más rápido?",
              choices: [
                { t: "En su punto más cercano al Sol", ok: true },
                { t: "En su punto más lejano", why: "Lejos del sol se arrastra. Áreas iguales significan que las cuñas largas y delgadas tardan tanto como las cortas y anchas cerca del Sol." },
                { t: "Se mueve a una velocidad constante", why: "Sólo las órbitas circulares tienen velocidad constante." },
              ],
              explain: r`Cerca del Sol, el cometa tiene que recorrer rápidamente una amplia cuña, por lo que corre. La energía cuenta la misma historia: caer hacia adentro convierte la energía potencial en energía cinética. El cometa Halley se mueve unas 60 veces más rápido en su punto más cercano que en el más lejano.`,
            },
            {
              type: 'explain',
              title: "La tercera ley",
              body: r`La **tercera ley** de Kepler (1619) vincula el tamaño de una órbita con su período. Si $T$ se mide en años y $a$ (la mitad del ancho más largo de la elipse) en AU (distancia promedio de la Tierra al Sol):
$$T^2 = a^3$$
Más tarde Newton lo derivó de su ley de gravedad. Para una órbita circular, $v = \sqrt{GM/r}$ y $T = 2\pi r/v$, lo que da $T^2 \propto r^3$.`,
            },
            {
              type: 'numeric',
              title: "Año en Marte",
              prompt: "Marte orbita a aproximadamente 1,52 AU. ¿Cuánto dura un año marciano, en años terrestres?",
              unit: "años",
              answer: Math.sqrt(1.52 ** 3),
              tol: 0.02,
              wrong: [
                { v: 1.52, tol: 0.01, why: r`$T^2 = a^3$, entonces $T = a^{3/2}$, no $a$.` },
                { v: 1.52 ** 3, tol: 0.02, why: r`Ese es $T^2$. Saca la raíz cuadrada.` },
              ],
              explain: r`$T = \sqrt{1.52^3} = \sqrt{3.51} \approx 1.87$ años. El valor medido es 1,88 años.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Planeta distante",
              prompt: "Un planeta tarda 8 años en orbitar alrededor del Sol. ¿Qué tan lejos está, en AU?",
              unit: 'AU',
              answer: 4,
              wrong: [
                { v: 8, why: r`$a^3 = T^2 = 64$, entonces $a = \sqrt[3]{64}$.` },
                { v: 64, why: r`Ese es $a^3$. Toma la raíz cúbica.` },
                { v: Math.sqrt(8), tol: 0.01, why: r`$a = T^{2/3}$, no $T^{1/2}$.` },
              ],
              explain: r`$a^3 = T^2 = 64$, entonces $a = 4$ AU. (Eso es entre Marte y Júpiter, en el cinturón de asteroides).`,
            },
          ],
          recap: [
            "Primera ley: las órbitas son elipses, con el Sol en uno de sus focos.",
            "Segunda ley: áreas iguales en tiempos iguales, por lo que los planetas son más rápidos cuando están más cerca.",
            r`Tercera ley: $T^2 = a^3$ (en años y AU). Se deduce de la gravedad de Newton.`,
          ],
        },
        {
          id: 'escape',
          title: "Velocidad de escape",
          summary: "Dejando para siempre",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Tíralo lo suficientemente fuerte",
              prompt: "Ignorando la resistencia del aire, ¿puedes lanzar algo tan rápido que nunca vuelva a caer?",
              choices: [
                { t: "Sí, a partir de cierta velocidad se escapa para siempre.", ok: true },
                { t: "No, la gravedad siempre lo hace retroceder eventualmente.", why: "La gravedad se debilita con la distancia. Lo suficientemente rápido y ralentiza el objeto pero nunca lo detiene." },
                { t: "Sólo si llega a la Luna", why: "Escapar no depende de alcanzar nada. Depende de la velocidad versus la gravedad." },
              ],
              explain: r`Debido a que la gravedad se debilita a medida que $1/r^2$, la energía total "cuesta arriba" necesaria para subir hasta el final es **finita**. Lánzalo con más energía cinética que esa y el objeto se alejará para siempre, desacelerando pero sin detenerse.`,
            },
            {
              type: 'interactive',
              title: "Libérate",
              body: r`Volvamos a nuestro cañón. Encuentra una velocidad de lanzamiento que haga que la bala de cañón **escapare**.`,
              widget: {
                kind: 'orbit', r0: R0, unitSpeed: V_UNIT, view: 3.4, height: 420, needRun: true,
                params: { v: { min: 0.9, max: 1.6, step: 0.01, value: 1.1, label: '$v$' } },
                readout: (p, res) => (res ? { crash: "Cayó hacia atrás.", escape: "¡Escapó!", circle: "Orbitando, pero no escapando.", ellipse: "Una elipse larga, pero aún regresa. ¡Más rápido!" }[res.shape] : `Velocidad de lanzamiento: ${f2(p.v * V_UNIT)} km/s`),
                goal: (p, res) => (res && res.kind === 'escape' ? true : { ok: false, msg: !res ? "¡Dispara primero!" : "Regresó. Inténtalo más rápido." }),
                solution: { v: 1.45 },
              },
              explain: r`Desde esta altura, el escape tarda unos **10,8 km/s**. Todo lo que sea más lento traza una elipse y regresa. Eso es exactamente $\sqrt2 \approx 1.41$ veces la velocidad de la órbita circular.`,
            },
            {
              type: 'explain',
              title: "La fórmula de la velocidad de escape",
              body: r`La energía necesaria para ascender desde la distancia $R$ hasta salir de la gravedad de un planeta es $\frac{GMm}{R}$. Establezca la energía cinética igual a ella:
$$\tfrac12 m v^2 = \frac{GMm}{R} \quad\Rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}} = \sqrt2 \times v_\text{órbita}$$
Desde la superficie de la Tierra, $v_\text{esc} \approx 11.2$ km/s, unos 40.000 km/h.`,
            },
            {
              type: 'numeric',
              title: "Comparar",
              prompt: "Cerca de la superficie de la Tierra, la velocidad de la órbita circular es de unos 7,9 km/s. ¿Cuál es la velocidad de escape?",
              unit: 'km/s',
              answer: 7.9 * Math.SQRT2,
              tol: 0.05,
              wrong: [{ v: 15.8, tol: 0.05, why: r`Es $\sqrt2$ veces la velocidad de la órbita, no 2 veces.` }],
              explain: r`$v_\text{esc} = \sqrt2 \times 7.9 \approx 11.2$ km/s.`,
            },
            {
              type: 'mcq',
              title: "El aire que le falta a la Luna",
              prompt: "¿Por qué la Luna casi no tiene atmósfera y la Tierra sí?",
              choices: [
                { t: "Su velocidad de escape es baja (2,4 km/s), por lo que escapan moléculas de gas que se mueven rápidamente.", ok: true },
                { t: "La Luna está demasiado fría para el gas", why: "De hecho, el frío ayuda a mantener los gases. El principal problema es la débil gravedad de la Luna." },
                { t: "La Luna está demasiado lejos del Sol.", why: "La Luna y la Tierra están a la misma distancia del Sol." },
              ],
              explain: r`Las moléculas de gas giran a cientos de metros por segundo y algunas van mucho más rápido. Con una velocidad de escape de sólo 2,4 km/s, la Luna fue liberando lentamente los gases que tenía. Los 11,2 km/s de la Tierra retienen nitrógeno y oxígeno (aunque ha perdido la mayor parte de su hidrógeno y helio).`,
            },
            {
              type: 'explain',
              kicker: "Panorama general",
              title: "Agujeros negros",
              body: r`Si se aprieta una masa en un radio lo suficientemente pequeño, su velocidad de escape excede la velocidad de la luz, $c$. Al configurar $v_\text{esc} = c$ se obtiene el **radio Schwarzschild**:
$$R_s = \frac{2GM}{c^2}$$
Nada, ni siquiera la luz, puede escapar de su interior: eso es un **agujero negro**. Para convertirse en una, la Tierra tendría que ser aplastada hasta convertirla en una bola con un radio de unos 9 mm, aproximadamente del tamaño de una canica. (La derivación correcta necesita la relatividad general de Einstein, pero da la misma fórmula).`,
            },
          ],
          recap: [
            r`Velocidad de escape $v_\text{esc} = \sqrt{2GM/R} = \sqrt2 \times$ la velocidad de la órbita circular.`,
            "Aproximadamente 11,2 km/s desde la Tierra y 2,4 km/s desde la Luna.",
            "Cuando la velocidad de escape supera la velocidad de la luz, se tiene un agujero negro.",
          ],
        },
      ],
    },
    {
      title: "Satélites y básculas",
      summary: "Órbitas útiles y pesaje de planetas.",
      lessons: [
        {
          id: 'satellites',
          title: "Órbitas de satélites",
          summary: "Baja, media y geoestacionaria",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Velocidad y periodo",
              body: r`Para una órbita circular de radio $r$ alrededor de un planeta de masa $M$, la gravedad proporciona exactamente la fuerza centrípeta:
$$\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}, \qquad T = 2\pi\sqrt{\frac{r^3}{GM}}$$
Las órbitas más altas son **más lentas** y tardan **más tiempo**. Recuerda que $r$ se mide desde el **centro** del planeta: suma el radio del planeta y la altitud.`,
            },
            {
              type: 'numeric',
              title: "La estación espacial",
              prompt: r`La Estación Espacial Internacional orbita a unos 400 km de altura. ¿Cuánto tiempo dura una órbita, en minutos? (Radio de la Tierra 6.371 km, $GM = 3.99 \times 10^{14}$ m³/s²; minuto más cercano).`,
              unit: "min",
              answer: Math.round(orbitHours(400) * 60),
              tol: 1,
              wrong: [{ v: Math.round((2 * Math.PI * Math.sqrt((4e5) ** 3 / (GN * ME))) / 60), tol: 2, why: "Utiliza la distancia desde el centro de la Tierra: 6.771 km." }],
              explain: r`El radio orbital es $6371+400=6771$ km. En metros son $6{,}771\times10^6$ m. Con ese radio, $T=2\pi\sqrt{(6{,}771\times10^6)^3/(3{,}99\times10^{14})}\approx5542$ s. Cada minuto tiene 60 segundos, así que $5542/60\approx92{,}4$ min. Al minuto más cercano son **92 minutos**. La tripulación ve unos 16 amaneceres al día, viajando a casi 7,7 km/s.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Geoestacionario",
              prompt: r`Un satélite que orbita una vez por día sidéreo (23,93 horas) sobre el ecuador permanece sobre el mismo punto de la Tierra. Arrastra para encontrar su altitud.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50000, ymin: 0, ymax: 40, grid: 5000, gridY: 5, height: 260, padL: 44, axes: { xlabel: "altitud (km)", ylabel: "período (horas)", xfmt: (v) => `${v / 1000}k` },
                params: { h: { min: 200, max: 50000, step: 10, value: 20000, slider: false } },
                curves: [{ f: (h) => orbitHours(h), color: 'violet', width: 3 }, { f: () => 23.93, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.h, y: (p) => orbitHours(p.h), drag: { x: 'h' }, color: 'teal' }],
                readout: (p) => r`altitud ${p.h.toLocaleString('es-ES')} km: período $${orbitHours(p.h).toFixed(2)}$ h, velocidad $${(Math.sqrt(GN * ME / (RE + p.h * 1e3)) / 1000).toFixed(2)}$ km/s`,
                goal: (p) => Math.abs(orbitHours(p.h) - 23.93) < 0.02,
                hint: r`Resuelve $r^3 = \frac{GMT^2}{4\pi^2}$, luego resta el radio de la Tierra.`,
                solution: { h: 35790 },
              },
              explain: r`A unos **35.790 km** de altura (42.160 km del centro de la Tierra). Arthur C. Clarke popularizó la idea de utilizar dichas órbitas para las comunicaciones en 1945. Las antenas parabólicas de televisión por satélite apuntan a un punto fijo en el cielo porque el satélite parece colgar allí.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué sobre el ecuador?",
              prompt: r`¿Por qué un satélite geoestacionario debe orbitar por encima del ecuador y no por encima, digamos, de Londres?`,
              choices: [
                { t: "Cada órbita está centrada en el centro de la Tierra; sólo una órbita ecuatorial permanece en el plano de giro de la Tierra", ok: true },
                { t: "La gravedad es más débil sobre el ecuador.", why: "La pequeña diferencia no importa. La órbita debe rodear el centro de la Tierra." },
                { t: "Podría flotar sobre Londres si fuera lo suficientemente rápido", why: "Una órbita inclinada hacia Londres oscilaría al norte y al sur del ecuador cada día." },
              ],
              explain: r`El plano de una órbita pasa por el centro de la Tierra. Una órbita inclinada de 24 horas traza una figura de ocho en el cielo. Para flotar sobre un punto fijo, la órbita debe estar en el plano ecuatorial, razón por la cual los satélites geoestacionarios aparecen bajos en el cielo del sur del Reino Unido.`,
            },
            {
              type: 'numeric',
              title: "Satélites GPS",
              prompt: r`Los satélites GPS orbitan dos veces por día sidéreo (período de 11,97 h). Usando la tercera ley de Kepler ($r \propto T^{2/3}$), ¿cómo se compara su radio orbital con el radio geoestacionario (42,160 km)? Dáselo en miles de km. (Miles más cercanos).`,
              unit: "mil kilómetros",
              answer: Math.round(42.16 * 0.5 ** (2 / 3)),
              tol: 0.6,
              wrong: [{ v: 21, why: r`Reducir a la mitad el período divide el radio por $2^{2/3} \approx 1.59$, no por 2.` }],
              explain: r`$42{,}160 \times 2^{-2/3} \approx 26{,}560$ km del centro, a unos 20.200 km de altura: las órbitas terrestres medias utilizadas por los sistemas de navegación.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ponerse al día",
              prompt: r`Una nave espacial sigue a la Estación Espacial unos kilómetros en la misma órbita. Para alcanzarlo, ¿en qué dirección debería encender primero su motor?`,
              choices: [
                { t: "Hacia atrás (para reducir la velocidad), cayendo a una órbita más baja y más rápida", ok: true },
                { t: "Hacia adelante (para acelerar), obviamente", why: "Acelerar eleva la órbita, que es más lenta: se quedaría más atrás." },
                { t: "Directo hacia la estación", why: "La mecánica orbital no es tan sencilla: el empuje cambia la forma de la órbita." },
              ],
              explain: r`Reducir la velocidad te lleva a una órbita más baja con un período más corto, por lo que alcanzas el objetivo; luego aceleras para volver a subir a su altitud. Los astronautas de Gemini 4 descubrieron esto de la manera más difícil en 1965, cuando intentaron volar directamente hacia su objetivo y siguieron alejándose.`,
            },
            { /*anim:gravity*/
              type: 'explain',
              kicker: "Explora",
              title: "Reduzca la velocidad para ponerse al día",
              body: r`El {coral:chaser} está 40° detrás del {blue:target} en la misma órbita circular. Mira lo que sucede cuando enciende su motor **hacia atrás**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 420,
                animate: { param: 't', speed: 1.1, max: 10, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { gap, Tp, ellipse, t0 } = PHASE, t = p.t, els = [];
                  const target = [Math.cos(gap + t), Math.sin(gap + t)];
                  let chaser, burn = false;
                  if (t < t0) chaser = [Math.cos(t), Math.sin(t)];
                  else if (t < t0 + Tp) { const q = ellipse(t - t0); const a0 = t0; chaser = [q[0] * Math.cos(a0) - q[1] * Math.sin(a0), q[0] * Math.sin(a0) + q[1] * Math.cos(a0)]; burn = t - t0 < 0.25; }
                  else chaser = [Math.cos(t - Tp), Math.sin(t - Tp)];
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(0.3) - plot.X(0), class: 'fl-teal', opacity: 0.8 }));
                  // the phasing ellipse
                  const pts = [];
                  for (let i = 0; i <= 120; i++) { const q = ellipse((Tp * i) / 120); pts.push([q[0] * Math.cos(t0) - q[1] * Math.sin(t0), q[0] * Math.sin(t0) + q[1] * Math.cos(t0)]); }
                  if (t >= t0) els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  els.push(s('circle', { cx: plot.X(target[0]), cy: plot.Y(target[1]), r: 9, class: 'fl-blue', stroke: 'var(--card)', 'stroke-width': 2 }));
                  els.push(s('circle', { cx: plot.X(chaser[0]), cy: plot.Y(chaser[1]), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 }));
                  if (burn) els.push(s('circle', { cx: plot.X(chaser[0]), cy: plot.Y(chaser[1]), r: 16, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 3 }));
                  return els;
                },
                readout: (p) => {
                  const { gap, Tp, ellipse, t0 } = PHASE, t = p.t;
                  if (t < t0) return "Misma órbita, misma velocidad: la brecha se mantiene en 40°.";
                  if (t >= t0 + Tp) return "**¡Encuentro!** Una quemadura hacia adelante devuelve al cazador al círculo, justo al lado del objetivo.";
                  const q = ellipse(t - t0), ang = Math.atan2(q[1], q[0]) + t0, d = ((((gap + t - ang) * 180) / Math.PI) % 360 + 360) % 360;
                  return `frenado a una órbita más baja: cae hacia adentro y acelera · espacio ${fix(d > 180 ? d - 360 : d, 0)}°`;
                },
              },
              after: r`Frenar en un punto de la órbita baja el lado **opuesto** de la órbita. El perseguidor cae hacia adentro, acelera a medida que cae y su nueva órbita, más pequeña, tarda menos en recorrer. Una vuelta más tarde, regresa al punto de combustión exactamente cuando lo hace el objetivo. Acelerar habría producido lo contrario: una órbita más grande y más lenta, y el objetivo se habría adelantado más.`,
            },
          ],
          recap: [
            r`Velocidad orbital $v = \sqrt{GM/r}$ y periodo $T = 2\pi\sqrt{r^3/GM}$: cuanto mayor es más lento.`,
            "Las órbitas bajas tardan unos 90 minutos; Las órbitas geoestacionarias se encuentran a 35.790 km sobre el ecuador.",
            "Para ponerse al día en órbita, primero reduzca la velocidad.",
          ],
        },
        {
          id: 'weighing',
          title: "Pesando mundos",
          summary: "De una balanza de laboratorio a Júpiter",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Medición de G",
              body: r`La ley de Newton $F = \frac{GMm}{r^2}$ contiene una constante $G$ que Newton nunca conoció. En 1798, Henry Cavendish lo midió con una **balanza de torsión**: dos pequeñas bolas de plomo en una varilla colgadas de un alambre delgado, con dos grandes bolas de plomo cerca. Su pequeña atracción gravitacional retorció el cable, en una cantidad que él pudo medir a través de un telescopio desde fuera de la habitación (para evitar perturbar el aire).

Su resultado da $G \approx 6.67 \times 10^{-11}$ N m²/kg².`,
            },
            {
              type: 'numeric',
              title: "Una fuerza diminuta",
              prompt: r`Una pelota de plomo de 158 kg se encuentra a 0,23 m (de centro a centro) de una pelota de 0,73 kg. ¿Cuál es la fuerza gravitacional entre ellos, en unidades de $10^{-7}$ N? (2 decimales.)`,
              unit: r`$\times 10^{-7}$ N`,
              answer: (GN * 158 * 0.73) / 0.23 ** 2 / 1e-7,
              tol: 0.01,
              wrong: [{ v: (GN * 158 * 0.73) / 0.23 / 1e-7, tol: 0.02, why: "Cuadra la distancia." }],
              explain: r`$F = \frac{6.67 \times 10^{-11} \times 158 \times 0.73}{0.23^2} \approx 1.46 \times 10^{-7}$ N: aproximadamente el peso de un grano de arena. Cavendish tuvo que proteger su aparato de corrientes de aire y cambios de temperatura para medirlo.`,
            },
            {
              type: 'numeric',
              title: "Pesando la tierra",
              prompt: r`Conociendo $G$, puedes pesar la Tierra: en su superficie, $g = \frac{GM}{R^2}$. Con $g = 9.8$ m/s² y $R = 6.37 \times 10^6$ m, encuentre $M$ en unidades de $10^{24}$ kg. (2 decimales.)`,
              unit: r`$\times 10^{24}$ kilos`,
              answer: (9.8 * 6.37e6 ** 2) / GN / 1e24,
              tol: 0.02,
              wrong: [{ v: (9.8 * 6.37e6) / GN / 1e24, tol: 0.02, why: r`$M = \frac{gR^2}{G}$: eleva al cuadrado el radio.` }],
              explain: r`$M = \frac{9.8 \times (6.37 \times 10^6)^2}{6.67 \times 10^{-11}} \approx 5.96 \times 10^{24}$ kilos. El experimento de Cavendish fue descrito como "pesar el mundo".`,
            },
            {
              type: 'numeric',
              title: "La densidad de la Tierra",
              prompt: r`El volumen de la Tierra es de aproximadamente $1.08 \times 10^{21}$ m³. ¿Cuál es su densidad promedio, en kg/m³? (10 más cercano.)`,
              unit: 'kg/m³',
              answer: Math.round(5.97e24 / 1.08e21 / 10) * 10,
              tol: 10,
              wrong: [{ v: 1810, tol: 20, why: "Dividir masa por volumen: 5,97 × 10²⁴ ÷ 1,08 × 10²¹." }],
              explain: r`$\frac{5.97 \times 10^{24}}{1.08 \times 10^{21}} \approx 5{,}530$ kg/m³, el doble de la densidad de las rocas superficiales (alrededor de 2.700). Así pues, el interior de la Tierra debe ser mucho más denso: tiene un pesado núcleo de hierro.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Pesando a Júpiter",
              prompt: r`Io, la luna de Júpiter, orbita a 421.700 km del centro de Júpiter, una vez cada **1.769 días**. Ajusta la masa de Júpiter hasta que coincida el período orbital previsto.`,
              widget: {
                kind: 'graph', xmin: 0.5, xmax: 3, ymin: 0, ymax: 4, grid: 0.25, gridY: 0.5, height: 260, axes: { xlabel: "Masa de Júpiter (× 10²⁷ kg)", ylabel: "Período de Io (días)", xAt: 0.5 },
                params: { M: { min: 0.5, max: 3, step: 0.01, value: 1, slider: false } },
                curves: [{ f: (M) => ioDays(M), color: 'violet', width: 3 }, { f: () => 1.769, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.M, y: (p) => ioDays(p.M), drag: { x: 'M' }, color: 'teal' }],
                readout: (p) => r`$M = ${p.M.toFixed(2)} \times 10^{27}$ kg: Io orbitaría cada $${ioDays(p.M).toFixed(3)}$ días`,
                goal: (p) => Math.abs(ioDays(p.M) - 1.769) < 0.006,
                hint: r`$M = \frac{4\pi^2 r^3}{G T^2}$.`,
                solution: { M: 1.9 },
              },
              explain: r`$M \approx 1.9 \times 10^{27}$ kg, unas 318 Tierras. Cualquier luna (o nave espacial) que orbita un cuerpo revela su masa de esta manera; así es como conocemos las masas de los planetas, las estrellas y el agujero negro en el centro de nuestra galaxia.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pesando el sol",
              prompt: r`La Tierra orbita alrededor del Sol a $1.5 \times 10^{11}$ m una vez al año ($3.16 \times 10^7$ s). Encuentra la masa del Sol, en unidades de $10^{30}$ kg. (2 decimales.)`,
              unit: r`$\times 10^{30}$ kilos`,
              answer: (4 * Math.PI ** 2 * 1.5e11 ** 3) / (GN * 3.16e7 ** 2) / 1e30,
              tol: 0.02,
              wrong: [{ v: (4 * Math.PI ** 2 * 1.5e11 ** 2) / (GN * 3.16e7 ** 2) / 1e30, tol: 0.02, why: "Cubica el radio." }],
              hint: r`La gravedad suministra la fuerza centrípeta: $\frac{GM}{r^2} = \frac{v^2}{r}$, con velocidad $v = \frac{2\pi r}{T}$. Sustituye y resuelve para $M$: obtienes $M = \frac{4\pi^2 r^3}{G T^2}$.`,
              explain: r`$M = \frac{4\pi^2 (1.5 \times 10^{11})^3}{6.67 \times 10^{-11} \times (3.16 \times 10^7)^2} \approx 2.0 \times 10^{30}$ kg, unas 330.000 Tierras. El Sol posee más del 99,8% de la masa del Sistema Solar.`,
            },
          ],
          recap: [
            "La balanza de torsión de Cavendish midió G en 1798.",
            r`La gravedad superficial da la masa de un planeta: $M = gR^2/G$; La densidad de la Tierra muestra un núcleo denso.`,
            r`Cualquier órbita revela la masa central: $M = 4\pi^2 r^3 / (GT^2)$.`,
          ],
        },
      ],
    },
  ],
};
