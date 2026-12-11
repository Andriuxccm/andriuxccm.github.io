import { fix, sig } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const f1 = (v) => (Math.round(v * 10) / 10).toString();

// draw the Moon's phase as seen from Earth; phi = angle of the Moon around Earth from the Sun direction (0 = new, 180 = full)
function moonPhase(s, cx, cy, R, phiDeg) {
  const phi = (phiDeg * Math.PI) / 180;
  const f = (1 - Math.cos(phi)) / 2;
  const waxing = ((phiDeg % 360) + 360) % 360 <= 180;
  const rx = R * Math.abs(Math.cos(phi));
  const crescent = f < 0.5;
  let d;
  if (waxing) d = `M${cx} ${cy - R} A${R} ${R} 0 0 1 ${cx} ${cy + R} A${rx} ${R} 0 0 ${crescent ? 0 : 1} ${cx} ${cy - R} Z`;
  else d = `M${cx} ${cy - R} A${R} ${R} 0 0 0 ${cx} ${cy + R} A${rx} ${R} 0 0 ${crescent ? 1 : 0} ${cx} ${cy - R} Z`;
  return [s('circle', { cx, cy, r: R, fill: '#2b2a33' }), s('path', { d, fill: '#f3ecd2' })];
}

// hours of daylight at latitude lat (degrees) on day d of the year (0 = 1 Jan)
const decl = (d) => -23.44 * Math.cos((2 * Math.PI * (d + 10)) / 365);
const dayLength = (lat, d) => {
  const x = -Math.tan((lat * Math.PI) / 180) * Math.tan((decl(d) * Math.PI) / 180);
  return (2 * ((Math.acos(Math.max(-1, Math.min(1, x))) * 180) / Math.PI)) / 15;
};
// H–R diagram: x = −log10(T), y = log10(L / L☉); luminosity from radius (R☉) and temperature
const lum = (R, T) => R * R * (T / 5772) ** 4;
const HR_STARS = [["sol", 5772, 1], ["sirio a", 9940, 25], ["vega", 9600, 40], ['Rigel', 12100, 120000], ['Betelgeuse', 3600, 100000], ["Aldebarán", 3900, 440], ["Próxima Cen", 3040, 0.0017], ["sirio b", 25000, 0.056]];
const MAIN_SEQ = [[30000, 1e5], [20000, 2e4], [10000, 40], [7500, 6], [5772, 1], [4500, 0.2], [3500, 0.02], [2800, 0.001]];

// a lumpy grid of galaxies, fixed once (a tiny deterministic shuffle so it doesn't look like a crystal)
const HUBBLE_GAL = (() => {
  const out = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  for (let i = -6; i <= 6; i++) for (let j = -4; j <= 4; j++) out.push([i * 1.1 + 0.5 * rnd(), j * 1.1 + 0.5 * rnd()]);
  return out;
})();
const HUBBLE_HOME = [[0, 0], [2, 1], [-2, -1]].map(([i, j]) => (i + 6) * 9 + (j + 4));

// seen from above the Sun (at the origin): Earth on a circle of radius 7 (1 turn in 365.25 days), the Moon on a circle of radius 1.5 round Earth
// (1 turn among the stars in 27.32 days, both anticlockwise), starting at new moon. Sizes are not to scale.
// 2.4 days a second, a pause at 27.32 days, then slower to 29.53
const lunarDay = (t) => { const t1 = 0.5 + 27.32 / 2.4; return t < t1 ? Math.max(0, (t - 0.5) * 2.4) : t < t1 + 1.8 ? 27.32 : Math.min(29.53, 27.32 + (t - t1 - 1.8) * 1.2); };
const lunarPos = (d) => { const ea = -0.25 + (2 * Math.PI * d) / 365.25, E = [7 * Math.cos(ea), 7 * Math.sin(ea)], ma = -0.25 + Math.PI + (2 * Math.PI * d) / 27.32; return { E, M: [E[0] + 1.5 * Math.cos(ma), E[1] + 1.5 * Math.sin(ma)], ea, ma }; };

