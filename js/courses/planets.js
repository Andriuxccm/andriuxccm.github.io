const r = String.raw;
const AJ = 5.2; // Jupiter's orbit, AU
const ratio = (a) => (AJ / a) ** 1.5; // Jupiter's period ÷ asteroid's period

const KB = 1.38e-23, AMU = 1.66e-27;
const vrms = (T, m) => Math.sqrt((3 * KB * T) / (m * AMU)) / 1000; // km/s, m in atomic mass units
// impact energy (megatons) of a stony asteroid (3000 kg/m³) of diameter d metres at 20 km/s
const impactMt = (d) => (0.5 * 3000 * (Math.PI / 6) * d ** 3 * 2e4 ** 2) / 4.184e15;
// net acceleration (mm/s²) along the Sun–Earth line, r million km beyond Earth, in the co-rotating frame
const GM_S = 1.327e20, GM_E = 3.986e14, AU = 1.496e11, W2 = (GM_S + GM_E) / AU ** 3;
const l2Accel = (r) => { const d = r * 1e9; return 1000 * (-GM_S / (AU + d) ** 2 - GM_E / d ** 2 + W2 * (AU + d)); };

export default {
  id: 'planets',
  subject: 'physics',
  title: "Planetas y lunas",
  level: "Intermedio",
  cover: 'planets',
  tagline: "Por qué los objetos grandes son redondos, por qué Saturno tiene anillos, cómo las lunas mantienen su ritmo y qué pueden hacer los asteroides.",
  description: r`El Sistema Solar es un laboratorio de gravedad. Descubra por qué las lunas grandes son esferas pero las pequeñas parecen patatas, por qué los anillos se encuentran cerca de sus planetas, cómo las resonancias orbitales calientan los volcanes de Ío y crean huecos en el cinturón de asteroides, cuánta energía libera el impacto de un asteroide, por qué algunos mundos mantienen su aire y dónde pueden estacionarse las naves espaciales en los puntos de Lagrange.`,
  prereq: "Gravedad y órbitas",
  chapters: [
    {
      title: "Formas y anillos",
      summary: "Gravedad versus fuerza.",
      lessons: [
        {
          id: 'round',
          title: "Por qué los planetas son redondos",
          summary: "La gravedad gana en tamaños grandes",
          icon: 'moon',
          steps: [
            {
              type: 'explain',
              title: "Patatas y esferas.",
              body: r`Los asteroides y las lunas pequeños tienen grumos, como patatas. Los grandes son redondos. La gravedad atrae cada parte de un cuerpo hacia su centro, mientras que la fuerza de la roca o el hielo resiste. La presión que la gravedad crea en el interior de un cuerpo crece rápidamente con el tamaño, por lo que más allá de cierto tamaño supera la fuerza del material y el cuerpo cae en una esfera: **equilibrio hidrostático**.

En el caso de los cuerpos helados, el cambio se produce a unos pocos cientos de kilómetros de diámetro: la luna de Saturno, Mimas (de unos 400 kilómetros) es redonda, mientras que Hiperión (de unos 270 kilómetros) es una esponja maltrecha.`,
            },
            {
              type: 'numeric',
              title: "La presión crece rápidamente",
              prompt: r`Para un cuerpo de densidad uniforme, la presión en su centro es proporcional a $R^2$. Si una luna tiene el doble de radio que otra (mismo material), ¿cuántas veces mayor es su presión central?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 2, why: r`La presión central es $R^2$: $2^2$.` }, { v: 8, why: r`Así crece su masa ($R^3$). La presión va como $R^2$.` }],
              explain: r`$2^2 = 4$. La masa crece como $R^3$, pero se extiende sobre un área más grande y se ubica más lejos del centro; el efecto neto es $R^2$. Entonces, duplicar el tamaño cuadriplica la presión de aplastamiento, razón por la cual existe un umbral de tamaño bastante estricto para la redondez.`,
            },
            {
              type: 'numeric',
              title: "Montañas más altas",
              prompt: r`La montaña más alta posible es aproximadamente inversamente proporcional a la gravedad de la superficie. El Everest tiene unos 8,8 km de altura en la Tierra ($g = 9.8$ m/s²). ¿Aproximadamente qué altura podría tener una montaña en Marte ($g = 3.7$ m/s²)? (Km. más cercano)`,
              unit: 'km',
              answer: Math.round((8.8 * 9.8) / 3.7),
              tol: 1,
              wrong: [{ v: Math.round((8.8 * 3.7) / 9.8), tol: 1, why: "Una gravedad más débil permite montañas más altas: divida por la proporción, no multiplique." }],
              explain: r`$8.8 \times \frac{9.8}{3.7} \approx 23$ km. El Olympus Mons de Marte se eleva unos 22 km sobre su entorno: el volcán más alto del Sistema Solar, tal y como sugiere la escala.`,
            },
            {
              type: 'mcq',
              title: "¿Qué hace un planeta?",
              prompt: r`En 2006, la Unión Astronómica Internacional definió un planeta como un cuerpo que orbita alrededor del Sol, tiene suficiente masa para ser redondo y ha "limpiado el vecindario" alrededor de su órbita. ¿Por qué fracasó Plutón?`,
              choices: [
                { t: "Comparte su zona orbital con muchos otros objetos del Cinturón de Kuiper, por lo que no ha despejado su vecindad.", ok: true },
                { t: "no es redondo", why: "Plutón es redondo: está en equilibrio hidrostático. No cumple el tercer criterio." },
                { t: "No orbita alrededor del sol.", why: "Lo hace cada 248 años. Su problema es la poblada región en la que orbita." },
              ],
              explain: r`Plutón es uno de los muchos cuerpos helados del cinturón de Kuiper, y Eris, descubierta en 2005, tiene casi exactamente el mismo tamaño. Plutón se convirtió en un **planeta enano**: redondo y orbitando alrededor del Sol, pero compartiendo su zona orbital.`,
            },
            {
              type: 'interactive',
              title: "¿Grumosos o redondos?",
              body: r`La roca sólo puede soportar montañas hasta una altura que cae a medida que aumenta la gravedad. Tomando la resistencia y densidad de las rocas de la Tierra, la montaña más alta posible es aproximadamente $9\ \text{km} \times \frac{6371\ \text{km}}{R}$ para un cuerpo de radio $R$. Encuentra el radio donde las montañas pueden alcanzar **10%** del radio: aproximadamente el tamaño donde los cuerpos dejan de tener grumos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.4, ymax: 1.4, grid: false, axes: false, maxWidth: 320,
                params: { R: { min: 100, max: 3000, step: 1, value: 300, label: "radio", color: 'amber', format: (v) => `${v} km` } },
                extra: ({ plot, p, s }) => { const h = Math.min(1, (9 * 6371) / p.R / p.R), d = Array.from({ length: 181 }, (_, i) => { const t = (i / 180) * 2 * Math.PI, r = 1 - 0.5 * h + h * 0.5 * (Math.sin(3 * t + 1) * 0.6 + Math.sin(5 * t + 2) * 0.3 + Math.sin(2 * t) * 0.4); return `${i ? 'L' : 'M'}${plot.X(r * Math.cos(t)).toFixed(1)} ${plot.Y(r * Math.sin(t)).toFixed(1)}`; }).join('') + 'Z'; return [s('path', { d, class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2.5 })]; },
                readout: (p) => { const h = (9 * 6371) / p.R; return `montaña más alta ≈ **${h.toFixed(0)} km** = **${((100 * h) / p.R).toFixed(1)}%** del radio`; },
                goal: (p) => Math.abs((9 * 6371) / p.R / p.R - 0.1) < 0.002,
                hint: "Resuelva 9 × 6371 / R² = 0,1.",
                solution: { R: 757 },
              },
              explain: r`$R = \sqrt{9 \times 6371 / 0.1} \approx 760$ km. Esta estimación aproximada se sitúa en el rango correcto: las lunas heladas se vuelven redondas en un radio de unos 200 km y los cuerpos rocosos en unos 300 km (el hielo es más débil que la roca). Ceres (470 km) es redonda; Vesta (260 km) está llena de baches.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Montañas en Vesta",
              prompt: r`El asteroide Vesta tiene una gravedad superficial de aproximadamente 0,25 m/s². Utilizando la misma escala $\frac{1}{g}$ del Everest (8,8 km a 9,8 m/s²), ¿qué límite de altura sugiere eso para Vesta? (5 km más cercanos)`,
              unit: 'km',
              answer: (8.8 * 9.8) / 0.25,
              tol: 3,
              wrong: [{ v: (8.8 * 0.25) / 9.8, tol: 0.05, why: r`Una gravedad más débil permite montañas **más altas**: multiplicar por $\frac{9.8}{0.25}$.` }],
              explain: r`$8.8 \times \frac{9.8}{0.25} \approx 345$ km: más que el propio radio de Vesta (unos 260 km). La gravedad allí es demasiado débil para triturar la roca y convertirla en una esfera, y es exactamente por eso que Vesta permanece grumosa. Su verdadero pico central, en el gigantesco cráter Rheasilvia, se eleva unos 22 km.`,
            },
          ],
          recap: [
            "Los cuerpos grandes se vuelven redondos porque la gravedad supera la fuerza material.",
            r`La presión central crece a medida que $R^2$, dando un umbral de tamaño bastante agudo.`,
            "Plutón es un planeta enano: redondo, pero no ha despejado su órbita.",
          ],
        },
        {
          id: 'roche',
          title: "Anillos y el límite de Roche",
          summary: "Destrozado por las mareas",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Demasiado cerca para su comodidad",
              body: r`Una luna se mantiene unida por su propia gravedad, mientras que la **fuerza de marea** del planeta la estira, tirando con más fuerza en el lado cercano que en el lejano. La fuerza de marea crece a medida que $\frac{1}{d^3}$, tan cerca del planeta que gana. En 1848, Édouard Roche calculó la distancia crítica para una luna fluida:
$$d \approx 2.44\, R \left(\frac{\rho_{\text{planeta}}}{\rho_{\text{luna}}}\right)^{1/3}$$
donde $R$ es el radio del planeta. Dentro de este **límite de Roche**, una luna fluida no puede mantenerse unida y los escombros sueltos no pueden agruparse formando una luna.`,
            },
            {
              type: 'numeric',
              title: "Los anillos de Saturno",
              prompt: r`Saturno tiene un radio de 58.200 km y una densidad de 0,69 g/cm³. Para las lunas heladas (densidad 0,93 g/cm³), ¿dónde está el límite de Roche? Dáselo en miles de kilómetros (número entero más cercano).`,
              unit: "mil kilómetros",
              answer: (2.44 * 58200 * Math.cbrt(0.69 / 0.93)) / 1000,
              tol: 1,
              wrong: [{ v: (2.44 * 58200) / 1000, tol: 1, why: r`Incluya el factor de densidad $\left(\frac{0.69}{0.93}\right)^{1/3} \approx 0.905$.` }],
              explain: r`$2.44 \times 58{,}200 \times 0.905 \approx 128{,}000$ km. Los brillantes anillos principales de Saturno se encuentran casi en su totalidad a unos 137.000 kilómetros de su centro, justo alrededor de este límite, mientras que sus grandes lunas orbitan bastante fuera. Los cuatro planetas gigantes tienen sistemas de anillos cercanos.`,
            },
            {
              type: 'numeric',
              title: "Nuestra luna",
              prompt: r`La Tierra tiene un radio de 6.371 km y una densidad de 5,51 g/cm³; La densidad de la Luna es de 3,34 g/cm³. ¿Dónde está el límite de Roche (fluido) de la Luna, en miles de kilómetros? (1 decimal).`,
              unit: "mil kilómetros",
              answer: (2.44 * 6371 * Math.cbrt(5.51 / 3.34)) / 1000,
              tol: 0.06,
              wrong: [{ v: (2.44 * 6371) / 1000, tol: 0.06, why: "Incluya el factor de densidad." }],
              explain: r`$2.44 \times 6371 \times 1.18 \approx 18.4$ mil km, menos del 5% de la distancia real de la Luna (384.000 km), y la Luna se está alejando. Nuestra Luna está a salvo.`,
            },
            {
              type: 'mcq',
              title: "El destino de un cometa",
              prompt: r`En 1992, el cometa Shoemaker-Levy 9 pasó muy cerca de Júpiter. ¿Qué pasó?`,
              choices: [
                { t: "Las fuerzas de marea lo desgarraron en más de 20 fragmentos y se estrellaron contra Júpiter en 1994.", ok: true },
                { t: "Fue expulsado del Sistema Solar", why: "En cambio, fue capturada y destrozada; las piezas llegaron a Júpiter dos años después." },
                { t: "Nada: los cometas son demasiado pequeños para sentir mareas", why: "Los cometas son escombros sueltos, muy vulnerables a las mareas dentro del límite de Roche." },
              ],
              explain: r`Al pasar dentro del límite de Roche de Júpiter, el cometa suelto se partió en un "collar de perlas". En julio de 1994, los fragmentos chocaron uno tras otro contra Júpiter, dejando cicatrices oscuras más grandes que la Tierra: la primera colisión entre cuerpos del Sistema Solar jamás observada.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La zona de peligro de Saturno",
              body: r`Una luna que se mantiene unida sólo por su propia gravedad se desgarra dentro del límite de Roche $d \approx 2.44\,R_{\text{planeta}} \left(\frac{\rho_{\text{planeta}}}{\rho_{\text{luna}}}\right)^{1/3}$. Saturno es muy ligero (687 kg/m³). Cambia la densidad de la luna y compara el límite (discontinuo) con los anillos de Saturno.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.3, xmax: 3.3, ymin: -1.6, ymax: 1.6, grid: false, axes: false, maxWidth: 560,
                params: { rho: { min: 300, max: 5500, step: 10, value: 900, label: "densidad lunar", color: 'teal', format: (v) => `${v} kg/m³` } },
                extra: ({ plot, p, s }) => { const d = 2.44 * Math.cbrt(687 / p.rho), ell = (a, cls, st, w, dash) => s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: plot.X(a) - plot.X(0), ry: (plot.X(a) - plot.X(0)) * 0.32, fill: cls, stroke: st, 'stroke-width': w, 'stroke-dasharray': dash || '' }); return [ell(2.15, 'none', 'var(--amber)', plot.X(0.24) - plot.X(0), ''), ell(1.74, 'none', 'var(--amber)', plot.X(0.42) - plot.X(0), ''), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2 }), ell(d, 'none', 'var(--surface)', 6, ''), ell(d, 'none', 'var(--coral)', 3, '7 6'), s('circle', { cx: plot.X(Math.min(3.2, d)), cy: plot.Y(0), r: 7, class: 'fl-teal' })]; },
                readout: (p) => { const d = 2.44 * Math.cbrt(687 / p.rho); return `Límite de Roche **${d.toFixed(2)} Radios de Saturno** (${(d * 58232).toLocaleString('es-ES', { maximumFractionDigits: 0 })} km) · los anillos principales alcanzan 2,27 radios`; },
              },
              after: r`Para las lunas heladas (aproximadamente 900 kg/m³), el límite es de aproximadamente 2,2 radios de Saturno, justo en el borde exterior de los anillos brillantes: en el interior, el hielo no puede agruparse formando una luna, por lo que permanece como partículas de anillo. Los cuerpos rocosos más densos pueden sobrevivir más cerca, razón por la cual una luna de roca y hierro como Fobos sólo se rompe cuando se acerca mucho a Marte.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El fin de Fobos",
              prompt: r`La luna de Marte, Fobos, orbita dentro de la órbita sincrónica, por lo que las mareas la empujan lentamente hacia adentro. ¿Qué se espera que suceda dentro de aproximadamente 30 a 50 millones de años?`,
              choices: [
                { t: r`Cruzará el límite de Roche y se romperá, probablemente formando un anillo alrededor de Marte.`, ok: true },
                { t: r`Se escapará al espacio`, why: r`Las mareas lo empujan **hacia adentro**, no hacia afuera. (Nuestra Luna, fuera de la órbita sincrónica, se está moviendo hacia afuera).` },
                { t: r`Se asentará en una órbita estable.`, why: r`Sigue perdiendo energía orbital debido a las mareas hasta que alcanza el límite de Roche.` },
              ],
              explain: r`Fobos orbita más rápido de lo que gira Marte, por lo que su abultamiento de marea se queda atrás y lo arrastra hacia adentro unos 2 m por siglo. Una vez dentro del límite de Roche, las mareas de Marte excederán su autogravedad: puede convertirse en un anillo, como es posible que alguna vez se hayan formado los anillos de Saturno.`,
            },
          ],
          recap: [
            "Las fuerzas de marea desgarran cuerpos sueltos dentro del límite de Roche.",
            r`Roche limita $\approx 2.44 R (\rho_p/\rho_m)^{1/3}$ para una luna fluida.`,
            "Los anillos planetarios se encuentran cerca, alrededor o dentro del límite de Roche.",
          ],
        },
      ],
    },
    {
      title: "Ritmos y colisiones",
      summary: "Resonancias e impactos.",
      lessons: [
        {
          id: 'resonance',
          title: "Resonancias orbitales",
          summary: "Lunas en paso",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "El mecanismo de Júpiter",
              body: r`Las lunas de Júpiter, Io, Europa y Ganímedes, orbitan en períodos de 1,77, 3,55 y 7,15 días: casi en la proporción **1 : 2 : 4**. Sus tirones gravitacionales regulares, siempre en los mismos puntos de sus órbitas, mantienen este ritmo bloqueado: una **resonancia orbital**.

Los repetidos tirones mantienen la órbita de Io ligeramente elíptica, por lo que las mareas de Júpiter la flexionan hacia adentro y hacia afuera en cada órbita. Esa flexión calienta el interior de Ío, convirtiéndolo en el cuerpo volcánicamente más activo del Sistema Solar.`,
            },
            { /*anim:planets*/
              type: 'explain',
              kicker: "Explora",
              title: "Tres lunas al paso",
              body: r`Io, Europa y Ganímedes, con períodos en la proporción $1 : 2 : 4$ (tamaños de órbita a escala). Una línea parpadea cada vez que dos vecinos se cruzan.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.15, xmax: 1.15, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 400,
                animate: { param: 't', speed: 0.8, max: 8 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const M = [['Io', 0.394, 1, 0, 'coral'], ["europa", 0.627, 0.5, 0, 'blue'], ["Ganímedes", 1, 0.25, Math.PI / 2, 'teal']], els = [];
                  const pos = ([, r, n, ph], tt) => [r * Math.cos(n * tt + ph), r * Math.sin(n * tt + ph)];
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(0.13) - plot.X(0), class: 'fl-amber' }));
                  M.forEach(([, r]) => els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(r) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 })));
                  // conjunction lines: angle between neighbours near zero (fade over a short time)
                  for (const [i, j] of [[0, 1], [1, 2]]) {
                    const a = M[i], b = M[j], rel = ((((a[2] - b[2]) * p.t + a[3] - b[3]) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), d = Math.min(rel, 2 * Math.PI - rel);
                    if (d < 0.35) { const [x, y] = pos(M[j], p.t); els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(x * 1.08), y2: plot.Y(y * 1.08), stroke: `var(--${a[4]})`, 'stroke-width': 3, opacity: (1 - d / 0.35).toFixed(2) })); }
                  }
                  M.forEach((m) => { const [x, y] = pos(m, p.t); els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 8, class: `fl-${m[4]}`, stroke: 'var(--card)', 'stroke-width': 2 })); });
                  return els;
                },
                readout: () => `{coral:Io} · {blue:Europa} · {teal:Ganymede}: cuando Io pasa por Europa, Ganímedes está a un cuarto de vuelta; Cuando Europa pasa por Ganímedes, Ío queda al otro lado.`,
              },
              after: r`Ío alcanza a Europa siempre en los mismos pocos lugares, y a Europa con Ganímedes en otros, por lo que los tirones de las lunas entre sí se repiten en el mismo patrón vuelta tras vuelta. Ese ritmo sigue desviando ligeramente sus órbitas, lo que flexiona a Io con las mareas y lo calienta: Io es el cuerpo más volcánico del Sistema Solar. Las tres lunas nunca pueden alinearse todas juntas. Pierre-Simon Laplace explicó este bloqueo en la década de 1780 y ahora se llama **resonancia de Laplace**.`,
            },
            {
              type: 'numeric',
              title: "Predecir el período",
              prompt: r`Si el período de Ío es exactamente de 1,77 días, ¿cuál sería el período de Ganímedes en una resonancia perfecta 1:2:4?`,
              unit: "dias",
              answer: 7.08,
              tol: 0.01,
              wrong: [{ v: 3.54, tol: 0.01, why: "Esa es Europa (el doble del período de Ío). Ganímedes es cuatro veces el de Ío." }],
              explain: r`$4 \times 1.77 = 7.08$ días, cerca del 7.15 real. La resonancia se mantiene por la lenta evolución orbital de las lunas, no exacta por casualidad.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Brechas en el cinturón de asteroides",
              prompt: r`Júpiter orbita a 5,2 AU. Según la tercera ley de Kepler, un asteroide a una distancia $a$ tiene una relación de períodos $\frac{T_J}{T} = \left(\frac{5.2}{a}\right)^{1.5}$. Encuentra la distancia a la que un asteroide orbita alrededor del Sol exactamente **3 veces** por cada órbita de Júpiter.`,
              widget: {
                kind: 'graph', xmin: 2, xmax: 3.5, ymin: 1.5, ymax: 4.5, grid: 0.25, gridY: 0.5, height: 280, padL: 48,
                axes: { xlabel: "distancia (AU)", ylabel: "relación del período", xAt: 2, yAt: 1.5, xfmt: (v) => v.toFixed(2) },
                params: { a: { min: 2, max: 3.5, step: 0.01, value: 3, slider: false } },
                curves: [{ f: (a) => ratio(a), color: 'violet', width: 3 }, { f: () => 3, color: 'coral', dash: true, width: 2 }],
                points: [{ x: (p) => p.a, y: (p) => ratio(p.a), drag: { x: 'a' }, color: 'teal' }],
                readout: (p) => r`$a = ${p.a.toFixed(2)}$ AU: el asteroide orbita $${ratio(p.a).toFixed(3)}$ veces por órbita de Júpiter`,
                goal: (p) => Math.abs(ratio(p.a) - 3) < 0.02,
                hint: r`Resuelve $\left(\frac{5.2}{a}\right)^{1.5} = 3$: $a = \frac{5.2}{3^{2/3}}$.`,
                solution: { a: 2.5 },
              },
              explain: r`En $a \approx 2.50$ AU, el asteroide gira alrededor del Sol 3 veces por órbita de Júpiter, por lo que Júpiter lo arrastra hacia el mismo punto una y otra vez. Durante millones de años, estos repetidos empujones aumentan la excentricidad de la órbita y limpian la zona. En 1866, Daniel Kirkwood notó **huecos** en el cinturón de asteroides exactamente con estas resonancias: 2,50 AU (3: 1), 2,82 AU (5: 2) y 3,28 AU (2: 1).`,
            },
            {
              type: 'numeric',
              title: "Plutón y Neptuno",
              prompt: r`Plutón orbita alrededor del Sol dos veces por cada tres órbitas de Neptuno (una resonancia 3:2). El período de Neptuno es de 165 años. ¿Qué es el de Plutón?`,
              unit: "años",
              answer: 247.5,
              tol: 0.6,
              wrong: [{ v: 110, why: "Plutón está más lejos, por lo que es más lento: 2 órbitas de Plutón = 3 órbitas de Neptuno." }],
              explain: r`$\frac{3 \times 165}{2} = 247.5$ años. Aunque la órbita de Plutón cruza la de Neptuno, la resonancia garantiza que nunca se acercarán: cuando Plutón está más cerca del Sol, Neptuno está lejos.`,
            },
            {
              type: 'numeric',
              title: "Las lunas de Saturno al paso",
              prompt: r`Las lunas de Saturno, Mimas y Tetis, están encerradas en una resonancia 2: 1: Mimas orbita dos veces por cada órbita de Tetis. Mimas tarda 0,942 días. ¿Cuál es el período de Tetis, en días? (2 decimales.)`,
              unit: "dias",
              answer: 0.942 * 2,
              tol: 0.01,
              wrong: [{ v: 0.471, tol: 0.005, why: "Tetis es la luna exterior y más lenta, por lo que su período es más largo: multiplica por 2." }],
              explain: r`$2 \times 0.942 = 1.88$ días, coincidiendo con los 1,89 días medidos. Resonancias como esta están en todas partes entre las lunas, y los remolcadores de Mimas también ayudan a esculpir la División Cassini, la brecha oscura en los anillos de Saturno.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una cadena de mundos",
              prompt: r`Los siete planetas del tamaño de la Tierra del sistema TRAPPIST-1 tienen períodos en proporciones cercanas como 8: 5, 5: 3, 3: 2, 3: 2, 4: 3, 3: 2. ¿Qué sugiere esto?`,
              choices: [
                { t: "Se formaron más afuera y migraron juntos hacia adentro, encerrándose en una cadena resonante.", ok: true },
                { t: "es pura coincidencia", why: "Es muy poco probable que haya tantas razones casi enteras seguidas por casualidad." },
                { t: "La estrella los obliga a entrar en estas órbitas directamente.", why: "Las resonancias provienen de la atracción gravitacional de los planetas entre sí." },
              ],
              explain: r`A medida que los planetas se desplazan a través de su disco natal, pueden atraparse entre sí en resonancias, como engranajes engranando. Convertido en sonido (cada órbita es un latido), el ritmo de TRAPPIST-1 suena casi musical.`,
            },
          ],
          recap: [
            "Ío, ​​Europa y Ganímedes están encerrados en una resonancia 1:2:4.",
            "Los tirones resonantes mantienen excéntrica la órbita de Ío y las mareas calientan sus volcanes.",
            "Las resonancias con Júpiter tallan los huecos de Kirkwood en el cinturón de asteroides.",
          ],
        },
        {
          id: 'impacts',
          title: "Impactos",
          summary: "Energía del cielo",
          icon: 'flame',
          steps: [
            {
              type: 'numeric',
              title: "El asesino de dinosaurios",
              prompt: r`Hace unos 66 millones de años, un asteroide de aproximadamente 10 kilómetros de diámetro chocó contra lo que hoy es México. Considera su masa como $1.6 \times 10^{15}$ kg y su velocidad como 20 km/s. ¿Cuál fue su energía cinética? Dé la respuesta en unidades de $10^{23}$ J. (1 decimal).`,
              unit: r`$\times 10^{23}$ J`,
              answer: (0.5 * 1.6e15 * (2e4) ** 2) / 1e23,
              tol: 0.06,
              wrong: [{ v: (0.5 * 1.6e15 * 2e4) / 1e23, relTol: 0.1, why: r`Cuadrar la velocidad: $v^2 = (2 \times 10^4)^2 = 4 \times 10^8$.` }, { v: (1.6e15 * (2e4) ** 2) / 1e23, tol: 0.06, why: r`No olvides el $\frac12$ en $\frac12 mv^2$.` }],
              hint: r`La energía cinética es $\frac12 m v^2$. Escribe la velocidad en metros por segundo ($2 \times 10^4$ m/s), eleva al cuadrado y luego multiplica por la mitad de la masa.`,
              explain: r`$\frac12 \times 1.6 \times 10^{15} \times (2 \times 10^4)^2 = 3.2 \times 10^{23}$ J, unos 75 millones de megatones de TNT, más de un millón de veces la energía de la bomba nuclear más grande jamás probada. Salió del cráter Chicxulub, de unos 180 kilómetros de diámetro, y desencadenó la extinción masiva que puso fin a la era de los dinosaurios.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una roca de megatón",
              prompt: r`Un asteroide pedregoso (densidad de 3.000 kg/m³) choca contra la atmósfera a 20 km/s. Encuentra el diámetro que libera **1 megatón** de TNT ($4.18 \times 10^{15}$ J).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 10, grid: 10, gridY: 2, height: 260, axes: { xlabel: "diámetro (m)", ylabel: "energía (megatones)" },
                params: { d: { min: 1, max: 60, step: 0.1, value: 10, slider: false } },
                curves: [{ f: (d) => impactMt(d), color: 'violet', width: 3 }, { f: () => 1, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.d, y: (p) => Math.min(10, impactMt(p.d)), drag: { x: 'd' }, color: 'teal' }],
                readout: (p) => r`$d = ${p.d.toFixed(1)}$ m: $${impactMt(p.d) < 1 ? (1000 * impactMt(p.d)).toFixed(0) + '\\text{ kilotons}' : impactMt(p.d).toFixed(2) + '\\text{ megatons}'}$`,
                goal: (p) => Math.abs(impactMt(p.d) - 1) < 0.02,
                hint: "La energía crece como el cubo del diámetro.",
                solution: { d: 23.7 },
              },
              explain: r`Aproximadamente **24 m** de ancho. El meteoro de Chelyabinsk de 2013, de aproximadamente 19 m, explotó a gran altura sobre Rusia con aproximadamente medio megatón, hiriendo a más de mil personas con cristales voladores. Como la energía crece como $d^3$, un asteroide de 240 m transportaría mil veces más.`,
            },
            {
              type: 'mcq',
              title: "Defensa planetaria",
              prompt: r`En 2022, la nave espacial DART de la NASA se estrelló deliberadamente contra Dimorphos, una pequeña luna que orbita el asteroide Didymos. ¿Qué mostró?`,
              choices: [
                { t: "El impacto de una nave espacial puede cambiar considerablemente la órbita de un asteroide: la órbita de Dimorphos, de 11 h 55 min, se acortó en unos 32 minutos", ok: true },
                { t: "Los asteroides son demasiado masivos para verse afectados.", why: "DART cambió la órbita de la luna mucho más que el objetivo mínimo de 73 segundos." },
                { t: "El asteroide fue destruido.", why: "El objetivo era un empujón, no una destrucción. Dimorphos sobrevivió, con una órbita cambiada." },
              ],
              explain: r`El cambio de órbita fue mucho mayor de lo que daría el impulso de la nave espacial por sí solo, porque los escombros despedidos de la superficie actuaron como el escape de un cohete, agregando un empuje adicional. Con suficiente advertencia, un pequeño empujón con años de antelación puede hacer que un asteroide peligroso no alcance la Tierra.`,
            },
            {
              type: 'mcq',
              title: "Explotando en el aire",
              prompt: r`El meteoro de Cheliábinsk nunca llegó íntegro al suelo: explotó a unos 30 kilómetros de altura. ¿Por qué los pequeños asteroides pedregosos suelen explotar en el aire?`,
              choices: [
                { t: "La presión del aire frente a ellos crece con la velocidad al cuadrado, hasta que excede la fuerza de la roca y se hace añicos.", ok: true },
                { t: "Están hechos de químicos explosivos.", why: "La explosión se debe a la energía cinética liberada repentinamente, no a la química." },
                { t: "El campo magnético de la Tierra los rompe.", why: "Las rocas no se ven muy afectadas por el campo magnético. La presión del aire hace el daño." },
              ],
              explain: r`A 19 km/s, el aire delante de la roca se comprime a presiones de millones de pascales. Una vez que eso excede la fuerza de la roca, se fragmenta, los pedazos se esparcen, el área que mira hacia el aire crece y casi toda la energía se vierte en una fracción de segundo: una **explosión en el aire**. El evento de Tunguska de 1908 arrasó así 2.000 km² de bosque siberiano.`,
            },
            {
              type: 'numeric',
              title: "Un pequeño asteroide",
              prompt: r`Un asteroide rocoso de 10 m de diámetro (densidad de 3000 kg/m³) golpea la atmósfera a 20 km/s. Su energía cinética es $\frac12 mv^2$. ¿Cuántos kilotones de TNT son eso? (1 kilotón = $4.18 \times 10^{12}$ J; 5 más cercano.)`,
              unit: 'kt',
              answer: 3000 * 4 / 3 * Math.PI * 125 * 0.5 * 4e8 / 4.184e12,
              tol: 3,
              explain: r`Masa $\approx 1.6 \times 10^6$ kg, energía $\approx 3 \times 10^{14}$ J $\approx 75$ kilotones, cinco bombas de Hiroshima. Objetos de este tamaño golpean la Tierra aproximadamente una vez por década y normalmente explotan inofensivamente a gran altura sobre el océano.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un pequeño empujón, temprano",
              prompt: r`Empujar un asteroide hacia un lado a sólo 1 cm/s significa que después de $t$ segundos se ha desviado $0.01\,t$ metros de su trayectoria original. ¿A qué distancia (en kilómetros) después de 10 años? (1 año $\approx 3.15 \times 10^7$ s.)`,
              unit: 'km',
              answer: (0.01 * 3.15e8) / 1000,
              tol: 5,
              wrong: [{ v: 0.01 * 3.15e8, relTol: 0.01, why: "Eso está en metros. Convertir a km." }],
              explain: r`$0.01 \times 3.15 \times 10^8 \approx 3{,}150$ km: aproximadamente la mitad del radio de la Tierra, procedente de un empujón más lento que un caracol. (La mecánica orbital en realidad amplifica aún más el cambio de velocidad a lo largo de la órbita). Por eso la clave para la defensa planetaria es encontrar asteroides peligrosos con décadas de antelación.`,
            },
          ],
          recap: [
            r`La energía de impacto es $\frac12 mv^2$; velocidades de decenas de km/s lo hacen enorme.`,
            "El impacto de Chicxulub se liberó aproximadamente 3 × 10²³ J, hace 66 millones de años.",
            "DART (2022) demostró que las naves espaciales pueden desviar a los asteroides de su curso.",
          ],
        },
      ],
    },
    {
      title: "Aire y equilibrio",
      summary: "Atmósferas y puntos de equilibrio.",
      lessons: [
        {
          id: 'atmospheres',
          title: "Mantener una atmósfera",
          summary: "Velocidad térmica versus velocidad de escape",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Una carrera contra la gravedad",
              body: r`Las moléculas de gas giran a velocidades determinadas por la temperatura: la velocidad típica (media cuadrática) es
$$v_{\text{rms}} = \sqrt{\frac{3kT}{m}}$$
Las moléculas ligeras se mueven más rápido. Algunos siempre tienen una velocidad mucho mayor que la velocidad promedio, por lo que si el promedio es superior a **una sexta parte de la velocidad de escape**, un planeta pierde ese gas a lo largo de miles de millones de años.`,
            },
            {
              type: 'numeric',
              title: "Nitrógeno en la Tierra",
              prompt: r`¿Cuál es la velocidad eficaz de las moléculas de nitrógeno (masa 28 unidades de masa atómica, $1.66 \times 10^{-27}$ kg cada una) a 288 K? ($k = 1.38 \times 10^{-23}$ J/K; km/s, 2 decimales.)`,
              unit: 'km/s',
              answer: vrms(288, 28),
              tol: 0.01,
              wrong: [{ v: vrms(288, 28) * 1000, relTol: 0.01, why: "Eso está en m/s. Convertir a km/s." }],
              explain: r`Aproximadamente 0,51 km/s, muy por debajo de una sexta parte de la velocidad de escape de la Tierra de 11,2 km/s (1,87 km/s). El nitrógeno se queda.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Perdiendo hidrógeno",
              prompt: r`El gas hidrógeno (H₂, masa 2) es la molécula más ligera. Encuentra la temperatura a la cual su velocidad rms alcanza **un sexto** de la velocidad de escape de la Tierra (1,87 km/s).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1000, ymin: 0, ymax: 4, grid: 100, gridY: 0.5, height: 260, axes: { xlabel: "temperatura (k)", ylabel: "velocidad eficaz (km/s)" },
                params: { T: { min: 20, max: 1000, step: 1, value: 100, slider: false } },
                curves: [
                  { f: (T) => vrms(T, 2), color: 'violet', width: 3 },
                  { f: (T) => vrms(T, 4), color: 'teal', width: 2 },
                  { f: (T) => vrms(T, 28), color: 'blue', width: 2 },
                  { f: () => 11.2 / 6, color: 'coral', dash: true, width: 1.5 },
                ],
                points: [{ x: (p) => p.T, y: (p) => vrms(p.T, 2), drag: { x: 'T' }, color: 'coral' }],
                readout: (p) => r`${p.T} K: H₂ $${vrms(p.T, 2).toFixed(2)}$, He $${vrms(p.T, 4).toFixed(2)}$, N₂ $${vrms(p.T, 28).toFixed(2)}$ km/s`,
                goal: (p) => Math.abs(vrms(p.T, 2) - 11.2 / 6) < 0.005,
                hint: "Encuentra dónde la curva violeta del hidrógeno cruza la línea discontinua.",
                solution: { T: 279 },
              },
              explain: r`Aproximadamente **280 K**, por debajo de las temperaturas ordinarias, y la atmósfera superior de la Tierra es mucho más caliente (más de 1000 K). Entonces la Tierra no puede contener hidrógeno o helio, que se escapan al espacio: por eso el aire es nitrógeno y oxígeno. Los planetas gigantes, con velocidades de escape de 20 a 60 km/s y atmósferas superiores frías, conservaron su hidrógeno.`,
            },
            {
              type: 'mcq',
              title: "La luna sin aire",
              prompt: r`¿Por qué la Luna esencialmente no tiene atmósfera, mientras que Titán, la luna de Saturno, de tamaño similar, tiene una espesa?`,
              choices: [
                { t: "Titán es mucho más frío (alrededor de 94 K), por lo que sus moléculas de gas se mueven lo suficientemente lento como para que su débil gravedad las retenga.", ok: true },
                { t: "Titán es mucho más masivo que la Luna.", why: "Titán es sólo un 80% más masivo. La gran diferencia es la temperatura." },
                { t: "Todo el gas de la Luna fue consumido por la vida.", why: "La Luna nunca tuvo vida. Su gas se escapó porque está caliente y tiene una gravedad débil." },
              ],
              explain: r`Una temperatura más baja significa moléculas más lentas. Titán, 10 veces más lejos del Sol, es lo suficientemente frío como para mantener una atmósfera de nitrógeno más densa que la de la Tierra. La Luna iluminada por el sol alcanza más de 380 K.`,
            },
            {
              type: 'numeric',
              title: "La velocidad del hidrógeno",
              prompt: r`Las moléculas de gas se mueven a una velocidad típica $\sqrt{\frac{3k_BT}{m}}$. Para las moléculas de hidrógeno ($m = 3.35 \times 10^{-27}$ kg) a 300 K, ¿cuál es su valor en km/s? (2 decimales.)`,
              unit: 'km/s',
              answer: Math.sqrt(3 * 1.380649e-23 * 300 / 3.35e-27) / 1000,
              tol: 0.02,
              explain: r`Aproximadamente 1,93 km/s. Eso está muy por debajo de la velocidad de escape de la Tierra de 11,2 km/s, pero las moléculas más rápidas de la distribución aún se escapan a lo largo de miles de millones de años, razón por la cual la Tierra casi no tiene hidrógeno libre.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Más pesado es más lento",
              prompt: r`A la misma temperatura, ¿cuántas veces más rápida es una molécula de hidrógeno (masa 2) que una molécula de oxígeno (masa 32)?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 16, why: r`La velocidad es $1/\sqrt{m}$: $\sqrt{16} = 4$.` }],
              explain: r`$\sqrt{\frac{32}{2}} = 4$. Esta es también la razón por la que los globos de helio se escapan más rápido que los llenos de aire: los átomos, ligeros y rápidos, encuentran su camino a través del caucho más rápidamente.`,
            },
          ],
          recap: [
            r`Velocidad del gas $v_{\text{rms}} = \sqrt{3kT/m}$: ligero y caliente significa rápido.`,
            "Un planeta mantiene gas si su velocidad rms es inferior a aproximadamente 1/6 de la velocidad de escape.",
            "La Tierra perdió su hidrógeno; El frío Titán y los planetas gigantes mantuvieron el suyo.",
          ],
        },
        {
          id: 'lagrange',
          title: "Puntos de Lagrange",
          summary: "Plazas de aparcamiento en el espacio",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Puntos de equilibrio",
              body: r`En 1772, Joseph-Louis Lagrange encontró cinco puntos especiales cerca de dos cuerpos en órbita cualesquiera, como el Sol y la Tierra, donde un objeto pequeño puede seguir su ritmo, manteniéndose fijo con respecto a ambos. Allí se combinan perfectamente las dos fuerzas gravitacionales y el movimiento giratorio.

**L1** se encuentra entre el Sol y la Tierra, **L2** justo más allá de la Tierra en el lado opuesto del Sol, y **L4** y **L5** guían y siguen a la Tierra en su órbita, formando triángulos equiláteros con el Sol.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué puede funcionar L2?",
              prompt: r`Un objeto más alejado del Sol que la Tierra normalmente orbitaría más lentamente y se quedaría atrás. ¿Por qué algo en L2 puede seguir el ritmo de la Tierra?`,
              choices: [
                { t: "La gravedad de la Tierra aumenta la atracción del Sol, por lo que el objeto necesita una órbita más rápida, que coincida exactamente con el año de la Tierra en L2.", ok: true },
                { t: "Utiliza sus motores continuamente", why: "Sólo se necesitan pequeñas correcciones; el equilibrio en sí es gravitacional." },
                { t: "La gravedad de la Tierra anula la del Sol.", why: "En L2 tiran en la misma dirección, ambos hacia el Sol." },
              ],
              explain: r`La atracción adicional hacia adentro de la Tierra significa que el objeto necesita más fuerza centrípeta que la que proporciona el Sol por sí solo a esa distancia, lo que hace que su período sea exactamente de un año.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra L2",
              prompt: r`Mueve una nave espacial a lo largo de la línea Sol-Tierra, más allá de la Tierra. En un marco que gira con la Tierra, encuentre la distancia donde las fuerzas se equilibran (aceleración neta cero): **L2**.`,
              widget: {
                kind: 'graph', xmin: 0.5, xmax: 3, ymin: -1, ymax: 0.4, grid: 0.25, gridY: 0.2, height: 260, padL: 48, axes: { xlabel: "distancia más allá de la Tierra (millones de kilómetros)", ylabel: "aceleración neta (mm/s²)", xAt: 0.5 },
                params: { r: { min: 0.6, max: 3, step: 0.01, value: 2.5, slider: false } },
                curves: [{ f: (x) => l2Accel(x), color: 'violet', width: 3 }, { f: () => 0, color: 'ink', width: 1 }],
                points: [{ x: (p) => p.r, y: (p) => Math.max(-1, Math.min(0.4, l2Accel(p.r))), drag: { x: 'r' }, color: 'coral' }],
                readout: (p) => r`${p.r.toFixed(2)} millones de km: aceleración neta $${l2Accel(p.r).toFixed(3)}$ mm/s² ${l2Accel(p.r) > 0 ? "(se desplaza hacia afuera)" : "(cae hacia adentro)"}`,
                goal: (p) => Math.abs(p.r - 1.5) < 0.015,
                hint: "Encuentra dónde la curva cruza cero.",
                solution: { r: 1.5 },
              },
              explain: r`Aproximadamente **1,5 millones de kilómetros** más allá de la Tierra, aproximadamente 4 veces la distancia de la Luna. Una aproximación útil: $r \approx R\sqrt[3]{\frac{m}{3M}}$ con $\frac{m}{M}$ la relación de masas Tierra-Sol. El Telescopio Espacial James Webb orbita alrededor de L2, donde el Sol, la Tierra y la Luna se encuentran en una dirección, por lo que un solo protector solar lo mantiene frío.`,
            },
            {
              type: 'numeric',
              title: "La regla de la raíz cúbica",
              prompt: r`Calcula la distancia de L1/L2 a la Tierra con $r \approx R\left(\frac{m}{3M}\right)^{1/3}$, usando $R = 1.5 \times 10^8$ km y $\frac{m}{M} = 3 \times 10^{-6}$. (Millones de km, 1 decimal.)`,
              unit: "millones de kilómetros",
              answer: 150 * (1e-6) ** (1 / 3),
              tol: 0.06,
              wrong: [{ v: 0.15, tol: 0.01, why: "Comprueba la raíz cúbica: (10⁻⁶)^(1/3) = 0,01." }],
              explain: r`$\frac{m}{3M} = 10^{-6}$, cuya raíz cúbica es 0,01, por lo que $r \approx 1.5$ millones de km. L1 está a la misma distancia en el lado solar: el observatorio SOHO observa el Sol desde allí desde 1996.`,
            },
            {
              type: 'numeric',
              title: "Hablando con L2",
              prompt: r`El telescopio James Webb orbita cerca de L2, a unos 1,5 millones de kilómetros de la Tierra. ¿Cuánto tardan las señales de radio en llegar hasta allí, en segundos?`,
              unit: 's',
              answer: 5,
              tol: 0.05,
              explain: r`$\frac{1.5 \times 10^9\ \text{m}}{3 \times 10^8\ \text{m/s}} = 5$ s: fácil de controlar, mientras que L2 mantiene el Sol, la Tierra y la Luna detrás de su parasol.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Troyanos",
              prompt: r`L4 y L5 son estables: los objetos allí permanecen quietos si se los empuja. ¿Qué se ha acumulado en los puntos L4 y L5 de Júpiter?`,
              choices: [
                { t: "Miles de asteroides \"troyanos\" encabezan y siguen a Júpiter en su órbita", ok: true },
                { t: "Nada: están vacíos", why: "Se conocen más de 10.000 troyanos y la misión Lucy de la NASA está visitando varios de ellos." },
                { t: "Las lunas de Júpiter", why: "Las lunas orbitan alrededor de Júpiter; Los troyanos comparten su órbita alrededor del Sol." },
              ],
              explain: r`L1, L2 y L3 son inestables (las naves espaciales necesitan pequeñas quemaduras para mantenerse en posición), pero L4 y L5 atrapan material, como canicas en un cuenco. Los troyanos de Júpiter pueden ser restos del Sistema Solar primitivo.`,
            },
          ],
          recap: [
            "Los puntos de Lagrange permiten que los objetos pequeños sigan el ritmo de dos cuerpos en órbita.",
            r`L1 y L2 se encuentran a $R(m/3M)^{1/3}$ del cuerpo más pequeño: 1,5 millones de kilómetros para la Tierra.`,
            "L4 y L5 son estables y recogen asteroides troyanos.",
          ],
        },
        {
          id: 'hill',
          title: "Aferrándose a las lunas",
          summary: "La esfera de la colina",
          icon: 'moon',
          steps: [
            {
              type: 'explain',
              title: "Un tira y afloja con el sol",
              body: r`Una luna orbita alrededor de su planeta, pero el Sol también atrae a ella. Cerca del planeta, el planeta gana; A lo lejos, la marea del Sol arrastra a la Luna hacia su propia órbita alrededor del Sol. El límite es la **Esfera de Hill**, con radio
$$r_H \approx a\left(\frac{m}{3M}\right)^{1/3},$$
donde $a$ es la distancia del planeta al Sol, $m$ la masa del planeta y $M$ la del Sol.`,
            },
            {
              type: 'numeric',
              title: "Esfera de la colina de Júpiter",
              prompt: r`El radio de la colina de la Tierra es de aproximadamente 1,5 millones de kilómetros (la misma distancia que L1 y L2). Júpiter está a $7.8 \times 10^8$ km del Sol y tiene $9.5 \times 10^{-4}$ de la masa del Sol. ¿Cuál es su radio de Hill, en millones de kilómetros? (Número entero más cercano).`,
              unit: "millones de kilómetros",
              answer: 7.8e8 * Math.cbrt(9.5e-4 / 3) / 1e6,
              tol: 0.6,
              wrong: [{ v: 7.8e8 * Math.cbrt(9.5e-4) / 1e6, tol: 0.6, why: r`Divide la relación de masa por 3 antes de sacar la raíz cúbica: $\left(\frac{9.5 \times 10^{-4}}{3}\right)^{1/3}$.` }],
              explain: r`$\frac{m}{3M} \approx 3.2 \times 10^{-4}$, cuya raíz cúbica es aproximadamente 0,068, por lo que $r_H \approx 0.068 \times 7.8 \times 10^8 \approx 53$ millones de kilómetros: 35 veces la de la Tierra. Esa vasta esfera permite a Júpiter retener casi un centenar de lunas, algunas de las cuales orbitan a más de 20 millones de kilómetros de distancia.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una Tierra más pesada",
              prompt: r`Imagina un planeta a la distancia de la Tierra del Sol pero con una masa diferente. Encuentra la masa (en masas terrestres) cuya esfera de Hill alcanza **3 millones de kilómetros**, el doble que la de la Tierra.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -4, ymax: 4, grid: false, axes: false, maxWidth: 340, pad: 6,
                params: { m: { min: 0.1, max: 20, step: 0.1, value: 2, label: "masa del planeta", color: 'teal', format: (v) => `Tierras ${v.toFixed(1)}` } },
                extra: ({ plot, p, s }) => { const rH = 1.496 * Math.cbrt(p.m); return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(rH) - plot.X(0), class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(0.3844) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.2 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-blue' }), s('circle', { cx: plot.X(3), cy: plot.Y(0), r: 5, class: 'fl-amber' }), s('text', { x: plot.X(3), y: plot.Y(0.35), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "3 millones de kilómetros" })]; },
                readout: (p) => `Radio de la colina **${(1.496 * Math.cbrt(p.m)).toFixed(2)} millones de km** (el círculo pequeño es la órbita de la Luna)`,
                goal: (p) => Math.abs(p.m - 8) < 0.05,
                hint: "El radio de Hill crece como la raíz cúbica de la masa. Para duplicarlo...",
                solution: { m: 8 },
              },
              explain: r`Duplicar $r_H$ necesita $2^3 = 8$ multiplicado por la masa. La raíz cúbica hace que la esfera de Hill crezca lentamente: a la distancia de la Tierra, las 318 masas terrestres de Júpiter darían un radio de Hill sólo aproximadamente 7 veces el de la Tierra. Su verdadera esfera Hill es 35 veces más grande principalmente porque orbita 5 veces más lejos.`,
            },
            {
              type: 'mcq',
              title: "Mercurio sin luna",
              prompt: r`Mercurio y Venus no tienen lunas. ¿Qué razón sugiere la esfera de Hill?`,
              choices: [
                { t: "Estar cerca del Sol les da pequeñas esferas Hill, por lo que el Sol fácilmente roba cualquier luna.", ok: true },
                { t: "Hacen demasiado calor para las lunas", why: "La temperatura no detiene las lunas. El tira y afloja de la gravedad es el problema." },
                { t: "Giran demasiado lento", why: "El giro apenas importa. La esfera de Hill depende de la masa y la distancia al Sol." },
              ],
              explain: r`$r_H$ es proporcional a la distancia $a$ del Sol, por lo que los planetas interiores tienen estrechas esferas de Hill (la de Mercurio tiene sólo unos 0,2 millones de kilómetros). En la práctica, sólo las órbitas comprendidas entre un tercio y la mitad del radio de Hill permanecen estables durante mucho tiempo, dejando muy poco espacio.`,
            },
            {
              type: 'numeric',
              title: "Donde se sienta la Luna",
              prompt: r`La Luna orbita a 384.400 km de la Tierra. ¿Qué fracción del radio Hill de 1,5 millones de kilómetros de la Tierra es esa? (2 decimales.)`,
              answer: 384400 / 1.496e6,
              tol: 0.01,
              explain: r`$\frac{384{,}400}{1{,}496{,}000} \approx 0.26$: cómodamente dentro de la zona estable. Los satélites situados mucho más allá de la mitad del radio de Hill acabarían siendo arrastrados por el Sol.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Mudarse",
              prompt: r`Un planeta con la masa de la Tierra orbita 4 veces más lejos del Sol que la Tierra. ¿Cuántas veces más grande es su esfera de Hill?`,
              answer: 4,
              wrong: [{ v: 1.587, why: r`La raíz cúbica se aplica a la relación de masas, no a la distancia. $r_H$ es directamente proporcional a $a$.` }],
              explain: r`$r_H \propto a$ cuando la masa no cambia, por lo que es **4 veces** más grande. Los planetas gigantes distantes tienen enormes esferas Hill, por lo que recolectan docenas de pequeñas lunas capturadas.`,
            },
          ],
          recap: [
            r`Radio de colina $r_H \approx a\,(m/3M)^{1/3}$: donde el planeta supera la fuerza de marea del Sol.`,
            "Crece con la distancia al Sol y la raíz cúbica de la masa del planeta.",
            "Las lunas estables orbitan dentro de él (la Luna está aproximadamente a un cuarto).",
          ],
        },
      ],
    },
  ],
};
