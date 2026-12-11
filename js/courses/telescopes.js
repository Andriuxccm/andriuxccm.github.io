import { fix } from '../lib/svg.js';
const r = String.raw;
const sinc2 = (u) => (Math.abs(u) < 1e-9 ? 1 : (Math.sin(Math.PI * u) / (Math.PI * u)) ** 2);
const f2 = (v) => (Math.round(v * 100) / 100).toString();

const ARCSEC = 206265;
const diffLimit = (D) => ((1.22 * 550e-9) / D) * ARCSEC; // arcseconds, D in metres
const MOON_DEG = (3474 / 384400) * 57.2958;

export default {
  id: 'telescopes',
  subject: 'physics',
  title: "Telescopios y microscopios",
  level: "Intermedio",
  cover: 'telescopes',
  tagline: "Ampliación, captación de luz y el límite máximo de la nitidez.",
  description: r`¿Cómo revelan los telescopios las galaxias y los microscopios las células? Descubra por qué los ángulos importan más que los tamaños, por qué los espejos más grandes ven más tenues y nítidos, por qué ninguna lente puede ver detalles infinitamente pequeños, cómo los astrónomos conectaron platos en todo el mundo para fotografiar un agujero negro, por qué la atmósfera se vuelve borrosa y cómo la óptica adaptativa la soluciona, y qué significa realmente el número f de una cámara.`,
  prereq: "Luz y óptica",
  chapters: [
    {
      title: "Ver más",
      summary: "Ángulos, aumentos y luz.",
      lessons: [
        {
          id: 'angular',
          title: "Tamaño angular",
          summary: "Que grandes se ven las cosas",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Tamaño dividido por distancia",
              body: r`El tamaño que **parece** algo depende del ángulo que cubre en su campo de visión, su **tamaño angular**. Para ángulos pequeños, en radianes:
$$\theta \approx \frac{\text{tamaño}}{\text{distancia}}$$
Una moneda sostenida con el brazo extendido puede cubrir la Luna, aunque la Luna tenga 3.474 km de diámetro. Lo que importa es el tamaño dividido por la distancia.`,
            },
            {
              type: 'numeric',
              title: "La luna",
              prompt: r`La Luna tiene 3.474 km de ancho y 384.400 km de distancia. ¿Cuál es su tamaño angular, en grados? (2 decimales; 1 radian ≈ 57,3°.)`,
              unit: '°',
              answer: (3474 / 384400) * 57.2958,
              tol: 0.01,
              wrong: [{ v: 0.009, tol: 0.001, why: "Eso está en radianes. Multiplica por 57,3 para obtener grados." }, { v: 110.6, tol: 1, why: r`Divide el tamaño por la distancia (no la distancia por el tamaño), luego convierta a grados.` }],
              explain: r`$\theta \approx \dfrac{3474}{384{,}400} \approx 0.0090$ rad $\approx 0.52°$: aproximadamente el ancho de la uña meñique con el brazo extendido. Por una encantadora coincidencia, el Sol es unas 400 veces más grande y 400 veces más lejos, por lo que parece casi exactamente del mismo tamaño. Por eso son posibles los eclipses solares totales.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cubrir la luna",
              prompt: r`Se sostiene una moneda de 2 cm de ancho frente a tu ojo. Encuentra la distancia a la que **exactamente** cubre la Luna (0,52°).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: 0, ymax: 3, grid: 0.5, gridY: 0.5, height: 260, axes: { xlabel: "distancia de la moneda (m)", ylabel: "tamaño angular (°)" },
                params: { L: { min: 0.3, max: 4, step: 0.01, value: 0.6, slider: false } },
                curves: [{ f: (x) => (x > 0.2 ? (0.02 / x) * 57.2958 : NaN), color: 'violet', width: 3 }, { f: () => MOON_DEG, color: 'amber', dash: true, width: 2 }],
                points: [{ x: (p) => p.L, y: (p) => Math.min(3, (0.02 / p.L) * 57.2958), drag: { x: 'L' }, color: 'coral' }],
                readout: (p) => r`moneda en $${p.L.toFixed(2)}$ m: $${((0.02 / p.L) * 57.2958).toFixed(2)}°$ (Luna: $${MOON_DEG.toFixed(2)}°$)`,
                goal: (p) => Math.abs((0.02 / p.L) * 57.2958 - MOON_DEG) < 0.005,
                hint: r`Necesitas $\frac{0.02}{L} = \frac{3474}{384{,}400}$.`,
                solution: { L: 2.21 },
              },
              explain: r`$L = 0.02 \times \frac{384{,}400}{3474} \approx 2.2$m. Una moneda de 2 cm a 2,2 m y la Luna de 3.474 km a 384.400 km comparten la misma relación tamaño-distancia, aproximadamente 1: 110.`,
            },
            {
              type: 'mcq',
              title: "¿Qué hacen las lupas?",
              prompt: r`Una lupa hace que un sello parezca más grande. ¿Qué cambia realmente?`,
              choices: [
                { t: "Le permite sostener el sello más cerca de lo que su ojo normalmente podría enfocar, por lo que cubre un ángulo mayor.", ok: true },
                { t: "Hace que el sello sea físicamente más grande.", why: "El sello no cambia. Sólo cambia el ángulo que cubre su imagen en tu ojo." },
                { t: "Hace que el sello sea más brillante.", why: "El brillo no es el punto. Aumenta el tamaño angular de lo que ves." },
              ],
              explain: r`Tu ojo no puede enfocar cosas a menos de 25 cm. Una lupa te permite acercar el objeto mucho más sin dejar de verlo nítidamente, de modo que ocupe un ángulo más grande. **Aumento** significa la relación de tamaños angulares: con el cristal versus sin él.`,
            },
            {
              type: 'numeric',
              title: "La estación espacial en lo alto",
              prompt: r`La Estación Espacial Internacional tiene unos 109 m de ancho y pasa a unos 420 km de altura. ¿Cuál es su tamaño angular, en segundos de arco? (1 radian = 206,265 ″; segundo de arco más cercano).`,
              unit: '″',
              answer: (109 / 420000) * 206265,
              tol: 1,
              wrong: [{ v: 109 / 420000, tol: 0.0001, why: "Ese es el ángulo en radianes. Multiplica por 206.265 para obtener segundos de arco." }],
              explain: r`$\frac{109}{420{,}000} \approx 2.6 \times 10^{-4}$ rad $\approx 54''$: aproximadamente del tamaño de Júpiter en su punto más cercano. A la vista es sólo un punto brillante en movimiento, pero los telescopios domésticos pueden fotografiar sus paneles solares.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El disco de Júpiter",
              prompt: r`Júpiter tiene unos 140.000 kilómetros de diámetro y, en su punto más cercano, a unos 630 millones de kilómetros de distancia. ¿Cuál es su tamaño angular en segundos de arco? (1 radian = 206,265 ″; segundo de arco más cercano).`,
              unit: '″',
              answer: 140000 / 6.3e8 * 206265,
              tol: 1,
              wrong: [{ v: 2.2e-4, relTol: 0.05, why: r`Eso está en radianes. Multiplica por 206.265 para obtener segundos de arco.` }],
              explain: r`$\frac{1.4 \times 10^5}{6.3 \times 10^8} \times 206{,}265 \approx 46''$: aproximadamente una cuadragésima parte del ancho de la Luna. Un telescopio con un aumento de 40 veces hace que Júpiter parezca tan grande como la Luna llena a simple vista.`,
            },
          ],
          recap: [
            r`Tamaño angular $\theta \approx \text{tamaño}/\text{distancia}$ (radianes).`,
            "La Luna y el Sol aparecen ambos con aproximadamente 0,5° de diámetro.",
            "La ampliación es una relación de tamaños angulares.",
          ],
        },
        {
          id: 'telescope',
          title: "Telescopios",
          summary: "Ampliación y captación de luz.",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Dos lentes",
              body: r`Un telescopio refractor simple tiene una lente **objetiva** grande con una distancia focal larga $f_o$, que forma una imagen de un objeto distante, y un **ocular** pequeño con una distancia focal corta $f_e$, que actúa como una lupa para esa imagen. El aumento angular es
$$M = \frac{f_o}{f_e}$$
Los grandes telescopios de investigación utilizan **espejos** curvos en lugar de lentes de objetivo grandes, pero el principio es el mismo.`,
            },
            { /*anim:telescopes*/
              type: 'explain',
              kicker: "Explora",
              title: "Convertir un ángulo pequeño en uno grande",
              body: r`La luz de una estrella distante llega en forma de rayos paralelos. El {blue:objective} (distancia focal 4) los enfoca; el {teal:eyepiece} (distancia focal 1) los vuelve a poner paralelos. Observa lo que le sucede al **ángulo** mientras la estrella se desplaza por el cielo (los ángulos son exagerados).`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.4, xmax: 8.2, ymin: -1.9, ymax: 1.9, grid: false, axes: false, clipExtra: true,
                animate: { param: 't', speed: 0.6, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const fo = 4, fe = 1, th = ((3.2 * Math.PI) / 180) * Math.sin(p.t), F = [fo, fo * Math.tan(th)], slopeOut = -F[1] / fe, els = [];
                  const lens = (x, h, col) => s('ellipse', { cx: plot.X(x), cy: plot.Y(0), rx: plot.X(0.12) - plot.X(0), ry: plot.Y(0) - plot.Y(h), class: `fl-${col}`, opacity: 0.35, stroke: `var(--${col})`, 'stroke-width': 2 });
                  els.push(s('line', { x1: plot.X(-2.4), x2: plot.X(8.2), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--line-2)', 'stroke-width': 1.2, 'stroke-dasharray': '4 6' }));
                  els.push(lens(0, 1.3, 'blue'), lens(fo + fe, 0.6, 'teal'));
                  for (const h of [-0.9, -0.3, 0.3, 0.9]) {
                    const ye = h + (F[1] - h) * ((fo + fe) / fo), x0 = -2.4, y0 = h + Math.tan(th) * x0;
                    els.push(s('path', { d: `M${plot.X(x0)} ${plot.Y(y0)}L${plot.X(0)} ${plot.Y(h)}L${plot.X(fo + fe)} ${plot.Y(ye)}L${plot.X(8.2)} ${plot.Y(ye + slopeOut * (8.2 - fo - fe))}`, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2, opacity: 0.9 }));
                  }
                  els.push(s('circle', { cx: plot.X(F[0]), cy: plot.Y(F[1]), r: 4, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => { const th = 3.2 * Math.sin(p.t), out = (Math.atan(4 * Math.tan((th * Math.PI) / 180)) * 180) / Math.PI; return `la luz de las estrellas llega a ${fix(th, 2)}° · sale del ocular a ${fix(-out, 2)}° · aproximadamente 4 veces el ángulo (y volteado)`; },
              },
              after: r`Todos los rayos de una estrella se encuentran en un solo punto en el plano focal, y la distancia entre ese punto y el eje depende del ángulo de la estrella. El ocular de enfoque corto envía la luz en un ángulo mucho más pronunciado: aquí $\frac{f_o}{f_e} = 4$ veces más inclinado. Todo lo que muestra el telescopio se extiende por ese mismo factor, que es su **aumento**. (La imagen también está al revés, lo que no importa a los astrónomos).`,
            },
            {
              type: 'numeric',
              title: "Intercambiar oculares",
              prompt: r`Un telescopio tiene un objetivo con una distancia focal de 1.000 mm. Con un ocular de 25 mm, ¿cuál es su aumento?`,
              unit: '×',
              answer: 40,
              wrong: [{ v: 0.025, why: r`Es $f_o / f_e$, no $f_e / f_o$.` }, { v: 25000, why: "Divide las distancias focales, en lugar de multiplicarlas." }],
              explain: r`$M = 1000 / 25 = 40\times$. Al cambiar a un ocular de 10 mm se obtiene $100\times$. Pero la ampliación no lo es todo: pasado cierto punto, la imagen se vuelve más grande y borrosa.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué espejos?",
              prompt: r`Todos los telescopios de investigación más grandes utilizan espejos en lugar de lentes. ¿Por qué?`,
              choices: [
                { t: "Las lentes grandes se hunden por su propio peso, absorben la luz y dividen los colores; un espejo se puede sostener desde atrás y refleja todos los colores por igual", ok: true },
                { t: "Los espejos magnifican más", why: "La ampliación depende de las distancias focales, no de la lente versus el espejo." },
                { t: "Las lentes no pueden ser más grandes que unos pocos centímetros.", why: "La lente más grande del telescopio mide aproximadamente 1 m de diámetro (Yerkes, 1897); más allá de eso, la flacidez y la absorción hacen que las lentes no sean prácticas." },
              ],
              explain: r`Las lentes deben sujetarse por sus bordes y la luz debe atravesar el cristal, lo que desvía los diferentes colores en diferentes cantidades (aberración cromática). Los espejos evitan ambos problemas, razón por la cual Newton construyó un telescopio reflector en 1668.`,
            },
            {
              type: 'numeric',
              title: "Demasiado aumento",
              prompt: r`Una regla común dice que el mayor aumento útil de un telescopio es aproximadamente 2 veces por milímetro de apertura. Para un telescopio de 100 mm, ¿cuál es el aumento más útil?`,
              unit: '×',
              answer: 200,
              wrong: [{ v: 50, why: "Multiplica por 2, no dividas." }],
              explain: r`Alrededor de 200×. Más allá de eso, el desenfoque de difracción también se magnifica y la imagen parece más grande y más espesa ("aumento vacío"). Tenga cuidado con los telescopios de juguete que se anuncian a 600×.`,
            },
            {
              type: 'interactive',
              title: "Coincidiendo con tu alumno",
              body: r`Un telescopio con un objetivo de 100 mm y una distancia focal de 1.000 mm comprime el haz entrante con el aumento $M = f_o/f_e$. El haz estrecho que sale del ocular es la **pupila de salida**. Elige el ocular que lo haga de **7 mm**, el ancho de una pupila adaptada a la oscuridad.`,
              widget: {
                kind: 'graph', xmin: -120, xmax: 1200, ymin: -70, ymax: 70, grid: false, axes: false, maxWidth: 640, height: 240,
                params: { fe: { min: 4, max: 80, step: 1, value: 25, label: "longitud focal del ocular", color: 'violet', format: (v) => `${v} mm` } },
                extra: ({ plot, p, s }) => { const xe = 1000 + p.fe, h = (50 * p.fe) / 1000, out = []; const lens = (x, hh, c) => s('ellipse', { cx: plot.X(x), cy: plot.Y(0), rx: 5, ry: plot.Y(0) - plot.Y(hh), class: `fl-${c}-soft`, stroke: `var(--${c})`, 'stroke-width': 2 }); for (const y0 of [50, 25, -25, -50]) { const ye = (-y0 * p.fe) / 1000; out.push(s('path', { d: `M${plot.X(-120)} ${plot.Y(y0)} L${plot.X(0)} ${plot.Y(y0)} L${plot.X(xe)} ${plot.Y(ye)} L${plot.X(1200)} ${plot.Y(ye)}`, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 1.6 })); } out.push(lens(0, 55, 'blue'), lens(xe, Math.max(8, h + 6), 'violet'), s('line', { x1: plot.X(-120), x2: plot.X(1200), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-dasharray': '4 6' })); return out; },
                readout: (p) => `aumento **×${(1000 / p.fe).toFixed(1)}** · pupila de salida **${(p.fe / 10).toFixed(1)} mm**`,
                goal: (p) => p.fe === 70,
                hint: "La pupila de salida es la apertura dividida por el aumento: 100/M = 7.",
                solution: { fe: 70 },
              },
              explain: r`Un ocular de 70 mm proporciona $M \approx 14$ y una pupila de salida de 7 mm: cada partícula de luz recogida por el objetivo cabe en el ojo, la visión más brillante posible de nebulosas débiles. Un aumento mayor reduce la pupila de salida, por lo que los objetos extendidos se ven más oscuros.`,
            },
            {
              type: 'numeric',
              title: "Cubos ligeros",
              prompt: r`El poder de captación de luz de un telescopio crece con el área de su espejo principal, es decir, con el diámetro al cuadrado. ¿Cuántas veces más luz recoge un espejo de 8 m que una pupila humana adaptada a la oscuridad de 7 mm de diámetro? (Cien mil más cercano.)`,
              unit: '×',
              answer: (8000 / 7) ** 2,
              relTol: 0.05,
              wrong: [{ v: 1143, tol: 10, why: "Esa es la proporción de diámetros. La acumulación de luz va según el área: cuadrarla." }, { v: 1.3, tol: 0.1, why: "Primero convierta 8 m a 8000 mm." }],
              explain: r`$\left(\dfrac{8000}{7}\right)^2 \approx 1.3$ millones. Ésa es la función principal de un gran telescopio: es un cubo de luz gigante que nos permite ver objetos millones de veces más débiles que lo que puede ver el ojo desnudo.`,
            },
          ],
          recap: [
            r`Ampliación del telescopio $M = f_o / f_e$.`,
            r`Acumulación de luz $\propto D^2$.`,
            "Los grandes telescopios son más importantes para captar luz, no para ampliar.",
          ],
        },
      ],
    },
    {
      title: "Los límites de la nitidez",
      summary: "Difracción, microscopios e interferómetros.",
      lessons: [
        {
          id: 'resolution',
          title: "El límite de difracción",
          summary: "Por qué lo más grande es lo más nítido",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Cada lente se desdibuja",
              body: r`La luz que pasa a través de una abertura se propaga por **difracción**. Incluso una lente perfecta convierte un punto de luz (como una estrella distante) en un pequeño punto borroso. Dos estrellas sólo pueden diferenciarse si su separación angular es al menos de aproximadamente
$$\theta_{\min} \approx 1.22\,\frac{\lambda}{D}$$
el **criterio de Rayleigh**, donde $\lambda$ es la longitud de onda y $D$ el diámetro de apertura. Aperturas más grandes y longitudes de onda más cortas dan imágenes más nítidas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dos estrellas",
              body: r`Cada estrella forma una mancha borrosa (curvas azules). El telescopio ve su suma (curva oscura). Cambia la separación de las estrellas, medida en unidades del límite de difracción. (Esta imagen simplificada utiliza una abertura en forma de hendidura, donde el límite es $\lambda/D$. Para un espejo redondo, es $1.22\lambda/D$).`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 3, ymin: 0, ymax: 1.6, grid: false, axes: false, height: 260,
                params: { d: { min: 0.2, max: 2, step: 0.05, value: 1.5, label: "separación", color: 'violet', format: (v) => `${v.toFixed(2)} × límite` } },
                curves: [
                  { f: (x, p) => sinc2(x + p.d / 2), color: 'blue', dash: true },
                  { f: (x, p) => sinc2(x - p.d / 2), color: 'blue', dash: true },
                  { f: (x, p) => sinc2(x + p.d / 2) + sinc2(x - p.d / 2), color: 'ink', width: 4 },
                ],
                readout: (p) => (p.d >= 1 ? r`**Resuelto**: hay una depresión entre los dos picos, por lo que puedes ver dos estrellas.` : p.d >= 0.9 ? "Apenas: sólo queda una ligera caída." : r`**Sin resolver**: los dos blobs se fusionan en uno.`),
              },
              after: r`Cuando las estrellas están más cerca que el límite, sus puntos borrosos se fusionan en una sola mancha y ninguna cantidad de aumento puede separarlas. Ampliar un desenfoque sólo produce un desenfoque mayor.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Tamaño del espejo para 0,1″",
              prompt: r`Encuentra el diámetro del espejo **más pequeño** (hasta 1 cm) que resuelva 0,1 segundos de arco en luz verde (550 nm).`,
              widget: {
                kind: 'graph', xmin: 0.2, xmax: 4, ymin: 0, ymax: 0.6, grid: 0.5, gridY: 0.1, height: 260, axes: { xlabel: "diámetro del espejo (m)", ylabel: "límite de difracción (″)", xAt: 0.2 },
                params: { D: { min: 0.3, max: 4, step: 0.01, value: 0.8, slider: false } },
                curves: [{ f: (x) => diffLimit(x), color: 'violet', width: 3 }, { f: () => 0.1, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.D, y: (p) => Math.min(0.6, diffLimit(p.D)), drag: { x: 'D' }, color: 'teal' }],
                readout: (p) => r`$D = ${p.D.toFixed(2)}$ m: límite $${diffLimit(p.D).toFixed(4)}''$`,
                goal: (p) => diffLimit(p.D) <= 0.1 && diffLimit(p.D - 0.01) > 0.1,
                hint: r`$D = \frac{1.22\lambda}{\theta}$ con $\theta$ en radianes.`,
                solution: { D: 1.39 },
              },
              explain: r`$D = \frac{1.22 \times 550 \times 10^{-9}}{0.1 / 206{,}265} \approx 1.39$m. Duplicar el espejo reduce a la mitad el ángulo más pequeño que se puede resolver.`,
            },
            {
              type: 'numeric',
              title: "Tu propio ojo",
              prompt: r`Su pupila mide unos 5 mm de ancho a la luz del día. Usando $\theta = 1.22\,\lambda/D$ con $\lambda = 550$ nm, ¿cuál es el detalle más fino que su ojo podría resolver, en segundos de arco? (segundo de arco más cercano).`,
              unit: '″',
              answer: 1.22 * 550e-9 / 5e-3 * 206265,
              tol: 1,
              wrong: [{ v: 1.34e-4, relTol: 0.05, why: r`Eso está en radianes. Convertir a segundos de arco.` }],
              explain: r`$1.22 \times \frac{550 \times 10^{-9}}{5 \times 10^{-3}} \approx 1.3 \times 10^{-4}$ rad $\approx 28''$. En la práctica, el espacio entre las células de la retina limita a las personas con visión aguda a aproximadamente 60 pulgadas (un minuto de arco), razón por la cual la tabla optométrica estándar está diseñada en torno a este espacio.`,
            },
            {
              type: 'numeric',
              title: "Un gigante de 8 metros",
              prompt: r`¿Cuál es el límite de difracción $1.22\frac{\lambda}{D}$ de un telescopio de 8 m a 500 nm, en segundos de arco? (3 decimales).`,
              unit: '″',
              answer: 1.22 * 5e-7 / 8 * 206265,
              tol: 0.001,
              explain: r`Aproximadamente 0,016 ″, lo suficientemente nítido como para ver los faros de un automóvil (a 1,5 m de distancia) como dos luces a unos 20.000 km. En la práctica, la atmósfera lo difumina hasta aproximadamente 0,5 pulgadas, a menos que la óptica adaptativa lo corrija.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La nitidez del Hubble",
              prompt: r`El telescopio espacial Hubble tiene un espejo de 2,4 m. ¿Cuál es su límite de difracción para la luz verde ($\lambda = 550$ nm), en segundos de arco? (2 decimales.)`,
              unit: '″',
              answer: diffLimit(2.4),
              tol: 0.004,
              wrong: [{ v: 2.8e-7, tol: 1e-8, why: "Eso está en radianes. Convertir a segundos de arco (× 206,265)." }, { v: 0.05, tol: 0.003, why: r`No olvides el factor de 1,22.` }],
              explain: r`$\theta = 1.22 \times \dfrac{550 \times 10^{-9}}{2.4} \approx 2.8 \times 10^{-7}$ rad $\approx 0.058''$. Esto es lo suficientemente nítido como para distinguir los faros de dos automóviles (a 1,5 m de distancia) a unos 5.000 km de distancia. El ojo humano sólo alcanza alrededor de 1 minuto de arco (60″).`,
            },
          ],
          recap: [
            r`Límite de difracción $\theta_{\min} \approx 1.22\lambda/D$.`,
            "Por debajo de esta separación, una ampliación adicional no puede revelar más detalles.",
            "Aperturas más grandes y longitudes de onda más cortas dan imágenes más nítidas.",
          ],
        },
        {
          id: 'microscopes',
          title: "Microscopios",
          summary: "Ver lo muy pequeño",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "El límite de Abbe",
              body: r`Un microscopio enfrenta el mismo límite de difracción. En 1873, Ernst Abbe demostró que un microscopio óptico común no puede resolver detalles mucho más pequeños que aproximadamente **la mitad de la longitud de onda** de la luz que utiliza: alrededor de **200 nm** para la luz visible.

Las bacterias (aproximadamente 1.000 nm) son fáciles de ver. Los virus (alrededor de 20 a 300 nm) son en su mayoría demasiado pequeños para resolverse, y los átomos (alrededor de 0,1 nm) están miles de veces fuera de su alcance.`,
            },
            {
              type: 'mcq',
              title: "Microscopios electrónicos",
              prompt: r`Los microscopios electrónicos pueden obtener imágenes de átomos individuales. ¿Por qué pueden superar el límite del microscopio óptico?`,
              choices: [
                { t: "Los electrones rápidos se comportan como ondas con longitudes de onda mucho más cortas que la luz visible", ok: true },
                { t: "Los electrones son más pequeños que los fotones.", why: "Lo que importa para la resolución es la longitud de onda, no el tamaño de las partículas." },
                { t: "Usan más aumento", why: "La ampliación por sí sola no puede vencer a la difracción. Una longitud de onda más corta puede hacerlo." },
              ],
              explain: r`Según la mecánica cuántica, las partículas tienen una **longitud de onda**: $\lambda = h/p$. Los electrones acelerados a través de decenas de miles de voltios tienen longitudes de onda de sólo unos pocos **picómetros**, unas 100.000 veces más cortas que la luz visible. Por eso los microscopios electrónicos pueden resolver átomos individuales.`,
            },
            {
              type: 'numeric',
              title: "Inmersión en aceite",
              prompt: r`La mejor resolución de un microscopio es $d = \frac{\lambda}{2\,\text{NA}}$, donde la apertura numérica NA es de aproximadamente 1,4 para las mejores lentes de inmersión en aceite. Para luz de 550 nm, ¿qué es $d$? (Nm. más cercano)`,
              unit: 'nm',
              answer: Math.round(550 / 2.8),
              tol: 1,
              wrong: [{ v: 275, why: "Dividir por 2 × NA = 2,8, no solo 2." }],
              explain: r`$\frac{550}{2.8} \approx 196$ nm. El aceite entre la lente y la diapositiva tiene un índice de refracción más alto que el aire, lo que permite que la lente recoja luz en un ángulo más amplio. Ese es el límite práctico de la microscopía óptica convencional.`,
            },
            {
              type: 'mcq',
              title: "Rompiendo el límite",
              prompt: r`El Premio Nobel de Química de 2014 fue para Eric Betzig, Stefan Hell y William Moerner por su microscopía óptica de "superresolución", que resuelve detalles muy por debajo de 200 nm. ¿Cómo es eso posible?`,
              choices: [
                { t: "Encienden y apagan moléculas fluorescentes para que las moléculas cercanas nunca brillen al mismo tiempo y luego ubican cada una con precisión.", ok: true },
                { t: "Encontraron una falla en la teoría de la difracción.", why: "La difracción todavía se aplica. El truco consiste en evitar que las moléculas vecinas se desdibujen." },
                { t: "Usan luz mucho más brillante.", why: "El brillo no cambia el desenfoque de la difracción. Controlar qué moléculas brillan sí lo hace." },
              ],
              explain: r`Una sola molécula brillante crea un punto borroso, pero el **centro** de ese punto se puede encontrar con mucha precisión. Si en cualquier momento sólo brillan unas pocas moléculas bien separadas, se puede identificar cada una de ellas. Repita miles de veces y combine las posiciones en una imagen nítida, revelando estructuras dentro de las células vivas con una resolución de aproximadamente 20 nm.`,
            },
            {
              type: 'interactive',
              title: "¿Dos puntos o uno?",
              body: r`Dos objetos diminutos separados por 250 nm se desdibujan cada uno en un punto de aproximadamente $d = \frac{\lambda}{2\,\mathrm{NA}}$ de ancho. Ajusta la longitud de onda de la luz y la apertura numérica del objetivo hasta que los dos se muestren como picos **separados** ($d \le 250$ nm).`,
              widget: {
                kind: 'graph', xmin: -600, xmax: 600, ymin: 0, ymax: 2.2, grid: false, height: 260, axes: { xlabel: "posición (nm)", ylabel: "brillo", xticks: 200, yticks: 0.5, xAt: -600 },
                params: { lam: { min: 400, max: 700, step: 10, value: 600, label: "longitud de onda", color: 'teal', format: (v) => `${v} nm` }, na: { min: 0.1, max: 1.4, step: 0.05, value: 0.8, label: "apertura numérica", color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x, p) => { const d = p.lam / (2 * p.na), g = (u) => (Math.abs(u) < 1e-9 ? 1 : (Math.sin(Math.PI * u) / (Math.PI * u)) ** 2); return g((x - 125) / d) + g((x + 125) / d); }, color: 'violet', width: 3, n: 400 }],
                extra: ({ plot, s }) => [-125, 125].map((x) => s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(0), y2: plot.Y(2.1), stroke: 'var(--coral)', 'stroke-dasharray': '4 4' })),
                readout: (p) => { const d = p.lam / (2 * p.na); return `tamaño del punto d = **${d.toFixed(0)} nm** · ${d <= 250 ? "dos picos separados ✓" : "fusionado en una mancha"}${p.na > 1 ? " · NA superior a 1 necesita inmersión en aceite" : ''}`; },
                goal: (p) => p.lam / (2 * p.na) <= 250.001,
                hint: "La luz corta (azul) ayuda, pero también necesitarás una apertura numérica superior a 1.",
                solution: { lam: 450, na: 1.2 },
              },
              explain: r`Incluso con luz violeta a 400 nm necesitas $\mathrm{NA} \ge 0.8$, y con luz verde ($550$ nm) necesitas $\mathrm{NA} \ge 1.1$: sólo una lente de inmersión en aceite puede hacer eso. Ése es el límite de Abbe: los microscopios ópticos ordinarios no pueden separar detalles mucho más finos que unos 200 nm.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El número del Abbe.",
              prompt: r`Ernst Abbe demostró que un microscopio no puede resolver detalles más pequeños que aproximadamente $\frac{\lambda}{2\,\text{NA}}$, donde NA es la apertura numérica de la lente. Para luz verde (500 nm) y la mejor lente de inmersión en aceite (NA = 1,4), ¿cuál es el límite en nm?`,
              unit: 'nm',
              answer: 500 / (2 * 1.4),
              tol: 2,
              wrong: [{ v: 357, tol: 2, why: r`Divide por $2 \times 1.4 = 2.8$, no por 1,4.` }],
              explain: r`$\frac{500}{2.8} \approx 180$ nm: suficiente para ver bacterias (unos 1.000 nm) pero no virus (unos 100 nm) ni proteínas. Por eso los biólogos recurrieron a los microscopios electrónicos y por eso la microscopía óptica de súper resolución ganó el Premio Nobel de Química en 2014.`,
            },
          ],
          recap: [
            "Los microscopios ópticos no pueden resolver detalles menores que unos 200 nm (Abbe).",
            "Los microscopios electrónicos utilizan pequeñas longitudes de onda de electrones para ver los átomos.",
            "La microscopía de superresolución supera los límites con fluorescencia conmutable.",
          ],
        },
        {
          id: 'interferometry',
          title: "Un telescopio del tamaño de la Tierra",
          summary: "Interferometría",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Vinculando platos",
              body: r`Un solo telescopio no puede tener miles de kilómetros de ancho. Pero varios telescopios muy alejados entre sí, que registran la misma señal con relojes extremadamente precisos, pueden combinarse en un telescopio "virtual". Esto es **interferometría**: su nitidez depende de la **distancia entre** los platos (la línea de base), no de su tamaño individual.`,
            },
            {
              type: 'numeric',
              title: "El telescopio del horizonte de eventos",
              prompt: r`El Event Horizon Telescope conectó antenas parabólicas a través de la Tierra, con líneas de base de hasta aproximadamente 10.000 km, observando a una longitud de onda de 1,3 mm. Usando $\theta \approx \lambda / D$, ¿qué resolución da, en microsegundos de arco (μas)? (1 radian ≈ $2.06 \times 10^{11}$ µas.)`,
              unit: 'µas',
              answer: (1.3e-3 / 1e7) * 2.06e11,
              tol: 1,
              wrong: [{ v: 1.3e-10, tol: 1e-11, why: "Eso está en radianes. Convertir a microarcosegundos." }, { v: 26800, tol: 300, why: "Comprueba las unidades: 10.000 km es 10⁷ my 1,3 mm es 1,3 × 10⁻³ m." }],
              explain: r`$\theta \approx \dfrac{1.3 \times 10^{-3}}{10^{7}} = 1.3 \times 10^{-10}$ rad $\approx 27$ µas. Es lo suficientemente nítido como para leer un periódico en Nueva York desde un café en París, y suficiente para ver la sombra del agujero negro M87*, de aproximadamente 40 µas de diámetro, fotografiado en 2019.`,
            },
            {
              type: 'mcq',
              title: "Llenando el plato",
              prompt: r`Un interferómetro con unas pocas antenas toma muestras de sólo unas pocas "piezas" de una antena virtual gigante. ¿Cómo pueden los astrónomos completar más información?`,
              choices: [
                { t: "Dejaron que la rotación de la Tierra arrastrara las antenas durante horas, por lo que cada par traza muchas líneas de base diferentes.", ok: true },
                { t: "Mueven los platos sobre rieles toda la noche.", why: "Algunos conjuntos se pueden reorganizar entre observaciones, pero la rotación de la Tierra hace el trabajo pesado." },
                { t: "No es así: unas pocas líneas de base dan una imagen completa", why: "Más líneas de base brindan más información y una imagen más confiable." },
              ],
              explain: r`Esta técnica, **síntesis de apertura**, le valió a Martin Ryle y Antony Hewish el Premio Nobel de 1974. Conjuntos como ALMA en Chile tienen 66 platos, lo que proporciona más de 2000 pares de líneas de base a la vez.`,
            },
            {
              type: 'numeric',
              title: "Una línea de base de 10 km",
              prompt: r`Dos antenas parabólicas separadas por 10 km, que observan a una longitud de onda de 1 cm, actúan como una sola antena parabólica de 10 km de diámetro. Usando $\theta \approx \lambda/B$, ¿qué resolución alcanzan, en segundos de arco? (2 decimales.)`,
              unit: '″',
              answer: 1e-2 / 1e4 * 206265,
              tol: 0.01,
              wrong: [{ v: 1e-6, tol: 1e-7, why: r`Eso está en radianes.` }],
              explain: r`$\frac{0.01}{10{,}000} = 10^{-6}$ rad $\approx 0.21''$, tan nítido como el Telescopio Espacial Hubble, a partir de ondas de radio cien mil veces más largas que la luz visible. Combinar platos de distintos continentes funciona aún mejor.`,
            },
            {
              type: 'interactive',
              title: "Un plato del tamaño de la Tierra",
              body: r`La sombra del agujero negro en M87 tiene aproximadamente **42 microsegundos de arco** de ancho. Observando en $\lambda = 1.3$ mm, una serie de platos resuelve $\theta \approx \lambda / B$, donde $B$ es la línea de base más larga. Extiende los platos hasta que se resuelva la sombra.`,
              widget: {
                kind: 'graph', equal: true, xmin: -7500, xmax: 7500, ymin: -7500, ymax: 7500, grid: false, axes: false, maxWidth: 340,
                params: { B: { min: 100, max: 12700, step: 50, value: 2000, label: "línea de base", color: 'blue', format: (v) => `${v.toLocaleString('es-ES')} km` } },
                extra: ({ plot, p, s }) => { const R = 6371, a = Math.asin(Math.min(1, p.B / (2 * R))), out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(R) - plot.X(0), class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 })]; const P = [[-R * Math.sin(a), R * Math.cos(a)], [R * Math.sin(a), R * Math.cos(a)]]; out.push(s('line', { x1: plot.X(P[0][0]), y1: plot.Y(P[0][1]), x2: plot.X(P[1][0]), y2: plot.Y(P[1][1]), stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-dasharray': '6 5' })); for (const [x, y] of P) out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 8, class: 'fl-coral' })); return out; },
                readout: (p) => { const th = (1.3e-3 / (p.B * 1000)) * 206265 * 1e6; return `resolución **${th.toFixed(0)} µas** · sombra 42 µas · ${th <= 42 ? "resuelto ✓" : "demasiado borroso"}`; },
                goal: (p) => (1.3e-3 / (p.B * 1000)) * 206265e6 <= 42,
                hint: "B = λ/θ, con θ = 42 µas = 42 × 10⁻⁶ / 206,265 radianes.",
                solution: { B: 6400 },
              },
              explain: r`Necesitas $B \ge \frac{1.3 \times 10^{-3}}{2.04 \times 10^{-10}} \approx 6{,}400$ km, la mitad del diámetro de la Tierra. Es por eso que el Telescopio del Horizonte de Sucesos tuvo que vincular antenas parabólicas en varios continentes, y por qué su primera imagen (2019) tomó líneas de base que abarcan toda la Tierra y años de procesamiento de datos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Más allá de la Tierra",
              prompt: r`Para resolver 10 µas a una longitud de onda de 1,3 mm, ¿qué línea de base se necesita, en miles de kilómetros? ($D = \lambda/\theta$; $10\ \mu\text{as} \approx 4.85 \times 10^{-11}$ rad; mil más cercano).`,
              unit: "mil kilómetros",
              answer: Math.round(1.3e-3 / 4.85e-11 / 1e6),
              tol: 0.6,
              wrong: [{ v: 12.7, tol: 0.1, why: "Ese es el diámetro de la Tierra; calcular λ/θ." }],
              explain: r`$\frac{1.3 \times 10^{-3}}{4.85 \times 10^{-11}} \approx 27{,}000$ km, más del doble del diámetro de la Tierra. Para obtener imágenes más nítidas de los agujeros negros se necesitarán antenas de radio en el espacio.`,
            },
          ],
          recap: [
            "La interferometría combina telescopios separados en una apertura virtual.",
            "La resolución depende de la línea base entre platos.",
            "El Telescopio Event Horizon, del tamaño de la Tierra, tomó imágenes de la sombra de un agujero negro.",
          ],
        },
      ],
    },
    {
      title: "Óptica del mundo real",
      summary: "La atmósfera y las cámaras.",
      lessons: [
        {
          id: 'seeing',
          title: "A través de la atmósfera",
          summary: "Estrellas parpadeantes y óptica adaptativa",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "¿Por qué las estrellas brillan?",
              body: r`La luz de las estrellas atraviesa decenas de kilómetros de aire turbulento con parches de temperatura e índice de refracción ligeramente diferentes. Estas manchas desvían la luz al azar, muchas veces por segundo, haciendo que las estrellas **parpadeen** y emborronen las imágenes del telescopio. Los astrónomos llaman a esta visión borrosa **ver**; en buenos sitios es entre 0,5 y 1 segundo de arco.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Donde lo más grande deja de ayudar",
              prompt: r`Sin corrección, la nitidez de un telescopio es **peor** de su límite de difracción y de la visión de 1″. Encuentra el diámetro del espejo más allá del cual la imagen **no se vuelve más nítida**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.5, ymin: 0, ymax: 3, grid: 0.05, gridY: 0.5, height: 260, axes: { xlabel: "diámetro del espejo (m)", ylabel: "imagen borrosa (″)" },
                params: { D: { min: 0.03, max: 0.5, step: 0.01, value: 0.06, slider: false } },
                curves: [{ f: (x) => (x > 0.02 ? diffLimit(x) : NaN), color: 'violet', width: 2, dash: true }, { f: () => 1, color: 'coral', dash: true, width: 2 }, { f: (x) => (x > 0.02 ? Math.max(diffLimit(x), 1) : NaN), color: 'ink', width: 3.5 }],
                points: [{ x: (p) => p.D, y: (p) => Math.min(3, Math.max(diffLimit(p.D), 1)), drag: { x: 'D' }, color: 'teal' }],
                readout: (p) => r`$D = ${p.D.toFixed(2)}$ m: difracción $${diffLimit(p.D).toFixed(2)}''$, viendo $1''$; imagen borrosa $${Math.max(diffLimit(p.D), 1).toFixed(2)}''$`,
                goal: (p) => diffLimit(p.D) <= 1 && diffLimit(p.D - 0.01) > 1,
                hint: "Encuentra dónde la curva de difracción violeta cae por debajo de la línea de visión de 1 ″.",
                solution: { D: 0.14 },
              },
              explain: r`Aproximadamente **14 cm**. Más allá de eso, la atmósfera, no el espejo, limita la nitidez: un telescopio de 10 m sin corrección no ve detalles más finos que uno de 14 cm (aunque todavía capta 5.000 veces más luz).`,
            },
            {
              type: 'mcq',
              title: "Óptica adaptativa",
              prompt: r`¿Cómo logran los grandes telescopios modernos superar el límite de visión desde la Tierra?`,
              choices: [
                { t: "Un espejo deformable se reforma cientos de veces por segundo para anular la distorsión medida en una estrella guía", ok: true },
                { t: "Toman exposiciones más largas", why: "Las exposiciones más largas promedian el desenfoque pero no lo eliminan." },
                { t: "Usan oculares más fuertes.", why: "Ampliar una imagen borrosa sólo aumenta el desenfoque." },
              ],
              explain: r`**Óptica adaptativa** mide la distorsión del frente de onda utilizando una estrella brillante (o una "estrella guía láser" artificial formada por la excitación de átomos de sodio a 90 km de altura) y la corrige con un espejo accionado por cientos de actuadores. Los mejores sistemas se acercan al límite de difracción.`,
            },
            {
              type: 'mcq',
              title: "Telescopios en el espacio",
              prompt: r`¿Por qué los telescopios de rayos X y la mayoría de los telescopios infrarrojos deben estar en el espacio?`,
              choices: [
                { t: "La atmósfera de la Tierra absorbe rayos X y gran parte de la luz infrarroja, por lo que nunca llega al suelo.", ok: true },
                { t: "El espacio está más cerca de las estrellas.", why: "Unos pocos cientos de kilómetros no suponen ninguna diferencia en distancias de años luz." },
                { t: "Son demasiado grandes para construirlos en la Tierra.", why: "El tamaño no es el problema; la absorción atmosférica es." },
              ],
              explain: r`La atmósfera es transparente sólo en unas pocas "ventanas": luz visible y radio, además de estrechas bandas de infrarrojos. Eso es una suerte para la vida (los rayos X son dañinos), pero malo para los astrónomos, que lanzaron telescopios como Chandra (rayos X) y Webb (infrarrojos).`,
            },
            {
              type: 'mcq',
              title: "¿Por qué cimas de montañas?",
              prompt: r`Los principales observatorios se encuentran en montañas altas y secas, como Mauna Kea y el desierto de Atacama. ¿Por qué?`,
              choices: [
                { t: r`Están por encima de gran parte del aire turbulento y húmedo, lo que proporciona imágenes más estables y mejores vistas infrarrojas.`, ok: true },
                { t: r`Estar más cerca de las estrellas.`, why: r`Unos pocos kilómetros no influyen en la distancia a las estrellas.` },
                { t: r`Por la tierra más barata`, why: r`Son caros y remotos; la firmeza y sequedad del aire lo valen.` },
              ],
              explain: r`La mayor parte de la turbulencia y el vapor de agua se encuentran en los pocos kilómetros más bajos de la atmósfera. Por encima de ellos, la visión suele ser inferior a 0,5 pulgadas y la luz infrarroja que absorbería el vapor de agua pasa a través de ellos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Los planetas no parpadean",
              prompt: r`Los planetas brillan mucho menos que las estrellas porque parecen discos diminutos en lugar de puntos. Júpiter puede aparecer con 45″ de ancho, mientras que una zona de visión típica se distorsiona aproximadamente 1″. ¿Aproximadamente cuántos parches del tamaño de una visión caben en el disco de Júpiter?`,
              answer: 45,
              wrong: [{ v: 1, why: "Divide el ancho de Júpiter por el tamaño del parche." }],
              explain: r`Aproximadamente 45 de ancho (más de 1.500 de área), cada uno de ellos parpadea de forma independiente, por lo que sus parpadeos se promedian y el planeta brilla de manera constante. Una forma práctica de distinguir a simple vista los planetas de las estrellas.`,
            },
          ],
          recap: [
            "El aire turbulento desenfoca las imágenes aproximadamente 1 pulgada (ver) y hace que las estrellas centelleen.",
            "Sin corrección, los espejos de más de 14 cm aproximadamente tienen una visión limitada.",
            "La óptica adaptativa y los telescopios espaciales superan la atmósfera.",
          ],
        },
        {
          id: 'cameras',
          title: "Cámaras y números f",
          summary: "Apertura, exposición y poros.",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "El número f",
              body: r`El **número f** de la lente de una cámara es su distancia focal dividida por su diámetro de apertura: $N = \frac{f}{D}$. Una lente de 50 mm a f/2 tiene una apertura de 25 mm.

El brillo de la imagen depende de $\frac{D^2}{f^2} = \frac{1}{N^2}$, por lo que los objetivos con el mismo número f dan imágenes igualmente brillantes, sea cual sea su tamaño. Cada "parada" (f/2 → f/2.8 → f/4…) multiplica $N$ por $\sqrt2$ y reduce a la mitad la luz.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cuarto de la luz",
              prompt: r`A partir de f/2, elija el número f que deje entrar exactamente **un cuarto** de tanta luz.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 16, ymin: 0, ymax: 1.1, grid: 1, gridY: 0.25, height: 250, axes: { xlabel: 'f-number N', ylabel: "luz (relativa a f/2)", xAt: 1 },
                params: { N: { min: 1, max: 16, step: 0.1, value: 2.8, slider: false } },
                curves: [{ f: (x) => Math.min(1.1, 4 / (x * x)), color: 'amber', width: 3 }, { f: () => 0.25, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.N, y: (p) => Math.min(1.1, 4 / (p.N * p.N)), drag: { x: 'N' }, color: 'violet' }],
                readout: (p) => r`f/${p.N.toFixed(1)}: ligero $\left(\frac{2}{${p.N.toFixed(1)}}\right)^2 = ${(4 / (p.N * p.N)).toFixed(3)}$`,
                goal: (p) => Math.abs(4 / (p.N * p.N) - 0.25) < 0.003,
                hint: "La luz va como 1/N²: para cuartearla, doble N.",
                solution: { N: 4 },
              },
              explain: r`f/4: duplicar el número f divide a la mitad el diámetro de la apertura y cuarta su área. Son dos paradas (f/2 → f/2.8 → f/4), por lo que necesitarías un tiempo de obturación cuatro veces mayor para la misma exposición.`,
            },
            {
              type: 'mcq',
              title: "Profundidad de campo",
              prompt: r`Un fotógrafo quiere un retrato con un rostro nítido y un fondo borroso. ¿Deberían usar f/1.8 o f/16?`,
              choices: [
                { t: "f/1.8: una apertura amplia proporciona una profundidad de campo reducida", ok: true },
                { t: "f/16: una pequeña apertura difumina el fondo", why: "Las aperturas pequeñas aumentan la profundidad de campo, manteniendo más enfocado." },
                { t: "No hace ninguna diferencia", why: "La apertura controla en gran medida la nitidez de la escena." },
              ],
              explain: r`Con una apertura amplia, la luz procedente de puntos desenfocados llega desde un amplio cono de ángulos y se extiende en grandes círculos borrosos. Los fotógrafos de paisajes bajan la velocidad a f/11 o f/16 para mantener nítido todo, desde el primer plano hasta las montañas.`,
            },
            {
              type: 'numeric',
              title: "El mejor estenopeico",
              prompt: r`Una cámara estenopeica no tiene lente. Un agujero demasiado grande da una imagen borrosa; demasiado pequeño y la difracción lo difumina. El diámetro de orificio más agudo es aproximadamente $1.9\sqrt{f\lambda}$. Para una caja de 10 cm de profundidad y 550 nm de luz, ¿cuánto es eso en mm? (2 decimales.)`,
              unit: 'mm',
              answer: 1.9 * Math.sqrt(0.1 * 550e-9) * 1000,
              tol: 0.01,
              wrong: [{ v: 1.9 * Math.sqrt(0.1 * 550e-9), tol: 0.0001, why: "Eso está en metros; convertir a milímetros." }],
              explain: r`$1.9\sqrt{0.1 \times 550 \times 10^{-9}} \approx 0.45$ mm: aproximadamente el tamaño del agujero de una aguja. Su número f es $\frac{100}{0.45} \approx f/220$, por lo que las exposiciones tardan segundos o minutos.`,
            },
            {
              type: 'numeric',
              title: "Leer un número f",
              prompt: r`Una lente de 50 mm tiene una apertura de 25 mm de ancho. ¿Cuál es su número f?`,
              answer: 2,
              explain: r`$\frac{50}{25} = 2$: una lente f/2. Cada "stop" que sube en la escala (f/2.8, f/4,…) reduce la luz a la mitad, porque el área de apertura se reduce a la mitad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cámaras de teléfono",
              prompt: r`La lente de la cámara de un teléfono tiene una distancia focal de aproximadamente 6 mm y una apertura de f/1,8. ¿Por qué no puede desenfocar los fondos tanto como una cámara grande con f/1,8?`,
              choices: [
                { t: "Su apertura real tiene sólo unos 3 mm de ancho, por lo que los círculos borrosos son pequeños; el número f establece el brillo, no el desenfoque", ok: true },
                { t: "Las lentes de los teléfonos están hechas de plástico.", why: "El material no es el problema; El tamaño de apertura física es." },
                { t: "Los teléfonos no pueden enfocar", why: "Se enfocan bien; sus pequeñas aperturas mantienen casi todo enfocado." },
              ],
              explain: r`El mismo número f significa el mismo brillo, pero el desenfoque del fondo depende del diámetro de apertura física: 6 mm ÷ 1,8 ≈ 3,3 mm, frente a 28 mm para una lente de 50 mm a f/1,8. Es por eso que los teléfonos falsos en "modo retrato" se desdibujan con el software.`,
            },
          ],
          recap: [
            r`número f $N = f/D$; brillo $\propto 1/N^2$; cada parada reduce la luz a la mitad.`,
            "Las aperturas amplias proporcionan poca profundidad de campo; las aperturas pequeñas se mantienen más nítidas.",
            r`El mejor agujero tiene aproximadamente $1.9\sqrt{f\lambda}$ de ancho.`,
          ],
        },
      ],
    },
  ],
};
