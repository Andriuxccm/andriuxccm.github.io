import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const RX = [3, 2]; // true receiver position
const SATS = [[0, 0], [8, 1], [2, 7]];
const BIAS = 1.5; // receiver clock error, in distance units
const PSEUDO = SATS.map((sv) => Math.hypot(sv[0] - RX[0], sv[1] - RX[1]) + BIAS);

const D = Math.PI / 180;
// Sun's declination on day d of the year (simple model)
const decl = (d) => 23.44 * Math.sin((2 * Math.PI * (d - 80)) / 365);
// bearing (degrees, clockwise from north) from P to Q, with x = east and y = north
const bearing = (P, Q) => ((Math.atan2(Q[0] - P[0], Q[1] - P[1]) / D) + 360) % 360;
const LH = [[0, 0], [10, 0]]; // lighthouses A and B (km)
const angDiff = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
// inertial drift: position error (m) after t seconds with accelerometer bias b (m/s²)
const drift = (b, t) => 0.5 * b * t * t;

export default {
  id: 'navigation',
  subject: 'physics',
  title: "Navegación",
  level: "Intermedio",
  cover: 'navigation',
  tagline: "Estrellas polares, cronómetros, faros, giroscopios y GPS: cómo encontramos dónde estamos.",
  description: r`Durante la mayor parte de la historia, los marineros podían encontrar su latitud pero no su longitud, y como resultado los barcos naufragaban. Aprenda a leer la latitud de las estrellas, vea por qué la longitud es realmente un problema para mantener el tiempo, gobierne a estima, fíjese en dos faros, vea cómo los submarinos navegan a ciegas y descubra cómo el GPS utiliza cuatro satélites y un truco inteligente para fijar su posición dentro de metros.`,
  prereq: "Mapas y geometría esférica",
  chapters: [
    {
      title: "Estrellas y relojes",
      summary: "Latitud, longitud y cronometraje.",
      lessons: [
        {
          id: 'latitude',
          title: "Latitud desde el cielo",
          summary: "La altura de la estrella polar",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Una estrella sobre el polo",
              body: r`Polaris se encuentra casi exactamente encima del Polo Norte de la Tierra. En el polo está directamente encima; en el ecuador está en el horizonte. En el medio, su **altitud** (ángulo sobre el horizonte) es igual a su **latitud**.

Los marineros lo medían con instrumentos como el cuadrante, el astrolabio y posteriormente el sextante. En el hemisferio sur, sin una estrella polar brillante, los navegantes utilizaron la altura del Sol al mediodía, corregida para la fecha.`,
            },
            {
              type: 'numeric',
              title: "¿Dónde estás?",
              prompt: r`Por la noche se mide Polaris en $52°$ sobre el horizonte norte. ¿Cuál es tu latitud (en grados norte)?`,
              unit: '°N',
              answer: 52,
              wrong: [{ v: 38, why: "Eso es 90° − 52°. La altitud de la estrella polar es directamente igual a la latitud." }],
              explain: r`$52°$ N: aproximadamente la latitud de Londres, Ámsterdam o Berlín. La latitud es fácil porque la geometría del cielo se relaciona directamente con la posición norte-sur.`,
            },
            {
              type: 'explain',
              title: "El sol del mediodía",
              body: r`Durante el día, los navegantes utilizaban el Sol al mediodía local, cuando está en su punto más alto. En los equinoccios (marzo y septiembre), el Sol está sobre el ecuador y su altitud al mediodía es $90° - \text{latitud}$.

El resto del año, la **declinación** del Sol $\delta$ (qué tan al norte del ecuador está sobre su cabeza) cambia entre $+23.4°$ en junio y $-23.4°$ en diciembre. Luego, al norte de los trópicos:
$$\text{altura al mediodía} = 90° - \varphi + \delta$$
Los navegantes buscaban $\delta$ para cada día en tablas impresas, el *almanaque náutico*.`,
            },
            {
              type: 'numeric',
              title: "Mediodía de verano",
              prompt: r`En el solsticio de junio ($\delta = +23.4°$), el Sol del mediodía se encuentra $61.4°$ sobre el horizonte sur. ¿Cuál es tu latitud?`,
              hint: r`Reorganice $\text{altura al mediodía} = 90° - \varphi + \delta$ para obtener $\varphi$ solo: $\varphi = 90° - \text{altura} + \delta$.`,
              unit: '°N',
              answer: 52,
              tol: 0.05,
              wrong: [{ v: 5.2, tol: 0.05, why: r`Añade la declinación: $\varphi = 90° - 61.4° + 23.4°$.` }, { v: 28.6, tol: 0.05, why: r`Ese es $90° - 61.4°$. En junio, el Sol está $23.4°$ más alto que en el equinoccio, así que súmalo nuevamente.` }],
              explain: r`$\varphi = 90° - 61.4° + 23.4° = 52°$ N: la misma respuesta que dio la estrella polar.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Sol en lo alto",
              prompt: r`El gráfico muestra la altitud del Sol al mediodía durante todo el año en la latitud elegida. Encuentra la latitud donde el Sol del mediodía está **exactamente sobre su cabeza** (90°) en solo un día del año.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 365, ymin: 0, ymax: 100, grid: 30.4, gridY: 10, height: 260, axes: { xlabel: "mes", ylabel: "altitud del mediodía (°)", xticks: 30.4, xfmt: (v) => 'JFMAMJJASOND'[Math.round(v / 30.4)] || '' },
                params: { phi: { min: 0, max: 66, step: 0.5, value: 52, label: "latitud", color: 'coral', format: (v) => `${fix(v, 1)}° N` } },
                curves: [{ f: (d, p) => Math.min(90 - p.phi + decl(d), 180 - (90 - p.phi + decl(d))), color: 'amber', width: 3 }, { f: () => 90, color: 'ink', dash: true, width: 1.5 }],
                readout: (p) => r`en ${fix(p.phi, 1)}° N el Sol del mediodía oscila entre $${(90 - p.phi - 23.44).toFixed(1)}°$ (diciembre) y $${Math.min(90, 90 - p.phi + 23.44).toFixed(1)}°$${p.phi < 23 ? " (gastos generales dos veces al año)" : " (junio)"}`,
                goal: (p) => Math.abs(p.phi - 23.44) < 0.3,
                hint: "El Sol está encima, donde su declinación es igual a tu latitud. ¿Cuál es la mayor declinación?",
                solution: { phi: 23.5 },
              },
              explain: r`En $23.4°$ N, el **Trópico de Cáncer**, el Sol está sobre su cabeza al mediodía únicamente en el solsticio de junio. Al sur (en los trópicos), el Sol pasa por encima dos veces al año. Syene, en la historia de Eratóstenes, se asienta casi exactamente sobre él.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Abajo",
              prompt: r`En el hemisferio sur no hay ninguna estrella polar brillante. ¿Cómo puedes encontrar el polo sur celeste?`,
              choices: [
                { t: "Extiende el eje largo de la Cruz del Sur aproximadamente 4,5 veces su longitud.", ok: true },
                { t: "Polaris es visible desde todas partes.", why: "Polaris está debajo del horizonte al sur del ecuador." },
                { t: "mira hacia arriba", why: "El polo celeste está sobre nosotros sólo en el propio Polo Sur." },
              ],
              explain: r`La Cruz del Sur (Crux) apunta hacia el polo sur celeste, un trozo de cielo vacío. Su altitud sigue siendo igual a su latitud (sur), tal como lo hace la estrella Polar en el norte. Los navegantes polinesios utilizaron trayectorias estelares como éstas para cruzar miles de kilómetros del Océano Pacífico.`,
            },
          ],
          recap: [
            "La altitud de Polaris es igual a tu latitud (hemisferio norte).",
            "La altitud del Sol al mediodía, ajustada a la fecha, también indica la latitud.",
            "La latitud era la coordenada \"fácil\" para los navegantes.",
          ],
        },
        {
          id: 'longitude',
          title: "El problema de la longitud",
          summary: "Una cuestión de tiempo",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "La Tierra como un reloj.",
              body: r`La Tierra gira $360°$ en 24 horas: $15°$ por hora. Entonces, si es mediodía donde estás (el Sol en su punto más alto) y un reloj configurado en la hora de Greenwich marca las 3 pm, estás 3 horas detrás de Greenwich: $45°$ oeste.

Por lo tanto, la longitud necesita un reloj preciso que mantenga la hora local durante meses en el mar, a pesar del balanceo, los cambios de temperatura y la humedad. Los relojes de péndulo eran inútiles en un barco.`,
            },
            { /*anim:navigation*/
              type: 'explain',
              kicker: "Explora",
              title: "El mediodía viaja hacia el oeste",
              body: r`La Tierra vista desde arriba del Polo Norte, gira una vez al día con el Sol hacia la derecha. Cada meridiano tiene un **mediodía** local cuando apunta directamente al Sol. Observa {blue:Greenwich} y un barco {coral: a 45° W}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 2.2, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 1.2, max: 24, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const D = Math.PI / 180, R = plot.X(1) - plot.X(0), cx = plot.X(0), cy = plot.Y(0);
                  // Greenwich time in hours; the Greenwich meridian points at the Sun at 12:00
                  const gt = (12 + p.t) % 24, rot = (gt - 12) * 15 * D;
                  const els = [];
                  for (let k = 0; k < 6; k++) els.push(s('line', { x1: plot.X(1.35), x2: plot.X(2.15), y1: plot.Y(-0.75 + 0.3 * k), y2: plot.Y(-0.75 + 0.3 * k), stroke: 'var(--amber)', 'stroke-width': 2, opacity: 0.6 }));
                  els.push(s('circle', { cx: plot.X(1.95), cy: plot.Y(0), r: 16, class: 'fl-amber' }));
                  els.push(s('circle', { cx, cy, r: R, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(s('path', { d: `M${cx} ${cy - R}A${R} ${R} 0 0 0 ${cx} ${cy + R}Z`, fill: 'var(--night)', opacity: 0.35 }));
                  const mer = (lonDeg, col, w) => { const a = rot + lonDeg * D; return s('line', { x1: cx, y1: cy, x2: cx + R * Math.cos(a), y2: cy - R * Math.sin(a), stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }); };
                  for (let k = 0; k < 24; k++) els.push(mer(k * 15, 'var(--line-2)', 1));
                  els.push(mer(0, 'var(--blue)', 4), mer(-45, 'var(--coral)', 4));
                  els.push(s('circle', { cx, cy, r: 5, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => {
                  const hm = (h) => { const m = Math.floor(((h % 24) + 24) % 24 * 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
                  const gt = (12 + p.t) % 24;
                  return `{blue:Greenwich ${hm(gt)}} · {coral:hora local del sol del barco ${hm(gt - 3)}} · siempre 3 horas de retraso = 45° oeste`;
                },
              },
              after: r`A medida que la Tierra gira hacia el este, el mediodía recorre **hacia el oeste** alrededor del globo a $15°$ por hora. El barco ve el mediodía 3 horas después que Greenwich, por lo que su hora del Sol siempre está retrasada 3 horas: esa diferencia **es** su longitud. Mide el mediodía local con un sextante, lea la hora de Greenwich en un reloj confiable y la brecha le indicará qué tan lejos al este u oeste se encuentra.`,
            },
            {
              type: 'numeric',
              title: "Mediodía local",
              prompt: r`El cronómetro de su barco, ajustado a la hora de Greenwich, marca las 08:20 del mediodía local. ¿Cuál es tu longitud, en grados? (Utilice positivo para el este).`,
              unit: '°E',
              answer: 55,
              tol: 0.01,
              wrong: [{ v: -55, why: "El mediodía llega aquí antes que a Greenwich, por lo que estás al este de Greenwich." }, { v: 3.67, tol: 0.05, why: "Esa es la diferencia horaria en horas. Multiplicar por 15° por hora." }],
              explain: r`El mediodía aquí llegó 3 h 40 min **antes** del mediodía de Greenwich, por lo que estás al este: $3.667 \times 15° = 55°$ E. Eso es aproximadamente la longitud de Dubai o Mauricio.`,
            },
            {
              type: 'numeric',
              title: "Hacia el oeste",
              prompt: r`Su cronómetro, ajustado a la hora de Greenwich, marca las 17:00 del mediodía local. ¿Cuál es tu longitud? (Positivo para el este, negativo para el oeste).`,
              unit: '°E',
              answer: -75,
              wrong: [{ v: 75, why: "Greenwich pasó el mediodía 5 horas antes que tú, por lo que estás en el oeste: negativo." }, { v: 5, why: "Esa es la diferencia horaria en horas. Multiplica por 15°." }],
              explain: r`Greenwich está 5 horas por delante, por lo que estás $5 \times 15° = 75°$ al oeste: aproximadamente a la longitud de Filadelfia o Bogotá.`,
            },
            {
              type: 'numeric',
              title: "El costo de un reloj lento",
              prompt: r`En el ecuador, un grado de longitud abarca unos 111 km. Si el cronómetro de un barco se ha desviado solo **1 minuto**, ¿a qué distancia (en km) está la posición calculada? (Km. más cercano)`,
              unit: 'km',
              answer: Math.round(111 / 4),
              tol: 1,
              wrong: [{ v: 111, why: "Un minuto de tiempo es un cuarto de grado (15° por hora = 1° por 4 minutos)." }],
              explain: r`1 minuto $= \frac{1}{4}$ grado $\approx 28$ km. Después del desastre naval de Scilly de 1707, en el que cuatro buques de guerra naufragaron y más de mil marineros murieron, en parte por errores de navegación, el gobierno británico ofreció un premio enorme. El reloj de mar H4 del relojero John Harrison perdió sólo unos cinco segundos en un viaje de 81 días a Jamaica en 1761-1762.`,
            },
            {
              type: 'mcq',
              title: "Un reloj en el cielo",
              prompt: r`Antes de que existieran cronómetros fiables, los astrónomos propusieron el método de la "distancia lunar". ¿Qué usó como reloj?`,
              choices: [
                { t: "La posición de la Luna respecto a las estrellas, que se mueve aproximadamente a su propio ancho cada hora.", ok: true },
                { t: "La altura del sol al mediodía", why: "Eso da latitud, no la hora de Greenwich." },
                { t: "La rotación de la Tierra.", why: "La rotación de la Tierra da la hora local. El problema era saber la hora en Greenwich." },
              ],
              explain: r`La Luna se mueve alrededor de $0.5°$ por hora contra las estrellas, por lo que su ángulo con respecto a una estrella brillante indica la hora de Greenwich, usando tablas publicadas en el *Nautical Almanac* de 1767. Tomó horas de cálculo, por lo que cuando los cronómetros se volvieron más baratos en el siglo XIX, tomaron el control.`,
            },
            {
              type: 'interactive',
              title: "El tiempo es longitud.",
              body: r`La Tierra gira $15°$ por hora. El reloj de un barco marca la hora de Greenwich. El mediodía local (el sol más alto) llega cuando el reloj marca las 15:30. Encuentra la longitud del barco.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 360,
                params: { h: { min: 0, max: 8, step: 0.25, value: 2, label: "horas detrás de Greenwich", color: 'violet', format: (v) => `${Math.floor(v)} h ${Math.round((v % 1) * 60)} mín.` } },
                extra: ({ plot, p, s }) => { const a = -(p.h * 15 * Math.PI) / 180 + Math.PI / 2; return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }), s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(1), stroke: 'var(--ink)', 'stroke-width': 3 }), s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(Math.cos(a)), y2: plot.Y(Math.sin(a)), stroke: 'var(--coral)', 'stroke-width': 3 }), s('text', { x: plot.X(0.05), y: plot.Y(1.12), class: 'tick', text: 'Greenwich' })]; },
                readout: (p) => `mediodía local a las ${12 + Math.floor(p.h)}:${String(Math.round((p.h % 1) * 60)).padStart(2, '0')} hora de Greenwich → longitud **${(15 * p.h).toFixed(2)}° W**`,
                goal: (p) => Math.abs(p.h - 3.5) < 1e-9,
                hint: "El mediodía llegó con tres horas y media de retraso.",
                solution: { h: 3.5 },
              },
              explain: r`$3.5 \times 15° = 52.5°$ W, en medio del Atlántico. Cada 4 minutos de error del reloj significa $1°$ de longitud, unos 110 km en el ecuador: por eso el premio de longitud exigía un reloj que no atrasara más de unos pocos segundos al día.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La precisión de Harrison",
              prompt: r`El H4 de Harrison perdió unos 5 segundos durante su viaje de prueba de 81 días. En el ecuador (111 km por grado), ¿qué error de posición causa un error de reloj de 5 segundos? (0,1 km más cercano.)`,
              unit: 'km',
              answer: (5 / 240) * 111,
              tol: 0.06,
              wrong: [{ v: 555, why: "Convertir segundos de tiempo a grados: la Tierra gira 1° cada 4 minutos (240 s)." }],
              explain: r`5 s es $\frac{5}{240}$ de un grado, por lo que $\frac{5}{240} \times 111 \approx 2.3$ km: mucho mejor que la precisión de medio grado que pedía la Ley de Longitud.`,
            },
          ],
          recap: [
            "La Tierra gira 15° por hora, por lo que longitud = diferencia horaria × 15°.",
            "Para encontrar la longitud se necesita un reloj preciso que mantenga la hora local.",
            "Los cronómetros marinos de Harrison resolvieron el problema en la década de 1760.",
          ],
        },
      ],
    },
    {
      title: "Navegación moderna",
      summary: "Navegación a estima y satélites.",
      lessons: [
        {
          id: 'reckoning',
          title: "Consideración muerta",
          summary: "Velocidad, rumbo y deriva",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Navegando por aritmética",
              body: r`Sin puntos de referencia, los navegantes estiman la posición a partir de su **velocidad**, **rumbo** y **tiempo recorrido**: navegación a estima. Pero el agua y el aire también se mueven. El movimiento real de un barco sobre el suelo es la **suma vectorial** de su movimiento a través del agua y el movimiento de la corriente.`,
            },
            {
              type: 'numeric',
              title: "A través de una corriente",
              widget: {
                kind: 'figure', h: 240, label: "Velocidad del barco 12 km/h al norte más corriente 5 km/h al este", maxWidth: 480,
                draw: () => {
                  const k = 13, S = [230, 215], Nn = [230, 215 - 12 * k], E = [230 + 5 * k, 215 - 12 * k];
                  return [Dw.pointer(S[0], S[1], Nn[0], Nn[1] + 2, 'blue', 4), Dw.pointer(Nn[0], Nn[1], E[0] - 2, E[1], 'teal', 4), Dw.pointer(S[0], S[1], E[0], E[1] + 3, 'coral', 3), Dw.rightAngle(Nn, S, E, 12),
                    Dw.label(220, 140, "12 km/h norte (dirección)", { size: 14, anchor: 'end', color: 'blue' }), Dw.label(E[0] + 10, E[1] + 5, "5 km/h al este (actual)", { size: 14, anchor: 'start', color: 'teal' }),
                    Dw.label(275, 150, "¿sobre el suelo: ?", { size: 14, anchor: 'start', color: 'coral' })];
                },
              },
              prompt: r`Un barco se dirige hacia el norte a 12 km/h a través del agua, mientras que una corriente lleva el agua hacia el este a 5 km/h. ¿Cuál es la velocidad del barco sobre el suelo?`,
              unit: "kilómetros por hora",
              answer: 13,
              wrong: [{ v: 17, why: "Las velocidades forman ángulos rectos, así que súmalas como vectores (Pitágoras), no como números." }, { v: 7, why: "Aquí no se aplica la resta: son perpendiculares. Utilice √(12² + 5²)." }],
              explain: r`$\sqrt{12^2 + 5^2} = 13$ km/h, rumbo aproximadamente $23°$ al este del norte ($\tan^{-1}\frac{5}{12}$). Pequeños errores en la velocidad o el rumbo se acumulan con el paso de las horas, por lo que la navegación a estima necesita correcciones periódicas de estrellas, puntos de referencia o, hoy en día, satélites.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dirígete a la corriente",
              prompt: r`Quieres viajar **hacia el norte** a través de esa corriente de 5 km/h hacia el este, a 12 km/h a través del agua. Elige a qué distancia al oeste del norte apuntar el barco.`,
              widget: {
                kind: 'graph', equal: true, xmin: -13, xmax: 9, ymin: -1.5, ymax: 13.5, grid: 1, axes: false, maxWidth: 440,
                params: { th: { min: 0, max: 45, step: 0.5, value: 0, label: "dirigiéndose al oeste del norte", color: 'blue', format: (v) => `${fix(v, 1)}°` } },
                extra: ({ plot, p, s, arrow }) => {
                  const bx = -12 * Math.sin(p.th * D), by = 12 * Math.cos(p.th * D);
                  const v = (x0, y0, x1, y1, c, w = 4) => arrow(plot.X(x0), plot.Y(y0), plot.X(x1), plot.Y(y1), { color: `var(--${c})`, width: w, head: 13 });
                  return [
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1), y2: plot.Y(13), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('text', { x: plot.X(0), y: plot.Y(13) - 4, 'text-anchor': 'middle', class: 'lbl', text: 'N' }),
                    v(0, 0, bx, by, 'blue'),
                    v(bx, by, bx + 5, by, 'teal'),
                    v(0, 0, bx + 5, by, 'coral', 5),
                    s('text', { x: plot.X(bx / 2) - 12, y: plot.Y(by / 2), 'text-anchor': 'end', class: 'lbl fl-blue', text: "barco 12" }),
                    s('text', { x: plot.X(bx + 2.5), y: plot.Y(by) - 10, 'text-anchor': 'middle', class: 'lbl fl-teal', text: "actual 5" }),
                  ];
                },
                readout: (p) => {
                  const e = 5 - 12 * Math.sin(p.th * D), n = 12 * Math.cos(p.th * D);
                  return r`sobre el suelo: $${e.toFixed(2)}$ km/h este, $${n.toFixed(2)}$ km/h norte`;
                },
                goal: (p) => Math.abs(5 - 12 * Math.sin(p.th * D)) < 0.1,
                hint: r`La componente oeste del barco, $12\sin\theta$, debe cancelar la corriente de 5 km/h.`,
                solution: { th: 24.5 },
              },
              explain: r`$\sin\theta = \frac{5}{12}$, entonces $\theta \approx 24.6°$ al oeste del norte. La flecha de coral apunta entonces hacia el norte, pero su longitud es de sólo $\sqrt{12^2 - 5^2} \approx 10.9$ km/h: cruzar una corriente siempre cuesta algo de velocidad. Los pilotos hacen lo mismo con viento cruzado, llamado *crabbing*.`,
            },
            {
              type: 'explain',
              title: "La regla del 1 en 60",
              body: r`Los navegantes y pilotos utilizan una práctica regla general: un error de rumbo de $1°$ te desvía aproximadamente **1 unidad del rumbo por cada 60 unidades viajadas**.

Proviene de la aproximación de ángulo pequeño: $\sin 1° \approx \frac{\pi}{180} \approx \frac{1}{57.3}$, lo suficientemente cerca de $\frac{1}{60}$ para la aritmética mental.`,
            },
            {
              type: 'numeric',
              title: "Carrera de distancia",
              prompt: r`Un barco navega a 6 nudos (millas náuticas por hora) durante 2½ horas. ¿Qué distancia ha recorrido, en millas náuticas?`,
              unit: 'NM',
              answer: 15,
              tol: 0.01,
              explain: r`$6 \times 2.5 = 15$ millas náuticas. Una milla náutica es un minuto de latitud (1.852 m), lo que hace que el trabajo con cartas sea especialmente conveniente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Fuera de curso",
              prompt: r`Después de volar 150 km, un piloto descubre que están 5 km a la derecha de donde deberían estar. Usando la regla de 1 en 60, ¿a cuántos grados se desvió su rumbo?`,
              unit: '°',
              answer: 2,
              wrong: [{ v: 30, why: "Primero divida la distancia recorrida por 60: 150 km dan 2,5 km por grado." }, { v: 0.5, why: "Cada grado supone aquí un desvío de 2,5 km; 5 km significa 2°." }],
              explain: r`A 150 km, cada grado de error da $\frac{150}{60} = 2.5$ km fuera de rumbo, por lo que 5 km significa $2°$. Para volver a encaminarse en el destino, el piloto ahora debe girar aproximadamente el doble.`,
            },
          ],
          recap: [
            "La navegación a estima estima la posición a partir de la velocidad, el rumbo y el tiempo.",
            "Las corrientes y los vientos se suman como vectores.",
            "Los errores se acumulan, por lo que es necesario realizar correcciones periódicas de la posición.",
          ],
        },
        {
          id: 'fixes',
          title: "Correcciones de posición",
          summary: "Faros, rumbos y ángulos.",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Líneas de posición",
              body: r`Cerca de la costa, los navegantes fijan su posición a partir de puntos de referencia. Avistar un faro a través de una brújula manual proporciona un **rumbo**, y eso te coloca en algún lugar de una línea a través del faro: una **línea de posición**.

Una línea no es suficiente. Dos rumbos en dos puntos de referencia diferentes dan dos líneas, y estás en el lugar donde se cruzan: un **arreglo**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Tomar una solución",
              prompt: r`El faro A indica $225°$ de usted y el faro B indica $135°$. Arrastra el barco a su posición en la carta (los cuadrados de la cuadrícula miden 1 km; el norte está arriba).`,
              widget: {
                kind: 'graph', equal: true, xmin: -2, xmax: 12, ymin: -2, ymax: 9, grid: 1, axes: false, maxWidth: 480,
                params: { x: { min: -1, max: 11, step: 0.1, value: 7.5, slider: false }, y: { min: 0.5, max: 8.5, step: 0.1, value: 7, slider: false } },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet', r: 9 }],
                extra: ({ plot, p, s }) => {
                  const B = [p.x, p.y];
                  const els = [s('rect', { x: plot.X(-2), y: plot.Y(0), width: plot.X(12) - plot.X(-2), height: plot.Y(-2) - plot.Y(0), class: 'fl-amber-soft' })];
                  LH.forEach((L, i) => {
                    els.push(s('line', { x1: plot.X(B[0]), y1: plot.Y(B[1]), x2: plot.X(L[0]), y2: plot.Y(L[1]), stroke: `var(--${i ? 'coral' : 'blue'})`, 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
                    els.push(s('path', { d: `M${plot.X(L[0])} ${plot.Y(L[1]) - 18} l-7 18 h14 z`, class: i ? 'fl-coral' : 'fl-blue' }));
                    els.push(s('text', { x: plot.X(L[0]), y: plot.Y(L[1]) + 20, 'text-anchor': 'middle', class: 'lbl', text: i ? 'B' : 'A' }));
                  });
                  return els;
                },
                readout: (p) => `rumbo a A: ${Math.round(bearing([p.x, p.y], LH[0]))}°, rumbo a B: ${Math.round(bearing([p.x, p.y], LH[1]))}°`,
                goal: (p) => angDiff(bearing([p.x, p.y], LH[0]), 225) < 1 && angDiff(bearing([p.x, p.y], LH[1]), 135) < 1,
                hint: "A está al suroeste y B al sureste, a 45° a cada lado del sur.",
                solution: { x: 5, y: 5 },
              },
              explain: r`Estás en (5, 5): A se encuentra exactamente al suroeste y B exactamente al sureste, por lo que las dos líneas se encuentran en ángulo recto, 5 km al norte del punto medio entre los faros. En el papel, un navegante dibuja las marcaciones **inversas** de cada faro: $225° - 180° = 045°$ desde A y $135° + 180° = 315°$ desde B.`,
            },
            {
              type: 'mcq',
              title: "Elegir puntos de referencia",
              prompt: r`¿Qué par de puntos de referencia ofrece la solución más fiable?`,
              choices: [
                { t: "Dos cuyos rumbos difieren aproximadamente 90°", ok: true },
                { t: "Dos casi alineados el uno con el otro.", why: "Las líneas que se cruzan en un ángulo poco profundo magnifican cualquier pequeño error de demora hasta convertirlo en un gran error de posición." },
                { t: "No hace ninguna diferencia", why: "El ángulo de cruce es muy importante: los cruces poco profundos manchan la solución a lo largo de las líneas." },
              ],
              explain: r`Si las líneas se cruzan en un ángulo poco profundo, un error de brújula $2°$ desliza el punto de cruce mucho a lo largo de ellas. Cruzar cerca de $90°$ mantiene pequeños los errores. Un tercer cojinete suele dar lugar a un pequeño triángulo (el "sombrero de tres picos"), cuyo tamaño muestra lo buena que es la solución.`,
            },
            {
              type: 'numeric',
              title: "Distancia de un faro",
              widget: {
                kind: 'figure', h: 200, label: "Medición del ángulo hasta la luz de un faro a 50 m sobre el mar", maxWidth: 500,
                draw: () => {
                  const sea = 160, L = [110, sea - 110], boat = [500, sea];
                  return [Dw.box(40, sea, 520, 30, 'blue', { soft: true, rx: 0 }), Dw.poly([[95, sea], [101, L[1]], [119, L[1]], [125, sea]], { fill: 'surface-2', stroke: 'ink', width: 2 }), Dw.circle(L, 9, { fill: 'amber', stroke: 'amber', soft: false }),
                    Dw.seg(boat, L, { color: 'coral', width: 2, dash: '7 5' }), Dw.seg(boat, [110, sea], { color: 'ink-3', width: 1.5, dash: '4 5' }), ...Dw.angle(boat, [110, sea], L, { r: 90, text: '1.5°', color: 'coral', lr: 112 }),
                    Dw.poly([[boat[0] - 24, sea - 12], [boat[0] + 24, sea - 12], [boat[0] + 16, sea], [boat[0] - 16, sea]], { fill: 'ink-3', stroke: 'ink', width: 2 }),
                    Dw.label(138, 105, '50 m', { size: 14, anchor: 'start' }), Dw.label(300, sea + 22, "¿distancia = ?", { size: 14 }), Dw.label(300, 24, "(ángulo dibujado mayor a 1,5° para que puedas verlo)", { size: 12, color: 'ink-3', weight: 600 })];
                },
              },
              prompt: r`La luz de un faro está a 50 m sobre el nivel del mar. Con un sextante, mides el ángulo desde su base hasta la luz como $1.5°$. ¿A qué distancia está, en km? (2 decimales.)`,
              unit: 'km',
              answer: 0.05 / Math.tan(1.5 * D),
              tol: 0.01,
              wrong: [{ v: 0.05 * Math.tan(1.5 * D), tol: 0.0005, why: r`Distancia $= \frac{\text{altura}}{\tan\alpha}$.` }],
              explain: r`$d = \frac{50}{\tan 1.5°} \approx 1909$ m $\approx 1.91$ km. Esto te coloca en un **círculo de posición** alrededor del faro; combinado con un rumbo, proporciona una solución desde un único punto de referencia.`,
            },
            {
              type: 'mcq',
              title: "El sombrero de tres picos",
              prompt: r`Un navegante se orienta sobre tres puntos de referencia, pero las tres líneas no se encuentran en un punto: forman un pequeño triángulo (un "sombrero de tres picos"). ¿Qué les dice eso?`,
              choices: [
                { t: r`Los rumbos contienen errores; la verdadera posición probablemente esté cerca del triángulo y su tamaño muestra qué tan grandes son los errores`, ok: true },
                { t: r`El barco está exactamente en una de las esquinas.`, why: r`Cualquier esquina es justo donde se cruzan dos de las líneas imperfectas.` },
                { t: r`el grafico esta mal`, why: r`Generalmente se trata de pequeños errores en los rumbos, no en el gráfico.` },
              ],
              explain: r`Con medidas perfectas las tres líneas se encontrarían en un punto. Un sombrero de tres picos pequeño significa buen porte; uno grande es una advertencia, y un navegante cuidadoso asume la posición más peligrosa dentro de él.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sobre el horizonte",
              widget: {
                kind: 'figure', h: 250, label: "Tu línea de visión rozando el mar curvo en su camino hacia la luz.", maxWidth: 500,
                draw: () => {
                  const O = [300, 650], R = 500, sea = (x) => O[1] - Math.sqrt(R * R - (x - O[0]) ** 2), line = (x) => 152.5 - 0.1005 * (x - 250);
                  const arc = [...Array(49)].map((_, i) => [60 + i * 10, sea(60 + i * 10)]), eye = [100, line(100)], light = [500, line(500)], H = [250, line(250)];
                  return [Dw.poly([...arc, [540, 240], [60, 240]], { fill: 'blue', stroke: null }), Dw.curve(arc, { color: 'blue', width: 2.5 }),
                    Dw.seg([100, sea(100)], eye, { width: 3 }), Dw.poly([[78, sea(100) - 10], [122, sea(100) - 10], [114, sea(100) + 2], [86, sea(100) + 2]], { fill: 'ink-3', stroke: 'ink', width: 2 }),
                    Dw.poly([[490, sea(500)], [495, light[1]], [505, light[1]], [510, sea(500)]], { fill: 'surface-2', stroke: 'ink', width: 2 }), Dw.circle(light, 8, { fill: 'amber', stroke: 'amber', soft: false }),
                    Dw.seg(eye, light, { color: 'coral', width: 2, dash: '7 5' }), ...Dw.point(H, "punto del horizonte", { dy: 26, color: 'coral' }),
                    Dw.label(90, eye[1] - 12, "cubierta 4m", { size: 13, anchor: 'start' }), Dw.label(520, light[1] - 10, "luz 50 metros", { size: 13, anchor: 'end' }), Dw.label(300, 236, "(alturas exageradas)", { size: 12, color: 'ink-3', weight: 600 })];
                },
              },
              prompt: r`En una Tierra redonda, la distancia al horizonte desde una altura $h$ metros es de aproximadamente $3.57\sqrt{h}$ km. Desde una plataforma a 4 m sobre el mar, ¿a qué distancia puedes ver por primera vez la parte superior de una luz de 50 m de altura? (Km. más cercano)`,
              hint: "Tu línea de visión apenas roza el mar en un punto. Puedes ver hasta esa distancia (la distancia de tu horizonte) y la luz también se puede ver desde ese punto (su propia distancia de horizonte). Suma los dos.",
              unit: 'km',
              answer: Math.round(3.57 * (Math.sqrt(50) + Math.sqrt(4))),
              tol: 1,
              wrong: [{ v: Math.round(3.57 * Math.sqrt(50)), tol: 1, why: "Añade tu propia distancia al horizonte: tanto la luz como tu ojo ven por encima de la curva." }, { v: Math.round(3.57 * Math.sqrt(54)), tol: 1, why: "Suma las dos distancias del horizonte, no las dos alturas." }],
              explain: r`$3.57(\sqrt{50} + \sqrt{4}) \approx 3.57(7.07 + 2) \approx 32$ km. El horizonte de la luz y el tuyo se encuentran en un punto entre ustedes. Los gráficos enumeran este "rango geográfico" para cada faro.`,
            },
          ],
          recap: [
            "Una orientación sobre un punto de referencia proporciona una línea de posición; dos líneas dan una solución.",
            "Los puntos de referencia con una separación de aproximadamente 90° brindan las soluciones más confiables.",
            "Un ángulo vertical hasta una altura conocida da la distancia: un círculo de posición.",
          ],
        },
        {
          id: 'inertial',
          title: "Navegación inercial",
          summary: "Saber dónde estás sin mirar",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Estimación con sensores",
              body: r`Los submarinos, misiles y aviones pueden navegar sin ver nada del exterior. Los **acelerómetros** miden la aceleración y los **giroscopios** miden la rotación. Integra la aceleración una vez y obtendrás la velocidad; Intégrate de nuevo y obtendrás posición.

Su teléfono tiene el mismo tipo de sensores, construidos como estructuras microscópicas de silicio, que es como sabe cuándo lo gira.`,
            },
            {
              type: 'numeric',
              title: "Dos veces integrado",
              prompt: r`Partiendo del reposo, un vehículo acelera a una velocidad constante $2$ m/s² durante 10 s. ¿Qué distancia recorre?`,
              unit: 'm',
              answer: 100,
              wrong: [{ v: 20, why: "Esa es la velocidad final (m/s). La distancia es ½at²." }, { v: 200, why: r`No te olvides del $\frac12$: $\frac12 \times 2 \times 10^2$.` }],
              explain: r`$s = \tfrac12 a t^2 = \tfrac12 \times 2 \times 100 = 100$m. Un sistema inercial hace esto continuamente, miles de veces por segundo, en tres dimensiones.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Deriva",
              prompt: r`Un pequeño error constante (sesgo) $b$ en un acelerómetro crece hasta convertirse en un error de posición de $\tfrac12 b t^2$. Encuentra el sesgo más grande que mantenga el error por debajo de 1 km después de una hora.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 3, grid: 10, gridY: 0.5, height: 260, axes: { xlabel: "tiempo (minutos)", ylabel: "error de posición (km)" },
                params: { b: { min: 1, max: 40, step: 0.5, value: 30, label: r`polarización ($\times 10^{-5}$ m/s²)`, color: 'coral', format: (v) => fix(v, 1) } },
                curves: [{ f: (t, p) => drift(p.b * 1e-5, t * 60) / 1000, color: 'coral', width: 3 }, { f: () => 1, color: 'ink', dash: true, width: 1.5 }],
                readout: (p) => r`error después de 1 hora: $${(drift(p.b * 1e-5, 3600) / 1000).toFixed(2)}$ km`,
                goal: (p) => drift(p.b * 1e-5, 3600) <= 1000 && drift((p.b + 0.5) * 1e-5, 3600) > 1000,
                hint: r`Resuelve $\frac12 b (3600)^2 = 1000$.`,
                solution: { b: 15 },
              },
              explain: r`$b = \frac{2 \times 1000}{3600^2} \approx 1.5 \times 10^{-4}$ m/s²: aproximadamente **16 millonésimas de $g$**. Los acelerómetros de navegación deben ser así de buenos. Los de tu teléfono son miles de veces peores, por eso no puedes navegar por mucho tiempo sin GPS.`,
            },
            {
              type: 'numeric',
              title: "Crecimiento al cuadrado",
              prompt: r`Si una polarización constante produce un error de 1 km después de 1 hora, ¿qué tamaño tiene el error después de 3 horas?`,
              unit: 'km',
              answer: 9,
              wrong: [{ v: 3, why: r`El error crece como $t^2$, no como $t$.` }],
              explain: r`$\tfrac12 b t^2$: triplicar el tiempo multiplica el error por $3^2 = 9$. Por este motivo, los sistemas inerciales se corrigen periódicamente mediante GPS o avistamientos de estrellas.`,
            },
            {
              type: 'mcq',
              title: "¿Qué camino está hacia abajo?",
              prompt: r`¿Por qué un sistema inercial debe conocer su inclinación exacta?`,
              choices: [
                { t: "Si un acelerómetro se inclina ligeramente, lee parte de la gravedad como una aceleración lateral.", ok: true },
                { t: "La inclinación daña los sensores", why: "Los sensores toleran bien la inclinación. El problema es la lectura falsa." },
                { t: "No es necesario", why: "La gravedad es enorme en comparación con las aceleraciones que se miden, por lo que incluso las inclinaciones más pequeñas importan." },
              ],
              explain: r`Los acelerómetros no pueden distinguir la gravedad de la aceleración (principio de equivalencia de Einstein). Una inclinación de $\theta$ pierde $g\sin\theta$ de gravedad en la lectura horizontal. Por eso los giroscopios, que siguen la orientación, son tan importantes como los acelerómetros.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una centésima de grado",
              prompt: r`Un acelerómetro está inclinado solo $0.01°$, por lo que lee una aceleración horizontal falsa de $g\sin 0.01° \approx 0.0017$ m/s². ¿A qué distancia está la posición después de 10 minutos, usando $\tfrac12 b t^2$? (10 m más cercano)`,
              unit: 'm',
              answer: Math.round(drift(9.8 * Math.sin(0.01 * D), 600) / 10) * 10,
              tol: 10,
              wrong: [{ v: 0.31, tol: 0.02, why: "Eso es en km. Da la respuesta en metros." }, { v: 1, tol: 0.2, why: "Utiliza t = 600 segundos." }],
              explain: r`$\tfrac12 \times 0.0017 \times 600^2 \approx 310$m. En la práctica, un diseño inteligente ("sintonización de Schuler") convierte este error creciente en una oscilación con un período de 84 minutos, el período de un péndulo tan largo como el radio de la Tierra, pero la inclinación precisa sigue siendo esencial.`,
            },
          ],
          recap: [
            "La navegación inercial integra dos veces la aceleración para conseguir la posición.",
            r`Un sesgo constante produce un error $\frac12 b t^2$, que crece con el tiempo al cuadrado.`,
            "Pequeñas inclinaciones hacen que la gravedad se filtre en lecturas horizontales.",
          ],
        },
        {
          id: 'gps',
          title: "Cómo funciona el GPS",
          summary: "Señales de sincronización desde la órbita",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Distancia del tiempo",
              body: r`Cada satélite GPS lleva relojes atómicos y transmite su posición y la hora exacta. Su receptor nota cuándo llega cada señal. Como las ondas de radio viajan a la velocidad de la luz, el retraso da la distancia:
$$d = c \times \Delta t$$
Las distancias a varios satélites, cuyas posiciones se conocen, indican dónde se encuentra: el lugar donde se cruzan las esferas que los rodean.`,
            },
            {
              type: 'numeric',
              title: "Un pequeño error de sincronización",
              prompt: r`Si el reloj de un receptor se desvía sólo 1 microsegundo ($10^{-6}$ s), ¿qué tan grande es el error de distancia resultante? ($c = 3 \times 10^8$ m/s.)`,
              unit: 'm',
              answer: 300,
              wrong: [{ v: 3e14, relTol: 0.01, why: "Multiplica por 10⁻⁶, no por 10⁶: 3 × 10⁸ × 10⁻⁶." }],
              explain: r`$3 \times 10^8 \times 10^{-6} = 300$m. El reloj de cuarzo de un teléfono puede fácilmente estar desfasado por mucho más que eso, por lo que el GPS necesita un truco.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Resolver el error del reloj.",
              prompt: r`El reloj de su receptor está equivocado en una cantidad desconocida, por lo que cada distancia medida es demasiado larga en la misma cantidad $b$. Aquí hay tres satélites (aplanados en 2D). Ajusta $b$ hasta que los tres círculos se encuentren en un solo punto.`,
              widget: {
                kind: 'graph', xmin: -2, xmax: 10, ymin: -2.5, ymax: 8.5, grid: 1, equal: true, maxWidth: 480, axes: false,
                params: { b: { min: 0, max: 3, step: 0.1, value: 0, label: r`corrección de reloj $b$`, color: 'violet', format: (v) => v.toFixed(1) } },
                extra: ({ plot, p, s }) => {
                  const u = plot.X(1) - plot.X(0), cols = ['blue', 'coral', 'teal'];
                  const els = SATS.map((sv, i) => s('circle', { cx: plot.X(sv[0]), cy: plot.Y(sv[1]), r: Math.max(0, PSEUDO[i] - p.b) * u, fill: 'none', stroke: `var(--${cols[i]})`, 'stroke-width': 2.5 }));
                  SATS.forEach((sv, i) => els.push(s('rect', { x: plot.X(sv[0]) - 9, y: plot.Y(sv[1]) - 9, width: 18, height: 18, rx: 4, class: `fl-${cols[i]}` })));
                  if (Math.abs(p.b - BIAS) < 0.05) els.push(s('circle', { cx: plot.X(RX[0]), cy: plot.Y(RX[1]), r: 8, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => (Math.abs(p.b - BIAS) < 0.05 ? `Los tres círculos se encuentran: estás en (${RX[0]}, ${RX[1]}) y tu reloj estaba desfasado en unidades ${BIAS}.` : `Los círculos no comparten un punto en común: la corrección del reloj es incorrecta.`),
                goal: (p) => Math.abs(p.b - BIAS) < 0.05,
                hint: "Una corrección demasiado pequeña deja círculos superpuestos en un triángulo; demasiado grandes y se separan. Encuentra dónde se encuentran exactamente.",
                solution: { b: BIAS },
              },
              explain: r`Con la corrección del reloj correcta, todas las distancias coinciden en un punto. Por eso el GPS necesita **cuatro** satélites en 3D: tres incógnitas para la posición ($x, y, z$) más una para el error del reloj del receptor. Su teléfono efectivamente se vuelve tan preciso como un reloj atómico al resolver su propio error. (El GPS también tiene que corregir los relojes de los satélites según la relatividad, aproximadamente 38 microsegundos por día).`,
            },
            {
              type: 'numeric',
              title: "Desde la órbita",
              prompt: r`Los satélites GPS orbitan a unos 20.200 km sobre la Tierra. ¿Cuánto tiempo tarda en llegar una señal directamente desde arriba, en milisegundos? (Sra. más cercana)`,
              unit: 'ms',
              answer: Math.round((20200e3 / 3e8) * 1000),
              tol: 1,
              wrong: [{ v: 0.067, tol: 0.002, why: "Eso es en segundos. Convertir a milisegundos." }],
              explain: r`$\frac{2.02 \times 10^7}{3 \times 10^8} \approx 0.067$ s $= 67$ ms. Para obtener una precisión de 3 m, el receptor debe cronometrarla en unos 10 nanosegundos: una parte en 7 millones.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos satélites?",
              prompt: r`Un receptor GPS debe encontrar sus tres coordenadas de posición más su propio error de reloj. ¿Cuál es el número mínimo de satélites que necesita?`,
              answer: 4,
              explain: r`Cuatro incógnitas necesitan cuatro mediciones: **4 satélites**. En la práctica, los receptores utilizan tantos como pueden ver (a menudo más de 10) para mejorar la precisión.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sin relatividad",
              prompt: r`La relatividad hace que los relojes de los satélites se aceleren unos 38 microsegundos por día. Si esto no se corrigiera, ¿aproximadamente en qué medida crecerían los errores de distancia en un día, en kilómetros? (1 decimal).`,
              unit: 'km',
              answer: 38e-6 * 3e8 / 1000,
              tol: 0.05,
              wrong: [{ v: 11400, tol: 10, why: "Eso está en metros. Convertir a km." }],
              explain: r`$38 \times 10^{-6} \times 3 \times 10^8 \approx 11{,}400$ m $\approx 11.4$ km por día. Una gravedad más débil en órbita hace que los relojes funcionen más rápido (relatividad general, aproximadamente +45 μs/día), mientras que su velocidad los ralentiza (relatividad especial, aproximadamente −7 μs/día). Los relojes se ajustan deliberadamente un poco más lento antes del lanzamiento para compensar.`,
            },
          ],
          recap: [
            r`El GPS mide la distancia desde el tiempo de viaje de la señal: $d = c\,\Delta t$.`,
            "Un error de reloj de 1 μs significa un error de distancia de 300 m.",
            "Cuatro satélites resuelven la posición y el error del reloj del receptor.",
            "La relatividad desplaza los relojes de los satélites 38 μs por día, lo que debe corregirse.",
          ],
        },
        {
          id: 'twelfths',
          title: "La regla de los duodécimos",
          summary: "Alturas de marea en tu cabeza",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Las mareas no son estables",
              body: r`Entre la marea baja y alta, la marea tarda unas seis horas, pero no sube a un ritmo constante: comienza lentamente, corre más rápido en el medio y vuelve a disminuir cerca de la cima, siguiendo aproximadamente una curva sinusoidal. Los marineros lo estiman con la **regla de las doceavas**: en cada una de las seis horas la marea sube un
$$\tfrac{1}{12},\ \tfrac{2}{12},\ \tfrac{3}{12},\ \tfrac{3}{12},\ \tfrac{2}{12},\ \tfrac{1}{12}$$
del **rango** (la diferencia de altura entre la marea baja y la marea alta).`,
            },
            {
              type: 'numeric',
              title: "La tercera hora",
              prompt: r`El alcance es de 6 m. Según la regla de los duodécimos, ¿cuánto sube la marea durante la **tercera** hora después del nivel bajo del agua?`,
              unit: 'm',
              answer: 1.5,
              tol: 0.01,
              explain: r`$\frac{3}{12} \times 6 = 1.5$ m, un cuarto de toda la autonomía en una sola hora. La tercera y cuarta hora es cuando las corrientes de marea son más fuertes.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cruzando el banco de arena",
              prompt: r`El nivel bajo de agua ocurre en el momento 0 y el alcance es de 6 m. Tu barco necesita que la marea haya subido **4 m** para cruzar un banco de arena. La curva violeta es la suave marea sinusoidal, los pasos la regla de las doceavas. Encuentra el momento más temprano (usando la curva sinusoidal) que puedas cruzar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 6.5, grid: false, height: 260, axes: { xlabel: "horas después del nivel bajo de agua", ylabel: "altura sobre el nivel del agua (m)", xticks: 1, yticks: 1 },
                params: { t: { min: 0, max: 6, step: 0.01, value: 2, label: "tiempo", color: 'coral', format: (v) => `${Math.floor(v)} h ${String(Math.round((v % 1) * 60)).padStart(2, '0')} mín.` } },
                curves: [{ f: (x) => 3 * (1 - Math.cos((Math.PI * x) / 6)), color: 'violet', width: 3 }, { f: (x) => { const c = [0, 1, 3, 6, 9, 11, 12], k = Math.min(5, Math.floor(x)); return (6 * (c[k] + (c[k + 1] - c[k]) * (x - k))) / 12; }, color: 'amber', width: 2, dash: true }, { f: () => 4, color: 'teal', dash: true }],
                points: [{ x: (p) => p.t, y: (p) => 3 * (1 - Math.cos((Math.PI * p.t) / 6)), color: 'coral' }],
                readout: (p) => { const c = [0, 1, 3, 6, 9, 11, 12], k = Math.min(5, Math.floor(p.t)), r12 = (6 * (c[k] + (c[k + 1] - c[k]) * (p.t - k))) / 12; return `marea sinusoidal **${(3 * (1 - Math.cos((Math.PI * p.t) / 6))).toFixed(2)} m** · regla de los doceavos ${r12.toFixed(2)} m`; },
                goal: (p) => Math.abs(3 * (1 - Math.cos((Math.PI * p.t) / 6)) - 4) < 0.03,
                hint: "Después de 3 horas la marea está a mitad de camino (3 m). Necesitas otro metro, durante la cuarta hora rápida.",
                solution: { t: 3.65 },
              },
              explain: r`Aproximadamente **3 h 39 min** después del nivel bajo de agua. La regla de las duodécimas da casi lo mismo: 3 m después de tres horas, luego $\frac{3}{12} \times 6 = 1.5$ m durante la cuarta hora, por lo que el metro extra ocupa dos tercios de esa hora: 3 h 40 min.`,
            },
            {
              type: 'mcq',
              title: "Por que funciona",
              prompt: r`Para una marea en forma de seno, las fracciones del rango que aumentan cada hora son aproximadamente $0.067, 0.183, 0.250, 0.250, 0.183, 0.067$. ¿Cómo se comparan con la regla de los duodécimos ($0.083, 0.167, 0.250, \dots$)?`,
              choices: [
                { t: "Muy cerca: la regla sobreestima ligeramente la primera hora y subestima la segunda", ok: true },
                { t: "la regla es exacta", why: r`$\frac{1}{12} = 0.083$ versus el verdadero $0.067$: cercano, pero no exacto.` },
                { t: "La regla está muy mal en las horas medias.", why: r`A media hora ambos dan $0.25$.` },
              ],
              explain: r`La regla reemplaza $\frac12(1 - \cos)$ por fracciones simples que son fáciles de sumar mentalmente, con una precisión de aproximadamente el 2% del rango. Las mareas reales están distorsionadas por las costas y las aguas poco profundas, por lo que las tablas de mareas de los puertos importan más que la forma exacta.`,
            },
            {
              type: 'numeric',
              title: "La marea de mañana",
              prompt: r`La Luna regresa a la misma posición en el cielo aproximadamente cada 24 h 50 min, y la mayoría de las costas tienen dos mareas altas en ese tiempo. Si la marea alta es hoy a las 10:00, ¿aproximadamente cuántos **minutos** más tarde será mañana?`,
              unit: "mín.",
              answer: 50,
              tol: 2,
              explain: r`El día de la marea dura aproximadamente 24 h 50 min, por lo que la misma marea llega unos **50 minutos** más tarde cada día: la marea alta de mañana es alrededor de las 10:50, y las mareas altas sucesivas están separadas por aproximadamente 12 h 25 min.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos horas en",
              prompt: r`El rango de marea es de 4,8 m. Usando la regla de los duodécimos, ¿a qué altura ha subido la marea por encima del nivel bajo del agua **dos horas** después del nivel bajo del agua?`,
              unit: 'm',
              answer: 1.2,
              tol: 0.01,
              wrong: [{ v: 0.8, why: r`Esa es sólo la segunda hora. Añade también la primera hora: $\frac{1 + 2}{12}$.` }, { v: 1.6, why: r`Después de dos horas, es el $\frac{1 + 2}{12} = \frac14$ de la gama.` }],
              explain: r`$\frac{1 + 2}{12} \times 4.8 = \frac14 \times 4.8 = 1.2$m. Al cabo de tres horas sería la mitad del alcance, 2,4 m.`,
            },
          ],
          recap: [
            "Las mareas suben 1, 2, 3, 3, 2, 1 doceavos del rango en horas sucesivas.",
            "La regla aproxima una curva sinusoidal con un margen de error de unos pocos puntos porcentuales.",
            "La marea alta llega unos 50 minutos más tarde cada día.",
          ],
        },
      ],
    },
  ],
};