export default {
  id: 'astronomy',
  subject: 'physics',
  title: "Astronomía y cosmología",
  level: "Intermedio",
  cover: 'astro',
  tagline: "Fases lunares, estaciones, luz de las estrellas, distancias de las estrellas, diagrama H-R y universo en expansión.",
  description: r`Capte la asombrosa escala del espacio, explique las fases de la Luna y las estaciones, lea la temperatura de una estrella a partir de su color, mida las distancias a las estrellas, mapeelas en el diagrama H-R, siga las estrellas desde su nacimiento hasta su muerte y rastree la expansión del universo hasta el Big Bang.`,
  prereq: "Gravedad y órbitas, y Luz y óptica",
  chapters: [
    {
      title: "Nuestro rincón del espacio",
      summary: "Distancias, estaciones y la Luna.",
      lessons: [
        {
          id: 'scale',
          title: "La escala del espacio",
          summary: "Años luz y mirando hacia atrás en el tiempo",
          icon: 'atom',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "El viaje de la luz del sol",
              prompt: "El Sol está a unos 150 millones de kilómetros de distancia y la luz viaja a 300.000 km/s. ¿Cuántos minutos tarda la luz del sol en llegar hasta nosotros?",
              hint: "Tiempo = distancia ÷ velocidad. Eso da segundos; dividir por 60 para minutos.",
              unit: "mín.",
              answer: 150e6 / 3e5 / 60,
              tol: 0.1,
              wrong: [{ v: 500, tol: 1, why: "Ese es el tiempo en segundos. Dividir por 60." }],
              explain: r`Minutos $\frac{150{,}000{,}000}{300{,}000} = 500$ y $\approx 8.3$. Siempre ves el Sol como era hace unos 8 minutos.`,
            },
            {
              type: 'explain',
              title: "Años luz",
              body: r`Las distancias espaciales son tan grandes que los astrónomos las miden según el tiempo que tarda la luz en atravesarlas. Un **año luz** es la distancia que recorre la luz en un año: aproximadamente $9.5 \times 10^{12}$ km (9,5 billones de km).

| Objeto | Distancia |
|---|---|
| luna | 1,3 segundos luz |
| sol | 8,3 minutos luz |
| Estrella más cercana (Próxima Centauri) | 4,2 años luz |
| Al otro lado de la Vía Láctea | ~100.000 años luz |
| Galaxia de Andrómeda | 2,5 millones de años luz |

Mirar a lo lejos significa mirar atrás en el tiempo: vemos Andrómeda tal como era hace 2,5 millones de años.`,
            },
            {
              type: 'mcq',
              title: "Un modelo a escala",
              prompt: "Si el Sol fuera una toronja (de unos 14 cm de diámetro) en Londres, ¿dónde estaría aproximadamente la estrella más cercana, como otra toronja?",
              choices: [
                { t: "A unos 4.000 km de distancia, aproximadamente la distancia hasta el Sahara", ok: true },
                { t: "Al otro lado de la calle", why: "El espacio está mucho más vacío que eso. A esta escala, la Tierra es un grano de arena a 15 m del pomelo." },
                { t: "en la luna", why: "¡Demasiado lejos! La proporción real la sitúa a unos miles de kilómetros de distancia." },
              ],
              explain: r`El Sol tiene 1,4 millones de kilómetros de diámetro, por lo que la escala es de 1 a 10 mil millones. Próxima Centauri, a $4 \times 10^{13}$ km de distancia, se reduce a unos 4.000 km. En este modelo, la Tierra es un grano de arena a 15 m del pomelo. El espacio está abrumadoramente vacío.`,
            },
            {
              type: 'numeric',
              title: "Mensajes de la Voyager",
              prompt: "En 2024, la sonda espacial Voyager 1 se encontraba a unos 24 mil millones de kilómetros de la Tierra. ¿Cuántas horas tarda una señal de radio (que viaja a la velocidad de la luz) en llegar?",
              unit: "horas",
              answer: 24e9 / 3e5 / 3600,
              tol: 0.3,
              wrong: [{ v: 80000, relTol: 0.01, why: "Eso es en segundos. Dividir por 3600." }, { v: 1333, tol: 2, why: "Eso es en minutos. Divide entre 60 nuevamente." }],
              explain: r`$\frac{24 \times 10^9}{3 \times 10^5} = 80{,}000$ es $\approx 22$ horas, por lo que una pregunta y su respuesta tardaron casi dos días. La Voyager recorre unos 500 millones de kilómetros al año, por lo que a finales de 2026 estará a un día luz de distancia. Sin embargo, la Voyager, nuestra sonda más distante, ha recorrido menos del 0,1% del camino hasta la estrella más cercana.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un viaje logarítmico",
              body: r`Cada paso hacia la derecha multiplica la distancia por 10. Deslízate desde la Luna hasta el borde del universo observable y observa cuánto tarda la luz.`,
              widget: {
                kind: 'graph', xmin: 5, xmax: 24, ymin: 0, ymax: 3, grid: false, height: 236, padB: 54, axes: { xticks: 2, yticks: 10 },
                params: { L: { min: 5, max: 23.6, step: 0.05, value: 8.2, label: "distancia", color: 'violet', format: (v) => `$10^{${v.toFixed(1)}}$ kilómetros` } },
                extra: ({ plot, p, s }) => {
                  const O = [["luna", 3.84e5], ["sol", 1.5e8], ["Neptuno", 4.5e9], ["viajero 1", 2.5e10], ["Próxima Cen.", 4.0e13], ["centro galáctico", 2.5e17], ["Andrómeda", 2.4e19], ["Cúmulo de Virgo", 5e20], ["Borde observable", 4.4e23]];
                  // marker first, so the object names (with a halo) stay readable on top of it
                  const out = [s('line', { x1: plot.X(5), x2: plot.X(24), y1: plot.Y(1.4), y2: plot.Y(1.4), stroke: 'var(--ink-3)', 'stroke-width': 2 }), s('line', { x1: plot.X(p.L), x2: plot.X(p.L), y1: plot.Y(0.95), y2: plot.Y(1.85), stroke: 'var(--violet)', 'stroke-width': 4, 'stroke-linecap': 'round' })];
                  O.forEach(([n, d], i) => { const x = Math.log10(d); out.push(s('circle', { cx: plot.X(x), cy: plot.Y(1.4), r: 5, class: 'fl-teal' }), s('text', { x: plot.X(x), y: plot.Y(i % 2 ? 0.55 : 2.05), 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: n })); });
                  out.push(s('text', { x: (plot.left + plot.right) / 2, y: plot.bottom + 40, 'text-anchor': 'middle', class: 'axis-label', text: "distancia (potencias de 10 km)" }));
                  return out;
                },
                readout: (p) => { const d = 10 ** p.L, sec = d / 299792; const t = sec < 120 ? `${sec.toFixed(1)} segundos` : sec < 7200 ? `${(sec / 60).toFixed(1)} minutos` : sec < 2 * 86400 ? `${(sec / 3600).toFixed(1)} horas` : sec < 2 * 3.156e7 ? `${(sec / 86400).toFixed(0)} días` : `${(sec / 3.156e7).toPrecision(3)} años`; return `${d.toExponential(1)} km · luz tarda **${t}**`; },
              },
              after: r`De la Luna (1,3 segundos luz) a Próxima Centauri (4,2 años luz) hay un factor de unos 100 millones; desde allí hasta el borde del universo observable hay otro factor de 10 mil millones. En una escala lineal, todo lo que hay cerca estaría reducido a un solo punto, razón por la cual los astrónomos piensan en potencias de diez.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Una estrella que se ha ido?",
              prompt: "Miras una estrella a 1.000 años luz de distancia. ¿Podría haber explotado ya?",
              choices: [
                { t: "Sí: vemos la luz que envió hace 1.000 años.", ok: true },
                { t: "No: lo veríamos desaparecer inmediatamente.", why: "Las noticias de la explosión viajan a la velocidad de la luz, por lo que no nos llegarán hasta dentro de 1.000 años." },
              ],
              explain: r`La luz que llega a tus ojos abandonó la estrella hace 1.000 años. Si explotó desde entonces, la noticia sigue en camino. Cada mirada al cielo nocturno es una mirada al pasado.`,
            },
          ],
          recap: [
            "Un año luz es la distancia que recorre la luz en un año: unos 9,5 billones de kilómetros.",
            "La luz del sol tarda unos 8,3 minutos en llegar a la Tierra. La estrella más cercana está a 4,2 años luz de distancia.",
            "Mirar más lejos significa ver más atrás en el tiempo.",
          ],
        },
        {
          id: 'moon-seasons',
          title: "Fases y estaciones",
          summary: "Geometría en el cielo",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Orbita la luna",
              body: r`La luz del sol viene por la derecha. Arrastra la Luna alrededor de la Tierra y observe cómo se ve desde la Tierra (recuadro).`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 4.2, ymin: -2.3, ymax: 2.3, grid: false, axes: false, maxWidth: 560,
                params: { a: { min: 0, max: 360, step: 5, value: 135, slider: false } },
                points: [{ x: (p) => 1.7 * Math.cos((p.a * Math.PI) / 180), y: (p) => 1.7 * Math.sin((p.a * Math.PI) / 180), drag: { key: 'a', fn: (x, y) => { let t = (Math.atan2(y, x) * 180) / Math.PI; if (t < 0) t += 360; return { a: Math.round(t / 5) * 5 }; } }, color: 'ink', r: 4, ariaLabel: "Posición de la luna" }],
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let k = -2; k <= 2; k++) els.push(s('line', { x1: plot.X(4.1), x2: plot.X(2.7), y1: plot.Y(k * 0.8), y2: plot.Y(k * 0.8), stroke: 'var(--amber)', 'stroke-width': 2, opacity: 0.6, 'stroke-dasharray': '6 5' }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1.7) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-dasharray': '4 6' }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 20, class: 'fl-blue' }));
                  // lit half of the moon in orbit view (facing the Sun on the right)
                  const mx = plot.X(1.7 * Math.cos((p.a * Math.PI) / 180)), my = plot.Y(1.7 * Math.sin((p.a * Math.PI) / 180));
                  els.push(s('circle', { cx: mx, cy: my, r: 11, fill: '#2b2a33' }));
                  els.push(s('path', { d: `M${mx} ${my - 11} A11 11 0 0 1 ${mx} ${my + 11} Z`, fill: '#f3ecd2' }));
                  // inset: as seen from Earth. Phase angle = the Moon's angle from the Sun direction (0 = new, 180 = full)
                  els.push(s('rect', { x: plot.X(-2.95), y: plot.Y(2.25), width: 110, height: 128, rx: 12, class: 'fl-card', stroke: 'var(--line-2)' }));
                  els.push(...moonPhase(s, plot.X(-2.95) + 55, plot.Y(2.25) + 58, 38, p.a % 360));
                  els.push(s('text', { x: plot.X(-2.95) + 55, y: plot.Y(2.25) + 118, 'text-anchor': 'middle', class: 'tick', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', text: "visto desde la tierra" }));
                  return els;
                },
                readout: (p) => {
                  const ph = p.a % 360; // 0 new, 180 full
                  const names = ph < 10 || ph > 350 ? "luna nueva" : ph < 80 ? "media luna creciente" : ph <= 100 ? "primer cuarto" : ph < 170 ? "gibosa creciente" : ph <= 190 ? "luna llena" : ph < 260 ? "gibosa menguante" : ph <= 280 ? "último trimestre" : "media luna menguante";
                  return r`${names}: $${Math.round(((1 - Math.cos((ph * Math.PI) / 180)) / 2) * 100)}\%$ encendido`;
                },
              },
              after: r`Cuando la Luna está entre la Tierra y el Sol, nos enfrentamos a su lado oscuro: **luna nueva**. En el lado opuesto de la Tierra al Sol, vemos toda la cara iluminada: **luna llena**. Un ciclo completo dura unos 29,5 días.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué fases?",
              prompt: "¿Por qué la Luna muestra fases (creciente, media, llena…)?",
              choices: [
                { t: "Vemos diferentes cantidades de su mitad iluminada por el sol mientras orbita la Tierra.", ok: true },
                { t: "La sombra de la Tierra cubre parte de ella.", why: "Eso sólo ocurre durante un eclipse lunar. Las fases ordinarias provienen del ángulo de visión." },
                { t: "Nubes en la luna", why: "La Luna no tiene atmósfera ni nubes." },
              ],
              explain: r`El Sol siempre ilumina la mitad de la Luna. A medida que la Luna orbita la Tierra, vemos esa mitad iluminada desde diferentes ángulos.`,
            },
            { /*anim2:astronomy*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos tipos de mes",
              body: r`La Tierra y la Luna vistas desde muy por encima del Sol, comenzando en la **luna nueva** (la Luna entre la Tierra y el Sol). La flecha {violet:violeta} siempre apunta en la misma dirección, hacia una estrella lejana; la línea {amber:amber} apunta al Sol.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 9.6, ymin: -3.9, ymax: 3.7, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 1, max: 18, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const d = lunarDay(p.t), { E, M } = lunarPos(d), els = [], R = (q) => plot.X(q) - plot.X(0);
                  const orbit = [];
                  for (let i = 0; i <= 40; i++) { const a = -0.55 + (0.95 * i) / 40; orbit.push(`${i ? 'L' : 'M'}${plot.X(7 * Math.cos(a)).toFixed(1)} ${plot.Y(7 * Math.sin(a)).toFixed(1)}`); }
                  els.push(s('path', { d: orbit.join(''), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R(0.8), class: 'fl-amber' }));
                  els.push(s('line', { x1: plot.X(E[0]), y1: plot.Y(E[1]), x2: plot.X(E[0] * 0.62), y2: plot.Y(E[1] * 0.62), stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
                  els.push(s('circle', { cx: plot.X(E[0]), cy: plot.Y(E[1]), r: R(1.5), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.2 }));
                  // the fixed star direction, drawn from Earth: the direction the Moon was in at the start
                  const sa = -0.25 + Math.PI, X1 = plot.X(E[0] + 2.4 * Math.cos(sa)), Y1 = plot.Y(E[1] + 2.4 * Math.sin(sa)), an = Math.atan2(Y1 - plot.Y(E[1]), X1 - plot.X(E[0]));
                  els.push(s('path', { d: `M${plot.X(E[0])} ${plot.Y(E[1])}L${X1} ${Y1}M${X1 - 9 * Math.cos(an - 0.45)} ${Y1 - 9 * Math.sin(an - 0.45)}L${X1} ${Y1}L${X1 - 9 * Math.cos(an + 0.45)} ${Y1 - 9 * Math.sin(an + 0.45)}`, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-linecap': 'round' }));
                  // the Moon's path so far
                  const trail = [];
                  for (let i = 0; i <= 60; i++) { const q = lunarPos((d * i) / 60).M; trail.push(`${i ? 'L' : 'M'}${plot.X(q[0]).toFixed(1)} ${plot.Y(q[1]).toFixed(1)}`); }
                  els.push(s('path', { d: trail.join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(s('circle', { cx: plot.X(E[0]), cy: plot.Y(E[1]), r: 8, class: 'fl-blue' }));
                  els.push(s('circle', { cx: plot.X(M[0]), cy: plot.Y(M[1]), r: 5, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => { const d = lunarDay(p.t); return `día ${fix(d, 1)}${d === 27.32 ? " · nuevamente en línea con la misma estrella, pero aún no con el Sol" : d >= 29.53 ? " · **luna nueva otra vez**" : ''}`; },
              },
              after: r`Después de 27,3 días, la Luna ha dado una vuelta alrededor de la Tierra: vuelve a alinearse con la misma estrella distante (el **mes sideral**). Pero mientras tanto, la Tierra lo ha llevado unos 27° más alrededor del Sol, por lo que el Sol ahora está en una dirección diferente, y la Luna necesita alrededor de 2,2 días más para alcanzarlo. El ciclo de fases, de luna nueva a luna nueva, dura 29,5 días (el **mes sinódico**). El día de la Tierra funciona de la misma manera: gira una vez con respecto a las estrellas en 23 h 56 min, pero necesita unos 4 minutos más para volver a mirar al Sol.`,
            },
            {
              type: 'mcq',
              title: "Horario de luna llena",
              prompt: "¿A qué hora sale la luna llena?",
              hint: "Una luna llena está en el lado opuesto de la Tierra al Sol. Cuando el Sol se pone por el oeste, ¿qué sale por el lado opuesto, por el este?",
              choices: [
                { t: "Alrededor del atardecer", ok: true },
                { t: "Alrededor del mediodía", why: "La luna llena está opuesta al Sol en el cielo, por lo que sale cuando el Sol se pone." },
                { t: "Alrededor de la medianoche", why: "A medianoche la luna llena alcanza su punto más alto en el cielo. Se levantó al atardecer." },
              ],
              explain: r`Una luna llena se encuentra en el lado opuesto de la Tierra al Sol. Cuando el Sol se pone por el oeste, la luna llena sale por el este y es visible toda la noche.`,
            },
            {
              type: 'mcq',
              title: "Estaciones",
              prompt: "¿Por qué el verano es más cálido que el invierno?",
              choices: [
                { t: "El eje inclinado de la Tierra hace que la luz solar sea más directa y los días más largos en verano", ok: true },
                { t: "La Tierra está más cerca del Sol en verano", why: "En realidad, la Tierra está más cerca del Sol a principios de enero, durante el invierno del norte. Y los dos hemisferios tienen estaciones opuestas al mismo tiempo." },
                { t: "El sol arde más en verano", why: "La producción del Sol apenas cambia a lo largo de un año." },
              ],
              explain: r`El eje de la Tierra está inclinado unos 23,4°. Cuando tu hemisferio se inclina hacia el Sol, la luz del sol incide más directamente (concentrando su energía) y los días son más largos. Eso es verano. Seis meses después, se inclina: el invierno. Cuando es verano en Europa, es invierno en Australia.`,
            },
            {
              type: 'interactive',
              title: "Horas de luz del día",
              body: r`El gráfico muestra las horas de luz del día a lo largo del año en una latitud elegida (el positivo es el norte). Encuentra la latitud más pequeña donde el Sol **nunca se pone** en el día más largo del año.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 365, ymin: 0, ymax: 24, grid: false, height: 300,
                axes: { xlabel: "dia del año", ylabel: "horas", xticks: 50, yticks: 6 },
                params: { lat: { min: 0, max: 90, step: 0.5, value: 51.5, label: "latitud", color: 'blue', format: (v) => `${fix(v, 1)}° N` } },
                curves: [{ f: (x, p) => dayLength(p.lat, x), color: 'amber', width: 3, n: 365 }, { f: () => 12, color: 'muted', dash: true }],
                readout: (p) => { let mx = 0, mn = 24; for (let d = 0; d < 365; d++) { const L = dayLength(p.lat, d); mx = Math.max(mx, L); mn = Math.min(mn, L); } return `Día más largo **${mx.toFixed(1)} h**, día más corto **${mn.toFixed(1)} h**`; },
                goal: (p) => { let mx = 0; for (let d = 0; d < 365; d++) mx = Math.max(mx, dayLength(p.lat, d)); return mx > 23.99 && p.lat <= 67.5; },
                hint: r`El Sol está $23.4°$ al norte del ecuador en el solsticio de junio. ¿A qué distancia puedes estar del polo y aún verlo a medianoche?`,
                solution: { lat: 67 },
              },
              explain: r`Aproximadamente a $90° - 23.4° = 66.6°$ N, el **Círculo Ártico**, el Sol apenas roza el horizonte a la medianoche del solsticio de junio. (En realidad, la atmósfera desvía ligeramente la luz del sol, por lo que el sol de medianoche también se ve un poco al sur del círculo). En el ecuador, cada día dura aproximadamente 12 horas durante todo el año.`,
            },
            {
              type: 'numeric',
              title: "El sol del mediodía",
              widget: {
                kind: 'figure', h: 270, label: "Izquierda: la Tierra en el solsticio de junio, con el Sol en lo alto a 23,4° N y Londres a 51,5° N. Derecha: Londres al mediodía, el Sol en un ángulo desconocido sobre el horizonte", maxWidth: 560,
                draw: () => {
                  const O = [150, 160], R = 105, S = Dw.onCircle(O, R, 23.4), L = Dw.onCircle(O, R, 51.5);
                  const u = [Math.cos(23.4 * Math.PI / 180), -Math.sin(23.4 * Math.PI / 180)], at = (p, k) => [p[0] + u[0] * k, p[1] + u[1] * k];
                  const P = [440, 225], e = 61.9 * Math.PI / 180, src = [P[0] + 135 * Math.cos(e), P[1] - 135 * Math.sin(e)];
                  return [Dw.circle(O, R, { fill: 'blue', stroke: 'ink', width: 2.5 }), Dw.seg([O[0] - R, O[1]], [O[0] + R, O[1]], { color: 'ink-3', width: 1.5, dash: '5 5' }), Dw.label(O[0] - 45, O[1] - 8, "ecuador", { size: 13, color: 'ink-2' }),
                    Dw.seg(O, S, { color: 'ink-3', width: 1.5 }), Dw.seg(O, L, { color: 'ink-3', width: 1.5 }),
                    Dw.pointer(...at(S, 105), S[0] + u[0] * 3, S[1] + u[1] * 3, 'amber', 3), Dw.pointer(...at(L, 105), L[0] + u[0] * 3, L[1] + u[1] * 3, 'amber', 3),
                    ...Dw.point(S, '', { r: 5 }), Dw.label(S[0] + 10, S[1] + 22, "Sol en lo alto", { size: 13, anchor: 'start' }), Dw.label(S[0] + 10, S[1] + 40, '23.4° N', { size: 13, anchor: 'start' }),
                    ...Dw.point(L, '', { r: 5 }), Dw.seg([L[0] - 8, 44], [L[0] - 2, L[1] - 6], { color: 'ink-3', width: 1.5 }), Dw.label(L[0] - 10, 38, "Londres: 51,5° N", { size: 13, anchor: 'end' }),
                    Dw.seg([355, 20], [355, 250], { color: 'ink-3', width: 1, dash: '3 5' }),
                    Dw.label(475, 24, "Londres al mediodía", { size: 14, weight: 700 }),
                    ...Dw.ground(380, 590, P[1]), Dw.label(588, P[1] - 10, "horizonte", { size: 13, anchor: 'end', color: 'ink-2' }),
                    Dw.seg(P, [P[0], 70], { color: 'ink-2', width: 1.5, dash: '4 4' }), Dw.label(P[0], 60, "hacia arriba", { size: 13, color: 'ink-2' }),
                    Dw.pointer(...src, P[0] + 3, P[1] - 5, 'amber', 3.5), Dw.label(src[0] + 8, src[1] - 6, "luz del sol", { size: 13, anchor: 'start', color: 'amber' }),
                    ...Dw.angle(P, [P[0] + 80, P[1]], src, { r: 42, text: '?', color: 'coral', size: 18 }), ...Dw.point(P, '', { r: 5 })];
                },
              },
              prompt: r`En el solsticio de junio, el Sol está directamente encima de su cabeza en $23.4°$ N. ¿A qué altura sobre el horizonte está el Sol del mediodía en Londres ($51.5°$ N)?`,
              hint: r`Cuando el Sol está encima (23,4° N), está hacia arriba. Londres está $51.5° - 23.4°$ más al norte, y cada grado al norte inclina el Sol mucho más lejos de arriba. El horizonte es $90°$ desde arriba.`,
              unit: '°',
              answer: 90 - 51.5 + 23.4,
              tol: 0.3,
              wrong: [{ v: 90 - 51.5 - 23.4, tol: 0.3, why: "Ese es el solsticio de diciembre, cuando el Sol está sobre nuestra cabeza a 23,4° S." }, { v: 51.5 - 23.4, tol: 0.3, why: r`Londres está $51.5 - 23.4 = 28.1°$ desde donde el Sol está arriba, por lo que el Sol está $28.1°$ desde arriba.` }],
              explain: r`Londres está $51.5° - 23.4° = 28.1°$ al norte del lugar donde el Sol está sobre nosotros, por lo que el Sol del mediodía está $28.1°$ desde el cenit: $90° - 28.1° = 61.9°$ sobre el horizonte. En diciembre tiene solo una altura $90° - 74.9° = 15.1°$, lo que difunde la misma luz solar sobre aproximadamente 3,4 veces más superficie.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: 'Eclipses',
              prompt: "Un eclipse solar necesita la Luna entre la Tierra y el Sol, lo que ocurre cada luna nueva. Entonces, ¿por qué no tenemos un eclipse todos los meses?",
              choices: [
                { t: "La órbita de la Luna está inclinada unos 5°, por lo que suele pasar por encima o por debajo del Sol.", ok: true },
                { t: "La Luna es demasiado pequeña para bloquear el Sol", why: "Por una encantadora coincidencia, la Luna y el Sol parecen casi exactamente del mismo tamaño en nuestro cielo: el Sol es unas 400 veces más ancho, pero también unas 400 veces más lejos." },
                { t: "Los eclipses ocurren todos los meses pero son demasiado tenues para verlos.", why: "La mayoría de los meses la sombra de la Luna no pasa por alto la Tierra." },
              ],
              explain: r`La órbita de la Luna está inclinada unos 5° con respecto a la órbita de la Tierra, por lo que en la mayoría de las lunas nuevas su sombra pasa por encima o por debajo de la Tierra. Los eclipses solo ocurren cuando hay luna nueva (o luna llena, para un eclipse lunar) cerca del punto donde se cruzan las dos órbitas.`,
            },
          ],
          recap: [
            "Las fases de la luna surgen al ver diferentes cantidades de su mitad iluminada por el sol.",
            "Las estaciones provienen de la inclinación axial de 23,4° de la Tierra, no de su distancia al Sol.",
            "Los eclipses son raros porque la órbita de la Luna está inclinada unos 5°.",
          ],
        },
      ],
    },
    {
      title: "Estrellas",
      summary: "Cómo brillan y cómo mueren.",
      lessons: [
        {
          id: 'starlight',
          title: "Luz de las estrellas",
          summary: "Brillo y color",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Color y temperatura",
              body: r`Un objeto caliente brilla más a una longitud de onda determinada por su temperatura (**ley de Wien**):
$$\lambda_\text{máximo} = \frac{2.9 \times 10^{-3}\ \text{m·K}}{T}$$
Cambia la temperatura.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2000, ymin: 0, ymax: 1.1, grid: 250, gridY: 0.25, height: 280, axes: { xlabel: "longitud de onda (nm)", ylabel: '', yticks: 10 },
                params: { T: { min: 2500, max: 12000, step: 100, value: 5800, label: '$T$', color: 'coral', format: (v) => `${v} K` } },
                curves: [{
                  f: (x, p) => {
                    const lam = x * 1e-9; if (lam <= 0) return 0;
                    const planck = (l, T) => 1 / (l ** 5 * (Math.exp(0.014388 / (l * T)) - 1));
                    const peak = 2.898e-3 / p.T;
                    return planck(lam, p.T) / planck(peak, p.T);
                  },
                  color: 'coral', from: () => 50,
                }],
                extra: ({ plot, s }) => {
                  const els = [];
                  for (let w = 400; w < 700; w += 10) els.push(s('rect', { x: plot.X(w), y: plot.bottom - 8, width: plot.X(w + 10) - plot.X(w) + 0.5, height: 8, fill: `hsl(${270 - ((w - 400) / 300) * 270} 85% 55%)` }));
                  return els;
                },
                readout: (p) => r`pico en $\frac{2.9 \times 10^{-3}}{${p.T}} = ${Math.round(2.898e6 / p.T)}$ nm`,
              },
              after: "La franja del arco iris marca la luz visible. El Sol alcanza su punto máximo justo en el medio de la banda visible. Las estrellas frías alcanzan su punto máximo en el infrarrojo y las estrellas calientes en el ultravioleta.",
            },
            {
              type: 'mcq',
              title: "Estrellas rojas y azules",
              body: r`La estrella Betelgeuse brilla de color rojo anaranjado, mientras que Rigel, cercana en la misma constelación (Orión), brilla de color blanco azulado.`,
              prompt: "¿Qué estrella tiene la superficie más caliente?",
              cols: 2,
              choices: [
                { t: "Rigel (azul-blanco)", ok: true },
                { t: "Betelgeuse (rojo)", why: "Para los objetos brillantes y calientes, el rojo significa más frío y el azul significa más caliente. Piense en el fogón de una estufa: rojo opaco, luego naranja y luego blanco a medida que se calienta." },
              ],
              explain: r`Los objetos más calientes brillan en longitudes de onda más cortas. La superficie de Betelgeuse está a unos 3.500 K, la de Rigel a unos 12.000 K. El Sol, a unos 5.800 K, se encuentra en el medio.`,
            },
            {
              type: 'numeric',
              title: "Pico del sol",
              prompt: "La superficie del Sol está a unos 5800 K. ¿A qué longitud de onda brilla con más fuerza, en nm?",
              hint: r`Introduce $T = 5800$ en la ley de Wien de la primera diapositiva de esta lección: $\lambda = \frac{2.9 \times 10^{-3}}{5800}$. Eso sale en metros, y $1$ nm $= 10^{-9}$ m.`,
              unit: 'nm',
              answer: 2.9e-3 / 5800 * 1e9,
              tol: 5,
              wrong: [{ v: 5e-7, tol: 1e-8, why: "Eso está en metros. Convertir a nanómetros (×10⁹)." }],
              explain: r`$\frac{2.9 \times 10^{-3}}{5800} = 5 \times 10^{-7}$ m $= 500$ nm: luz verde-azul, justo en el medio de lo que mejor ven nuestros ojos. (El Sol todavía parece blanco porque emite intensamente en todos los colores visibles).`,
            },
            {
              type: 'explain',
              title: 'Magnitudes',
              body: r`Alrededor del año 130 a. C., el astrónomo griego Hiparco clasificó las estrellas desde **1.ª magnitud** (las más brillantes) hasta **6.ª magnitud** (las más débiles que podía ver). Nuestros ojos responden a proporciones, no a diferencias, por lo que la escala es logarítmica. En forma moderna:

::: key
5 magnitudes = un factor de exactamente 100 en brillo, por lo que 1 magnitud es un factor de $100^{1/5} \approx 2.512$. **Las magnitudes más grandes** son **más débiles**.
:::

Sirio tiene magnitud $-1.5$, la Luna llena $-12.7$, el Sol $-26.7$. El Telescopio Espacial Hubble alcanza aproximadamente la magnitud $+31$.`,
            },
            {
              type: 'numeric',
              title: "Dos magnitudes",
              prompt: "¿Cuántas veces más brillante es una estrella de magnitud 2 que una estrella de magnitud 4?",
              hint: "Las estrellas están separadas por 2 magnitudes y cada magnitud es un factor de aproximadamente 2,512 en brillo. Multiplica por 2,512 dos veces.",
              answer: 100 ** (2 / 5),
              tol: 0.05,
              wrong: [{ v: 2, why: "Las magnitudes son logarítmicas: cada paso es un factor de 2,512." }, { v: 40, tol: 0.5, why: r`Ese es $100 \times \frac25$. El factor es $100^{2/5}$ o $2.512 \times 2.512$.` }],
              explain: r`Dos magnitudes es un factor de $2.512^2 = 100^{2/5} \approx 6.3$. La escala se siente al revés, pero coincide con la forma en que nuestros ojos juzgan el brillo: pasos iguales en magnitud parecen pasos iguales en brillo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Atenuador con distancia",
              prompt: "La luz de las estrellas se propaga según la ley del cuadrado inverso. Si una estrella idéntica estuviera 10 veces más lejos, ¿cuántas veces más tenue se vería?",
              answer: 100,
              wrong: [{ v: 10, why: r`El brillo cae como $1/d^2$: $10^2 = 100$.` }],
              explain: r`La luz se propaga sobre una esfera de área $4\pi d^2$, por lo que el brillo $\propto 1/d^2$: 10 veces más lejos significa $10^2 = 100$ veces más tenue. Los astrónomos utilizan esto, además del brillo verdadero conocido de una estrella, para medir distancias.`,
            },
          ],
          recap: [
            "Las estrellas más calientes son más azules, las estrellas más frías son más rojas.",
            r`Ley de Wien: $\lambda_\text{máximo} = 2.9 \times 10^{-3}/T$. El Sol alcanza su punto máximo alrededor de los 500 nm.`,
            "El brillo aparente cae a 1/d².",
          ],
        },
        {
          id: 'star-lives',
          title: "Vidas de estrellas",
          summary: "Fusión, gigantes y restos",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Grandes quemaduras rápidas",
              prompt: "Una estrella con 10 veces la masa del Sol tiene 10 veces más combustible. ¿Cómo se compara su vida útil con la del Sol?",
              choices: [
                { t: "Mucho más corto: quema su combustible miles de veces más rápido", ok: true },
                { t: "Aproximadamente 10 veces más", why: "Más combustible, pero la aplastante gravedad de una estrella masiva hace que su núcleo se caliente más y se queme enormemente más rápido." },
                { t: "lo mismo", why: "Las estrellas masivas viven vidas mucho más rápidas." },
              ],
              hint: r`Una estrella más pesada aprieta su núcleo con más fuerza, por lo que arde mucho más rápido: su poder crece aproximadamente como masa$^{3.5}$. La vida útil es combustible ÷ tasa de consumo, así que compare $10$ con $10^{3.5} \approx 3000$.`,
              explain: r`El poder de una estrella crece aproximadamente con una masa $^{3.5}$. Diez veces la masa significa aproximadamente $10^{3.5} \approx 3000$ veces la potencia, a partir de sólo 10 veces el combustible. Por lo tanto, su vida útil es aproximadamente $\frac{10}{3000}$ de la del Sol: decenas de millones de años en lugar de 10 mil millones.`,
            },
            {
              type: 'explain',
              title: "Como brillan las estrellas",
              body: r`En el núcleo de una estrella, la presión aplastante y las temperaturas superiores a 10 millones de K fusionan los núcleos de hidrógeno en helio. Cada núcleo de helio pesa aproximadamente un 0,7% menos que los cuatro núcleos de hidrógeno que lo formaron, y esa masa faltante se convierte en energía ($E = mc^2$).

Una estrella es un equilibrio: la gravedad entra, mientras que la presión del gas caliente, impulsado por la fusión, empuja hacia afuera. El Sol ha estado en esta fase estable durante unos 4.600 millones de años y le quedan unos 5.000 millones.`,
            },
            {
              type: 'explain',
              title: "Como mueren las estrellas",
              body: r`Cuando el núcleo se queda sin hidrógeno, el equilibrio se rompe:
- **Estrellas similares al Sol** se hinchan hasta convertirse en **gigantes rojas**, se hinchan sus capas exteriores y dejan tras de sí una caliente **enana blanca** del tamaño de la Tierra.
- **Estrellas de aproximadamente 8 masas solares** fusionan elementos cada vez más pesados ​​hasta formar hierro, luego sus núcleos colapsan y explotan como **supernovas**. Dejan una **estrella de neutrones** o, en el caso de las estrellas más pesadas, un **agujero negro**.

Las supernovas dispersan por el espacio los elementos pesados ​​formados dentro de las estrellas. El calcio de tus huesos y el hierro de tu sangre se forjaron en estrellas que murieron antes de que naciera el Sol.`,
            },
            {
              type: 'mcq',
              title: "El destino del sol",
              prompt: "¿Qué pasará con el Sol al final de su vida?",
              choices: [
                { t: "Se convierte en gigante roja y luego enana blanca.", ok: true },
                { t: "Explota como una supernova", why: "El Sol no es lo suficientemente masivo. Las supernovas necesitan estrellas de aproximadamente 8 veces la masa del Sol." },
                { t: "Se convierte en un agujero negro", why: "Muy poca masa. El Sol acabará siendo una enana blanca." },
              ],
              explain: r`En unos 5 mil millones de años, el Sol se convertirá en una gigante roja, posiblemente engullendo a Mercurio y Venus, luego se despojará de sus capas externas y se asentará como una enana blanca que se enfría lentamente, aproximadamente del tamaño de la Tierra.`,
            },
            {
              type: 'interactive',
              title: "Vive rápido, muere joven",
              body: r`La vida útil de una estrella es aproximadamente $t \approx 10^{10}\ \text{años} \times M^{-2.5}$, con $M$ en masas solares: más combustible, pero se quema mucho más rápido. Encuentra la masa de una estrella que vive sólo **10 millones de años**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 6, ymax: 11.5, grid: false, height: 260, axes: { xlabel: "masa (soles)", ylabel: "vida útil (log₁₀ años)", xticks: 5, yticks: 1, yAt: 0 },
                params: { M: { min: 0.5, max: 40, step: 0.1, value: 5, label: "masa", color: 'coral', format: (v) => `${v.toFixed(1)} Soles` } },
                curves: [{ f: (x) => 10 - 2.5 * Math.log10(x), color: 'violet', width: 3, from: 0.3 }, { f: () => 7, color: 'teal', dash: true }],
                points: [{ x: (p) => p.M, y: (p) => 10 - 2.5 * Math.log10(p.M), color: 'coral' }],
                readout: (p) => { const t = 1e10 * p.M ** -2.5; return `vida útil **${t >= 1e9 ? (t / 1e9).toFixed(1) + " mil millones" : (t / 1e6).toFixed(1) + " millones"} años**`; },
                goal: (p) => Math.abs(1e10 * p.M ** -2.5 / 1e7 - 1) < 0.04,
                hint: "Necesita M^2,5 = 1000, por lo que M = 1000^0,4.",
                solution: { M: 15.8 },
              },
              explain: r`Masas solares $M = 1000^{0.4} \approx 16$. Dieciséis veces más combustible, pero brilla miles de veces más, por lo que desaparece en 10 millones de años y explota como una supernova. Una enana roja de media masa solar sobrevivirá muchas veces a la edad actual del universo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Masa en energía",
              prompt: "La fusión del hidrógeno convierte aproximadamente el 0,7% de la masa del combustible en energía. ¿Cuánta energía (en unidades de 10¹⁴ J) se obtiene al fusionar 1 kg de hidrógeno? (c = 3 × 10⁸ m/s)",
              hint: r`Utiliza $E = mc^2$ solo con la masa que desaparece: el 0,7% de 1 kg es $m = 0.007$ kg.`,
              unit: r`$\times 10^{14}$ J`,
              answer: (0.007 * 9e16) / 1e14,
              tol: 0.1,
              wrong: [{ v: 900, why: r`Sólo el 0,7% de la masa convierte: $0.007 \times 9 \times 10^{16}$.` }],
              explain: r`$E = 0.007 \times 1 \times (3 \times 10^8)^2 = 6.3 \times 10^{14}$ J, sobre lo que libera la quema de 20.000 toneladas de carbón. Es por eso que la fusión alimenta a las estrellas durante miles de millones de años.`,
            },
          ],
          recap: [
            "Las estrellas fusionan hidrógeno en helio. El 0,7% de la masa perdida se convierte en energía.",
            "Las estrellas masivas arden más y mueren más jóvenes.",
            "Las estrellas parecidas al Sol terminan siendo enanas blancas. Las estrellas masivas explotan como supernovas, dejando estrellas de neutrones o agujeros negros.",
          ],
        },
      ],
    },
    {
      title: "Midiendo las estrellas",
      summary: "Distancias, tamaños y diagrama H-R.",
      lessons: [
        {
          id: 'distances',
          title: "La escalera de distancia",
          summary: "Velas de paralaje y estándar.",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Guiñando un ojo a tu pulgar",
              body: r`Levante el pulgar con el brazo extendido y mírelo con un ojo y luego con el otro. Salta de lado contra el fondo.`,
              prompt: "Ahora acerca el pulgar a tu cara. ¿Qué pasa con el salto?",
              cols: 2,
              choices: [
                { t: "se hace más grande", ok: true },
                { t: "se hace mas pequeño", why: "Los objetos más cercanos se mueven más cuando se mueve su punto de vista." },
                { t: "sigue igual", why: "¡Pruébalo! Cuanto más cerca esté el pulgar, mayor será el salto." },
              ],
              explain: r`Cuanto más cerca del objeto, mayor será el cambio aparente a medida que se mueve su punto de vista. Esto es **paralaje** y tu cerebro lo usa (con dos ojos) para juzgar la distancia. Los astrónomos utilizan el mismo truco con una base mucho más amplia: la órbita de la Tierra.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Paralaje desde la órbita de la Tierra",
              body: r`A medida que la Tierra gira alrededor del Sol, una estrella cercana parece moverse hacia adelante y hacia atrás contra estrellas de fondo mucho más distantes. Mueve la Tierra a lo largo del año y cambia la distancia de la estrella. (La imagen está enormemente fuera de escala: las estrellas reales están cientos de miles de veces más lejos).`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.2, xmax: 3.2, ymin: -1.4, ymax: 5.6, grid: false, axes: false, maxWidth: 440,
                params: {
                  m: { min: 0, max: 12, step: 0.25, value: 3, label: "mes", color: 'blue', format: (v) => ["enero", "febrero", "mar", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre", "enero"][Math.round(v) % 13] },
                  d: { min: 1.6, max: 4.6, step: 0.1, value: 2.6, label: "distancia de la estrella", color: 'coral' },
                },
                extra: ({ plot, p, s }) => {
                  const th = (2 * Math.PI * p.m) / 12, ex = Math.cos(th), ey = Math.sin(th), H = 5.3;
                  const bg = (x0, y0) => x0 + ((0 - x0) * (H - y0)) / (p.d - y0);
                  const els = [
                    s('rect', { x: plot.X(-3.2), y: plot.Y(5.6), width: plot.X(3.2) - plot.X(-3.2), height: plot.Y(5.0) - plot.Y(5.6), class: 'fl-ink', opacity: 0.85 }),
                    ...[-2.7, -1.9, -0.8, 0.4, 1.3, 2.2, 2.9].map((x, i) => s('circle', { cx: plot.X(x), cy: plot.Y(5.3 + (i % 2 ? 0.12 : -0.1)), r: 2, fill: '#fff' })),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-dasharray': '4 5' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 12, class: 'fl-amber' }),
                    s('line', { x1: plot.X(ex), y1: plot.Y(ey), x2: plot.X(bg(ex, ey)), y2: plot.Y(H), stroke: 'var(--blue)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }),
                    s('circle', { cx: plot.X(bg(1, 0)), cy: plot.Y(H), r: 4, fill: 'none', stroke: '#fff', 'stroke-width': 1.2 }),
                    s('circle', { cx: plot.X(bg(-1, 0)), cy: plot.Y(H), r: 4, fill: 'none', stroke: '#fff', 'stroke-width': 1.2 }),
                    s('circle', { cx: plot.X(bg(ex, ey)), cy: plot.Y(H), r: 6, class: 'fl-coral' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(p.d), r: 7, class: 'fl-coral' }),
                    s('circle', { cx: plot.X(ex), cy: plot.Y(ey), r: 8, class: 'fl-blue' }),
                    s('text', { x: plot.X(0) + 12, y: plot.Y(p.d) + 4, class: 'lbl', text: "estrella" }),
                  ];
                  return els;
                },
                readout: (p) => r`Ángulo de paralaje $p = ${((Math.atan(1 / p.d) * 180) / Math.PI).toFixed(1)}°$ (la mitad del ida y vuelta anual). Duplicar la distancia la reduce aproximadamente a la mitad.`,
              },
              after: r`Los anillos blancos marcan dónde aparece la estrella desde los dos extremos de la órbita de la Tierra. El **ángulo de paralaje** $p$ es la mitad del ángulo entre ellos: el ángulo que forma la distancia Tierra-Sol (1 AU) visto desde la estrella. Para ángulos pequeños, $p \propto \frac{1}{\text{distancia}}$.`,
            },
            {
              type: 'explain',
              title: "Pársecs",
              body: r`Los paralajes reales son pequeños, menos de un **segundo de arco** (1/3600 de grado) por cada estrella. Entonces los astrónomos definen una unidad que coincida:

::: key
Una estrella con un paralaje de 1 segundo de arco está a 1 **pársec** de distancia (aproximadamente 3,26 años luz). En general,
$$d \text{ (pársecs)} = \frac{1}{p \text{ (segundos de arco)}}.$$
:::

Friedrich Bessel hizo la primera medición en 1838 y encontró $0.3''$ para la estrella 61 Cygni. Hoy en día, la nave espacial Gaia ha medido los paralajes de más de mil millones de estrellas.`,
            },
            {
              type: 'numeric',
              title: "Nuestro vecino más cercano",
              prompt: r`Proxima Centauri tiene un paralaje de $0.768''$. ¿A qué distancia está, en pársecs?`,
              unit: "ordenador personal",
              answer: 1 / 0.768,
              tol: 0.01,
              wrong: [{ v: 0.768, tol: 0.01, why: "La distancia es el recíproco del paralaje: 1 ÷ 0,768." }, { v: 4.24, tol: 0.05, why: "Eso está en años luz. La pregunta pide parsecs." }],
              explain: r`$d = \frac{1}{0.768} = 1.30$ pc $\approx 1.30 \times 3.26 = 4.24$ años luz. Incluso la estrella más cercana tiene un paralaje menor que el ancho de una moneda vista a 5 km de distancia.`,
            },
            {
              type: 'numeric',
              title: "El desafío de Gaia",
              prompt: r`¿Qué paralaje tiene una estrella a 1000 pársecs de distancia, en milisegundos de arco (milésimas de segundo de arco)?`,
              unit: "más",
              answer: 1,
              wrong: [{ v: 1000, why: r`$p = \frac{1}{d} = \frac{1}{1000}$ segundo de arco, que es 1 milisegundo de arco.` }, { v: 0.001, why: "Eso es en segundos de arco. Convertir a miliarcosegundos." }],
              explain: r`$p = \frac{1}{1000}'' = 1$ mas, aproximadamente del ancho de un cabello humano visto desde 20 km. Gaia mide paralajes de unas pocas centésimas de miliarcosegundo para estrellas brillantes, mapeando nuestra parte de la Vía Láctea en 3D.`,
            },
            {
              type: 'explain',
              title: "Velas estándar",
              body: r`Más allá de unos pocos miles de pársecs, el paralaje es demasiado pequeño, por lo que los astrónomos suben una **escalera de distancias**:

1. **Paralaje** proporciona distancias a estrellas cercanas.
2. Las que calibran **velas estándar**: objetos cuyo verdadero brillo podemos calcular. En 1912, **Henrietta Swan Leavitt**, al estudiar placas fotográficas en Harvard, descubrió que las estrellas pulsantes **cefeidas** que tardan más en pulsar son más luminosas. Mide el pulso y sabrás el verdadero brillo.
3. Comparando el brillo real con el brillo aparente (según la ley del cuadrado inverso) se obtiene la distancia. Hubble utilizó las Cefeidas para demostrar en 1924 que Andrómeda se encuentra muy lejos de la Vía Láctea.
4. Velas aún más brillantes, **supernovas de tipo Ia**, alcanzan miles de millones de años luz.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Usando una cefeida",
              prompt: r`Dos cefeidas pulsan con el mismo período, por lo que tienen el mismo brillo real. Uno, a 2.000 años luz de distancia, parece $10{,}000$ veces más brillante que el otro. ¿A qué distancia está el más débil, en años luz?`,
              hint: r`El brillo cae como $1/d^2$: el doble parece 4 veces más tenue, 10 veces más parece 100 veces más tenue. ¿Qué factor de distancia hace que el $10{,}000$ sea veces más tenue?`,
              unit: 'ly',
              answer: 200000,
              relTol: 0.01,
              wrong: [{ v: 20000000, relTol: 0.01, why: r`El brillo cae como $1/d^2$, por lo que $10{,}000$ veces más tenue significa $\sqrt{10{,}000} = 100$ veces más lejos, no $10{,}000$ veces.` }, { v: 20000, relTol: 0.01, why: r`$\sqrt{10{,}000} = 100$, no 10.` }],
              explain: r`Brillo $\propto 1/d^2$, por lo que $10{,}000$ veces más tenue significa $\sqrt{10{,}000} = 100$ veces más lejos: $200{,}000$ años luz. Eso está más allá del borde de la Vía Láctea, aproximadamente a la distancia de las Nubes de Magallanes, donde Leavitt encontró sus Cefeidas.`,
            },
          ],
          recap: [
            "Paralaje: las estrellas cercanas se desplazan contra el fondo mientras la Tierra orbita alrededor del Sol.",
            r`$d$ (pársecs) $= 1/p$ (segundos de arco); 1 pársec ≈ 3,26 años luz.`,
            "Las velas estándar (cefeidas, supernovas de tipo Ia) extienden la escalera según la ley del cuadrado inverso.",
          ],
        },
        {
          id: 'hr',
          title: "El diagrama H-R",
          summary: "Mapeando todo tipo de estrellas",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Luminosidad, tamaño y temperatura.",
              body: r`La **luminosidad** (potencia total) de una estrella es su área de superficie multiplicada por la potencia de cada metro cuadrado, $\sigma T^4$ (la ley de Stefan-Boltzmann del curso Heat):
$$L = 4\pi R^2 \sigma T^4.$$
Medir en unidades del Sol ($R_\odot$, $L_\odot$ y $T_\odot = 5772$ K) elimina las constantes:
$$\frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2 \left(\frac{T}{5772\text{ K}}\right)^4.$$
Alrededor de 1910, Ejnar Hertzsprung y Henry Norris Russell compararon la luminosidad de las estrellas con sus temperaturas. El patrón que encontraron, el **diagrama H-R**, es el gráfico más importante de la astronomía.`,
            },
            {
              type: 'mcq',
              title: "Mismo color, más brillante",
              prompt: "Dos estrellas tienen exactamente la misma temperatura superficial, pero una emite 100 veces más luz. ¿Qué debe ser diferente?",
              choices: [
                { t: "La estrella más brillante es más grande: 10 veces el radio", ok: true },
                { t: "La estrella más brillante está más caliente por dentro.", why: "Cada metro cuadrado de superficie a la misma temperatura brilla igual. Más luz necesita más superficie." },
                { t: "La estrella más brillante está más cerca.", why: "Se trata de la luz que cada estrella realmente emite (su luminosidad), no de qué tan brillante se ve desde aquí." },
              ],
              explain: r`Cada metro cuadrado de la superficie de una estrella emite una cantidad determinada únicamente por su temperatura. Entonces, 100 veces la luz necesita 100 veces el área de la superficie, y el área crece como el radio al cuadrado: 10 veces el radio.`,
            },
            {
              type: 'interactive',
              title: "Construir una estrella",
              body: r`Las estrellas calientes están a la **izquierda**, como las dibujan los astrónomos. La mayoría de las estrellas se encuentran en la banda llamada **secuencia principal**. Establece el radio y la temperatura de una estrella para ubicarla. Crea una **supergigante roja** como Betelgeuse: más fría que 4.000 K, pero más de 50.000 veces más luminosa que el Sol.`,
              widget: {
                kind: 'graph', xmin: -4.55, xmax: -3.38, ymin: -5.3, ymax: 6.5, grid: false, axes: false, height: 420,
                params: {
                  lr: { min: -2, max: 3, step: 0.05, value: 0, label: "radio", color: 'violet', format: (v) => `${sig(10 ** v, 2)} R☉` },
                  T: { min: 2500, max: 30000, step: 100, value: 5800, label: "temperatura", color: 'coral', format: (v) => `${v} K` },
                },
                extra: ({ plot, p, s }) => {
                  const X = (T) => plot.X(-Math.log10(T)), Y = (L) => plot.Y(Math.log10(L)), els = [];
                  for (const T of [30000, 10000, 6000, 3000]) els.push(s('text', { x: X(T), y: plot.Y(-5.3) - 4, class: 'tick', 'text-anchor': 'middle', text: `${T} K` }));
                  for (const k of [-4, -2, 0, 2, 4, 6]) els.push(s('text', { x: plot.X(-4.55) + 4, y: Y(10 ** k) + 4, class: 'tick', text: k === 0 ? '1 L☉' : `10${['⁻⁴', '⁻²', '', '²', '⁴', '⁶'][(k + 4) / 2]}` }));
                  for (const lr of [-2, 0, 2]) {
                    const d = [3000, 30000].map((T, i) => `${i ? 'L' : 'M'}${X(T)} ${Y(lum(10 ** lr, T))}`).join('');
                    els.push(s('path', { d, stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '3 5', fill: 'none' }));
                    els.push(s('text', { x: X(15000), y: Y(lum(10 ** lr, 15000)) - 7, class: 'tick', 'text-anchor': 'middle', text: `${10 ** lr} R☉` }));
                  }
                  els.push(s('path', { d: MAIN_SEQ.map(([T, L], i) => `${i ? 'L' : 'M'}${X(T)} ${Y(L)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 22, opacity: 0.18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
                  for (const [name, T, L] of HR_STARS) {
                    els.push(s('circle', { cx: X(T), cy: Y(L), r: 4, class: 'fl-muted' }));
                    els.push(s('text', { x: X(T) + (name === 'Vega' ? -7 : 7), y: Y(L) + (name === 'Vega' ? -4 : 4), class: 'tick', 'text-anchor': name === 'Vega' ? 'end' : 'start', text: name }));
                  }
                  const L = lum(10 ** p.lr, p.T);
                  els.push(s('circle', { cx: X(p.T), cy: Y(Math.min(1e6, Math.max(3e-5, L))), r: 9, class: 'fl-coral', stroke: 'var(--ink)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => { const L = lum(10 ** p.lr, p.T); return `Luminosidad **${L >= 1000 ? Math.round(Number(L.toPrecision(2))).toLocaleString('es-ES') : sig(L, 2)}** veces la del Sol`; },
                goal: (p) => p.T < 4000 && lum(10 ** p.lr, p.T) > 5e4,
                hint: "Mantenga la temperatura baja (rojo) y haga que el radio sea enorme: varios cientos de radios solares.",
                solution: { lr: 2.9, T: 3600 },
              },
              explain: r`Una estrella de 3.600 K necesita un radio de unos 800 soles para alcanzar 100.000 veces la luminosidad del Sol. Situada donde está el Sol, Betelgeuse llegaría más allá de la órbita de Marte. El diagrama clasifica las estrellas en familias: la secuencia principal (estrellas que fusionan hidrógeno), gigantes y supergigantes (arriba a la derecha: frías pero enormes) y enanas blancas (abajo a la izquierda: calientes pero diminutas).`,
            },
            {
              type: 'numeric',
              title: "El cachorro",
              body: r`Sirio, la estrella más brillante del cielo nocturno, tiene un compañero débil, Sirio B (apodado "el Cachorro"), con una temperatura superficial de 25.000 K y una luminosidad $0.056\,L_\odot$.`,
              prompt: r`¿Cuál es su radio, en radios solares? (3 decimales).`,
              unit: 'R☉',
              answer: Math.sqrt(0.056) / (25000 / 5772) ** 2,
              tol: 0.001,
              wrong: [{ v: 0.056 / (25000 / 5772) ** 4, tol: 0.0005, why: r`La luminosidad depende de $R^2$, así que saca la raíz cuadrada: $R = \sqrt{L} \,/\, (T/5772)^2$.` }],
              hint: r`Reorganizar: $\frac{R}{R_\odot} = \dfrac{\sqrt{L/L_\odot}}{(T/5772)^2}$.`,
              explain: r`$R = \frac{\sqrt{0.056}}{(4.33)^2} = \frac{0.237}{18.8} \approx 0.013\,R_\odot$, aproximadamente 1,4 veces el tamaño de la Tierra, pero tiene tanta masa como el Sol. Es una **enana blanca**: una cucharadita de ella pesaría varias toneladas.`,
            },
            {
              type: 'mcq',
              title: "La secuencia principal",
              prompt: "¿Qué decide dónde se ubica una estrella a lo largo de la secuencia principal?",
              choices: [
                { t: "Su masa: las estrellas más pesadas son más calientes y luminosas", ok: true },
                { t: "Su edad: las estrellas se deslizan por la secuencia principal a medida que envejecen", why: "Una estrella permanece casi en el mismo lugar durante toda su vida quemando hidrógeno. Cuando el combustible se agota, abandona la secuencia principal por completo." },
                { t: "Su distancia de nosotros", why: "El diagrama muestra la luminosidad real, no el brillo aparente, por lo que la distancia no importa." },
              ],
              explain: r`Todas las estrellas de la secuencia principal están fusionando hidrógeno en sus núcleos, y la masa decide con qué intensidad: desde enanas rojas frías y tenues de 0,1 masas solares (abajo a la derecha) hasta estrellas azules ardientes de 50 o más (arriba a la izquierda). Cuando el hidrógeno del núcleo de una estrella se agota, se hincha y se desplaza a la región gigante, razón por la cual el diagrama funciona como una fotografía familiar de historias de vida estelar.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una estrella más pesada",
              body: r`En la secuencia principal, la luminosidad crece aproximadamente como masa$^{3.5}$. La vida útil de la secuencia principal del Sol es de unos 10 mil millones de años, y la vida útil de una estrella es proporcional a su combustible (masa) dividido por la rapidez con la que lo quema (luminosidad).`,
              prompt: "¿Aproximadamente cuánto tiempo pasará una estrella de 2 masas solares en la secuencia principal, en miles de millones de años? (2 cifras significativas.)",
              unit: "mil millones de años",
              answer: (10 * 2) / 2 ** 3.5,
              tol: 0.05,
              wrong: [{ v: 20, why: "Más combustible, pero se quema mucho más rápido: vida útil ∝ M / L = M / M^3,5." }, { v: 10 / 2 ** 3.5, tol: 0.03, why: "No te olvides del combustible: la estrella tiene el doble, así que multiplícalo por 2." }],
              hint: r`$\propto \dfrac{M}{M^{3.5}} = M^{-2.5}$ de por vida. Calcula $10 \times 2^{-2.5}$ mil millones de años.`,
              explain: r`$L \approx 2^{3.5} \approx 11.3\,L_\odot$, por lo que la vida útil es $10 \times \frac{2}{11.3} \approx 1.8$ mil millones de años. Sirio A (2 masas solares) se quemará mucho antes que el Sol. Los astrónomos utilizan esto para datar los cúmulos de estrellas: las estrellas más pesadas que aún se encuentran en la secuencia principal indican la edad del cúmulo.`,
            },
          ],
          recap: [
            r`$L/L_\odot = (R/R_\odot)^2 (T/5772\text{ K})^4$: la luminosidad depende del tamaño y la temperatura.`,
            "El diagrama H – R representa la luminosidad frente a la temperatura (caliente a la izquierda).",
            "Secuencia principal: estrellas que queman hidrógeno, ordenadas por masa. Los gigantes están arriba a la derecha; enanas blancas abajo a la izquierda.",
            r`Vida útil de la secuencia principal $\propto M^{-2.5}$: las estrellas pesadas mueren jóvenes.`,
          ],
        },
      ],
    },
    {
      title: "El universo",
      summary: "Expansión y Big Bang.",
      lessons: [
        {
          id: 'expansion',
          title: "El universo en expansión",
          summary: "Hubble y el Big Bang",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Ley de hubble",
              body: r`$$v = H_0\, d$$
La velocidad de recesión de una galaxia $v$ es proporcional a su distancia $d$. La **constante de Hubble** es de aproximadamente $H_0 \approx 70$ km/s por megaparsec (un megaparsec equivale aproximadamente a 3,26 millones de años luz).

Las velocidades se miden a partir del **desplazamiento al rojo**: la luz de las galaxias en retroceso se estira a longitudes de onda más largas (como en el curso de las ondas, el efecto Doppler).`,
            },
            { /*anim:astronomy*/
              type: 'explain',
              kicker: "Explora",
              title: "Todos son el centro",
              body: r`Aquí hay una porción de espacio llena de galaxias, y el espacio se extiende por el mismo factor en todas partes. Seguimos el tramo desde el punto de vista de la galaxia {coral:A}, luego {coral:B}, luego {coral:C}. Los débiles rastros muestran qué tan lejos se ha movido cada galaxia.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -2.5, ymax: 2.5, grid: false, axes: false, clipExtra: true,
                animate: { param: 't', speed: 1, max: 15, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.floor(p.t / 5) % 3, u = Math.min(1, Math.max(0, ((p.t % 5) - 0.6) / 3.4)), a = 1 + 0.35 * u * u * (3 - 2 * u);
                  const h = HUBBLE_GAL[HUBBLE_HOME[k]], els = [];
                  for (const g of HUBBLE_GAL) {
                    const dx = g[0] - h[0], dy = g[1] - h[1];
                    if (Math.abs(dx) > 6 || Math.abs(dy) > 4) continue;
                    els.push(s('line', { x1: plot.X(dx), y1: plot.Y(dy), x2: plot.X(a * dx), y2: plot.Y(a * dy), stroke: 'var(--blue)', 'stroke-width': 2.5, opacity: 0.3, 'stroke-linecap': 'round' }));
                  }
                  HUBBLE_GAL.forEach((g, n) => {
                    const dx = a * (g[0] - h[0]), dy = a * (g[1] - h[1]), home = n === HUBBLE_HOME[k], li = HUBBLE_HOME.indexOf(n);
                    els.push(s('circle', { cx: plot.X(dx), cy: plot.Y(dy), r: home ? 7 : 4.5, class: home ? 'fl-coral' : 'fl-blue' }));
                    if (li >= 0) els.push(s('text', { x: plot.X(dx) + 9, y: plot.Y(dy) - 7, class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--${home ? 'coral' : 'ink-2'})`, text: 'ABC'[li] }));
                  });
                  return els;
                },
                readout: (p) => { const k = Math.floor(p.t / 5) % 3, u = Math.min(1, Math.max(0, ((p.t % 5) - 0.6) / 3.4)), a = 1 + 0.35 * u * u * (3 - 2 * u); return `visto desde la galaxia {coral:${'ABC'[k]}} · cada distancia ha crecido en ${fix(100 * (a - 1), 0)}%`; },
              },
              after: r`Desde cualquier galaxia que mires, la imagen es la misma: todas las demás galaxias se alejan directamente de **tú**, y una que está dos veces más lejos se mueve el doble de distancia en el mismo tiempo. Esa es la ley de Hubble, $v = H_0 d$, vista desde todas partes a la vez. Así que descubrir que todas las galaxias se alejan de nosotros no nos sitúa en el centro. Una extensión uniforme no tiene centro: cada galaxia se ve a sí misma en el medio, como pasas en una barra de pan que se eleva.`,
            },
            {
              type: 'mcq',
              title: "Galaxias que se separan",
              body: r`En 1929, Edwin Hubble descubrió que casi todas las galaxias se alejan de nosotros y que cuanto más lejos está una galaxia, más rápido se aleja.`,
              prompt: "¿Eso significa que estamos en el centro del universo?",
              choices: [
                { t: "No: de cualquier galaxia, todas las demás parecerían alejarse.", ok: true },
                { t: "si", why: "Imagínate las pasas en masa de pan leudando: de cualquier pasa, todas las demás se alejan, más rápido si están más lejos. Ninguna pasa es especial." },
              ],
              explain: r`El espacio mismo se está estirando. Como pasas en una masa leudante, cada galaxia ve cómo las demás se alejan y las que están más lejos se mueven más rápido. No hay centro: la expansión ocurre en todas partes a la vez.`,
            },
            {
              type: 'numeric',
              title: "Galaxia en retroceso",
              prompt: "Una galaxia está a 100 megaparsecs de distancia. Usando H₀ = 70 km/s/Mpc, ¿a qué velocidad retrocede?",
              unit: 'km/s',
              answer: 7000,
              wrong: [{ v: 1.43, tol: 0.01, why: r`$v = H_0 d$: multiplica, no dividas.` }],
              explain: r`$v = 70 \times 100 = 7000$ km/s, aproximadamente el 2% de la velocidad de la luz.`,
            },
            {
              type: 'mcq',
              title: "Ejecutándolo al revés",
              prompt: "Si las galaxias se están separando ahora, ¿cómo era el universo hace mucho tiempo?",
              choices: [
                { t: "Mucho más denso y más caliente: todo estaba empaquetado", ok: true },
                { t: "Exactamente igual que hoy", why: "Ejecute la expansión al revés y todo se acercará." },
                { t: "vacio", why: "El mismo asunto estaba allí, pero empaquetado en un volumen mucho más pequeño." },
              ],
              explain: r`Rebobinar la expansión conduce de nuevo a un estado temprano extremadamente caliente y denso: el **Big Bang**, hace unos 13.800 millones de años. Su resplandor todavía llena el cielo como **fondo cósmico de microondas**, ahora enfriado a sólo 2,7 K. Fue descubierto por accidente en 1965.`,
            },
            {
              type: 'interactive',
              title: "Ajustar la ley de Hubble",
              body: r`Aquí hay doce galaxias: sus distancias y a qué velocidad se alejan. Gire la pendiente de la línea $v = H_0 d$ hasta que se ajuste mejor a los datos. La lectura muestra qué tan lejos está la línea, en promedio.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 380, ymin: 0, ymax: 28000, grid: false, height: 280, axes: { xlabel: "distancia (Mpc)", ylabel: "velocidad de recesión (km/s)", xticks: 50, yticks: 5000 },
                params: { H: { min: 40, max: 100, step: 0.5, value: 50, label: 'H₀', color: 'coral', format: (v) => `${v.toFixed(1)} km/s/Mpc` } },
                curves: [{ f: (x, p) => p.H * x, color: 'coral', width: 2.5 }],
                extra: ({ plot, s }) => [[15, 1081], [32, 2496], [48, 3144], [70, 5216], [95, 7523], [120, 8924], [150, 12449], [185, 11939], [220, 15724], [260, 17207], [300, 19730], [350, 24429]].map(([d, v]) => s('circle', { cx: plot.X(d), cy: plot.Y(v), r: 6, class: 'fl-violet' })),
                readout: (p) => { const D = [[15, 1081], [32, 2496], [48, 3144], [70, 5216], [95, 7523], [120, 8924], [150, 12449], [185, 11939], [220, 15724], [260, 17207], [300, 19730], [350, 24429]]; const rms = Math.sqrt(D.reduce((a, [d, v]) => a + (v - p.H * d) ** 2, 0) / D.length); return `pérdida típica **${rms.toFixed(0)} km/s** · edad implícita 1/H₀ ≈ **${(977.8 / p.H).toFixed(1)} mil millones de años**`; },
                goal: (p) => Math.abs(p.H - 69.2) < 1.6,
                hint: "Haz que el error sea lo más pequeño que puedas: la línea debe pasar por el medio de la nube de puntos.",
                solution: { H: 69 },
              },
              explain: r`El mejor ajuste es aproximadamente $H_0 \approx 69$ km/s por megaparsec. Al ejecutar la expansión hacia atrás a ese ritmo, todo estaba junto hace unos $1/H_0 \approx 14$ mil millones de años, cerca de la edad medida del universo (13,8 mil millones de años).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Edad de expansión",
              body: r`Una edad aproximada para el universo es el tiempo que tardarían las galaxias, moviéndose a las velocidades actuales, en alcanzar sus distancias actuales: $t \approx 1/H_0$. Un megaparsec es $3.09 \times 10^{19}$ km y un año es $3.16 \times 10^7$ s.`,
              prompt: "Con H₀ = 70 km/s/Mpc, estime 1/H₀ en miles de millones de años.",
              hint: r`$1/H_0$ es (un megaparsec en km) ÷ (70 km/s), lo que da segundos. Luego divida por los segundos de un año y por $10^9$.`,
              unit: "mil millones de años",
              answer: 3.09e19 / 70 / 3.16e7 / 1e9,
              tol: 0.2,
              wrong: [{ v: 4.4e17 / 1e9, tol: 1e7, why: "Eso es en segundos. Dividir por los segundos en un año." }],
              explain: r`$\frac{1}{H_0} = \frac{3.09 \times 10^{19} \text{ km}}{70 \text{ km/s}} \approx 4.4 \times 10^{17}$ s $\approx 14$ mil millones de años. Esto está muy cerca de la respuesta detallada de 13.800 millones de años.`,
            },
          ],
          recap: [
            r`Ley de Hubble: $v = H_0 d$. El espacio mismo se está expandiendo, sin centro.`,
            "Hacer retroceder la expansión conduce al Big Bang, hace unos 13.800 millones de años.",
            "El fondo cósmico de microondas (2,7 K) es el resplandor del Big Bang.",
          ],
        },
      ],
    },
  ],
};
