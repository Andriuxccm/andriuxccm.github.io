import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const D = Math.PI / 180;
const HZ = 30; // horizon height in the road picture
const halfW = (u) => 12 * (1 - u / HZ);
const cross = (a, b, c, d) => ((c - a) * (d - b)) / ((c - b) * (d - a));

export default {
  id: 'perspective',
  subject: 'math',
  title: "Perspectiva y geometría proyectiva",
  level: "Intermedio",
  cover: 'perspective',
  tagline: "Cómo los artistas dibujan la profundidad, por qué se encuentran los rieles paralelos y el número que sobrevive a cada proyección.",
  description: r`Los pintores del Renacimiento descubrieron cómo dibujar un mundo tridimensional convincente en un lienzo plano. Sus reglas se convirtieron en geometría proyectiva, donde las líneas paralelas se encuentran en el infinito. Aprenda cómo un agujero proyecta el mundo, por qué funcionan los puntos de fuga, la relación cruzada que ninguna proyección puede cambiar y la sorprendente unidad de círculos, elipses, parábolas e hipérbolas.`,
  prereq: "Geometría: demostraciones visuales",
  chapters: [
    {
      title: "Profundidad de dibujo",
      summary: "Proyección y puntos de fuga.",
      lessons: [
        {
          id: 'pinhole',
          title: "La imagen estenopeica",
          summary: "El tamaño se reduce con la distancia",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Rayos a través de un punto.",
              body: r`Una cámara, un ojo o la vista de un pintor funcionan como un **estenopeo**: cada punto de la escena envía un rayo directo a través de un único punto hacia una imagen plana. Por triángulos semejantes, un objeto de altura $h$ a distancia $d$ aparece con altura
$$h' = \frac{f\, h}{d}$$
donde $f$ es la distancia desde el orificio hasta la imagen. El doble de lejos significa la mitad de alto en la imagen.

Alrededor de 1415, Filippo Brunelleschi lo demostró con un panel pintado del Baptisterio de Florencia, visto a través de un agujero en el panel. León Battista Alberti escribió las reglas en 1435.`,
            },
            {
              type: 'numeric',
              title: "Farolas",
              prompt: r`Farolas idénticas se encuentran a lo largo de una calle recta. En una fotografía, un poste a 10 m de la cámara parece tener 6 cm de altura. ¿Qué altura parece un poste a 40 m de distancia?`,
              unit: 'cm',
              answer: 1.5,
              tol: 0.01,
              wrong: [{ v: 24, why: "Los objetos más lejanos parecen más pequeños, no más grandes." }, { v: 4.5, tol: 0.01, why: "El tamaño no se reduce en una cantidad fija; se divide por la relación de distancias: 40 ÷ 10 = 4." }],
              explain: r`Cuatro veces más, es decir, un cuarto de la altura: $6 / 4 = 1.5$ cm. Pasos iguales en distancia producen pasos cada vez más pequeños en la imagen, razón por la cual los objetos que se alejan se agrupan hacia el horizonte.`,
            },
            {
              type: 'interactive',
              title: "Encuadre la toma",
              prompt: r`La pantalla de una cámara estenopeica está a 5 cm detrás del agujero. Delante hay una persona de 1,8 m de altura. Muévelos hasta que su imagen tenga exactamente **1,5 cm** de alto.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 12, ymin: -1.4, ymax: 2.2, grid: false, axes: false, height: 240,
                params: { d: { min: 2, max: 12, step: 0.5, value: 9, label: "distancia desde el agujero", color: 'blue', format: (v) => `${fix(v, 1)} m` } },
                extra: ({ plot, p, s }) => {
                  const scr = -0.8, img = (0.05 * 1.8) / p.d; // metres
                  const k = 20; // magnify the image for display
                  return [
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.2), y2: plot.Y(-0.05), stroke: 'var(--ink)', 'stroke-width': 4 }),
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(0.05), y2: plot.Y(2), stroke: 'var(--ink)', 'stroke-width': 4 }),
                    s('line', { x1: plot.X(scr), x2: plot.X(scr), y1: plot.Y(-1.2), y2: plot.Y(1.2), stroke: 'var(--ink-3)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(p.d), x2: plot.X(p.d), y1: plot.Y(0), y2: plot.Y(1.8), stroke: 'var(--blue)', 'stroke-width': 6, 'stroke-linecap': 'round' }),
                    s('circle', { cx: plot.X(p.d), cy: plot.Y(1.95), r: 7, class: 'fl-blue' }),
                    s('line', { x1: plot.X(p.d), y1: plot.Y(1.8), x2: plot.X(scr), y2: plot.Y(-img * k), stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                    s('line', { x1: plot.X(p.d), y1: plot.Y(0), x2: plot.X(scr), y2: plot.Y(0), stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                    s('line', { x1: plot.X(scr), x2: plot.X(scr), y1: plot.Y(0), y2: plot.Y(-img * k), stroke: 'var(--coral)', 'stroke-width': 6 }),
                  ];
                },
                readout: (p) => r`altura de la imagen $= \dfrac{5\text{ cm} \times 1.8\text{ m}}{${fix(p.d, 1)}\text{ m}} = ${((5 * 1.8) / p.d).toFixed(2)}$ cm (al revés)`,
                goal: (p) => p.d === 6,
                hint: r`$h' = \frac{f h}{d}$: resuelve $1.5 = \frac{5 \times 1.8}{d}$.`,
                solution: { d: 6 },
              },
              explain: r`$d = \frac{5 \times 1.8}{1.5} = 6$m. Los rayos se cruzan en el agujero, por lo que la imagen está al revés: por eso el cristalino del ojo proyecta una imagen invertida en la retina, que el cerebro invierte. (La imagen en el dibujo está ampliada para mayor visibilidad).`,
            },
            {
              type: 'numeric',
              title: "Fotografiando la luna",
              prompt: r`La Luna tiene 3.474 km de ancho y 384.400 km de distancia. Una lente de cámara con una distancia focal $f = 50$ mm actúa como un orificio a 50 mm del sensor. ¿Qué tamaño tiene la imagen de la Luna en el sensor, en mm? (2 decimales.)`,
              unit: 'mm',
              answer: (50 * 3474) / 384400,
              tol: 0.01,
              wrong: [{ v: 384400 / 3474 / 50, tol: 0.05, why: r`Utiliza $h' = \frac{f h}{d}$: multiplique por $f$ y el tamaño de la Luna, divida por su distancia.` }],
              explain: r`$\frac{50 \times 3474}{384{,}400} \approx 0.45$ mm, un pequeño punto en un sensor de 36 mm. Por eso las fotografías de la Luna necesitan teleobjetivos largos: con $f = 500$ mm la imagen tiene 4,5 mm de ancho.`,
            },
            {
              type: 'numeric',
              title: "Tamaño de imagen",
              prompt: r`Una cámara estenopeica tiene 10 cm de profundidad. ¿Qué altura tiene, en centímetros, la imagen de una persona de 2 m de altura que se encuentra a 20 m de distancia?`,
              unit: 'cm',
              answer: 1,
              tol: 0.01,
              explain: r`Triángulos semejantes: imagen $= 2 \times \frac{0.1}{20} = 0.01$ m $= 1$ cm (al revés). La imagen se reduce en proporción a la distancia.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Compresión de teleobjetivo",
              prompt: r`Las fotografías tomadas con un teleobjetivo largo desde lejos hacen que una hilera de edificios parezca aplastada, como si los distantes estuvieran apenas más lejos que los cercanos. ¿Por qué?`,
              choices: [
                { t: "Desde lejos, las distancias de los edificios difieren en una proporción menor, por lo que los tamaños de sus imágenes difieren menos.", ok: true },
                { t: "La lente desvía más la luz de objetos distantes.", why: "Un teleobjetivo simplemente magnifica todo por igual. El efecto viene desde donde estás." },
                { t: "La neblina del aire hace que las cosas parezcan más cercanas", why: "La neblina afecta el contraste, no los tamaños relativos de los objetos." },
              ],
              explain: r`El tamaño de la imagen es como $\frac{1}{d}$. Dos edificios a 10 m y 20 m difieren en tamaño aparente por un factor de 2, pero a 500 m y 510 m sólo en un 2%. El teleobjetivo amplía la vista lejana, por lo que llenan el encuadre casi en el mismo tamaño. La perspectiva depende únicamente de la posición de la cámara; la lente simplemente lo recorta.`,
            },
            { /*anim:perspective*/
              type: 'explain',
              kicker: "Explora",
              title: "El zoom de la plataforma rodante",
              body: r`Los cineastas explotan esto. En un **dolly zoom** (usado por primera vez en *Vértigo* de Hitchcock, 1958), la cámara se aleja del actor mientras hace zoom, por lo que el actor permanece exactamente del mismo tamaño. Mira lo que les sucede a los árboles detrás. Debajo de la imagen está la vista desde arriba.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 10, grid: false, axes: false, height: 420, clipExtra: true,
                animate: { param: 't', speed: 0.45, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const d = 2 + 13 * (1 - Math.cos(p.t)) / 2, K = 1.1, f = K * d; // focal length grows with distance: the actor's image stays fixed
                  const els = [];
                  // the photo frame (top part)
                  const fx0 = plot.X(0.6), fx1 = plot.X(9.4), fy0 = plot.Y(9.8), fy1 = plot.Y(3.6), cx = (fx0 + fx1) / 2, hor = fy1 - 40;
                  els.push(s('rect', { x: fx0, y: fy0, width: fx1 - fx0, height: fy1 - fy0, rx: 8, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  const scale = 52; // pixels per unit of image size
                  // everything in the picture is clipped to the frame
                  const pic = s('g', { 'clip-path': 'url(#dolly-frame)' });
                  els.push(s('clipPath', { id: 'dolly-frame' }, s('rect', { x: fx0, y: fy0, width: fx1 - fx0, height: fy1 - fy0, rx: 8 })), pic);
                  // trees: a row 12 m behind the actor, spaced 3 m apart sideways
                  for (let X = -15; X <= 15; X += 3) {
                    const D = d + 12, hx = cx + (scale * f * X) / D, hh = (scale * f * 4) / D, hw = (scale * f * 1.2) / D;
                    pic.append(s('path', { d: `M${hx} ${hor - hh}L${hx + hw} ${hor - hh * 0.25}L${hx - hw} ${hor - hh * 0.25}Z`, class: 'fl-teal', opacity: 0.8 }));
                    pic.append(s('rect', { x: hx - hw * 0.12, y: hor - hh * 0.25, width: hw * 0.24, height: hh * 0.25, class: 'fl-muted' }));
                  }
                  // the actor: 1.8 m tall, d metres away, always the same size in the picture
                  const ah = (scale * f * 1.8) / d;
                  pic.append(s('rect', { x: cx - ah * 0.14, y: hor + 25 - ah * 0.8, width: ah * 0.28, height: ah * 0.62, rx: 6, class: 'fl-coral' }));
                  pic.append(s('circle', { cx, cy: hor + 25 - ah * 0.87, r: ah * 0.1, class: 'fl-coral' }));
                  // top view strip: camera, actor, trees and the field of view
                  const ty = plot.Y(1.6), mx = (m) => plot.X(0.6) + (m / 30) * (plot.X(9.4) - plot.X(0.6));
                  const half = Math.atan((fx1 - fx0) / 2 / (scale * f));
                  els.push(s('line', { x1: mx(0), x2: mx(30), y1: ty, y2: ty, stroke: 'var(--line-2)', 'stroke-width': 1 }));
                  const camX = 17 - d;
                  // sideways distances are squeezed to fit the strip
                  const lat = (0.3 * (plot.X(9.4) - plot.X(0.6))) / 30, sp = Math.tan(half) * (30 - camX) * lat;
                  els.push(s('path', { d: `M${mx(camX)} ${ty}L${mx(30)} ${ty - sp}L${mx(30)} ${ty + sp}Z`, class: 'fl-amber', opacity: 0.22 }));
                  els.push(s('circle', { cx: mx(17), cy: ty, r: 6, class: 'fl-coral' }));
                  for (let X = -15; X <= 15; X += 3) els.push(s('circle', { cx: mx(29), cy: ty + X * lat, r: 4, class: 'fl-teal' }));
                  els.push(s('rect', { x: mx(camX) - 9, y: ty - 6, width: 12, height: 12, rx: 2, class: 'fl-ink' }));
                  els.push(s('text', { x: mx(camX), y: ty + 30, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-3)', text: "cámara" }));
                  return els;
                },
                readout: (p) => { const d = 2 + 13 * (1 - Math.cos(p.t)) / 2; return `cámara ${fix(d, 1)} m del actor · lente ${fix(18 * d, 0)} mm · mirada de los árboles ${fix(((d / (d + 12)) * 4) / 1.8, 2)}× la altura del actor`; },
              },
              after: r`El tamaño de la imagen del actor es $f \times \frac{1.8}{d}$, por lo que hacer que la distancia focal $f$ crezca al mismo ritmo que la distancia $d$ la mantiene fija. Pero los árboles están a $d + 12$ metros de distancia, y su tamaño $f \times \frac{4}{d + 12}$ **no** es fijo: desde cerca con una lente gran angular se ven pequeños y muy atrás; Desde lejos, con un teleobjetivo, aparecen justo detrás del actor. La lente sólo recorta y magnifica; la perspectiva proviene de donde se encuentra la cámara.`,
            },
          ],
          recap: [
            "La proyección en perspectiva envía cada punto a través de un único centro hacia una imagen plana.",
            r`Tamaño aparente $h' = fh/d$: inversamente proporcional a la distancia.`,
            "Brunelleschi y Alberti elaboraron las reglas en la Florencia de principios del siglo XV.",
          ],
        },
        {
          id: 'vanishing',
          title: "Puntos de fuga",
          summary: "Donde se encuentran las rectas paralelas",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Rieles que se encuentran",
              body: r`Párese entre las vías del tren. Los rieles son paralelos, pero desde tu punto de vista convergen en un único punto en el horizonte: un **punto de fuga**. Cada familia de líneas paralelas en la escena tiene su propio punto de fuga en la imagen, y todas las líneas horizontales desaparecen en el **horizonte**, al nivel de tus ojos.`,
              widget: {
                kind: 'figure', w: 600, h: 300, maxWidth: 560, label: "Dibujo en perspectiva de dos puntos de una caja.",
                draw: ({ s }) => {
                  const VL = [40, 110], VR = [560, 110];
                  const top = [300, 70], bot = [300, 230];
                  const along = (P, V, t) => [P[0] + t * (V[0] - P[0]), P[1] + t * (V[1] - P[1])];
                  const tl = along(top, VL, 0.35), bl = along(bot, VL, 0.35), tr = along(top, VR, 0.3), br = along(bot, VR, 0.3);
                  const L = (a, b, attrs) => s('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], ...attrs });
                  const guide = { stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 6' };
                  return [
                    L([0, 110], [600, 110], { stroke: 'var(--teal)', 'stroke-width': 2 }),
                    s('text', { x: 590, y: 100, class: 'tick', 'text-anchor': 'end', text: "horizonte (al nivel de los ojos)" }),
                    L(top, VL, guide), L(bot, VL, guide), L(top, VR, guide), L(bot, VR, guide), L(tl, VR, guide), L(bl, VR, guide), L(tr, VL, guide), L(br, VL, guide),
                    s('path', { d: `M${top} L${tl} L${bl} L${bot} Z`, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3 }),
                    s('path', { d: `M${top} L${tr} L${br} L${bot} Z`, class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 3 }),
                    s('circle', { cx: VL[0], cy: VL[1], r: 6, class: 'fl-ink' }), s('circle', { cx: VR[0], cy: VR[1], r: 6, class: 'fl-ink' }),
                    s('text', { x: VL[0], y: VL[1] + 24, class: 'lbl', 'text-anchor': 'middle', text: 'VP' }),
                    s('text', { x: VR[0], y: VR[1] + 24, class: 'lbl', 'text-anchor': 'middle', text: 'VP' }),
                  ];
                },
              },
              after: r`En esta **perspectiva de dos puntos**, los bordes izquierdos de la caja se encuentran en un punto de fuga, sus bordes derechos en otro y los bordes verticales permanecen verticales. Dado que el horizonte está al nivel de los ojos, miramos ligeramente hacia abajo en la parte superior de la caja.`,
            },
            {
              type: 'mcq',
              title: "¿Dónde está el punto de fuga?",
              prompt: r`¿Por qué los rieles paralelos se encuentran en un punto de la imagen, cuando en la realidad nunca se encuentran?`,
              choices: [
                { t: "Los puntos alejados a lo largo de los rieles se ven casi en la misma dirección, por lo que sus imágenes se acercan a un solo punto.", ok: true },
                { t: "Los rieles realmente se doblan muy lejos", why: "Se mantienen paralelos. Sólo sus imágenes convergen." },
                { t: "Es una convención artística, no geometría.", why: "Las cámaras también lo muestran. Se deduce de rayos rectos que pasan por un solo punto." },
              ],
              explain: r`Los puntos muy distantes de cualquiera de los rieles se encuentran casi en la misma dirección desde el ojo: la dirección en la que apuntan los rieles. La imagen de esa dirección es el punto de fuga. Es la imagen de un punto "en el infinito" que comparten todas las rectas con esa dirección.`,
            },
            {
              type: 'mcq',
              title: "Mirando hacia un rascacielos",
              prompt: r`Fotografíe un edificio alto inclinando la cámara hacia arriba. Sus bordes verticales ya no parecen paralelos. ¿Por qué?`,
              choices: [
                { t: "Al inclinar el plano de la imagen, las líneas verticales tienen su propio punto de fuga, muy arriba: perspectiva de tres puntos", ok: true },
                { t: "El edificio realmente se estrecha", why: "La mayoría de los edificios tienen paredes verdaderamente verticales. La convergencia proviene de inclinar la cámara." },
                { t: "Distorsión de la lente", why: "Incluso un agujero perfecto lo demuestra. Es perspectiva, no un defecto de lente." },
              ],
              explain: r`Las líneas verticales permanecen paralelas en una imagen sólo mientras el plano de la imagen es vertical. Inclina la cámara y las verticales convergen en un tercer punto de fuga. Los fotógrafos de arquitectura utilizan lentes especiales de "desplazamiento de inclinación" para mantenerlos paralelos.`,
            },
            {
              type: 'interactive',
              title: "Encuentra el horizonte",
              body: r`Una foto muestra dos bordes rectos de una carretera convergiendo. Arrastra el punto de coral hasta el lugar donde se encontrarían: el punto de fuga, que se encuentra en el horizonte.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, maxWidth: 520,
                params: { x: { min: 0, max: 10, step: 0.05, value: 2, slider: false }, y: { min: 0, max: 6, step: 0.05, value: 1.5, slider: false } },
                extra: ({ plot, p, s }) => { const V = [6.3, 3.7], L = (a, b, st) => s('line', { x1: plot.X(a[0]), y1: plot.Y(a[1]), x2: plot.X(b[0]), y2: plot.Y(b[1]), ...st }), t = 0.62; const l0 = [1, 0], r0 = [9.5, 0]; const lt = [l0[0] + t * (V[0] - l0[0]), l0[1] + t * (V[1] - l0[1])], rt = [r0[0] + t * (V[0] - r0[0]), r0[1] + t * (V[1] - r0[1])]; return [s('path', { d: `M${plot.X(l0[0])} ${plot.Y(0)}L${plot.X(lt[0])} ${plot.Y(lt[1])}L${plot.X(rt[0])} ${plot.Y(rt[1])}L${plot.X(r0[0])} ${plot.Y(0)}Z`, class: 'fl-surface', stroke: 'none' }), L(l0, lt, { stroke: 'var(--ink)', 'stroke-width': 4 }), L(r0, rt, { stroke: 'var(--ink)', 'stroke-width': 4 }), L([p.x - 0.01, p.y], [0, p.y], { stroke: 'var(--teal)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }), L([p.x, p.y], [10, p.y], { stroke: 'var(--teal)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' })]; },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral' }],
                readout: (p) => { const d = Math.hypot(p.x - 6.3, p.y - 3.7); return d < 0.2 ? "Justo en el punto de fuga ✓ La línea discontinua es el horizonte." : `distancia desde el punto de fuga: ${d.toFixed(2)}`; },
                goal: (p) => Math.hypot(p.x - 6.3, p.y - 3.7) < 0.2,
                hint: "Extiende ambos bordes del camino en tu mente hasta que se crucen.",
                solution: { x: 6.3, y: 3.7 },
              },
              explain: r`Los bordes se encuentran en el punto de fuga, y la línea horizontal que los atraviesa es el horizonte: el nivel de los ojos del fotógrafo. Los analistas forenses utilizan esto para determinar dónde estaba una cámara y detectar fotografías falsas, donde sombras o bordes apuntan a puntos de fuga inconsistentes.`,
            },
            {
              type: 'mcq',
              title: "Líneas sin punto de fuga",
              prompt: r`¿Qué líneas paralelas en una escena **no** se encuentran en un punto de fuga en una fotografía?`,
              choices: [
                { t: r`Líneas paralelas al plano de la imagen, como los bordes horizontales de una pared a la que te enfrentas de frente`, ok: true },
                { t: r`Las vías del tren se alejan de ti`, why: r`Ésos son el ejemplo clásico de líneas que convergen.` },
                { t: r`Ninguno: todas las líneas paralelas convergen`, why: r`Las líneas paralelas al plano de la imagen permanecen paralelas en la imagen; su punto de fuga está en el infinito.` },
              ],
              explain: r`Sólo convergen las líneas que se alejan (o se acercan) a la cámara. Las líneas paralelas al plano de la imagen mantienen su dirección, por lo que la fachada de un edificio vista de frente parece no distorsionada, mientras que sus lados retroceden.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Nivel de los ojos",
              prompt: r`Se toma una fotografía desde una altura de los ojos de 1,6 m en un terreno plano. Personas de distintas alturas se encuentran a diferentes distancias. ¿A qué altura sobre el suelo el horizonte atraviesa a **todas** las personas de la foto?`,
              unit: 'm',
              answer: 1.6,
              tol: 0.01,
              wrong: [{ v: 0, why: "El horizonte está al nivel de los ojos de la cámara, no al suelo." }],
              explain: r`El horizonte está a la altura de la cámara, 1,6 m, por lo que pasa a través de cada persona que está de pie a 1,6 m por encima de sus pies, cerca de los ojos de los adultos y por encima de las cabezas de los niños pequeños, a cualquier distancia. Los artistas usan esto para dibujar figuras del tamaño correcto en cualquier lugar de una escena.`,
            },
          ],
          recap: [
            "Cada familia de líneas paralelas converge hacia su propio punto de fuga.",
            "Las líneas horizontales se desvanecen en el horizonte, a la altura de los ojos.",
            "Un punto de fuga es la imagen de un punto en el infinito.",
          ],
        },
      ],
    },
    {
      title: "Geometría proyectiva",
      summary: "Lo que sobrevive a la proyección.",
      lessons: [
        {
          id: 'crossratio',
          title: "La relación cruzada",
          summary: "Una invariante de perspectiva",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "¿Qué proyección preserva?",
              body: r`La proyección distorsiona las longitudes e incluso las proporciones de longitudes: las publicaciones igualmente espaciadas no parecen igualmente espaciadas. Pero una cantidad sobrevive. Para cuatro puntos $A, B, C, D$ en una línea (en las posiciones $a, b, c, d$), la **relación cruzada** es
$$(A, B; C, D) = \frac{(c - a)(d - b)}{(c - b)(d - a)}$$
Cualquier proyección en perspectiva de una línea a otra mantiene la relación cruzada sin cambios. Para publicaciones en las posiciones 0, 1, 2, 3 a lo largo de una carretera, es $\frac{2 \times 2}{1 \times 3} = \frac43$.`,
            },
            {
              type: 'multi',
              title: "¿Qué sobrevive?",
              prompt: r`Una fotografía es una proyección en perspectiva de la escena. ¿Cuáles de estas propiedades se conservan siempre? Seleccionar todo.`,
              choices: [
                { t: "Las líneas rectas permanecen rectas", ok: true },
                { t: "Tres puntos en una recta permanecen en una recta", ok: true },
                { t: "La proporción cruzada de cuatro puntos en una línea.", ok: true },
                { t: "Longitudes", why: "Las cosas más cercanas parecen más grandes: las longitudes cambian." },
                { t: "Puntos medios", why: "La mitad más alejada de un segmento de carretera parece más corta que la mitad más cercana, por lo que el punto medio se mueve." },
                { t: "Las rectas paralelas permanecen paralelas", why: "Los rieles convergen hasta un punto de fuga." },
              ],
              explain: r`La proyección mantiene las líneas, qué puntos se encuentran en qué líneas (**incidencia**) y la relación cruzada. Destruye longitudes, ángulos, puntos medios y paralelismo. La geometría proyectiva es el estudio de exactamente las propiedades que sobreviven.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Coloca el cuarto poste.",
              prompt: r`Cuatro postes equidistantes se encuentran a lo largo de una carretera. En la imagen, los tres primeros aparecen en las alturas 0, 6 y 10. Arrastra la cuarta publicación hacia arriba o hacia abajo hasta que la proporción cruzada de la imagen coincida con la real, $\frac43$.`,
              widget: {
                kind: 'graph', xmin: -16, xmax: 16, ymin: -1, ymax: 32, grid: false, axes: false, height: 320, maxWidth: 520,
                params: { u: { min: 10.5, max: 20, step: 0.01, value: 16, slider: false } },
                points: [{ x: (p) => halfW(p.u) + 1.2, y: (p) => p.u, drag: { y: 'u' }, color: 'coral' }],
                extra: ({ plot, p, s }) => {
                  const els = [
                    s('line', { x1: plot.X(-16), x2: plot.X(16), y1: plot.Y(HZ), y2: plot.Y(HZ), stroke: 'var(--teal)', 'stroke-width': 2 }),
                    s('path', { d: `M${plot.X(-12)} ${plot.Y(0)} L${plot.X(0)} ${plot.Y(HZ)} L${plot.X(12)} ${plot.Y(0)} Z`, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                  ];
                  [0, 6, 10, p.u].forEach((u, i) => {
                    const x = halfW(u) + 1.2, hgt = 9 * (1 - u / HZ);
                    els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(u), y2: plot.Y(u + hgt), stroke: i === 3 ? 'var(--coral)' : 'var(--ink)', 'stroke-width': i === 3 ? 4 : 3.5, 'stroke-linecap': 'round' }));
                    if (i < 3) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(u), r: 5, class: 'fl-ink' }));
                  });
                  return els;
                },
                readout: (p) => r`alturas de imagen $0, 6, 10, ${p.u.toFixed(2)}$: $\;$ relación cruzada $= \frac{10 \times ${(p.u - 6).toFixed(2)}}{4 \times ${p.u.toFixed(2)}} = ${cross(0, 6, 10, p.u).toFixed(3)}$`,
                goal: (p) => Math.abs(cross(0, 6, 10, p.u) - 4 / 3) < 0.01,
                hint: r`Resuelva $\frac{10(u - 6)}{4u} = \frac43$ para $u$.`,
                solution: { u: 12.86 },
              },
              explain: r`$\frac{10(u - 6)}{4u} = \frac43$ da $30u - 180 = 16u$, entonces $u = \frac{90}{7} \approx 12.86$. Los espacios en la imagen se reducen (6, 4, 2,86), pero la relación cruzada se mantiene $\frac43$. Los arquitectos y los investigadores de accidentes utilizan exactamente esto para recuperar distancias reales a partir de fotografías.`,
            },
            {
              type: 'numeric',
              title: "Encuentra el horizonte",
              prompt: r`Las posiciones reales 0, 1, 2 y el punto en el infinito tienen razón cruzada $\frac{(2 - 0)}{(2 - 1)} = 2$ (los términos con infinito se cancelan). Las publicaciones en 0, 1, 2 aparecen en las alturas de la imagen 0, 6, 10. ¿A qué altura está el punto de fuga (la imagen del infinito)?`,
              answer: 30,
              tol: 0.05,
              wrong: [{ v: 14, why: "Los espacios en blanco de la imagen se reducen (6, luego 4,...) pero nunca en una cantidad fija. Utilice la relación cruzada." }],
              explain: r`Resuelva $\frac{(10 - 0)(v - 6)}{(10 - 6)(v - 0)} = 2$: $10v - 60 = 8v$, entonces $v = 30$. Ese es el horizonte en la imagen. A partir de tres imágenes de objetos equidistantes, puedes localizar el horizonte exactamente.`,
            },
            {
              type: 'numeric',
              title: "Calcular una razón cruzada",
              prompt: r`Los puntos $A, B, C, D$ se encuentran en una línea en las posiciones 0, 1, 2 y 3. Calcula la relación cruzada $\frac{AC \cdot BD}{BC \cdot AD}$. (3 decimales).`,
              answer: 4 / 3,
              tol: 0.001,
              explain: r`$\frac{2 \times 2}{1 \times 3} = \frac43 \approx 1.333$. Fotografíe los cuatro puntos desde cualquier ángulo y este número seguirá siendo el mismo, aunque las distancias mismas cambien.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Espaciado desigual",
              prompt: r`Cuatro puntos se encuentran en las posiciones 0, 1, 3 y 4 de una recta. ¿Cuál es su relación cruzada $\frac{(c-a)(d-b)}{(c-b)(d-a)}$? (Dé una fracción o un decimal).`,
              answer: 9 / 8,
              tol: 0.001,
              wrong: [{ v: 4 / 3, tol: 0.001, why: "Eso es para puntos igualmente espaciados. Aquí c = 3 y d = 4." }],
              explain: r`$\frac{(3 - 0)(4 - 1)}{(3 - 1)(4 - 0)} = \frac{9}{8}$. Independientemente de cómo se fotografíe esta línea, las cuatro imágenes seguirán teniendo una relación cruzada $\frac98$.`,
            },
          ],
          recap: [
            r`Relación cruzada: $\frac{(c-a)(d-b)}{(c-b)(d-a)}$.`,
            "La proyección en perspectiva cambia las longitudes pero conserva la relación cruzada.",
            "Le permite recuperar el espacio real, o el horizonte, de una imagen.",
          ],
        },
        {
          id: 'infinity',
          title: "Puntos al infinito",
          summary: "Un plano donde se encuentran dos rectas cualesquiera.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "El plano proyectivo",
              body: r`Los puntos de fuga sugieren una idea audaz: agregar al plano ordinario un **punto en el infinito** adicional para cada dirección, donde se encuentran todas las líneas con esa dirección, y una **línea en el infinito** hecha de todos ellos. El resultado es el **plano proyectivo**.

En él, se cumple una regla maravillosamente simple, sin excepciones: **dos líneas distintas cualesquiera se encuentran exactamente en un punto**. Las rectas paralelas se encuentran en el infinito. Y dos puntos cualesquiera se encuentran exactamente en una línea. Intercambiar "punto" y "línea" en cualquier teorema da otro teorema verdadero: este es la **dualidad**.`,
            },
            {
              type: 'interactive',
              title: "Corriendo hacia el infinito",
              body: r`Dos rectas se encuentran en un punto. En **coordenadas homogéneas** un punto $(x, y)$ se escribe $(x : y : 1)$, y cualquier número múltiple nombra el mismo punto. Gire la línea de coral para que quede paralela a la azul y observe el punto de encuentro y sus coordenadas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -4, ymax: 4, grid: 1, height: 320, maxWidth: 520, axes: { xticks: 2, yticks: 2 },
                params: { m: { min: -1, max: 0.5, step: 0.01, value: -0.6, label: "pendiente de coral", color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => 0.5 * x - 1, color: 'blue', width: 3 }, { f: (x, p) => p.m * x + 1, color: 'coral', width: 3 }],
                points: [{ x: (p) => (Math.abs(0.5 - p.m) < 1e-9 ? NaN : Math.max(-60, Math.min(60, 2 / (0.5 - p.m)))), y: (p) => (Math.abs(0.5 - p.m) < 1e-9 ? NaN : 0.5 * Math.max(-60, Math.min(60, 2 / (0.5 - p.m))) - 1), color: 'violet' }],
                readout: (p) => { const w = 0.5 - p.m; if (Math.abs(w) < 1e-9) return "¡Paralelo! Se encuentran en $(2 : 1 : 0)$, el **punto en el infinito** en dirección $(2, 1)$ ✓"; const x = 2 / w, y = 0.5 * x - 1; return `punto de encuentro $(${x.toFixed(2)}, ${y.toFixed(2)})$ = $(2 : ${(1 - w * 1).toFixed(2)} : ${w.toFixed(2)})$ después de escalar`; },
                goal: (p) => Math.abs(0.5 - p.m) < 1e-9,
                hint: "La línea azul tiene pendiente 0,5.",
                solution: { m: 0.5 },
              },
              explain: r`Escalar el punto de encuentro $(x, y, 1)$ por $w = \frac12 - m$ da $(2 : 1 - w : w)$. A medida que las líneas se vuelven paralelas, $w \to 0$ y el punto se convierte en $(2 : 1 : 0)$: un punto perfectamente bueno con la tercera coordenada cero, el punto en el infinito en la dirección común de las líneas. Cada tarjeta gráfica hace su geometría 3D en estas coordenadas.`,
            },
            {
              type: 'mcq',
              title: "Una cónica para gobernarlos a todos",
              prompt: r`Apunte una linterna a una pared: el borde de la luz puede ser un círculo, una elipse, una parábola o una hipérbola, según la inclinación. ¿Qué dice la geometría proyectiva sobre estas curvas?`,
              choices: [
                { t: "Todas son la misma curva, vista desde diferentes perspectivas: solo difieren en cómo se cruzan con la línea en el infinito.", ok: true },
                { t: "Son curvas no relacionadas que simplemente aparecen juntas.", why: "Todas son proyecciones de un círculo, las secciones transversales de un cono." },
                { t: "Sólo el círculo y la elipse están relacionados.", why: "Si se inclina más, la elipse se estira hasta convertirse en una parábola y luego en una hipérbola. Todas son proyecciones de un círculo." },
              ],
              explain: r`Una elipse pasa por alto la línea en el infinito, una parábola la toca en un punto y una hipérbola la cruza en dos (las direcciones de sus asíntotas). Proyectivamente, son un solo tipo de curva: la **cónica**. Es por eso que una teoría cubre los cuatro, desde las órbitas planetarias hasta las antenas parabólicas.`,
            },
            {
              type: 'numeric',
              title: "El plano proyectivo más pequeño.",
              prompt: r`El **plano de Fano** es una geometría finita con sólo 7 puntos. Cada línea contiene exactamente 3 puntos, cada punto se encuentra exactamente en 3 líneas y dos puntos cualesquiera se encuentran exactamente en una línea. ¿Cuántas líneas tiene?`,
              unit: "lineas",
              answer: 7,
              wrong: [{ v: 21, why: r`Ese es el número de pares de puntos, $\binom72$. Cada línea contiene 3 pares: $21 \div 3$.` }, { v: 3, why: "Cada punto está en 3 líneas, pero hay 7 puntos." }],
              hint: r`Cuenta pares de puntos: cada línea representa $\binom32 = 3$ de los pares $\binom72 = 21$.`,
              explain: r`Líneas $\frac{21}{3} = 7$, igual que el número de puntos: dualidad nuevamente. Cada dos rectas se cruzan exactamente en un punto, sin ningún paralelo. Geometrías finitas como ésta se utilizan para diseñar códigos de corrección de errores y calendarios de torneos justos.`,
            },
            {
              type: 'numeric',
              title: "Un plano finito más grande",
              prompt: r`Un plano proyectivo finito de orden $n$ tiene puntos $n^2 + n + 1$ (y otras tantas líneas). ¿Cuántos puntos tiene el plano de orden 3?`,
              answer: 13,
              explain: r`Puntos $9 + 3 + 1 = 13$, con 4 puntos en cada línea y 4 líneas que pasan por cada punto. El plano de orden 2 es el plano de Fano de 7 puntos. Nadie sabe si existe un plano de orden 12.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Teorema de Desargues",
              prompt: r`Girard Desargues, un arquitecto, lo demostró en el siglo XVII: si dos triángulos están "en perspectiva desde un punto" (las líneas que unen las esquinas correspondientes se encuentran en un punto), entonces los tres pares de lados correspondientes se encuentran en tres puntos que se encuentran en una línea. ¿Qué pasa si dos pares de lados correspondientes son paralelos?`,
              choices: [
                { t: "Esos pares se encuentran en puntos del infinito, y el tercer par debe encontrarse en la recta del infinito también, por lo que también es paralelo", ok: true },
                { t: "El teorema se desmorona", why: "En el plano proyectivo, las rectas paralelas se cortan en el infinito, por lo que el teorema sigue siendo válido sin excepción." },
                { t: "Los triángulos deben ser idénticos.", why: "Pueden ser de diferentes tamaños (como un objeto y su sombra). La conclusión es que el tercer par de lados también es paralelo." },
              ],
              explain: r`Si dos de los puntos de encuentro están en el infinito, la línea que los pasa es la línea en el infinito, por lo que el tercero debe estar allí también: el tercer par de lados es paralelo. Los puntos en el infinito convierten los casos especiales en casos generales, razón por la cual la geometría proyectiva es tan elegante y por qué los gráficos por computadora utilizan "coordenadas homogéneas" construidas sobre ella.`,
            },
          ],
          recap: [
            "El plano proyectivo suma puntos en el infinito donde se encuentran líneas paralelas.",
            "Dos líneas cualesquiera se encuentran exactamente en un punto; los puntos y las rectas son duales.",
            "Los círculos, elipses, parábolas e hipérbolas son proyectivamente la misma cónica.",
          ],
        },
      ],
    },
    {
      title: "Otras proyecciones",
      summary: "Sombras y arte distorsionado.",
      lessons: [
        {
          id: 'shadows',
          title: "Luz del sol y sombras",
          summary: "Proyección paralela versus proyección central",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Dos tipos de sombra",
              body: r`Una lámpara proyecta sombras mediante **proyección central**: los rayos se extienden desde un punto, al igual que la perspectiva, por lo que las sombras de los palos paralelos se abren en abanico. El Sol está tan lejos que sus rayos son paralelos: **proyección paralela**. Las sombras solares de palos paralelos son paralelas y palos iguales proyectan sombras iguales.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Poner el sol",
              prompt: r`Un poste de 2 m proyecta una sombra. Encuentra el ángulo de elevación del Sol que hace que la sombra tenga aproximadamente **3,46 m** de largo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 7, ymin: -0.4, ymax: 3, grid: false, axes: false, maxWidth: 520,
                params: { e: { min: 15, max: 75, step: 1, value: 50, label: "elevación del sol", color: 'amber', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const L = 2 / Math.tan(p.e * D);
                  return [
                    s('line', { x1: plot.X(-0.5), x2: plot.X(7), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('line', { x1: plot.X(0), x2: plot.X(L), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 8, opacity: 0.6 }),
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(0), y2: plot.Y(2), stroke: 'var(--blue)', 'stroke-width': 5 }),
                    s('line', { x1: plot.X(L), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(2), stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                  ];
                },
                readout: (p) => r`sombra $= \dfrac{2}{\tan ${p.e}°} = ${(2 / Math.tan(p.e * D)).toFixed(2)}$ m`,
                goal: (p) => p.e === 30,
                hint: r`$\tan(\text{elevación}) = \frac{2}{3.46} \approx 0.578$.`,
                solution: { e: 30 },
              },
              explain: r`$\tan\theta = \frac{2}{3.46} \approx 0.578$, entonces $\theta \approx 30°$ (de hecho, $3.46 \approx 2\sqrt3$). Eratóstenes midió la Tierra midiendo sombras en momentos conocidos.`,
            },
            {
              type: 'mcq',
              title: "Lo que sobrevive",
              prompt: r`Bajo proyección paralela (sombras solares), ¿qué propiedad se conserva que la perspectiva destruye?`,
              choices: [
                { t: "Las rectas paralelas permanecen paralelas y los puntos medios permanecen como puntos medios", ok: true },
                { t: "Todas las longitudes permanecen iguales", why: "La longitud de las sombras depende del ángulo del sol. Pero se conservan las proporciones a lo largo de una línea." },
                { t: "No se conserva nada", why: "El paralelismo y las proporciones a lo largo de las líneas sobreviven a la proyección paralela." },
              ],
              explain: r`La proyección paralela es un mapa **afín**: mantiene los paralelos paralelos y conserva las proporciones a lo largo de una línea (por lo que los puntos medios permanecen como puntos medios). La perspectiva mantiene sólo la relación cruzada. Los dibujos técnicos utilizan proyecciones paralelas precisamente porque las medidas siguen siendo significativas.`,
            },
            {
              type: 'numeric',
              title: "Una sombra del sol",
              prompt: r`Un poste de 2 m se encuentra en posición vertical sobre un terreno plano con el Sol $30°$ sobre el horizonte. ¿Cuánto mide su sombra? (2 decimales, en metros.)`,
              unit: 'm',
              answer: 2 / Math.tan(Math.PI / 6),
              tol: 0.01,
              wrong: [{ v: 1.15, tol: 0.01, why: r`Ese es $2 \tan 30°$. La sombra es más larga que el polo cuando el Sol está bajo.` }],
              explain: r`$\frac{2}{\tan 30°} \approx 3.46$m. Alrededor del año 240 a.C., Eratóstenes comparó las sombras de dos ciudades egipcias al mediodía y estimó el tamaño de la Tierra.`,
            },
            {
              type: 'mcq',
              title: "Sombras convergentes",
              prompt: r`Los postes de telégrafo a lo largo de una carretera recta proyectan sombras paralelas a la luz del sol. En una fotografía, las sombras parecen converger. ¿Por qué?`,
              choices: [
                { t: r`Las líneas paralelas en el suelo comparten un punto de fuga en el horizonte, al igual que los bordes de la carretera.`, ok: true },
                { t: r`La luz del sol se propaga desde el sol.`, why: r`El Sol está tan lejos que sus rayos son paralelos; la convergencia es perspectiva.` },
                { t: r`Los polos se inclinan`, why: r`Las sombras son paralelas en la realidad; la perspectiva de la cámara los hace converger.` },
              ],
              explain: r`Las sombras del sol en un terreno llano son líneas horizontales paralelas, por lo que en una imagen convergen hasta un punto de fuga en la línea del horizonte, como cualquier otro paralelo horizontal. (Los rayos de sol en sí no son horizontales: convergen en un punto diferente, el propio Sol o, con el Sol detrás de ti, el punto directamente opuesto a él, debajo del horizonte). Los artistas usan esto para colocar sombras de manera convincente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sombra de la lámpara",
              widget: {
                kind: 'figure', h: 260, label: "Un niño a 2 m de una farola de 6 m, con la sombra detrás", maxWidth: 480,
                draw: () => {
                  const g = 230, L = [110, g - 200], kid = 270, head = [kid, g - 60], tip = [kid + 68.6, g];
                  return [...Dw.ground(40, 560, g), Dw.seg([110, g], L, { width: 5 }), Dw.seg(L, [130, L[1]], { width: 5 }), Dw.circle([136, L[1] + 6], 9, { fill: 'amber', stroke: 'amber', soft: false }),
                    Dw.poly([[136, L[1] + 6], head, tip], { fill: 'amber', stroke: null }), Dw.seg([136, L[1] + 6], tip, { color: 'amber', width: 2, dash: '6 5' }),
                    Dw.seg([kid, g], head, { color: 'blue', width: 7 }), Dw.circle([kid, head[1] - 10], 10, { fill: 'blue', stroke: 'blue', soft: false }), Dw.seg([kid, g - 2], tip, { color: 'ink', width: 6 }),
                    Dw.label(96, 130, '6 m', { size: 14, anchor: 'end' }), Dw.label(kid - 14, g - 28, '1.5 m', { size: 13, anchor: 'end' }), Dw.label((110 + kid) / 2, g + 24, '2 m', { size: 14 }), Dw.label((kid + tip[0]) / 2 + 10, g + 24, "¿sombra s = ?", { size: 14, anchor: 'start' })];
                },
              },
              prompt: r`Un niño de 1,5 m se encuentra a 2 m de una farola de 6 m de altura. ¿Cuánto mide la sombra del niño? (Triángulos similares: $\frac{s}{1.5} = \frac{s + 2}{6}$.)`,
              unit: 'm',
              answer: 2 / 3,
              tol: 0.01,
              wrong: [{ v: 0.5, why: r`Resuelve $6s = 1.5(s + 2)$: $4.5s = 3$.` }],
              explain: r`$6s = 1.5s + 3$, entonces $s = \frac{3}{4.5} = \frac23$ m. Aléjate de la lámpara y la sombra crece: a diferencia de las sombras del sol, las sombras de las lámparas dependen de tu posición.`,
            },
          ],
          recap: [
            "Las lámparas proyectan sombras mediante proyección central; el Sol por proyección paralela.",
            "La proyección paralela mantiene las líneas paralelas paralelas y las proporciones a lo largo de las líneas.",
            "Las sombras de las lámparas crecen a medida que te alejas de la lámpara.",
          ],
        },
        {
          id: 'anamorphosis',
          title: "Arte Anamórfico",
          summary: "Imágenes que solo funcionan desde un ángulo",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "El cráneo escondido",
              body: r`En el cuadro de Hans Holbein de 1533 *Los embajadores*, una extraña mancha cruza el suelo. Míralo desde abajo hacia un lado y encajará en un cráneo perfecto. Esto es **anamorfosis**: una imagen deliberadamente distorsionada para que parezca correcta sólo desde un punto de vista especial.

Los artistas callejeros utilizan el mismo truco para dibujos en 3D del pavimento, y las carreteras lo utilizan para palabras como "CARRIL DE AUTOBÚS", pintadas de forma muy larga para que los conductores vean letras normales.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto tiempo deben tener las letras?",
              prompt: r`Un conductor ve la carretera en un ángulo poco profundo, lo que aplasta las longitudes a lo largo de la carretera por un factor de $\sin\theta$, donde $\theta$ es el ángulo de visión sobre la carretera. Si es $\theta = 10°$, ¿aproximadamente en qué factor deberían estirarse las letras de la carretera? (1 decimal).`,
              unit: '×',
              answer: 1 / Math.sin(10 * D),
              tol: 0.06,
              wrong: [{ v: 10, why: r`Estire por $\frac{1}{\sin 10°}$, no por el ángulo.` }],
              explain: r`$\frac{1}{\sin 10°} \approx 5.8$: las letras aproximadamente seis veces más largas que anchas parecen normales desde el asiento del conductor. Por eso las marcas viales parecen tan alargadas cuando se pasa por encima de ellas.`,
            },
            {
              type: 'interactive',
              title: "Haz que parezca cuadrado",
              body: r`En la carretera está pintado un rectángulo de 1 m de ancho y 4 m de largo. Visto en un ángulo $\theta$ sobre el suelo, su longitud parece aplastada por $\sin\theta$. Encuentra el ángulo de visión en el que parece un **cuadrado** perfecto.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 7, ymin: -0.3, ymax: 4.3, grid: false, axes: false, maxWidth: 480,
                params: { th: { min: 5, max: 90, step: 0.5, value: 45, label: "ángulo de visión", color: 'violet', format: (v) => `${fix(v, 1)}°` } },
                extra: ({ plot, p, s }) => { const k = Math.sin(p.th * D); return [s('rect', { x: plot.X(0), y: plot.Y(4), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(4), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }), s('text', { x: plot.X(0.5), y: plot.Y(-0.2) + 4, 'text-anchor': 'middle', class: 'tick', text: "en el camino" }), s('rect', { x: plot.X(3.5), y: plot.Y(4 * k), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(4 * k), class: Math.abs(4 * k - 1) < 0.03 ? 'fl-teal-soft' : 'fl-coral-soft', stroke: Math.abs(4 * k - 1) < 0.03 ? 'var(--teal)' : 'var(--coral)', 'stroke-width': 2 }), s('text', { x: plot.X(4), y: plot.Y(-0.2) + 4, 'text-anchor': 'middle', class: 'tick', text: "como se ve" })]; },
                readout: (p) => `forma aparente: 1 m ancho × **${(4 * Math.sin(p.th * D)).toFixed(2)} m** largo`,
                goal: (p) => Math.abs(4 * Math.sin(p.th * D) - 1) < 0.02,
                hint: r`Necesitas $4\sin\theta = 1$.`,
                solution: { th: 14.5 },
              },
              explain: r`$\sin\theta = \frac14$ da $\theta \approx 14.5°$. Desde ese ángulo (por ejemplo, parado a unos 4 m hacia atrás con los ojos a 1 m del suelo), el rectángulo largo se lee como un cuadrado. Los pintores de marcas viales eligen factores de extensión para el ángulo de visión típico de un conductor.`,
            },
            {
              type: 'numeric',
              title: "La vista de un conductor",
              prompt: r`Los ojos de un conductor están a 1,2 m por encima de la carretera y leen las marcas a 10 m más adelante. El ángulo de visión satisface $\tan\theta = \frac{1.2}{10}$. ¿En qué factor ($\frac{1}{\sin\theta}$) se deben estirar las marcas? (2 decimales.)`,
              hint: r`Primero encuentre $\theta$ con la tangente inversa ($\tan^{-1} 0.12$ en una calculadora), luego calcule $\frac{1}{\sin\theta}$.`,
              unit: '×',
              answer: 1 / Math.sin(Math.atan(1.2 / 10)),
              tol: 0.02,
              wrong: [{ v: 10 / 1.2, tol: 0.02, why: r`Ese es $\frac{1}{\tan\theta}$. Utilice $\frac{1}{\sin\theta}$ (cercano, pero no igual).` }],
              explain: r`$\theta = \arctan 0.12 \approx 6.8°$ y $\frac{1}{\sin 6.8°} \approx 8.39$. Las marcas destinadas a leerse desde lejos necesitan aún más estiramiento, por lo que "SLOW" se puede pintar con una longitud de más de 10 m.`,
            },
            {
              type: 'mcq',
              title: "Anamorfosis del espejo",
              prompt: r`Algunas imágenes anamórficas parecen anillos manchados sobre la mesa, hasta que colocas un cilindro de metal pulido en el medio y miras su reflejo. ¿Qué hace el cilindro?`,
              choices: [
                { t: r`Refleja la imagen curva y estirada en una imagen sin distorsiones.`, ok: true },
                { t: r`Agranda la imagen`, why: r`Cambia la forma, no sólo el tamaño: el dibujo fue predistorsionado para deshacer la curvatura del espejo.` },
                { t: r`Proyecta luz sobre la mesa.`, why: r`Sólo refleja; el artista diseñó el dibujo para que pareciera justo en su reflejo.` },
              ],
              explain: r`El artista trabaja al revés: cada punto de la imagen deseada se traza a través del reflejo del espejo para encontrar dónde dibujarlo en la mesa. La anamorfosis cilíndrica fue popular en Europa y China del siglo XVII.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ilusiones en el pavimento",
              prompt: r`Un dibujo en tiza en 3D de un agujero en el pavimento parece convincente desde un punto, pero deformado desde el resto. ¿Qué geometría explica esto?`,
              choices: [
                { t: "Es una proyección central diseñada para un punto de vista: desde otro lugar, la proyección ya no coincide", ok: true },
                { t: "La tiza refleja la luz de forma diferente.", why: "La iluminación ayuda, pero la ilusión es geométrica: está diseñada para un único centro de proyección." },
                { t: "Funciona desde cualquier punto.", why: "Camina alrededor de uno y se distorsiona mucho. Las imágenes anamórficas funcionan sólo desde su punto de diseño." },
              ],
              explain: r`El artista calcula dónde se proyectaría cada punto de la escena 3D imaginada sobre el pavimento visto desde la posición de un ojo. Párese allí (a menudo marcado) y la proyección coincidirá con su vista; en cualquier otro lugar, es sólo un dibujo estirado.`,
            },
          ],
          recap: [
            "Las imágenes anamórficas se distorsionan para que parezcan correctas desde un punto de vista.",
            r`Mirando en un ángulo poco profundo, $\theta$ aplasta las longitudes de $\sin\theta$.`,
            "Las marcas viales y el arte del pavimento utilizan la anamorfosis.",
          ],
        },
        {
          id: 'stereo',
          title: "Dos ojos, profundidad",
          summary: "Ver la distancia a través de la disparidad",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Dos imágenes ligeramente diferentes.",
              body: r`Tus ojos están separados unos 6,5 cm, por lo que cada uno ve la escena desde un lugar ligeramente diferente. Un objeto cercano aparece desplazado entre las dos vistas mucho más que uno distante. Ese cambio se llama **disparidad** y tu cerebro lo convierte en una sensación de profundidad.

Dos cámaras a una distancia $B$ (la **línea base**), cada una con una distancia focal $f$ (medida en píxeles), ven un objeto a una profundidad $Z$ desplazado por
$$d = \frac{fB}{Z} \quad\text{píxeles, así que}\quad Z = \frac{fB}{d}.$$`,
            },
            {
              type: 'numeric',
              title: "La prueba del pulgar",
              prompt: r`Mantenga el pulgar hacia arriba con el brazo extendido (60 cm) y cierre cada ojo por turno: salta contra el fondo. Con los ojos separados 6,5 cm, el ángulo que salta es de aproximadamente $\frac{B}{Z}$ radianes. ¿Cuántos grados es eso? (1 decimal).`,
              unit: '°',
              answer: (0.065 / 0.6) * 180 / Math.PI,
              tol: 0.1,
              explain: r`$\frac{0.065}{0.6} \approx 0.108$ rad $\approx 6.2°$. Una estrella a un año luz de distancia salta en un ángulo extremadamente pequeño, razón por la cual nuestros ojos no pueden ver la profundidad estelar en absoluto.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Los ojos de un robot",
              prompt: r`Un robot tiene dos cámaras separadas por 12 cm, con píxeles $f = 800$. Visto desde arriba, los rayos de cada cámara se encuentran en el objeto. Encuentra la disparidad que aleja el objeto a **4 m**.`,
              widget: {
                kind: 'graph', xmin: -1.5, xmax: 1.5, ymin: -0.3, ymax: 6.5, grid: false, height: 300, axes: { ylabel: "profundidad (m)", yticks: 1, xticks: 10 },
                params: { d: { min: 10, max: 120, step: 1, value: 60, label: "disparidad", color: 'coral', format: (v) => `${v} px` } },
                extra: ({ plot, p, s }) => { const Z = (800 * 0.12) / p.d, out = []; for (const cx of [-0.06, 0.06]) out.push(s('line', { x1: plot.X(cx), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(Math.min(Z, 6.4)), stroke: 'var(--violet)', 'stroke-width': 2 }), s('rect', { x: plot.X(cx) - 7, y: plot.Y(0) - 5, width: 14, height: 10, rx: 2, class: 'fl-ink' })); out.push(s('circle', { cx: plot.X(0), cy: plot.Y(Math.min(Z, 6.4)), r: 8, class: 'fl-coral' })); return out; },
                readout: (p) => `profundidad Z = 800 × 0,12 / ${p.d} = **${((800 * 0.12) / p.d).toFixed(2)} m**`,
                goal: (p) => p.d === 24,
                hint: "d = fB/Z = 800 × 0,12/4.",
                solution: { d: 24 },
              },
              explain: r`$d = \frac{800 \times 0.12}{4} = 24$ píxeles. Si la distancia se reduce a la mitad, la disparidad se duplica; a 1 m serían 96 píxeles. Los coches autónomos, los vehículos exploradores de Marte y algunas cámaras de teléfonos utilizan exactamente este cálculo.`,
            },
            {
              type: 'mcq',
              title: "Borroso a distancia",
              prompt: r`Las cámaras sólo pueden medir la disparidad hasta aproximadamente ±1 píxel. ¿Cómo cambia la incertidumbre resultante en profundidad con la distancia?`,
              choices: [
                { t: "Crece como el cuadrado de la distancia.", ok: true },
                { t: "Se mantiene igual en todas las distancias.", why: r`A lo lejos, la disparidad es pequeña, por lo que un error de 1 píxel es una gran fracción de ella.` },
                { t: "Crece en proporción a la distancia.", why: r`Es peor que eso: $Z = fB/d$ y un cambio en $d$ cambia $Z$ en aproximadamente $\frac{Z^2}{fB}$ por píxel.` },
              ],
              explain: r`Desde $Z = \frac{fB}{d}$, un cambio de 1 píxel en $d$ cambia $Z$ en aproximadamente $\frac{Z^2}{fB}$. Duplica la distancia y el error de profundidad se cuadriplica. Es por eso que el estéreo funciona brillantemente de cerca y mal de lejos, y por qué las líneas de base más amplias ayudan.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan preciso?",
              prompt: r`Para el robot ($f = 800$, $B = 0.12$ m), un error de 1 píxel a 4 m cambia la profundidad en aproximadamente $\frac{Z^2}{fB}$. ¿Cuántos centímetros es eso? (Cm más cercano)`,
              unit: 'cm',
              answer: (16 / 96) * 100,
              tol: 1,
              explain: r`$\frac{4^2}{800 \times 0.12} = \frac{16}{96} \approx 0.17$ m, aproximadamente **17 cm**. A 1 m sería sólo 1 cm, y a 16 m casi 3 m.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Estéreo para estrellas",
              prompt: r`Los astrónomos utilizan la órbita de la Tierra como base. Una estrella cuya posición cambia 1 segundo de arco cuando la Tierra se mueve 1 UA hacia los lados está a una distancia de 1 **pársec** (aproximadamente 3,26 años luz). Una estrella se desplaza sólo 0,1 segundos de arco. ¿A cuántos parsecs se encuentra?`,
              unit: "ordenador personal",
              answer: 10,
              wrong: [{ v: 0.1, why: "Turnos más pequeños significan distancias mayores: distancia = 1 / turno." }],
              explain: r`Distancia $= \frac{1}{0.1} = 10$ parsecs (unos 33 años luz): la misma regla $Z = \frac{B}{\text{ángulo}}$ que para el robot. La nave espacial Gaia mide cambios de millonésimas de segundo de arco y mapea más de mil millones de estrellas en 3D.`,
            },
          ],
          recap: [
            "Disparidad d = fB/Z: los objetos más cercanos se mueven más entre dos vistas.",
            "El error de profundidad crece como Z²: el estéreo funciona mejor de cerca.",
            "El paralaje estelar es una visión estéreo con la órbita de la Tierra como línea de base.",
          ],
        },
      ],
    },
  ],
};
