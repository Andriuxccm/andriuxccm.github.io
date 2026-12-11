import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;
const D = Math.PI / 180;
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * D) / 2));

// Orthographic view of a sphere, seen from slightly above the equator.
const view = (cx, cy, R, sinA = 0.27) => (lat, lon) => {
  const cosA = Math.sqrt(1 - sinA * sinA);
  const X = Math.cos(lat * D) * Math.cos(lon * D), Y = Math.cos(lat * D) * Math.sin(lon * D), Z = Math.sin(lat * D);
  return [cx + R * X, cy + R * (-Z * cosA + Y * sinA)];
};
// great circle from London: destination after angular distance d (deg) on initial bearing t (deg)
const LON = [51.5, -0.12], NYC = [40.71, -74.01];
const gcDest = (t, d) => {
  const p1 = LON[0] * D, l1 = LON[1] * D, tb = t * D, dd = d * D;
  const la = Math.asin(Math.sin(p1) * Math.cos(dd) + Math.cos(p1) * Math.sin(dd) * Math.cos(tb));
  const lo = l1 + Math.atan2(Math.sin(tb) * Math.sin(dd) * Math.cos(p1), Math.cos(dd) - Math.sin(p1) * Math.sin(la));
  return [la / D, lo / D];
};
const gcMiss = (t) => {
  let best = Infinity;
  for (let d = 0; d <= 90; d += 0.1) {
    const [la, lo] = gcDest(t, d);
    best = Math.min(best, Math.hypot(la - NYC[0], (lo - NYC[1]) * Math.cos(NYC[0] * D)));
  }
  return best;
};
// cylindrical projections: y as a function of latitude, and vertical scale factor
const PROJ = [
  { name: 'Equirectangular', y: (lat) => lat * D, k: () => 1 },
  { name: "Área igual de Lambert", y: (lat) => Math.sin(lat * D), k: (lat) => Math.cos(lat * D) },
  { name: 'Mercator', y: merc, k: (lat) => 1 / Math.cos(lat * D) },
];
const pathOf = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

// two cities at latitude f (deg), 180° apart in longitude: route along the parallel versus over the pole (km)
const routes = (f) => ({ par: Math.PI * 6371 * Math.cos(f * D), pole: 6371 * (Math.PI - 2 * f * D) });

export default {
  id: 'maps',
  subject: 'math',
  title: "Mapas y geometría esférica",
  level: "Intermedio",
  cover: 'maps',
  tagline: "Mide la Tierra con una sombra, vuela en grandes círculos y descubre por qué se encuentra cada mapa plano.",
  description: r`La Tierra es redonda y eso cambia las reglas de la geometría. Repita las mediciones del planeta que hizo Eratóstenes, encuentre su camino con la latitud y la longitud, descubra por qué las trayectorias de vuelo se curvan, encuentre triángulos cuyos ángulos suman más de 180°, planifique un vuelo en círculo máximo en un mapa de Mercator y aprenda por qué Groenlandia parece tan grande como África en muchos mapas y qué otras proyecciones hacen en su lugar.`,
  prereq: "Trigonometría",
  chapters: [
    {
      title: "Midiendo la Tierra",
      summary: "Tamaño y coordenadas.",
      lessons: [
        {
          id: 'eratosthenes',
          title: "La sombra de Eratóstenes",
          summary: "Medir un planeta con un palo",
          icon: 'sun',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Una Tierra redonda",
              prompt: r`Mucho antes de Eratóstenes, Aristóteles (alrededor del 350 a. C.) argumentó que la Tierra es una esfera. ¿Qué observación utilizó?`,
              choices: [
                { t: "Durante un eclipse lunar, la sombra de la Tierra sobre la Luna siempre es curva", ok: true },
                { t: "Fotos desde el espacio", why: "¡Eso fue más de 2.000 años antes!" },
                { t: "El sol sale al mismo tiempo en todas partes.", why: "No es así: las horas de salida del sol varían con la longitud, lo que en sí mismo es un signo de una Tierra redonda." },
              ],
              hint: "Durante un eclipse de Luna, la Luna atraviesa la sombra de la Tierra. ¿Qué forma tiene el borde de esa sombra cada vez?",
              explain: r`Cualquiera que sea la posición de la Luna, el borde de la sombra de la Tierra es siempre un arco de círculo, y sólo una esfera proyecta una sombra redonda desde todas las direcciones. Aristóteles también señaló que los viajeros que van hacia el sur ven nuevas estrellas surgir en el horizonte. La pregunta para Eratóstenes no era si la Tierra era redonda, sino qué tamaño tenía.`,
            },
            {
              type: 'explain',
              title: "Mediodía en dos ciudades",
              body: r`Alrededor del año 240 a. C., Eratóstenes, el bibliotecario de Alejandría, escuchó que al mediodía de un día de verano en Syene (la actual Asuán), el Sol brillaba directamente en un pozo profundo: estaba directamente sobre nosotros. En el mismo momento, en Alejandría, más al norte, un palo vertical proyectaba una sombra. Los rayos del Sol estaban a unos **7,2°** de la vertical.

El Sol está tan lejos que sus rayos llegan paralelos. Entonces, la diferencia en el ángulo de la sombra es el ángulo entre las dos ciudades **visto desde el centro de la Tierra**.`,
              widget: {
                kind: 'figure', w: 560, h: 300, maxWidth: 520, label: "La luz solar paralela incide sobre dos ciudades en una Tierra redonda",
                draw: ({ s, arrow }) => {
                  const cx = 250, cy = 330, R = 250, a = 16 * D;
                  const syene = [cx, cy - R], alex = [cx - R * Math.sin(a), cy - R * Math.cos(a)];
                  const els = [s('circle', { cx, cy, r: R, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2.5 })];
                  for (let x = 90; x <= 420; x += 55) els.push(arrow(x, 8, x, 48, { color: 'var(--amber)', width: 2.5 }));
                  els.push(s('line', { x1: cx, y1: cy, x2: syene[0], y2: syene[1] - 40, stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  els.push(s('line', { x1: cx, y1: cy, x2: cx - (R + 40) * Math.sin(a), y2: cy - (R + 40) * Math.cos(a), stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  els.push(s('line', { x1: alex[0], y1: alex[1], x2: alex[0], y2: alex[1] - 60, stroke: 'var(--amber)', 'stroke-width': 2.5 }));
                  els.push(s('circle', { cx: syene[0], cy: syene[1], r: 6, class: 'fl-coral' }), s('circle', { cx: alex[0], cy: alex[1], r: 6, class: 'fl-blue' }));
                  els.push(s('text', { x: syene[0] + 12, y: syene[1] + 20, class: 'lbl', text: "Siene" }));
                  els.push(s('text', { x: alex[0] - 18, y: alex[1] + 22, class: 'lbl', 'text-anchor': 'end', text: "Alejandría" }));
                  const arc = (x, y, rr) => s('path', { d: `M${x} ${y - rr} A${rr} ${rr} 0 0 0 ${x - rr * Math.sin(a)} ${y - rr * Math.cos(a)}`, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 });
                  const lab = (x, y, rr) => s('text', { x: x - rr * Math.sin(a / 2), y: y - rr * Math.cos(a / 2) + 5, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--violet)', text: '7.2°' });
                  els.push(arc(cx, cy, 120), lab(cx, cy, 142), arc(alex[0], alex[1], 40), lab(alex[0], alex[1], 60));
                  return els;
                },
              },
              after: r`(Ángulos exagerados para mayor claridad). Si dos ciudades están separadas $7.2°$ alrededor del centro de la Tierra, la distancia entre ellas es $\frac{7.2}{360} = \frac{1}{50}$ de la circunferencia de la Tierra.`,
            },
            {
              type: 'numeric',
              title: "Ahora tú",
              prompt: r`Alejandría está a unos 800 km al norte de Syene, y las dos ciudades están separadas por $7.2°$. Estima la circunferencia de la Tierra.`,
              unit: 'km',
              answer: 40000,
              tol: 100,
              wrong: [{ v: 5760, why: r`Ese es $800 \times 7.2$. Las ciudades abarcan $\frac{7.2}{360} = \frac{1}{50}$ del círculo completo, así que multiplica 800 por 50.` }, { v: 16, tol: 0.5, why: "Eso es 800 dividido por 50. La circunferencia es 50 veces la distancia, no una quincuagésima parte de ella." }],
              explain: r`$800 \times \frac{360}{7.2} = 800 \times 50 = 40{,}000$ km. El valor moderno es de unos 40.000 km alrededor de los polos. Eratóstenes trabajó en **estadios**, y los historiadores aún debaten la longitud exacta de su estadio, pero su método era perfectamente sólido: con solo un palo, una sombra y una distancia conocida, midió un planeta.`,
            },
            {
              type: 'mcq',
              title: "La suposición clave",
              prompt: r`¿Qué suposición fue esencial para el método de Eratóstenes?`,
              choices: [
                { t: "El Sol está tan lejos que sus rayos llegan paralelamente a ambas ciudades", ok: true },
                { t: "El Sol gira alrededor de la Tierra.", why: "No importa quién rodea a quién. Lo que importa es que los rayos sean paralelos." },
                { t: "La Tierra es el centro del universo.", why: "La medición funciona independientemente. Sólo necesita rayos paralelos y una Tierra redonda." },
              ],
              explain: r`Si el Sol estuviera cerca, los rayos se dispersarían y la diferencia de sombras reflejaría en parte la cercanía del Sol en lugar de la curvatura de la Tierra. Como el Sol está a unos 150 millones de kilómetros de distancia, los rayos son paralelos con gran precisión.`,
            },
            { /*ix:maps.eratosthenes*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una Tierra plana con un Sol cercano",
              body: r`¿Podría una Tierra **plana** dar las mismas dos sombras? Coloca el Sol directamente encima de Syene, a cierta altura. Luego sus rayos se extienden y el palo en Alejandría, a 800 kilómetros de distancia, recibe una sombra. Encuentra la altura del Sol que proporcione el $7.2°$ medido en Alejandría.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.4, xmax: 1.6, ymin: -0.35, ymax: 1.75, grid: false, axes: false, maxWidth: 560, clipExtra: true,
                params: { h: { min: 2000, max: 12000, step: 50, value: 2000, label: "altura", color: 'amber', format: (v) => `${Math.round(v).toLocaleString('es-ES')} km` } },
                extra: ({ plot, p, s, arrow }) => {
                  // 800 km on the ground is drawn as 1.6 units; the sticks are drawn far taller than to scale
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), k = 1.6 / 800, sunY = p.h * k, ax = -1.6, stick = 0.7;
                  const alpha = Math.atan(800 / p.h), els = [];
                  for (let g = -2.4; g <= 1.61; g += 0.4) els.push(s('line', { x1: X(0), y1: Y(sunY), x2: X(g), y2: Y(0), stroke: 'var(--amber)', 'stroke-width': 1.5, opacity: 0.45 }));
                  els.push(s('line', { x1: X(-2.4), y1: Y(0), x2: X(1.6), y2: Y(0), stroke: 'var(--teal)', 'stroke-width': 4 }));
                  // Syene: stick straight below the Sun, no shadow
                  els.push(s('line', { x1: X(0), y1: Y(0), x2: X(0), y2: Y(stick), stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  // Alexandria: the ray past the top of the stick lands a shadow's length further from the Sun
                  const sh = stick * Math.tan(alpha);
                  els.push(s('line', { x1: X(ax), y1: Y(0), x2: X(ax - sh), y2: Y(0), stroke: 'var(--ink-2)', 'stroke-width': 7, opacity: 0.8, 'stroke-linecap': 'round' }));
                  els.push(s('line', { x1: X(ax), y1: Y(stick), x2: X(ax - sh), y2: Y(0), stroke: 'var(--amber)', 'stroke-width': 3 }));
                  els.push(s('line', { x1: X(ax), y1: Y(0), x2: X(ax), y2: Y(stick), stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  els.push(s('line', { x1: X(ax), y1: Y(stick), x2: X(ax), y2: Y(stick + 0.45), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  els.push(s('line', { x1: X(ax), y1: Y(stick), x2: X(ax + 0.45 * Math.tan(alpha)), y2: Y(stick + 0.45), stroke: 'var(--amber)', 'stroke-width': 3 }));
                  els.push(s('text', { x: X(0) + 10, y: Y(-0.2), class: 'lbl halo-text', text: "Siene" }));
                  els.push(s('text', { x: X(ax), y: Y(-0.2), class: 'lbl halo-text', 'text-anchor': 'middle', text: "Alejandría" }));
                  els.push(s('text', { x: X(ax + 0.45 * Math.tan(alpha)) + 8, y: Y(stick + 0.32), class: 'lbl halo-text', style: 'fill: var(--violet)', text: `${fix((alpha * 180) / Math.PI, 2)}°` }));
                  els.push(arrow(X(0.35), Y(1.25), X(0.35), Y(1.65), { color: 'var(--amber)', width: 2.5 }), s('text', { x: X(0.45), y: Y(1.4), class: 'lbl halo-text', text: "al sol" }));
                  return els;
                },
                readout: (p) => `ángulo de sombra en Alejandría **${fix((Math.atan(800 / p.h) * 180) / Math.PI, 2)}°** · en Syene 0.00°`,
                goal: (p) => Math.abs((Math.atan(800 / p.h) * 180) / Math.PI - 7.2) < 0.2,
                hint: r`El ángulo lo establece $\tan\alpha = \frac{800}{h}$. Sol más alto, ángulo más pequeño.`,
                solution: { h: 6350 },
              },
              explain: r`Aproximadamente **6.300 km** arriba ($\tan 7.2° \approx 800/6300$). Una Tierra plana bajo un Sol a 6.300 km de distancia explica las dos sombras tan bien como una Tierra redonda bajo un Sol distante: dos sombras por sí solas no pueden distinguir las imágenes. Eratóstenes necesitaba un Sol lejano, y los griegos tenían razones para ello: Aristarco lo había estimado a unas 20 veces la distancia de la Luna. Una tercera ciudad lo coloniza. En una Tierra redonda, el ángulo de la sombra crece al ritmo de la distancia, $7.2°$ por cada 800 km, mientras que bajo un Sol cercano crece cada vez más lentamente. Las sombras medidas en todo el mundo sólo se ajustan a la Tierra redonda.`,
            },
            {
              type: 'numeric',
              title: "Sombra al ángulo",
              widget: {
                kind: 'figure', h: 285, label: "Un palo de 1,5 m y su sombra de 19 cm, con la luz del sol", maxWidth: 420,
                draw: () => {
                  const g = 255, base = [280, g], top = [280, g - 180], tip = [280 + 23, g];
                  return [...Dw.ground(120, 480, g), Dw.seg(base, top, { width: 5 }), Dw.seg(base, tip, { width: 7 }), Dw.seg([top[0] - 25, top[1] - 200 * 0.126], tip, { color: 'amber', width: 2.5, dash: '7 5' }),
                    Dw.seg(top, [280, top[1] - 60], { color: 'ink-3', width: 1.5, dash: '4 5' }), ...Dw.angle(top, [280, top[1] - 60], [top[0] - 25, top[1] - 200 * 0.126], { r: 40, text: '?', color: 'amber', lr: 56, size: 17 }),
                    Dw.label(268, 175, '1.5 m', { size: 15, anchor: 'end' }), Dw.label(320, g + 28, "sombra 19cm", { size: 14, anchor: 'start' }), Dw.label(200, 30, "luz del sol", { size: 13, color: 'amber' })];
                },
              },
              prompt: r`Un palo vertical de 1,5 m de altura proyecta una sombra de 19 cm de largo. ¿Qué ángulo forman los rayos del Sol con la vertical? (1 decimal).`,
              hint: r`El palo, su sombra y el rayo de sol forman un triángulo rectángulo. Medido desde la vertical, $\tan\theta = \frac{\text{sombra}}{\text{varilla}}$ (use las mismas unidades para ambos).`,
              unit: '°',
              answer: Math.atan(0.19 / 1.5) / D,
              tol: 0.05,
              wrong: [{ v: Math.atan(1.5 / 0.19) / D, tol: 0.1, why: "Esa es la elevación del Sol sobre el horizonte. El ángulo desde la vertical usa sombra ÷ altura." }],
              explain: r`$\tan\theta = \frac{0.19}{1.5}$, entonces $\theta \approx 7.2°$: el ángulo de Eratóstenes. Medir con precisión la longitud de una sombra es la parte difícil; la trigonometría es fácil.`,
            },
            {
              type: 'numeric',
              title: "El radio",
              prompt: r`Si la circunferencia es de 40.000 km, ¿cuál es el radio de la Tierra? (10 km más cercanos)`,
              unit: 'km',
              answer: 6370,
              tol: 10,
              wrong: [{ v: 12730, tol: 20, why: r`Ese es el diámetro, $C/\pi$. El radio es $C/(2\pi)$.` }],
              explain: r`$R = \frac{40{,}000}{2\pi} \approx 6370$ km. Una vez conocido el tamaño de la Tierra, los griegos pudieron estimar los tamaños y distancias de la Luna y el Sol.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un error en la distancia",
              prompt: r`Supongamos que la distancia de 800 km de Eratóstenes fuera en realidad un 10% demasiado grande, pero su ángulo era exacto. ¿Cómo se compararía su circunferencia con la verdad?`,
              choices: [
                { t: "También sería un 10% demasiado grande.", ok: true },
                { t: "Sería un 10% demasiado pequeño", why: "La circunferencia es la distancia × 50: sobreestimas una y sobreestimas la otra." },
                { t: "no se vería afectado", why: "La circunferencia es directamente proporcional a la distancia medida." },
              ],
              explain: r`Circunferencia $= \text{distancia} \times \frac{360°}{\text{ángulo}}$, por lo que un error del 10% en la distancia da un error del 10% en el resultado. Los errores en el ángulo también son importantes: dado que 7,2° es pequeño, una desviación de solo 0,7° también provocaría un error del 10%.`,
            },
          ],
          recap: [
            "La luz solar paralela produce diferentes ángulos de sombra en diferentes lugares de una Tierra redonda.",
            "La diferencia de ángulo es el ángulo en el centro de la Tierra entre los dos lugares.",
            "Eratóstenes encontró una circunferencia cercana a los 40.000 km reales.",
          ],
        },
        {
          id: 'latlon',
          title: "Latitud y longitud",
          summary: "Una dirección para cada lugar",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Dos angulos",
              body: r`Cualquier punto de la Tierra puede estar dado por dos ángulos:

- **Latitud** $\varphi$: a qué distancia al norte o al sur del ecuador, desde $-90°$ (Polo Sur) hasta $+90°$ (Polo Norte). Las líneas de igual latitud se llaman **paralelas**.
- **Longitud** $\lambda$: qué tan lejos al este u oeste del primer meridiano a través de Greenwich, desde $-180°$ a $+180°$. Las líneas de igual longitud se llaman **meridianos** y todas se encuentran en los polos.

Como la circunferencia de la Tierra es de unos 40.000 km, un grado de latitud equivale aproximadamente a $40{,}000 \div 360 \approx 111$ km en todas partes.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Círculos cada vez más pequeños",
              body: r`Los meridianos son todos círculos de tamaño completo que pasan por los polos, pero los paralelos se hacen más pequeños a medida que te diriges hacia un polo. Arrastra la latitud.`,
              widget: {
                kind: 'graph', xmin: -1.5, xmax: 1.5, ymin: -1.2, ymax: 1.2, grid: false, axes: false, equal: true, height: 300,
                params: { phi: { min: 0, max: 85, step: 5, value: 40, label: "latitud", color: 'coral', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const c = Math.cos(p.phi * D), sn = Math.sin(p.phi * D), k = plot.X(1) - plot.X(0);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: k, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2.5 }),
                    s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: k, ry: 0.18 * k, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('ellipse', { cx: plot.X(0), cy: plot.Y(sn), rx: c * k, ry: 0.18 * c * k, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(c), y2: plot.Y(sn), stroke: 'var(--ink)', 'stroke-width': 2 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(sn), x2: plot.X(c), y2: plot.Y(sn), stroke: 'var(--violet)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(1), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }),
                    s('text', { x: plot.X(0.32), y: plot.Y(0.08), class: 'lbl', text: 'φ' }),
                    // near the equator the label goes under the line, clear of the angle φ
                    s('text', { x: plot.X(c / 2), y: sn < 0.2 ? plot.Y(sn) + 22 : plot.Y(sn) - 10, class: 'lbl halo-text', 'text-anchor': 'middle', text: "R porque φ" }),
                    s('circle', { cx: plot.X(c), cy: plot.Y(sn), r: 6, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => r`radio de este paralelo $= R\cos ${p.phi}° = ${Math.cos(p.phi * D).toFixed(2)}R$, $\;$ 1° de longitud $\approx ${Math.round(111.2 * Math.cos(p.phi * D))}$ km`,
              },
              after: r`El paralelo en la latitud $\varphi$ tiene radio $R\cos\varphi$. Entonces, un grado de **longitud** abarca $111\cos\varphi$ km: 111 km en el ecuador, reduciéndose a cero en los polos.`,
            },
            {
              type: 'numeric',
              title: 'Oslo',
              prompt: r`Oslo está aproximadamente a $60°$ N. ¿Cuántos kilómetros de este a oeste hay allí un grado de longitud? (Utilice 111 km por grado en el ecuador).`,
              unit: 'km',
              answer: 55.5,
              tol: 0.6,
              wrong: [{ v: 111, why: r`Eso está en el ecuador. En $60°$ multiplique por $\cos 60° = 0.5$.` }, { v: 96.1, tol: 0.6, why: r`Ese es $111 \times \sin 60°$. El radio del paralelo es $R\cos\varphi$.` }],
              explain: r`$111 \times \cos 60° = 111 \times 0.5 \approx 55.5$ km. En Oslo, caminar un grado hacia el este es sólo la mitad de lo que se recorre en el ecuador.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encontrar la latitud",
              prompt: r`En algún lugar al norte del ecuador, un grado de longitud abarca sólo 70 km. Encuentra esa latitud (al grado más cercano).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: 0, ymax: 120, grid: 10, gridY: 20, height: 260, padL: 44, axes: { xlabel: "latitud (°)", ylabel: "km por grado de longitud" },
                params: { phi: { min: 0, max: 89, step: 1, value: 20, slider: false } },
                curves: [{ f: (x) => 111.2 * Math.cos(x * D), color: 'coral', width: 3 }, { f: () => 70, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.phi, y: (p) => 111.2 * Math.cos(p.phi * D), drag: { x: 'phi' }, color: 'teal' }],
                readout: (p) => r`en ${p.phi}°: $\;111.2\cos ${p.phi}° = ${(111.2 * Math.cos(p.phi * D)).toFixed(1)}$ km`,
                goal: (p) => Math.abs(111.2 * Math.cos(p.phi * D) - 70) < 1,
                hint: r`Resuelve $\cos\varphi = \frac{70}{111.2}$.`,
                solution: { phi: 51 },
              },
              explain: r`$\cos\varphi = 0.63$ da $\varphi \approx 51°$: la latitud de Londres (51,5° N). Así, un grado de longitud en Londres es sólo de unos 70 km, mientras que un grado de latitud es de 111 km. Los "cuadros de grados" cuadrados en un mapa de Gran Bretaña son altos y delgados.`,
            },
            {
              type: 'numeric',
              title: "Por encima del círculo polar ártico",
              prompt: r`Tromsø, en el norte de Noruega, está aproximadamente a $70°$ N. ¿Cuántos kilómetros de este a oeste hay allí un grado de longitud? (Utilice 111 km en el ecuador; número entero más cercano).`,
              unit: 'km',
              answer: 111 * Math.cos((70 * Math.PI) / 180),
              tol: 0.6,
              wrong: [{ v: 111 * Math.sin((70 * Math.PI) / 180), tol: 0.6, why: r`Eso usa $\sin 70°$. El radio del paralelo es $R\cos\varphi$, así que usa el coseno.` }],
              explain: r`$111 \times \cos 70° \approx 111 \times 0.342 \approx 38$ km, aproximadamente un tercio de su longitud en el ecuador. En los polos se reduce a nada, cuando los meridianos se encuentran.`,
            },
            {
              type: 'numeric',
              title: "Definiendo el medidor",
              prompt: r`En 1791, la Academia de Ciencias de Francia definió el metro como la diezmillonésima parte de la distancia entre el Polo Norte y el ecuador. Usando esta definición, ¿cuántos kilómetros mide la circunferencia completa que pasa por los polos?`,
              unit: 'km',
              answer: 40000,
              tol: 1,
              wrong: [{ v: 10000, why: "Eso es del polo al ecuador, un cuarto del círculo completo." }, { v: 20000, why: "Eso es de polo a polo. El círculo completo es el doble." }],
              explain: r`Del polo al ecuador hay $10^7$ m $= 10{,}000$ km, un cuarto de círculo, por lo que el círculo meridiano completo mide 40.000 km. Por eso la circunferencia de la Tierra es un número tan redondo: a partir de ella se construyó el metro.`,
            },
          ],
          recap: [
            "La latitud mide de norte a sur; la longitud mide de este a oeste.",
            "Un grado de latitud equivale aproximadamente a 111 km.",
            r`Un grado de longitud es $111\cos\varphi$ km, reduciéndose hacia los polos.`,
          ],
        },
      ],
    },
    {
      title: "Geometría en una esfera",
      summary: "Líneas rectas y triángulos.",
      lessons: [
        {
          id: 'greatcircles',
          title: "Círculos máximos",
          summary: "Las líneas más rectas en una esfera.",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "¿Qué es una línea recta?",
              body: r`En una esfera no hay líneas rectas en el sentido habitual. El camino más corto entre dos puntos discurre a lo largo de un **gran círculo**: un círculo cuyo centro es el centro de la esfera, como el ecuador o cualquier meridiano. Los paralelos distintos del ecuador **no** son círculos máximos; son más pequeños.

Para viajar entre dos puntos a lo largo de un círculo máximo, la distancia es
$$d = R\,\theta$$
donde $\theta$ es el ángulo (en radianes) entre los puntos vistos desde el centro.`,
            },
            {
              type: 'numeric',
              title: "A lo largo de un meridiano",
              prompt: r`Dos pueblos se encuentran en el mismo meridiano, en las latitudes $10°$ N y $40°$ N. ¿A qué distancia están entre sí? ($R = 6371$ km.)`,
              unit: 'km',
              answer: 6371 * (30 * D),
              tol: 15,
              wrong: [{ v: 6371 * 30, tol: 100, why: "Primero convierte el ángulo a radianes: 30° = π/6." }, { v: 2890, tol: 30, why: "Los meridianos son círculos máximos: no se necesita ningún factor cos φ para las distancias norte-sur." }],
              explain: r`El ángulo entre ellos es $30° = \frac{\pi}{6}$, entonces $d = 6371 \times \frac{\pi}{6} \approx 3336$ km. (Equivalente, $30 \times 111 \approx 3336$ km.)`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Por encima",
              body: r`Dos ciudades están ambas en la latitud $60°$ N, en lados opuestos del mundo (180° de longitud). Una ruta sigue el paralelo; el otro pasa sobre el Polo Norte siguiendo un gran círculo.`,
              widget: {
                kind: 'figure', w: 420, h: 300, maxWidth: 420, label: "Dos rutas entre ciudades a 60 grados norte",
                draw: ({ s }) => {
                  const P = view(210, 150, 130, 0.8), els = [s('circle', { cx: 210, cy: 150, r: 130, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 })];
                  const eq = [], par = [], gc = [];
                  for (let t = 0; t <= 360; t += 5) eq.push(P(0, t));
                  for (let t = 0; t <= 180; t += 5) par.push(P(60, t));
                  for (let la = 60; la <= 120; la += 2) gc.push(la <= 90 ? P(la, 0) : P(180 - la, 180));
                  els.push(s('path', { d: pathOf(eq), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  els.push(s('path', { d: pathOf(par), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 }));
                  els.push(s('path', { d: pathOf(gc), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 4 }));
                  const [ax, ay] = P(60, 0), [bx, by] = P(60, 180), [nx, ny] = P(90, 0);
                  els.push(s('circle', { cx: ax, cy: ay, r: 7, class: 'fl-ink' }), s('circle', { cx: bx, cy: by, r: 7, class: 'fl-ink' }), s('circle', { cx: nx, cy: ny, r: 4, class: 'fl-ink' }));
                  els.push(s('text', { x: 210, y: P(60, 90)[1] + 24, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--coral)', text: "a lo largo del paralelo" }));
                  els.push(s('text', { x: 210, y: ny - 26, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--blue)', text: "sobre el poste" }));
                  return els;
                },
              },
              after: r`La ruta paralela es la mitad de un círculo con radio $R\cos 60° = R/2$, por lo que es $\pi R/2 \approx 10{,}000$ km.`,
            },
            {
              type: 'numeric',
              title: "La ruta polar",
              prompt: r`¿Cuánto dura la ruta sobre el Polo Norte? ($R = 6371$ km.)`,
              unit: 'km',
              answer: 6371 * (60 * D),
              tol: 20,
              wrong: [{ v: 10008, tol: 30, why: "Ésa es la ruta por el paralelo. Sobre el polo, cada ciudad está a 30° del polo." }, { v: 3336, tol: 20, why: "Eso es sólo la mitad del viaje, desde una ciudad hasta el polo." }],
              explain: r`Cada ciudad está a $30°$ del polo, por lo que el ángulo del círculo máximo es $60° = \frac{\pi}{3}$ y $d = 6371 \times \frac{\pi}{3} \approx 6672$ km: un tercio más corto que siguiendo el paralelo. Por eso los vuelos desde Europa a la costa occidental de América del Norte pasan por Groenlandia, aunque en un mapa plano parezca un desvío.`,
            },
            { /*ix:maps.greatcircles*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Donde el atajo vale más",
              body: r`Mueve las dos ciudades al norte o al sur, manteniéndolas en lados opuestos del mundo. En el ecuador ambas rutas son grandes círculos de la misma longitud; cerca del polo ambas rutas son cortas. Encuentra la latitud donde pasar por encima del poste **ahorra más** kilómetros.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 400,
                params: { f: { min: 5, max: 85, step: 1, value: 60, label: "latitud", color: 'violet', format: (v) => `${v}° N` } },
                extra: ({ plot, p, s }) => {
                  const V = view(0, 0, 1, 0.8), P = (la, lo) => { const [x, y] = V(la, lo); return [plot.X(x), plot.Y(-y)]; };
                  const eq = [], par = [], gc = [];
                  for (let t = 0; t <= 360; t += 5) eq.push(P(0, t));
                  for (let t = 0; t <= 180; t += 3) par.push(P(p.f, t));
                  for (let la = p.f; la <= 180 - p.f + 1e-9; la += 1) gc.push(la <= 90 ? P(la, 0) : P(180 - la, 180));
                  const [ax, ay] = P(p.f, 0), [bx, by] = P(p.f, 180), [nx, ny] = P(90, 0);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 }),
                    s('path', { d: pathOf(eq), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('path', { d: pathOf(par), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 }),
                    s('path', { d: pathOf(gc), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 4 }),
                    s('circle', { cx: nx, cy: ny, r: 4, class: 'fl-ink' }),
                    s('circle', { cx: ax, cy: ay, r: 7, class: 'fl-ink' }), s('circle', { cx: bx, cy: by, r: 7, class: 'fl-ink' }),
                  ];
                },
                readout: (p) => {
                  const { par, pole } = routes(p.f), k = (v) => Math.round(v).toLocaleString('es-ES');
                  return `{coral:a lo largo del paralelo} ${k(par)} km · {blue:sobre el polo} ${k(pole)} km · ahorrando **${k(par - pole)} km**`;
                },
                goal: (p) => { const { par, pole } = routes(p.f); return par - pole > 4205; },
                hint: "El ahorro crece a medida que se abandona el ecuador y luego se reduce nuevamente cerca del polo. Busca dónde deja de crecer.",
                solution: { f: 40 },
              },
              explain: r`El ahorro $\pi R\cos\varphi - R(\pi - 2\varphi)$ alcanza su punto máximo donde su pendiente, $R(2 - \pi\sin\varphi)$, es cero: $\sin\varphi = \frac{2}{\pi}$, por lo tanto $\varphi \approx 39.5°$, aproximadamente a la latitud de Madrid, Beijing o Filadelfia. Allí el atajo ahorra unos 4.213 km. Cerca del polo la esfera parece casi plana, y las dos rutas se convierten en medio círculo respecto a su diámetro: el atajo es $\frac{2}{\pi} \approx 64\%$ del camino largo, pero ambos son cortos, por lo que el ahorro es pequeño.`,
            },
            {
              type: 'mcq',
              title: "Caminando hacia el este",
              prompt: r`Se camina hacia el este, manteniéndose exactamente en el paralelo de 60° N. Desde el punto de vista de la geometría de la esfera, ¿vas "en línea recta"?`,
              choices: [
                { t: "No: estás constantemente girando hacia el polo.", ok: true },
                { t: "Sí: nunca cambias la dirección de la brújula.", why: "La dirección constante de la brújula no es lo mismo que la recta. Un círculo pequeño se curva dentro de sus círculos mayores." },
                { t: "solo al mediodia", why: "La hora del día no tiene nada que ver." },
              ],
              explain: r`Cerca del polo es obvio: caminar "hacia el este" alrededor de un paralelo a 1 km del polo es simplemente caminar en un pequeño círculo. En un gran círculo, nunca necesitarías girar; Siguiendo un paralelo, siempre estás girando ligeramente hacia el polo, aunque no lo sientas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "En la medida de lo posible",
              prompt: r`¿Cuál es la mayor distancia de círculo máximo posible entre dos lugares de la Tierra? ($R = 6371$ km; 10 km más cercano.)`,
              unit: 'km',
              answer: 20020,
              tol: 10,
              wrong: [{ v: 40030, tol: 20, why: "Eso es todo. El punto más lejano está a mitad de camino." }, { v: 12742, tol: 20, why: "Eso atraviesa la Tierra (el diámetro). A lo largo de la superficie, es medio círculo máximo." }],
              explain: r`El punto más lejano es la **antípoda**, directamente a través de la Tierra, en el ángulo $\pi$: $d = \pi R \approx 20{,}020$ km. Ningún vuelo tiene por qué ser más largo que esto. La antípoda de España es Nueva Zelanda; la mayoría de las antípodas terrestres están en el océano.`,
            },
          ],
          recap: [
            "El camino más corto en una esfera sigue un círculo máximo.",
            r`Distancia del círculo máximo $d = R\theta$, con $\theta$ en radianes.`,
            "Los paralelos (excepto el ecuador) no son círculos máximos, por lo que seguirlos es más largo.",
          ],
        },
        {
          id: 'routes',
          title: "Rutas por círculos máximos",
          summary: "Distancias y rumbos entre ciudades.",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Distancia entre dos lugares cualesquiera",
              body: r`Para dos lugares en latitudes $\varphi_1, \varphi_2$, con longitudes que difieren en $\Delta\lambda$, la **ley esférica de los cosenos** da el ángulo $\theta$ entre ellos en el centro de la Tierra:
$$\cos\theta = \sin\varphi_1\sin\varphi_2 + \cos\varphi_1\cos\varphi_2\cos\Delta\lambda$$
Entonces la distancia es $d = R\theta$ ($\theta$ en radianes). Es el producto escalar de los dos vectores de posición.`,
            },
            {
              type: 'numeric',
              title: "Londres a Nueva York",
              prompt: r`Londres está a 51,5° N, 0,1° W; Nueva York a 40,7° N, 74,0° W. La fórmula da $\theta \approx 50.1°$. ¿Cuál es la distancia del gran círculo? ($R = 6371$ km; 10 km más cercano.)`,
              unit: 'km',
              answer: 5570,
              tol: 20,
              wrong: [{ v: 319000, tol: 2000, why: "Primero convierta 50,1° a radianes." }],
              explain: r`$6371 \times 50.1 \times \frac{\pi}{180} \approx 5570$ km, la ruta más corta entre las ciudades y cercana a la distancia de vuelo.`,
            },
            {
              type: 'explain',
              title: "¿Qué camino tomar?",
              body: r`En un mapa de Mercator, una línea de rumbo constante de la brújula (una **línea de rumbo**) es recta, por lo que es tentador trazar una línea recta de Londres a Nueva York y seguirla con un rumbo de aproximadamente 258°.

Pero la ruta más corta, el gran círculo, **comienza en dirección norte del oeste** y gira. Su rumbo de la brújula cambia continuamente a lo largo del camino, porque cruza cada meridiano en un ángulo diferente.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Apunta a Nueva York",
              prompt: r`Este es un mapa de Mercator. Elige la orientación inicial desde Londres para que el gran círculo (violeta) pase por Nueva York.`,
              widget: {
                kind: 'graph', equal: true, xmin: -95 * D, xmax: 15 * D, ymin: merc(31), ymax: merc(64), grid: false, axes: false, maxWidth: 620,
                params: { t: { min: 250, max: 320, step: 1, value: 262, label: "rodamiento", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let lon = -90; lon <= 15; lon += 15) els.push(s('line', { x1: plot.X(lon * D), x2: plot.X(lon * D), y1: plot.Y(merc(31)), y2: plot.Y(merc(64)), stroke: 'var(--line-2)', 'stroke-width': 1.2 }));
                  for (let lat = 30; lat <= 60; lat += 10) {
                    els.push(s('line', { x1: plot.X(-95 * D), x2: plot.X(15 * D), y1: plot.Y(merc(lat)), y2: plot.Y(merc(lat)), stroke: 'var(--line-2)', 'stroke-width': 1.2 }));
                    els.push(s('text', { x: plot.X(-95 * D) + 4, y: plot.Y(merc(lat)) - 4, class: 'tick', text: `${lat}°N` }));
                  }
                  els.push(s('line', { x1: plot.X(LON[1] * D), y1: plot.Y(merc(LON[0])), x2: plot.X(NYC[1] * D), y2: plot.Y(merc(NYC[0])), stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  const pts = [];
                  for (let d = 0; d <= 75; d += 1) {
                    const [la, lo] = gcDest(p.t, d);
                    if (la < 30 || la > 65 || lo < -96) break;
                    pts.push(`${pts.length ? 'L' : 'M'}${plot.X(lo * D)} ${plot.Y(merc(la))}`);
                  }
                  els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3.5 }));
                  els.push(s('circle', { cx: plot.X(LON[1] * D), cy: plot.Y(merc(LON[0])), r: 6, class: 'fl-coral' }), s('circle', { cx: plot.X(NYC[1] * D), cy: plot.Y(merc(NYC[0])), r: 6, class: 'fl-blue' }));
                  els.push(s('text', { x: plot.X(LON[1] * D), y: plot.Y(merc(LON[0])) + 22, 'text-anchor': 'middle', class: 'lbl', text: "Londres" }));
                  els.push(s('text', { x: plot.X(NYC[1] * D), y: plot.Y(merc(NYC[0])) + 22, 'text-anchor': 'middle', class: 'lbl', text: "Nueva York" }));
                  return els;
                },
                readout: (p) => r`rumbo inicial ${p.t}°: la ruta pasa dentro del km $${Math.round(gcMiss(p.t) * 111.2)}$ de Nueva York`,
                goal: (p) => gcMiss(p.t) < 0.4,
                hint: "Comience a dirigirse más al norte de lo que sugiere la línea recta discontinua.",
                solution: { t: 288 },
              },
              explain: r`Aproximadamente **288°**, 30° más al norte que la línea recta (258°). En el mapa de Mercator, el gran círculo se curva hacia el norte, pasa por Irlanda y se acerca a Terranova, para luego descender hacia Nueva York. Esa es la ruta curva que se ve en los mapas a bordo.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto más corto?",
              prompt: r`Siguiendo la línea de rumbo (rumbo constante de 258°) desde Londres a Nueva York hay unos 5.795 km. El gran círculo tiene 5.571 km. ¿Cuántos kilómetros ahorra el gran círculo? (10 km más cercanos)`,
              unit: 'km',
              answer: 220,
              tol: 10,
              wrong: [{ v: 11366, tol: 20, why: "Resta, no sumes." }],
              explain: r`$5795 - 5571 \approx 220$ km, alrededor del 4%. Para rutas más largas en latitudes altas el ahorro es mucho mayor, razón por la cual las aerolíneas vuelan en círculos grandes. Los marineros alguna vez usaron líneas de rumbo de todos modos, ya que un rumbo constante de la brújula era mucho más fácil de dirigir.`,
            },
            {
              type: 'mcq',
              title: "Espiral",
              prompt: r`¿Qué sucede si sigues una línea de rumbo con un rumbo constante de 045° (noreste) para siempre?`,
              choices: [
                { t: "Das vueltas y vueltas alrededor del mundo hacia el Polo Norte, sin llegar nunca a alcanzarlo.", ok: true },
                { t: "Das la vuelta a un gran círculo y regresas a casa.", why: "Los grandes círculos no mantienen una orientación constante (excepto los meridianos y el ecuador)." },
                { t: "Se llega al Polo Norte después de un cuarto de recorrido.", why: "Te acercas a él en una espiral cada vez más estrecha, llamada loxódromo." },
              ],
              explain: r`Una línea de rumbo que cruza cada meridiano a 45° gira en espiral hacia el polo: un **loxódromo**. Sorprendentemente, su longitud total es finita: $\sqrt2$ multiplicado por la distancia hacia el norte hasta el polo.`,
            },
            { /*anim:maps*/
              type: 'explain',
              kicker: "Explora",
              title: "El loxódromo",
              body: r`Siga un barco que parte del ecuador y siempre navega con un rumbo de **075°** (un poco al norte del este), cruzando todos los meridianos en el mismo ángulo. Observa su trayectoria en el globo que gira.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.15, xmax: 1.15, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 400,
                animate: { param: 't', speed: 1, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const D = Math.PI / 180, v0 = 62 * D, lc = 0.25 * p.t - 0.6, tb = Math.tan(75 * D);
                  const pr = (la, lo) => {
                    const dl = lo - lc;
                    return [Math.cos(la) * Math.sin(dl), Math.sin(la) * Math.cos(v0) - Math.cos(la) * Math.sin(v0) * Math.cos(dl), Math.sin(la) * Math.sin(v0) + Math.cos(la) * Math.cos(v0) * Math.cos(dl)];
                  };
                  const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 1.5 })];
                  // draw a curve on the sphere, solid on the near side only
                  const curve = (pts, o) => {
                    let d = '', pen = false;
                    for (const [la, lo] of pts) { const [x, y, z] = pr(la, lo); if (z < 0) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; pen = true; }
                    return s('path', { d, fill: 'none', ...o });
                  };
                  for (let lo = 0; lo < 360; lo += 30) els.push(curve(Array.from({ length: 61 }, (_, i) => [(-90 + 3 * i) * D, lo * D]), { stroke: 'var(--blue)', 'stroke-width': 0.8, opacity: 0.45 }));
                  for (let la = -60; la <= 60; la += 30) els.push(curve(Array.from({ length: 121 }, (_, i) => [la * D, 3 * i * D]), { stroke: 'var(--blue)', 'stroke-width': la ? 0.8 : 1.6, opacity: la ? 0.45 : 0.8 }));
                  // at bearing 075°: longitude = tan 75° × (Mercator height of the latitude), latitude = distance × cos 75°
                  const phiNow = Math.min(89.9, 8 * p.t) * D, track = [];
                  for (let i = 0; i <= 900; i++) { const la = (phiNow * i) / 900; track.push([la, tb * Math.log(Math.tan(Math.PI / 4 + la / 2))]); }
                  els.push(curve(track, { stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
                  const [sx, sy, sz] = pr(...track[track.length - 1]);
                  if (sz > 0) els.push(s('circle', { cx: plot.X(sx), cy: plot.Y(sy), r: 6, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => { const phi = (Math.min(89.9, 8 * p.t) * Math.PI) / 180, k = Math.cos((75 * Math.PI) / 180); return `latitud ${fix((phi * 180) / Math.PI, 1)}° · vueltas alrededor del polo ${fix((Math.tan((75 * Math.PI) / 180) * Math.log(Math.tan(Math.PI / 4 + phi / 2))) / (2 * Math.PI), 2)} · distancia recorrida ${fix((phi * 6371) / k, 0)} km`; },
              },
              after: r`Cerca del polo, el barco gira cada vez más rápido: las vueltas no dejan de sumarse, pero la distancia navegada se acerca a un total finito: los 10.008 km de viaje hacia el norte divididos por $\cos 75°$, unos 38.700 km. (Con un rumbo de 045°, el total sería $\sqrt2 \times 10{,}008 \approx 14{,}150$ km.) En un mapa de Mercator, esta misma trayectoria es una línea perfectamente recta, razón por la cual a los marineros les gustaba: fijar el rumbo de una brújula y mantenerla.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El punto más al norte",
              prompt: r`La relación de Clairaut dice que a lo largo de un círculo máximo, $\cos\varphi \cdot |\sin\beta|$ permanece constante, donde $\beta$ es el rumbo. En el punto más al norte de la ruta, el rumbo es hacia el oeste ($|\sin\beta| = 1$). Comenzando en Londres (51,5° N) con un rumbo de 288,3° ($|\sin\beta| = 0.949$), ¿a qué distancia al norte llega la ruta? (1 decimal).`,
              unit: '° N',
              answer: Math.acos(Math.cos(51.5 * D) * Math.abs(Math.sin(288.34 * D))) / D,
              tol: 0.15,
              wrong: [{ v: 51.5, why: "La ruta sube al norte desde Londres antes de girar hacia el sur." }],
              explain: r`$\cos\varphi_{\max} = \cos 51.5° \times 0.949 \approx 0.591$, entonces $\varphi_{\max} \approx 53.8°$ N. El punto más alto de la ruta está sobre el Atlántico al oeste de Irlanda.`,
            },
          ],
          recap: [
            r`Ley esférica de los cosenos: $\cos\theta = \sin\varphi_1\sin\varphi_2 + \cos\varphi_1\cos\varphi_2\cos\Delta\lambda$.`,
            "Las líneas de rumbo mantienen una orientación constante (directas en Mercator); Los grandes círculos son más cortos.",
            "La orientación de un gran círculo cambia a lo largo del camino; De Londres a Nueva York comienza en 288°.",
          ],
        },
        {
          id: 'triangles',
          title: "Triángulos esféricos",
          summary: "Cuando los ángulos suman más de 180°",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Tres ángulos rectos",
              body: r`Comience en el Polo Norte y camine hacia el sur a lo largo de un meridiano hasta el ecuador. Gire a la izquierda en $90°$ y camine un cuarto alrededor del ecuador. Gire nuevamente a la izquierda en $90°$ y camine hacia el norte hasta llegar al polo.`,
              widget: {
                kind: 'figure', w: 420, h: 300, maxWidth: 420, label: "Un triángulo esférico con tres ángulos rectos.",
                draw: ({ s }) => {
                  const P = view(210, 175, 130), els = [s('circle', { cx: 210, cy: 175, r: 130, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 })];
                  const tri = [];
                  for (let la = 90; la >= 0; la -= 3) tri.push(P(la, 140));
                  for (let t = 140; t >= 50; t -= 3) tri.push(P(0, t));
                  for (let la = 0; la <= 90; la += 3) tri.push(P(la, 50));
                  els.push(s('path', { d: pathOf(tri) + ' Z', class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }));
                  const eq = [];
                  for (let t = 140; t <= 410; t += 5) eq.push(P(0, t));
                  els.push(s('path', { d: pathOf(eq), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  const [nx, ny] = P(90, 0), [ax, ay] = P(0, 140), [bx, by] = P(0, 50);
                  els.push(s('text', { x: nx, y: ny - 12, class: 'lbl', 'text-anchor': 'middle', text: "Polo Norte · 90°" }));
                  els.push(s('text', { x: ax - 6, y: ay + 26, class: 'lbl', 'text-anchor': 'middle', text: '90°' }));
                  els.push(s('text', { x: bx + 6, y: by + 26, class: 'lbl', 'text-anchor': 'middle', text: '90°' }));
                  return els;
                },
              },
              after: r`Has recorrido un triángulo formado por tres arcos de círculo máximo, con **tres ángulos rectos**. Sus ángulos suman $270°$, no $180°$. En una superficie curva, la regla del triángulo de Euclides ya no se cumple.`,
            },
            {
              type: 'explain',
              title: "Teorema de girard",
              body: r`En una esfera de radio $R$, la cantidad en la que los ángulos de un triángulo exceden $180°$, llamado **exceso esférico** $E$, mide su área:
$$\text{Área} = E \cdot R^2 \qquad (E \text{ en radianes})$$
Compruébalo en nuestro triángulo: $E = 270° - 180° = 90° = \frac{\pi}{2}$, entonces el área es $\frac{\pi}{2}R^2$. El triángulo cubre un octavo de la esfera y $\frac18 \cdot 4\pi R^2 = \frac{\pi}{2}R^2$. ✓

Los triángulos pequeños tienen un pequeño exceso, por lo que la geometría en un campo de fútbol parece perfectamente plana.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una décima parte del mundo",
              prompt: r`Un triángulo tiene vértices en el polo norte y dos puntos en el ecuador. Amplíe el ángulo en el polo hasta que el triángulo cubra exactamente **una décima parte** de la superficie de la Tierra.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.35, xmax: 1.35, ymin: -1.15, ymax: 1.3, grid: false, axes: false, maxWidth: 400,
                params: { a: { min: 10, max: 180, step: 1, value: 40, label: "ángulo del polo", color: 'coral', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const k = plot.X(1) - plot.X(0);
                  const P = view(plot.X(0), plot.Y(0), k);
                  const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: k, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 })];
                  const l0 = 20, l1 = 20 + p.a, tri = [];
                  for (let la = 90; la >= 0; la -= 3) tri.push(P(la, l0));
                  for (let t = l0; t <= l1; t += 2) tri.push(P(0, t));
                  for (let la = 0; la <= 90; la += 3) tri.push(P(la, l1));
                  const eq = [];
                  for (let t = -90; t <= 90; t += 5) eq.push(P(0, t));
                  els.push(s('path', { d: pathOf(eq), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  els.push(s('path', { d: pathOf(tri) + ' Z', class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  return els;
                },
                readout: (p) => r`ángulos $90° + 90° + ${p.a}° = ${180 + p.a}°$; $\;$ exceso de $${p.a}°$; $\;$ fracción de la esfera $= \frac{${p.a}}{720} = ${(p.a / 720).toFixed(3)}$`,
                goal: (p) => p.a === 72,
                hint: r`Toda la esfera tiene un área $4\pi R^2$, que corresponde a un exceso de $4\pi$ radianes, o 720°.`,
                solution: { a: 72 },
              },
              explain: r`El área $= E R^2$ y toda la esfera es $4\pi R^2$, por lo que la fracción cubierta es $\frac{E}{4\pi} = \frac{E}{720°}$. Una décima parte necesita $E = 72°$, por lo que el ángulo del polo es de 72°. (La vista muestra sólo la parte frontal del globo: para ángulos amplios, parte del triángulo rodea la parte posterior).`,
            },
            {
              type: 'numeric',
              title: "Encuentra el exceso",
              prompt: r`Un triángulo en un globo tiene ángulos $80°$, $70°$ y $60°$. ¿Cuál es su exceso esférico, en grados?`,
              unit: '°',
              answer: 30,
              wrong: [{ v: 210, why: "Esa es la suma de los ángulos. El exceso es cuanto excede los 180°." }, { v: 0, why: "En una esfera, los ángulos suman más de 180°." }],
              explain: r`$80 + 70 + 60 = 210°$, entonces $E = 30° = \frac{\pi}{6}$. Su área es $\frac{\pi}{6}R^2$, que es $\frac{1}{24}$ de la superficie de la esfera.`,
            },
            {
              type: 'numeric',
              title: "Una luna",
              prompt: r`Una **luna** es la porción de una esfera entre dos grandes semicírculos que se encuentran en el ángulo $\theta$ (en radianes). En una esfera de radio 1 su área es $2\theta$. ¿Cuál es el área de una luna $60°$? (3 decimales).`,
              answer: 2 * Math.PI / 3,
              tol: 0.001,
              explain: r`$60° = \frac{\pi}{3}$, entonces el área es $\frac{2\pi}{3} \approx 2.094$, una sexta parte de toda la esfera ($4\pi$). El teorema de Girard se demuestra sumando lunes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué tamaño tiene para un grado?",
              prompt: r`¿Qué tamaño debe tener un triángulo en la Tierra ($R = 6371$ km) para que sus ángulos sumen $181°$? Indica su área en miles de km².`,
              unit: r`mil km²`,
              answer: (D * 6371 * 6371) / 1000,
              tol: 5,
              wrong: [{ v: 40590, tol: 300, why: "Convierta 1° a radianes (π/180) antes de multiplicar por R²." }],
              explain: r`$\text{Área} = \frac{\pi}{180} \times 6371^2 \approx 708{,}000$ km², más grande que Francia. Entonces, para los triángulos de tamaño cotidiano, el exceso es indetectablemente pequeño. Pero los topógrafos que trazaron mapas de países enteros en el siglo XIX realmente lo midieron. Carl Friedrich Gauss estudió estos estudios mientras desarrollaba su teoría de las superficies curvas.`,
            },
          ],
          recap: [
            "Los triángulos formados por arcos de círculo máximo tienen sumas de ángulos superiores a 180°.",
            r`Teorema de Girard: área $= E R^2$, donde $E$ es el exceso esférico.`,
            "Los triángulos pequeños son casi planos; el exceso crece con el área.",
          ],
        },
      ],
    },
    {
      title: "Aplanando el mundo",
      summary: "Proyecciones cartográficas y sus distorsiones.",
      lessons: [
        {
          id: 'mercator',
          title: "El mapa de Mercator",
          summary: "Por qué Groenlandia parece enorme",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Ningún mapa perfecto",
              body: r`Intenta aplanar la cáscara de una naranja: se rasga o se estira. En 1827, Carl Friedrich Gauss demostró que esto es inevitable: la curvatura de una esfera no se puede eliminar doblándola, por lo que **todo mapa plano distorsiona** las distancias en alguna parte. Cada proyección del mapa elige qué sacrificar.

En 1569, Gerardus Mercator diseñó un mapa para marineros. Conserva **ángulos y formas localmente**, por lo que un rumbo con rumbo constante de la brújula es una línea recta. El precio: los paralelos, que se reducen en $\cos\varphi$ en el globo, se dibujan en todo su ancho, por lo que todo en la latitud $\varphi$ se extiende de este a oeste en $\frac{1}{\cos\varphi}$. Para mantener las formas sin distorsiones, Mercator se estiró de norte a sur en la misma medida.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Inflar círculos",
              prompt: r`Cada círculo de coral marca la misma área real en el suelo que cada círculo discontinuo en el ecuador. Mueve los círculos hacia el norte hasta que se dibujen con **4 veces** el área de los círculos ecuatoriales.`,
              widget: {
                kind: 'graph', xmin: -Math.PI, xmax: Math.PI, ymin: -0.8, ymax: 2.8, grid: false, axes: false, equal: true, height: 340,
                params: { phi: { min: 0, max: 75, step: 1, value: 0, label: "latitud", color: 'coral', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let lon = -180; lon <= 180; lon += 30) els.push(s('line', { x1: plot.X(lon * D), x2: plot.X(lon * D), y1: plot.Y(merc(-35)), y2: plot.Y(merc(80)), stroke: 'var(--line-2)', 'stroke-width': 1.2 }));
                  for (let lat = -30; lat <= 75; lat += 15) {
                    els.push(s('line', { x1: plot.X(-Math.PI), x2: plot.X(Math.PI), y1: plot.Y(merc(lat)), y2: plot.Y(merc(lat)), stroke: lat ? 'var(--line-2)' : 'var(--ink-3)', 'stroke-width': lat ? 1.2 : 2 }));
                    if (lat >= 0) els.push(s('text', { x: plot.X(-Math.PI) + 4, y: plot.Y(merc(lat)) - 4, class: 'tick', text: `${lat}°` }));
                  }
                  const k = plot.X(1) - plot.X(0), r0 = 0.16, sec = 1 / Math.cos(p.phi * D);
                  for (const lon of [-120, 0, 120]) els.push(s('circle', { cx: plot.X(lon * D), cy: plot.Y(merc(p.phi)), r: r0 * sec * k, class: 'fl-coral', opacity: 0.75 }));
                  // dashed reference circles go on top, so they stay visible when the coral circles sit on the equator
                  for (const lon of [-120, 0, 120]) els.push(s('circle', { cx: plot.X(lon * D), cy: plot.Y(0), r: r0 * k, fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
                  return els;
                },
                readout: (p) => {
                  const sec = 1 / Math.cos(p.phi * D);
                  return r`estirar $\frac{1}{\cos ${p.phi}°} = ${sec.toFixed(2)}$ en cada sentido, área $\;$ dibujada $\times ${(sec * sec).toFixed(2)}$`;
                },
                goal: (p) => Math.abs(1 / Math.cos(p.phi * D) ** 2 - 4) < 0.15,
                hint: r`El área se extiende por $\frac{1}{\cos^2\varphi}$. Necesitas $\cos\varphi = \frac12$.`,
                solution: { phi: 60 },
              },
              explain: r`En $60°$, $\cos\varphi = \frac12$, las longitudes se duplican en ambas direcciones y las áreas se dibujan **4 veces** demasiado grandes. En $75°$ es aproximadamente 15 veces. Los propios polos estarían infinitamente lejos, por lo que los mapas de Mercator siempre aparecen cortados delante de ellos.`,
            },
            {
              type: 'numeric',
              title: "Groenlandia y África",
              prompt: r`La superficie de Groenlandia es de unos 2,2 millones de km² y la de África es de unos 30,4 millones de km². ¿Cuántas veces más grande es África? (Número entero más cercano).`,
              unit: '×',
              answer: 14,
              tol: 0.5,
              wrong: [{ v: 1, why: "Puede que se vean similares en un mapa de Mercator, pero esa es la distorsión que habla. Divide las áreas." }],
              explain: r`$30.4 \div 2.2 \approx 14$. Sin embargo, en un mapa de Mercator parecen aproximadamente del mismo tamaño, porque Groenlandia se encuentra alrededor de $70°$-$80°$ N, donde las áreas están infladas por un factor de 10 o más, mientras que África se extiende a ambos lados del ecuador, donde casi no hay inflación.`,
            },
            {
              type: 'numeric',
              title: "Barras de escala",
              prompt: r`En un mapa de Mercator, una barra de escala de 100 km en el ecuador mide 2 cm de largo. ¿Cuánto debe medir una barra de escala de 100 km a 45° N? (2 decimales.)`,
              unit: 'cm',
              answer: 2 / Math.cos(45 * D),
              tol: 0.01,
              wrong: [{ v: 2 * Math.cos(45 * D), tol: 0.01, why: "Mercator se extiende distancias más allá del ecuador, por lo que la barra es más larga." }, { v: 4, why: r`Eso es a 60° N. A 45°, el tramo es $\frac{1}{\cos 45°} = \sqrt2$.` }],
              explain: r`$2 \times \frac{1}{\cos 45°} = 2\sqrt2 \approx 2.83$ cm. Un mapa de Mercator no tiene una escala única: es por eso que los mapas en línea muestran una barra de escala que cambia a medida que se desplaza hacia el norte o el sur.`,
            },
            {
              type: 'numeric',
              title: "Extremo norte en Mercator",
              prompt: r`En un mapa de Mercator, las longitudes cercanas a la latitud $\varphi$ se alargan en $\frac{1}{\cos\varphi}$. ¿En qué factor se alargan las longitudes en $80°$ N? (2 decimales.)`,
              answer: 1 / Math.cos(80 * Math.PI / 180),
              tol: 0.01,
              explain: r`Alrededor de 5,76, por lo que las áreas allí están infladas unas 33 veces. Por eso Svalbard y el norte de Groenlandia parecen enormes.`,
            },
            {
              type: 'mcq',
              title: "Elegir una proyección",
              prompt: r`Una organización benéfica quiere un mapa mundial que compare de manera justa las superficies terrestres de los países. ¿Qué tipo de proyección debería utilizar?`,
              choices: [
                { t: "Una proyección de áreas iguales, que mantiene las áreas en proporción pero distorsiona las formas.", ok: true },
                { t: "Mercator, porque las formas lucen bien", why: "Mercator mantiene las formas localmente pero infla mucho las áreas cercanas a los polos." },
                { t: "Cualquier proyección: todas conservan área", why: "Ningún mapa plano lo conserva todo. Cada proyección implica una compensación." },
              ],
              explain: r`Las proyecciones de áreas iguales (como los mapas de Mollweide o Equal Earth) mantienen los tamaños relativos correctos aplastando las formas cerca de los polos. Mercator sigue siendo excelente para la navegación y para mapas de calles en línea, donde principalmente haces zoom en áreas pequeñas y quieres que las formas y los ángulos se vean bien. El teorema de Gauss garantiza que ningún mapa plano puede hacer ambas cosas.`,
            },
          ],
          recap: [
            "Ningún mapa plano puede mostrar una esfera sin distorsión (Gauss, 1827).",
            r`Mercator conserva los ángulos pero extiende las longitudes en $\frac{1}{\cos\varphi}$ y las áreas en $\frac{1}{\cos^2\varphi}$.`,
            "Las proyecciones de áreas iguales mantienen los tamaños justos pero distorsionan las formas.",
          ],
        },
        {
          id: 'projections',
          title: "Comparación de proyecciones",
          summary: "Forma comercial por área",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Envolver un cilindro",
              body: r`Una proyección **cilíndrica** dibuja la longitud en línea recta ($x = \lambda$) y elige alguna regla $y(\varphi)$ para la latitud. Cada círculo de coral es el mismo círculo pequeño del globo, dibujado en 0°, 30° y 60°. Cambia entre tres opciones de $y$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -Math.PI, xmax: Math.PI, ymin: -0.75, ymax: 2.1, grid: false, axes: false, maxWidth: 620,
                params: { k: { min: 1, max: 3, step: 1, value: 1, label: "proyección", color: 'teal', format: (v) => PROJ[v - 1].name } },
                extra: ({ plot, p, s }) => {
                  const P = PROJ[p.k - 1], els = [];
                  for (let lon = -180; lon <= 180; lon += 30) els.push(s('line', { x1: plot.X(lon * D), x2: plot.X(lon * D), y1: plot.Y(P.y(-30)), y2: plot.Y(P.y(75)), stroke: 'var(--line-2)', 'stroke-width': 1.2 }));
                  for (let lat = -30; lat <= 75; lat += 15) {
                    els.push(s('line', { x1: plot.X(-Math.PI), x2: plot.X(Math.PI), y1: plot.Y(P.y(lat)), y2: plot.Y(P.y(lat)), stroke: lat ? 'var(--line-2)' : 'var(--ink-3)', 'stroke-width': lat ? 1.2 : 2 }));
                    if (lat >= 0) els.push(s('text', { x: plot.X(-Math.PI) + 4, y: plot.Y(P.y(lat)) - 4, class: 'tick', text: `${lat}°` }));
                  }
                  const u = plot.X(1) - plot.X(0), r0 = 0.12;
                  for (const lat of [0, 30, 60]) for (const lon of [-90, 30, 150]) {
                    els.push(s('ellipse', { cx: plot.X(lon * D), cy: plot.Y(P.y(lat)), rx: (r0 * u) / Math.cos(lat * D), ry: r0 * u * P.k(lat), class: 'fl-coral', opacity: 0.75 }));
                  }
                  return els;
                },
                readout: (p) => {
                  const P = PROJ[p.k - 1];
                  const h = 1 / Math.cos(60 * D), v = P.k(60);
                  return r`${P.name}: a 60°, $\times${h.toFixed(2)}$ estirado a lo ancho y $\times${v.toFixed(2)}$ hacia arriba; área dibujada $\times${(h * v).toFixed(2)}$`;
                },
              },
              after: r`Cada mapa cilíndrico se extiende de este a oeste por $\frac{1}{\cos\varphi}$, ya que cada paralelo se dibuja en todo su ancho. **Equirectangular** ($y = \varphi$) deja solo el norte-sur, por lo que tanto las áreas como las formas se distorsionan. **Mercator** se extiende de norte a sur para coincidir, manteniendo las formas pero inflando las áreas. El mapa de **Lambert** ($y = \sin\varphi$) se aplasta de norte a sur en $\cos\varphi$, cancelando exactamente el tramo del área, a costa de formas aplanadas.`,
            },
            {
              type: 'numeric',
              title: "Áreas equirectangulares",
              prompt: r`En el mapa equirectangular, ¿en qué factor se exagera el área a 60° N?`,
              unit: '×',
              answer: 2,
              wrong: [{ v: 4, why: r`Ese es Mercator. Equirectangular se extiende solo de este a oeste, por $\frac{1}{\cos 60°}$.` }, { v: 1, why: "Sólo el mapa de áreas iguales mantiene las áreas justas." }],
              explain: r`Este-oeste $\times 2$, norte-sur $\times 1$, por lo que las áreas se duplican. Es el mapa más simple posible (latitud y longitud se usan directamente como $y$ y $x$), y es lo que se obtiene cuando se trazan coordenadas GPS sin procesar en una cuadrícula.`,
            },
            {
              type: 'numeric',
              title: "Formas aplastadas",
              prompt: r`En el mapa de áreas iguales de Lambert a 60° N, un pequeño círculo se convierte en una elipse. ¿Cuántas veces más ancho que alto es?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 2, why: r`Está estirado en 2 ** y ** aplastado verticalmente por $\frac12$: relación $2 \div \frac12$.` }, { v: 1, why: "Las áreas son justas, pero las formas no." }],
              explain: r`Ancho $\times \frac{1}{\cos 60°} = 2$, alto $\times \cos 60° = \frac12$: área sin cambios, pero la elipse es 4 veces más ancha que alta. Cerca de los polos, los países parecen extremadamente aplanados.`,
            },
            {
              type: 'explain',
              title: "La sombrerera de Arquímedes",
              body: r`¿Por qué $y = \sin\varphi$ preserva el área? Arquímedes descubrió, alrededor del año 225 a.C., que si envuelves un cilindro cómodamente alrededor de una esfera, cualquier corte entre dos planos paralelos corta **áreas iguales** de la esfera y del cilindro.

La banda de esfera entre las latitudes $\varphi_1$ y $\varphi_2$ tiene área $2\pi R^2(\sin\varphi_2 - \sin\varphi_1)$. El mapa de Lambert simplemente desenrolla el cilindro. Arquímedes estaba tan orgulloso de la relación esfera-cilindro que pidió que la grabaran en su tumba.`,
            },
            {
              type: 'mcq',
              title: "Mapas justos",
              prompt: r`En la década de 1970, Arno Peters promovió un mapa de áreas iguales, argumentando que Mercator hacía que Europa y América del Norte parecieran más importantes que los trópicos. ¿Qué hay de cierto en esos mapas?`,
              choices: [
                { t: "Muestran verdaderas áreas relativas, pero distorsionan las formas; ningún mapa puede hacer ambas cosas", ok: true },
                { t: "Están libres de distorsión.", why: "Cada mapa plano distorsiona algo. Los mapas de áreas iguales distorsionan las formas." },
                { t: "Hacen que África parezca más pequeña", why: "En comparación con Mercator, muestran el verdadero tamaño de África, mucho mayor." },
              ],
              explain: r`El mapa de Gall-Peters es una versión ampliada del de Lambert. Los cartógrafos señalaron que las proyecciones de compromiso, como las de Robinson o Winkel Tripel, parecen más naturales y mantienen modestos los errores de área. National Geographic utilizó el tripel de Winkel para sus mapas mundiales a partir de 1998.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Los trópicos y más allá",
              prompt: r`¿Qué fracción de la superficie de la Tierra se encuentra entre 30° S y 30° N? (Utilice el resultado de Arquímedes).`,
              answer: 0.5,
              wrong: [{ v: 1 / 3, tol: 0.01, why: r`Eso es $\frac{60°}{180°}$, pero las bandas cercanas al ecuador son más grandes. Utilice $\sin 30° - \sin(-30°)$.` }],
              explain: r`Área de banda $= 2\pi R^2(\sin 30° - \sin(-30°)) = 2\pi R^2$, y toda la esfera es $4\pi R^2$: exactamente **la mitad**. La mitad del planeta se encuentra dentro de los 30° del ecuador, un hecho que los mapas de Mercator ocultan.`,
            },
          ],
          recap: [
            r`Los mapas cilíndricos se extienden de este a oeste por $\frac{1}{\cos\varphi}$; la elección del $y(\varphi)$ decide el resto.`,
            r`El $y = \sin\varphi$ de Lambert conserva el área, gracias al teorema de la sombrerera de Arquímedes.`,
            "La preservación de la forma y la preservación del área son incompatibles: cada mapa compromete.",
          ],
        },
      ],
    },
  ],
};
