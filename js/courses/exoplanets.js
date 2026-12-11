import { fix, sig } from '../lib/svg.js';

const r = String.raw;
const f2 = (v) => (Math.round(v * 100) / 100).toString();
const f3 = (v) => (Math.round(v * 1000) / 1000).toString();

// fraction of a uniform star's disc (radius 1) covered by a planet of radius k at centre distance d
function overlap(d, k) {
  if (d >= 1 + k) return 0;
  if (d <= 1 - k) return k * k;
  const a = Math.acos((d * d + k * k - 1) / (2 * d * k)), b = Math.acos((d * d + 1 - k * k) / (2 * d));
  return (k * k * a + b - 0.5 * Math.sqrt(Math.max(0, (-d + k + 1) * (d + k - 1) * (d - k + 1) * (d + k + 1)))) / Math.PI;
}

// radial velocity: semi-amplitude (m/s) for planet mass m (Jupiters) and period P (days) around a Sun-like star
const rvK = (m, P) => 28.4 * m * (P / 365.25) ** (-1 / 3);
// fake observations of a 0.47-Jupiter planet with a 4.2-day orbit, with seeded noise
const RV_DATA = (() => {
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  return Array.from({ length: 26 }, (_, i) => { const t = 0.2 + i * 0.46 + rnd() * 0.2; return [t, rvK(0.47, 4.2) * Math.sin((2 * Math.PI * t) / 4.2) + (rnd() - 0.5) * 9]; });
})();
// equilibrium temperature (K) for luminosity L (Suns), distance d (AU), albedo 0.3
const tEq = (L, d) => 278.6 * L ** 0.25 / Math.sqrt(d) * 0.7 ** 0.25;
// microlensing magnification at separation u (Einstein radii)
const magnif = (u) => (u * u + 2) / (u * Math.sqrt(u * u + 4));
// mass (Earths) and mean radius (Earths) of solar-system planets
const PLANETS = [["Marte", 0.107, 0.532], ["venus", 0.815, 0.95], ["tierra", 1, 1], ["Urano", 14.5, 3.98], ["Neptuno", 17.1, 3.86], ["Saturno", 95.2, 9.14], ["Júpiter", 317.8, 10.97]];
const dens = (M, R) => (5.51 * M) / R ** 3;

export default {
  id: 'exoplanets',
  subject: 'physics',
  title: "Exoplanetas",
  level: "Intermedio",
  cover: 'exoplanets',
  tagline: "Encontrar mundos alrededor de otras estrellas, pesarlos y preguntar si hay alguien ahí fuera.",
  description: r`Se han encontrado miles de planetas orbitando otras estrellas, pero casi ninguno ha sido visto directamente. Aprenda cómo los astrónomos los detectan a partir de pequeñas caídas en la luz de las estrellas y pequeñas oscilaciones de sus estrellas, calculan sus densidades, encuentran planetas con lentes gravitacionales, determinan cuáles podrían contener agua líquida y estiman cuántas civilizaciones podrían compartir nuestra galaxia.`,
  prereq: "Astronomía y cosmología",
  chapters: [
    {
      title: "Encontrar planetas",
      summary: "Se hunde y se tambalea.",
      lessons: [
        {
          id: 'transits',
          title: "El método de tránsito",
          summary: "Pequeñas sombras",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: 'Mini eclipses',
              body: r`Si la órbita de un planeta está alineada de canto desde nuestro punto de vista, el planeta pasa frente a su estrella una vez por órbita, bloqueando un poco de su luz: un **tránsito**. Telescopios espaciales como Kepler y TESS han observado cientos de miles de estrellas en busca de estas pequeñas y repetidas caídas.

La fracción de luz bloqueada es el área del disco del planeta sobre la de la estrella:
$$\text{buzamiento} \approx \left(\frac{R_{\text{planeta}}}{R_{\text{estrella}}}\right)^2$$`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ajustar la curva de luz",
              prompt: r`El brillo de una estrella cae **1%** durante un tránsito (la línea discontinua). Ajusta el tamaño del planeta hasta que coincida la curva de luz del modelo.`,
              widget: {
                kind: 'graph', xmin: -1.6, xmax: 1.6, ymin: 0.97, ymax: 1.004, grid: 0.4, gridY: 0.005, height: 300, padL: 58, axes: { xlabel: "tiempo", ylabel: "brillo", xfmt: () => '', xAt: -1.6 },
                params: { k: { min: 0.02, max: 0.16, step: 0.01, value: 0.05, label: "radio del planeta ÷ radio de la estrella", color: 'blue', format: (v) => v.toFixed(2) } },
                curves: [{ f: (t, p) => 1 - overlap(Math.abs(t), p.k), color: 'blue', width: 3 }, { f: () => 0.99, color: 'coral', dash: true }],
                readout: (p) => r`profundidad de inmersión $= (${p.k.toFixed(2)})^2 = ${fix(p.k * p.k * 100, 2)}\%$`,
                goal: (p) => Math.abs(p.k * p.k - 0.01) < 0.0011,
                hint: r`Sumerja $= k^2$. ¿Qué $k$ da $k^2 = 0.01$?`,
                solution: { k: 0.1 },
              },
              explain: r`$k^2 = 0.01$ da $k = 0.1$: el planeta tiene una décima parte del radio de la estrella. Alrededor de una estrella parecida al Sol, es aproximadamente del tamaño de **Júpiter**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tránsitos de pastoreo",
              body: r`Las órbitas no siempre están perfectamente alineadas. El **parámetro de impacto** $b$ indica qué tan lejos del centro de la estrella cruza el planeta, en unidades del radio de la estrella ($b = 0$ cruza el centro). Cámbialo.`,
              widget: {
                kind: 'graph', xmin: -1.6, xmax: 1.6, ymin: 0.986, ymax: 1.002, grid: 0.4, gridY: 0.004, height: 280, padL: 58, axes: { xlabel: "tiempo", ylabel: "brillo", xfmt: () => '', xAt: -1.6 },
                params: { b: { min: 0, max: 1.1, step: 0.01, value: 0, label: "parámetro de impacto b", color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (t, p) => 1 - overlap(Math.hypot(t, p.b), 0.1), color: 'violet', width: 3, n: 400 }],
                readout: (p) => (p.b >= 1.1 ? "El planeta no alcanza la estrella: no hay tránsito." : p.b > 0.9 ? "Un tránsito **pasante**: el planeta solo corta el borde, dando una caída poco profunda en forma de V." : `El tránsito dura **${Math.round(100 * Math.sqrt(1.21 - p.b * p.b) / 1.1)}%** lo mismo que uno central.`),
              },
              after: r`Los tránsitos descentrados son más cortos porque el planeta cruza una cuerda más corta de la estrella, y los que rozan son menos profundos y tienen forma de V. Ajustar la forma exacta de una curva de luz indica a los astrónomos la inclinación de la órbita, no sólo el tamaño del planeta.`,
            },
            {
              type: 'numeric',
              title: "Probabilidades de tránsito",
              body: r`Para una órbita inclinada aleatoriamente, la probabilidad de que veamos un tránsito es aproximadamente $\dfrac{R_\text{estrella}}{a}$, donde $a$ es el radio de la órbita.`,
              prompt: r`El radio del Sol es $696{,}000$ km y la órbita de la Tierra es $150$ millones de km. ¿Cuál es la probabilidad (como porcentaje) de que un astrónomo extraterrestre distante vea la Tierra en tránsito por el Sol?`,
              unit: '%',
              answer: 696000 / 150e6 * 100,
              tol: 0.02,
              wrong: [{ v: 0.00464, tol: 0.0003, why: "Esa es la fracción. Multiplica por 100 para obtener un porcentaje." }],
              explain: r`$\frac{696{,}000}{150{,}000{,}000} \approx 0.0046$, aproximadamente $0.46\%$: sólo 1 de cada 200 órbitas similares a la Tierra está alineada para que la veamos. Por eso Kepler observó unas 150.000 estrellas a la vez. Los planetas cercanos transitan con mucha más frecuencia, otro efecto de selección.`,
            },
            {
              type: 'numeric',
              title: "Trabajando al revés",
              prompt: r`Una estrella del tamaño del Sol se oscurece $0.25\%$ durante cada tránsito. ¿Cuál es el radio del planeta, como fracción del de la estrella?`,
              hint: r`La caída es $\left(\frac{R_\text{planeta}}{R_\text{estrella}}\right)^2$. Escribe $0.25\%$ como $0.0025$ y saca la raíz cuadrada.`,
              answer: 0.05,
              tol: 0.001,
              wrong: [{ v: 0.0025, tol: 0.0001, why: r`Ésa es la caída en sí. La caída es la relación del radio **al cuadrado**, así que toma la raíz cuadrada.` }],
              explain: r`$\sqrt{0.0025} = 0.05$: el radio del planeta es $0.05 \times 696{,}000 \approx 35{,}000$ km, unas 5,5 Tierras, entre Neptuno y Saturno en tamaño. La profundidad de la inmersión es la forma en que los astrónomos miden el tamaño de un planeta en tránsito.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Otra Tierra",
              prompt: r`El radio de la Tierra es aproximadamente $1/109$ del del Sol. ¿Qué profundidad tendría la caída del tránsito de la Tierra, como porcentaje? (3 decimales).`,
              hint: r`Eleva al cuadrado la proporción de tamaño: $\left(\frac{1}{109}\right)^2$, luego multiplica por 100 para obtener un porcentaje.`,
              unit: '%',
              answer: (1 / 109) ** 2 * 100,
              tol: 0.0006,
              wrong: [{ v: 0.917, tol: 0.003, why: r`Eso es $1/109$ como porcentaje. La inmersión es el **cuadrado**.` }, { v: 0.000084, tol: 0.000005, why: "Esa es la fracción de luz bloqueada. Multiplica por 100 para obtener un porcentaje." }],
              explain: r`$\left(\dfrac{1}{109}\right)^2 \approx 0.000084 = 0.0084\%$. Eso es como detectar un mosquito cruzando el faro de un automóvil desde lejos, razón por la cual encontrar planetas del tamaño de la Tierra requiere telescopios espaciales extremadamente precisos y estables.`,
            },
          ],
          recap: [
            r`Inmersión de tránsito $\approx (R_{\text{planeta}}/R_{\text{estrella}})^2$.`,
            "Júpiter bloquea aproximadamente el 1% del Sol. La Tierra bloquea alrededor del 0,008%.",
            "Los tránsitos sólo funcionan en órbitas alineadas de canto con respecto a nosotros.",
          ],
        },
        {
          id: 'wobble',
          title: "Estrellas tambaleantes",
          summary: "El método de la velocidad radial.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Ambos cuerpos orbitan",
              body: r`Un planeta no simplemente orbita su estrella: ambos orbitan su **centro de masa** común. La estrella se mueve en un pequeño círculo, alternativamente acercándose y alejándose de nosotros, y su luz tiene un **desplazamiento Doppler**: ligeramente más azul a medida que se acerca, ligeramente más roja a medida que se aleja. Medir este cambio periódico revela el planeta.

En 1995, Michel Mayor y Didier Queloz encontraron **51 Pegasi b** de esta manera: el primer planeta descubierto orbitando una estrella similar al Sol. Compartieron el Premio Nobel de Física de 2019.`,
            },
            { /*anim:exoplanets*/
              type: 'explain',
              kicker: "Explora",
              title: "Mirando la estrella tambalearse",
              body: r`Una estrella y un planeta gigante orbitan alrededor de su {tinta:centro de masa} común (los tamaños y la oscilación son exagerados). Observamos desde muy por debajo de la imagen. A la derecha hay algunas líneas oscuras en el espectro de la estrella, y debajo de ellas la velocidad de la estrella alejándose de nosotros, trazada en el tiempo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.7, xmax: 9.2, ymin: -3.1, ymax: 2.9, grid: false, axes: false, maxWidth: 640,
                animate: { param: 't', speed: 0.9, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const th = p.t, R = (r) => plot.X(r) - plot.X(0), els = [], v = -Math.cos(th);
                  const T = (x, y, text, anchor = 'middle', col = 'ink-2') => s('text', { x: plot.X(x), y: plot.Y(y), 'text-anchor': anchor, class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--${col})`, text });
                  // orbits
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R(2), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }));
                  els.push(s('circle', { cx: plot.X(-0.35 * Math.cos(th)), cy: plot.Y(-0.35 * Math.sin(th)), r: R(0.5), class: 'fl-amber', opacity: 0.85 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R(0.35), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }));
                  els.push(s('path', { d: `M${plot.X(0) - 5} ${plot.Y(0)}h10M${plot.X(0)} ${plot.Y(0) - 5}v10`, stroke: 'var(--ink)', 'stroke-width': 2 }));
                  els.push(s('circle', { cx: plot.X(2 * Math.cos(th)), cy: plot.Y(2 * Math.sin(th)), r: 6, class: 'fl-blue' }));
                  els.push(T(0, -2.85, "a la Tierra ↓"));
                  // spectrum strip
                  const x0 = 3.4, x1 = 9.0, shift = 0.3 * v;
                  els.push(s('rect', { x: plot.X(x0), y: plot.Y(2.6), width: R(x1 - x0), height: R(0.9), rx: 4, class: v > 0.15 ? 'fl-coral-soft' : v < -0.15 ? 'fl-blue-soft' : 'fl-surface', stroke: 'var(--line-2)' }));
                  for (const lx of [4.1, 4.9, 6.0, 7.2, 8.1]) {
                    els.push(s('line', { x1: plot.X(lx), x2: plot.X(lx), y1: plot.Y(2.6), y2: plot.Y(2.42), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                    els.push(s('line', { x1: plot.X(lx + shift), x2: plot.X(lx + shift), y1: plot.Y(2.4), y2: plot.Y(1.7), stroke: 'var(--ink)', 'stroke-width': 3 }));
                  }
                  els.push(T(x0, 1.3, "← más azul", 'start', 'blue'), T(x1, 1.3, "más rojo →", 'end', 'coral'));
                  // speed away from us over the last full orbit
                  const yc = -1.1, A = 1.2, pts = [];
                  for (let i = 0; i <= 120; i++) { const tt = th - 2 * Math.PI + (2 * Math.PI * i) / 120; pts.push(`${i ? 'L' : 'M'}${plot.X(x0 + ((x1 - x0) * i) / 120).toFixed(1)} ${plot.Y(yc - A * Math.cos(tt)).toFixed(1)}`); }
                  els.push(s('line', { x1: plot.X(x0), x2: plot.X(x1), y1: plot.Y(yc), y2: plot.Y(yc), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  els.push(s('circle', { cx: plot.X(x1), cy: plot.Y(yc + A * v), r: 5.5, class: 'fl-violet' }));
                  els.push(T(x0, yc + A + 0.15, "lejos", 'start', 'ink-3'), T(x0, yc - A - 0.45, "hacia", 'start', 'ink-3'));
                  return els;
                },
                readout: (p) => { const v = -Math.cos(p.t); return Math.abs(v) < 0.15 ? "estrella moviéndose a través de nuestra vista: sin cambio" : `estrella moviéndose ${v > 0 ? "lejos de" : "hacia"} nosotros a ${fix(12.5 * Math.abs(v), 1)} m/s: líneas desplazadas ${v > 0 ? "{coral:rojo}" : '{blue:bluer}'}`; },
              },
              after: r`No podemos ver el planeta, pero las líneas de la estrella se deslizan hacia adelante y hacia atrás una vez por órbita. El tamaño de la oscilación da la velocidad de la estrella (para el Sol arrastrado por Júpiter, unos 12,5 m/s, la velocidad de un ciclista), y su período es el año del planeta. Los cambios son pequeños, alrededor de 4 partes en 100 millones de longitud de onda, razón por la cual fue necesario hasta 1995 encontrar el primer planeta alrededor de una estrella similar al Sol de esta manera.`,
            },
            {
              type: 'numeric',
              title: "El bamboleo del sol",
              prompt: r`Júpiter hace que el Sol se tambalee a unos 12,5 m/s. La Tierra, aproximadamente 318 veces menos masiva que Júpiter pero más cercana, la hace oscilar a aproximadamente 0,09 m/s. ¿Aproximadamente cuántas veces más pequeña es la señal de la Tierra?`,
              unit: '×',
              answer: 12.5 / 0.09,
              relTol: 0.05,
              wrong: [{ v: 318, why: r`La Tierra es 318 veces menos masiva, pero está más cerca del Sol, lo que lo compensa en parte. Divide las velocidades: $12.5 / 0.09$.` }, { v: 1.125, tol: 0.05, why: "Divide las velocidades en lugar de multiplicarlas." }],
              explain: r`$12.5 / 0.09 \approx 140$. La atracción de la Tierra mueve al Sol a sólo 9 cm/s, aproximadamente la velocidad al caminar de una tortuga. Los mejores espectrógrafos actuales apenas se están acercando a esa precisión.`,
            },
            {
              type: 'interactive',
              title: "Ajustar el bamboleo",
              body: r`Los puntos son medidas de la velocidad de una estrella similar al Sol hacia (negativa) o alejándose (positiva) de nosotros. Ajusta el período orbital y la masa del planeta hasta que la curva se ajuste a los datos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12.4, ymin: -120, ymax: 120, grid: false, height: 300, padL: 50,
                axes: { xticksBelow: true, xlabel: "dias", ylabel: "velocidad (m/s)", xticks: 2, yticks: 30, xlabelBelow: 'edge' },
                params: {
                  P: { min: 2, max: 8, step: 0.05, value: 6, label: "período", color: 'blue', format: (v) => `${v.toFixed(2)} días` },
                  m: { min: 0.1, max: 1.5, step: 0.01, value: 0.8, label: "masa del planeta", color: 'coral', format: (v) => `${v.toFixed(2)} Júpiter` },
                },
                curves: [{ f: (t, p) => rvK(p.m, p.P) * Math.sin((2 * Math.PI * t) / p.P), color: 'blue', width: 2.5, n: 400 }],
                extra: ({ plot, s }) => RV_DATA.map(([t, v]) => s('circle', { cx: plot.X(t), cy: plot.Y(v), r: 4, class: 'fl-coral' })),
                readout: (p) => `Amplitud de oscilación **${rvK(p.m, p.P).toFixed(0)} m/s**`,
                goal: (p) => Math.abs(p.P - 4.2) < 0.15 && Math.abs(p.m - 0.47) < 0.06,
                hint: "Primero haga coincidir el período (cuente los días de un pico al siguiente), luego la altura de los picos.",
                solution: { P: 4.2, m: 0.47 },
              },
              explain: r`Un período de 4,2 días y una amplitud de aproximadamente 59 m/s significa un planeta de aproximadamente la mitad de la masa de Júpiter, muy parecido al propio 51 Pegasi b. Estrictamente, la oscilación da $m \sin i$, donde $i$ es la inclinación de la órbita, por lo que esta es una masa **mínima**: una órbita inclinada nos oculta parte del movimiento.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan cerca?",
              body: r`La tercera ley de Kepler, para una estrella de la masa del Sol, dice $a^3 = P^2$ con $a$ en AU y $P$ en años.`,
              prompt: r`¿A qué distancia de su estrella se encuentra un planeta con una órbita de 4,2 días, en UA? (3 decimales).`,
              unit: 'AU',
              answer: (4.2 / 365.25) ** (2 / 3),
              tol: 0.002,
              wrong: [{ v: (4.2 / 365.25) ** 1.5, tol: 0.001, why: r`$a = P^{2/3}$, no $P^{3/2}$.` }, { v: 4.2 / 365.25, tol: 0.001, why: r`Eso es $P$ en años. Ahora usa $a = P^{2/3}$.` }],
              hint: r`$P = 4.2/365.25$ años y $a = P^{2/3}$.`,
              explain: r`$P = 0.0115$ años, entonces $a = 0.0115^{2/3} \approx 0.051$ AU, aproximadamente 8 veces más cerca que Mercurio. A esa distancia, un planeta gigante se calienta a más de 1000 °C, de ahí el "Júpiter caliente".`,
            },
            {
              type: 'numeric',
              title: "Momentos de equilibrio",
              prompt: r`Una estrella es 1.000 veces más masiva que su planeta, que orbita a 13 km/s. Ambas orbitan alrededor de su centro de masa común, por lo que la velocidad de la estrella es menor según la relación de masas. ¿A qué velocidad se mueve la estrella, en m/s?`,
              hint: "La estrella se mueve 1.000 veces más lento que el planeta. Primero convierta 13 km/s a m/s.",
              unit: 'm/s',
              answer: 13,
              tol: 0.01,
              explain: r`$\frac{13{,}000}{1000} = 13$ m/s, cercano al bamboleo del Sol debido a Júpiter (12,5 m/s). Los espectrógrafos ahora pueden medir oscilaciones por debajo de 1 m/s, al ritmo de la marcha.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Júpiter calientes",
              prompt: r`51 Pegasi b es un planeta gigante que orbita su estrella cada 4,2 días, mucho más cerca de lo que Mercurio orbita alrededor del Sol. ¿Por qué se encontraron "Júpiter calientes" como este entre los primeros planetas encontrados?`,
              choices: [
                { t: "Los planetas grandes en órbitas estrechas realizan los tránsitos y oscilaciones más grandes y rápidos, por lo que son los más fáciles de detectar.", ok: true },
                { t: "Son el tipo de planeta más común.", why: "En realidad, son bastante raros. Fueron encontrados primero porque son más fáciles de detectar." },
                { t: "Brillan intensamente por su calor.", why: "La detección se basó en la oscilación de la estrella, no en el propio brillo del planeta." },
              ],
              explain: r`Una masa grande y una distancia corta significan una oscilación grande y rápida, y una órbita corta significa que se pueden ver muchos ciclos rápidamente. Este es un **efecto de selección**: los planetas más fáciles de encontrar se encontraron primero, no necesariamente los más comunes. A medida que mejoraron las técnicas, aparecieron planetas más pequeños y distantes.`,
            },
          ],
          recap: [
            "Las estrellas se tambalean alrededor del centro de masa que comparten con sus planetas.",
            "La oscilación se manifiesta como un desplazamiento Doppler periódico.",
            "Los primeros descubrimientos favorecieron los planetas grandes y cercanos: un efecto de selección.",
          ],
        },
      ],
    },
    {
      title: "¿Hay alguien ahí fuera?",
      summary: "Zonas habitables y la ecuación de Drake.",
      lessons: [
        {
          id: 'habitable',
          title: "La zona habitable",
          summary: "Ni demasiado caliente ni demasiado frío",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "La zona de Ricitos de Oro",
              body: r`La **zona habitable** es el rango de distancias de una estrella donde un planeta podría tener agua líquida en su superficie, dada una atmósfera adecuada. La luz de las estrellas se propaga según la ley del cuadrado inverso, por lo que la energía que recibe un planeta es
$$F \propto \frac{L}{d^2}$$
donde $L$ es la luminosidad de la estrella y $d$ la distancia. Las estrellas más brillantes tienen zonas habitables más alejadas.`,
            },
            {
              type: 'numeric',
              title: "Una estrella más brillante",
              prompt: r`Una estrella es 4 veces más luminosa que el Sol. ¿A qué distancia (en AU, donde la Tierra está a 1 AU) recibiría un planeta la misma energía que la Tierra?`,
              hint: r`La energía recibida va como $\frac{L}{d^2}$. Con $L$ 4 veces más grande, $d^2$ también debe ser 4 veces más grande para mantener la misma energía.`,
              unit: 'AU',
              answer: 2,
              wrong: [{ v: 4, why: r`La energía va como $L/d^2$: cuatro veces la luminosidad necesita $d^2$ cuatro veces más grande, por lo tanto $d = 2$.` }, { v: 16, why: r`$d^2 = 4$, entonces $d = 2$, no 16.` }],
              explain: r`Un flujo igual necesita $\dfrac{4}{d^2} = \dfrac{1}{1^2}$, por lo que $d = 2$ AU. Para una enana roja tenue con el 1% de la luminosidad del Sol, la zona habitable está a sólo 0,1 AU, muy dentro de la órbita de Mercurio.`,
            },
            {
              type: 'interactive',
              title: "Termostato planetario",
              body: r`La **temperatura de equilibrio** de un planeta equilibra la luz estelar que absorbe (aquí el 70% de ella, como la Tierra) con el calor que irradia: $T \approx 255\text{ K} \times \dfrac{(L/L_\odot)^{1/4}}{\sqrt{d / 1\text{ AU}}}$. La de la Tierra es 255 K; el efecto invernadero de su atmósfera la calienta a 288 K. Elige una **enana roja** tenue (como máximo el 1% de la luminosidad del Sol), luego encuentre una órbita donde el planeta esté entre 230 K y 280 K.`,
              widget: {
                kind: 'graph', xmin: -2.05, xmax: 0.75, ymin: 0, ymax: 700, grid: false, height: 280, padL: 50,
                axes: { xlabel: "distancia (AU, escala logarítmica)", ylabel: "temperatura (k)", xticks: 1, yticks: 100, xfmt: (v) => String(10 ** v) },
                params: {
                  lL: { min: -3, max: 1, step: 0.05, value: 0, label: "luminosidad de las estrellas", color: 'amber', format: (v) => `${sig(10 ** v, 2)} L☉` },
                  ld: { min: -2, max: 0.7, step: 0.01, value: 0, label: "órbita", color: 'blue', format: (v) => `${sig(10 ** v, 2)} AU` },
                },
                curves: [{ f: (x, p) => tEq(10 ** p.lL, 10 ** x), color: 'amber', width: 2.5 }],
                points: [{ x: (p) => p.ld, y: (p) => Math.min(690, tEq(10 ** p.lL, 10 ** p.ld)), color: 'blue', drag: { x: 'ld' } }],
                extra: ({ plot, s }) => [s('rect', { x: plot.X(-2.05), y: plot.Y(280), width: plot.X(0.75) - plot.X(-2.05), height: plot.Y(230) - plot.Y(280), class: 'fl-green', opacity: 0.18 })],
                readout: (p) => `Temperatura de equilibrio **${Math.round(tEq(10 ** p.lL, 10 ** p.ld))} K** (${Math.round(tEq(10 ** p.lL, 10 ** p.ld) - 273)} °C)`,
                goal: (p) => p.lL <= -2 + 1e-9 && tEq(10 ** p.lL, 10 ** p.ld) >= 230 && tEq(10 ** p.lL, 10 ** p.ld) <= 280,
                hint: "Con el 1% de la luz del Sol, un calor similar al de la Tierra necesita el 1% de la distancia al cuadrado: aproximadamente 0,1 AU.",
                solution: { lL: -2, ld: -1 },
              },
              explain: r`Con el 1% de la luminosidad del Sol, la temperatura adecuada llega aproximadamente a $\sqrt{0.01} = 0.1$ AU. Tan cerca, las mareas de la estrella bloquean el planeta de modo que un lado siempre mira hacia la estrella, como lo hace la Luna hacia la Tierra. El sistema TRAPPIST-1 tiene siete planetas del tamaño de la Tierra empaquetados dentro de 0,07 AU de una estrella aún más tenue, tres de ellos en su zona habitable.`,
            },
            {
              type: 'mcq',
              title: "Mundos enanos rojos",
              prompt: "La mayoría de las estrellas de la galaxia son enanas rojas. ¿Cuál es la preocupación sobre la vida en sus planetas de la zona habitable?",
              choices: [
                { t: "Jóvenes enanas rojas lanzan llamaradas que podrían destruir la atmósfera de un planeta cercano", ok: true },
                { t: "Las enanas rojas tienen una vida demasiado corta para que evolucione la vida", why: "Todo lo contrario: las enanas rojas arden tan lentamente que duran billones de años, mucho más que el Sol." },
                { t: "Su luz es demasiado tenue para que cualquier planeta sea cálido.", why: "Un planeta lo suficientemente cercano puede ser tan cálido como la Tierra." },
              ],
              explain: r`Las enanas rojas viven billones de años, pero brillan violentamente cuando son jóvenes y sus zonas habitables están tan cerca que los planetas reciben toda la explosión. Si estos planetas mantienen sus atmósferas es una de las grandes cuestiones que investiga el JWST, midiendo, por ejemplo, cómo brillan los planetas de TRAPPIST-1.`,
            },
            {
              type: 'numeric',
              title: "Una estrella blanca brillante",
              prompt: r`La distancia de la zona habitable se escala como $\sqrt{L}$. Sirio A es unas 25 veces más luminoso que el Sol. ¿A qué distancia está su zona habitable, en AU (la de la Tierra está a 1 AU)?`,
              unit: 'AU',
              answer: 5,
              tol: 0.05,
              wrong: [{ v: 25, tol: 0.1, why: r`El flujo cae como $1/d^2$, por lo que la distancia crece como $\sqrt{L}$: saque la raíz cuadrada de 25.` }],
              explain: r`$\sqrt{25} = 5$ AU, sobre dónde Júpiter orbita alrededor del Sol. Pero una estrella que duplica la masa del Sol vive sólo unos mil millones de años en la secuencia principal, probablemente demasiado poco tiempo para que evolucione vida compleja.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: 'Venus',
              prompt: r`Venus orbita justo dentro del borde interior de la zona habitable del Sol, la Tierra está en ella y Marte está cerca de su borde exterior. Sin embargo, la superficie de Venus está a unos 465 °C, más caliente que la de Mercurio. ¿Por qué?`,
              choices: [
                { t: "Su espesa atmósfera de dióxido de carbono produce un efecto invernadero desbocado", ok: true },
                { t: "Está más cerca del Sol que Mercurio.", why: "Venus está más lejos del Sol que Mercurio. Su atmósfera es la razón." },
                { t: "Tiene volcanes activos por todas partes.", why: "El vulcanismo no explica su superficie uniformemente abrasadora. Una atmósfera espesa de CO₂ sí lo hace." },
              ],
              explain: r`La atmósfera de Venus tiene aproximadamente un 96% de CO₂ y 90 veces más densa que la de la Tierra, lo que atrapa el calor en un invernadero desbocado. La distancia por sí sola no decide la habitabilidad: la atmósfera es muy importante, como demostró el curso Energía y Clima.`,
            },
          ],
          recap: [
            r`Energía recibida $\propto L/d^2$.`,
            "Las estrellas más brillantes tienen zonas habitables más alejadas.",
            "Las atmósferas pueden favorecer o deshacer la habitabilidad, como lo muestra Venus.",
          ],
        },
        {
          id: 'drake',
          title: "La ecuación de Drake",
          summary: "Organizando nuestra ignorancia",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Una cadena de factores",
              body: r`En 1961, Frank Drake escribió una estimación del número $N$ de civilizaciones en nuestra galaxia cuyas señales podríamos detectar:
$$N = R_* \cdot f_p \cdot n_e \cdot f_l \cdot f_i \cdot f_c \cdot L$$
tasa de formación de estrellas × fracción de estrellas con planetas × planetas habitables por sistema × fracción donde aparece la vida × fracción en desarrollo de inteligencia × fracción que se vuelven detectables × cuántos años permanecen detectables.

Los estudios de exoplanetas han determinado los primeros factores: la mayoría de las estrellas tienen planetas. Los últimos factores siguen siendo conjeturas casi completas.`,
            },
            {
              type: 'numeric',
              title: "Hacer una estimación",
              prompt: r`Prueba estos valores: $R_* = 2$ estrellas por año, $f_p = 1$, $n_e = 0.2$, $f_l = 0.1$, $f_i = 0.1$, $f_c = 0.1$, $L = 10{,}000$ años. ¿Qué es $N$?`,
              answer: 4,
              wrong: [{ v: 0.0004, tol: 0.00005, why: "No olvides multiplicar por L = 10.000 años." }, { v: 40, why: r`Comprueba: $2 \times 1 \times 0.2 = 0.4$, luego $\times 0.1^3 = 0.0004$, luego $\times 10{,}000 = 4$.` }],
              explain: r`$2 \times 1 \times 0.2 \times 0.1 \times 0.1 \times 0.1 \times 10{,}000 = 4$. Pero cambie las conjeturas para los últimos factores y $N$ pasará de mucho menos de 1 (estamos solos) a millones. El valor real de la ecuación está en mostrar lo que necesitaríamos saber.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Optimista o pesimista?",
              body: r`Mantenga $R_* = 2$, $f_p = 1$, $n_e = 0.2$ y $f_c = 0.1$, y elija sus propios valores para los factores más inciertos: la posibilidad de que aparezca vida, la posibilidad de que se vuelva inteligente y cuánto tiempo una civilización sigue enviando señales.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: false, axes: false, height: 120,
                params: {
                  fl: { min: -6, max: 0, step: 0.5, value: -1, label: r`la vida aparece ($f_l$)`, color: 'green', format: (v) => (10 ** v < 0.01 ? `$10^{${fix(v, 1)}}$` : sig(10 ** v, 2)) },
                  fi: { min: -6, max: 0, step: 0.5, value: -1, label: r`inteligencia ($f_i$)`, color: 'violet', format: (v) => (10 ** v < 0.01 ? `$10^{${fix(v, 1)}}$` : sig(10 ** v, 2)) },
                  lL: { min: 2, max: 8, step: 0.5, value: 4, label: "vida L", color: 'amber', format: (v) => `${Math.round(10 ** v).toLocaleString()} yr` },
                },
                extra: ({ plot, p, s }) => {
                  const N = 2 * 1 * 0.2 * 10 ** p.fl * 10 ** p.fi * 0.1 * 10 ** p.lL;
                  return [s('text', { x: plot.X(0.5), y: plot.Y(0.45), class: 'lbl', 'text-anchor': 'middle', style: 'font-size:30px', text: `N ≈ ${N >= 1000 ? Math.round(Number(N.toPrecision(2))).toLocaleString('es-ES') : sig(N, 2)}` })];
                },
                readout: (p) => { const N = 0.04 * 10 ** (p.fl + p.fi + p.lL); return N >= 1 ? "Otras civilizaciones deberían existir ahora." : `Mucho menos que 1: es posible que ahora mismo estemos solos en la galaxia.`; },
              },
              after: r`Las conjeturas que parecen razonables dan desde $10^{-10}$ hasta millones. Cada factor que no podemos medir multiplica la incertidumbre. Eso no es un defecto de la ecuación: muestra exactamente qué medidas (como encontrar vida en otro mundo) nos enseñarían más.`,
            },
            {
              type: 'numeric',
              title: "Tierras en la Vía Láctea",
              prompt: r`Los datos del telescopio Kepler sugieren que aproximadamente 1 de cada 5 estrellas similares al Sol tiene un planeta del tamaño de la Tierra en su zona habitable. Si la Vía Láctea tiene alrededor de 100 mil millones de estrellas de este tipo (un número redondo generoso), ¿cuántos planetas de ese tipo son, en miles de millones?`,
              unit: "mil millones",
              answer: 20,
              tol: 0.1,
              explain: r`$100 \times 0.2 = 20$ mil millones de planetas potencialmente similares a la Tierra sólo en nuestra galaxia, aunque la estimación es incierta por un factor de varios en cualquier caso. Los términos difíciles en la ecuación de Drake son los biológicos y tecnológicos, no los planetas.`,
            },
            {
              type: 'mcq',
              title: "El gran filtro",
              prompt: r`Una respuesta a la paradoja de Fermi es la idea de un "Gran Filtro". ¿Qué es?`,
              choices: [
                { t: r`Algún paso, desde el surgimiento de la vida hasta su propagación por el espacio, es tan improbable que casi ninguna civilización lo supera.`, ok: true },
                { t: r`Un campo de fuerza que esconde civilizaciones alienígenas`, why: r`Es una idea estadística, no una barrera física.` },
                { t: r`El polvo de la Vía Láctea, que bloquea las señales extraterrestres`, why: r`El polvo bloquea la luz visible, pero las señales de radio se transmitirían.` },
              ],
              explain: r`Si el filtro está detrás de nosotros (digamos, el origen de la vida compleja), somos raros y afortunados. Si se avecina, es un mal augurio para nuestro futuro. Encontrar incluso vida sencilla en Marte o Europa sería una prueba de que los primeros pasos son fáciles.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La paradoja de Fermi",
              prompt: r`La galaxia tiene unos 13 mil millones de años e incluso un viaje interestelar lento podría cruzarla en decenas de millones de años. Enrico Fermi preguntó: si las civilizaciones son comunes, ¿dónde están todos? ¿Cuál es una explicación propuesta?`,
              choices: [
                { t: "Se han propuesto todas estas cosas: la vida es rara, las civilizaciones no duran, o están demasiado lejos o demasiado silenciosas para darse cuenta.", ok: true },
                { t: "Está solucionado: se han encontrado extraterrestres", why: "Nunca se ha encontrado evidencia confirmada de vida extraterrestre." },
                { t: "La galaxia es demasiado joven para la vida", why: "La galaxia es miles de millones de años más antigua que la Tierra, por lo que obviamente el tiempo no es el límite." },
              ],
              explain: r`Nadie lo sabe. Quizás la vida o la inteligencia sean extremadamente raras, quizás las civilizaciones sean de corta duración, quizás los viajes interestelares no sean prácticos o quizás no hayamos buscado lo suficientemente bien. Telescopios como el JWST están empezando a estudiar las atmósferas de los exoplanetas, buscando signos químicos de vida: la pregunta puede tener respuesta.`,
            },
          ],
          recap: [
            "La ecuación de Drake multiplica factores para estimar civilizaciones comunicantes.",
            "Ahora se miden los primeros factores. Las posteriores siguen siendo conjeturas.",
            "La paradoja de Fermi pregunta por qué no vemos señales de nadie.",
          ],
        },
      ],
    },
    {
      title: "¿De qué están hechos?",
      summary: "Densidades y una lente hecha de gravedad.",
      lessons: [
        {
          id: 'density',
          title: "Pesando mundos",
          summary: "La masa y el tamaño dan densidad.",
          icon: 'hand',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "La densidad de la Tierra",
              prompt: r`La masa de la Tierra es $5.97 \times 10^{24}$ kg y su radio es $6.37 \times 10^6$ m. ¿Cuál es su densidad promedio, en g/cm³? (1 g/cm³ = 1000 kg/m³.)`,
              unit: "gramos/cm³",
              answer: 5.97e24 / ((4 / 3) * Math.PI * 6.37e6 ** 3) / 1000,
              tol: 0.05,
              wrong: [{ v: 5.97e24 / ((4 / 3) * Math.PI * 6.37e6 ** 3), relTol: 0.02, why: "Eso está en kg/m³. Divide por 1000 para g/cm³." }, { v: 5.97e24 / (6.37e6 ** 3) / 1000, tol: 0.2, why: r`El volumen de una esfera es $\frac43\pi r^3$, no $r^3$.` }],
              hint: r`La densidad es masa ÷ volumen y el volumen de una esfera es $\frac43 \pi R^3$. Eso da kg/m³; divida por 1000 para obtener g/cm³.`,
              explain: r`Volumen $= \frac43 \pi (6.37 \times 10^6)^3 = 1.08 \times 10^{21}$ m³, por lo tanto densidad $= 5510$ kg/m³ $= 5.5$ g/cm³. Las rocas de la superficie pesan sólo unos 3 g/cm³, por lo que el interior de la Tierra debe ser mucho más denso: su núcleo de hierro.`,
            },
            {
              type: 'explain',
              title: "Dos métodos juntos",
              body: r`El método de tránsito proporciona el **radio** de un planeta (desde la profundidad de la inmersión). El método de oscilación da su **masa**. Mide ambos para el mismo planeta y conocerás su **densidad**, que te indica de qué está hecho:

- alrededor de 8 g/cm³ o más: principalmente hierro, como el núcleo de Mercurio,
- alrededor de 4-6 g/cm³: roca y hierro, como la Tierra,
- alrededor de 1-2 g/cm³: mucha agua o hielo, o roca envuelta en gas,
- por debajo de 1 g/cm³: principalmente hidrógeno y helio, como Saturno (¡que flotaría en un baño suficientemente grande!).

Los planetas grandes exprimen sus propios interiores, por lo que las composiciones reales necesitan modelos cuidadosos, pero la densidad es la primera pista.`,
            },
            {
              type: 'interactive',
              title: "El diagrama masa-radio",
              body: r`Los puntos grises son planetas de nuestro sistema solar; Las líneas discontinuas unen planetas de igual densidad. Establece la masa y el radio de un nuevo planeta. Haz uno con **la masa de Neptuno** pero con **la densidad de la Tierra**.`,
              widget: {
                kind: 'graph', xmin: -1.2, xmax: 2.8, ymin: -0.4, ymax: 1.2, grid: false, height: 340, padL: 50,
                axes: { xlabel: "masa (Tierras, escala logarítmica)", ylabel: "radio (Tierras, escala logarítmica)", xticks: 1, yticks: Math.log10(2), xAt: -1.2, yAt: -0.4, xfmt: (v) => String(Math.round(10 ** v * 10) / 10), yfmt: (v) => String(Math.round(10 ** v * 10) / 10) },
                params: {
                  lm: { min: -1, max: 2.7, step: 0.01, value: 1.6, label: "masa", color: 'coral', format: (v) => `${sig(10 ** v, 2)} M⊕` },
                  lr: { min: -0.3, max: 1.1, step: 0.005, value: 0.75, label: "radio", color: 'blue', format: (v) => `${sig(10 ** v, 2)} R⊕` },
                },
                curves: [8, 5.5, 1, 0.3].map((rho, i) => ({ f: (x) => (x + Math.log10(5.51 / rho)) / 3, color: ['muted', 'green', 'blue', 'violet'][i], dash: true, width: 1.5 })),
                extra: ({ plot, p, s }) => [
                  ...PLANETS.flatMap(([n, M, R]) => [s('circle', { cx: plot.X(Math.log10(M)), cy: plot.Y(Math.log10(R)), r: 4.5, class: 'fl-muted' }), n === 'Uranus' ? null : s('text', { x: plot.X(Math.log10(M)) + 7, y: plot.Y(Math.log10(R)) + (n === 'Venus' ? -6 : n === 'Earth' ? 14 : 4), class: 'tick', text: n })]),
                  ...[[8, "hierro", 14, 0.7], [5.5, "parecido a la tierra", -6, -0.45], [1, "agua", -6, 0.4], [0.3, "0,3 g/cm³", -6, 0.4]].map(([rho, t, dy, x]) => s('text', { x: plot.X(x), y: plot.Y((x + Math.log10(5.51 / rho)) / 3) + dy, class: 'tick', 'text-anchor': 'middle', text: t })),
                  s('circle', { cx: plot.X(p.lm), cy: plot.Y(p.lr), r: 8, class: 'fl-coral', stroke: 'var(--ink)', 'stroke-width': 2 }),
                ],
                readout: (p) => `Densidad **${dens(10 ** p.lm, 10 ** p.lr).toFixed(2)} g/cm³**`,
                goal: (p) => Math.abs(10 ** p.lm - 17.1) < 2 && Math.abs(dens(10 ** p.lm, 10 ** p.lr) - 5.5) < 0.6,
                hint: "Ajusta la masa en aproximadamente 17 Tierras, luego deslice el radio hasta que el punto se encuentre en la línea verde (similar a la Tierra).",
                solution: { lm: Math.log10(17.1), lr: Math.log10(2.58) },
              },
              explain: r`Misma densidad significa radio $\propto \sqrt[3]{\text{masa}}$: $\sqrt[3]{17.1} \approx 2.6$ Radios terrestres, mucho más pequeños que los 3,9 de Neptuno. Neptuno es más hinchado que la roca porque tiene una gruesa envoltura de hidrógeno, helio y hielo. (En realidad, un planeta rocoso de 17 masas terrestres se comprimiría y sería aún más pequeño).`,
            },
            {
              type: 'numeric',
              title: 'Kepler-10b',
              prompt: r`Kepler-10b, el primer planeta rocoso confirmado por la misión Kepler, tiene 3,3 veces la masa de la Tierra y 1,47 veces su radio. ¿Cuál es su densidad, en g/cm³? (Tierra: 5,51 g/cm³.)`,
              hint: r`La densidad es masa ÷ volumen y el volumen crece con el radio al cubo. Entonces la densidad es $5.51 \times \frac{3.3}{1.47^3}$ g/cm³.`,
              unit: "gramos/cm³",
              answer: dens(3.3, 1.47),
              tol: 0.1,
              wrong: [{ v: 5.51 * 3.3 / 1.47, tol: 0.1, why: r`El volumen crece como radio **al cubo**: dividir por $1.47^3$.` }, { v: 5.51 * 3.3 / 1.47 ** 2, tol: 0.1, why: r`El volumen crece con el radio al cubo, no al cuadrado.` }],
              explain: r`$5.51 \times \frac{3.3}{1.47^3} = 5.51 \times \frac{3.3}{3.18} \approx 5.7$ g/cm³: roca sólida y hierro, como la Tierra. Pero orbita su estrella en menos de un día, por lo que su superficie está lo suficientemente caliente como para derretir roca: rocosa, pero lejos de ser habitable.`,
            },
            {
              type: 'mcq',
              title: "Mini-Neptuno",
              prompt: r`Un planeta tiene 8 veces la masa de la Tierra y 2,5 veces su radio, lo que da una densidad de aproximadamente 2,8 g/cm³. ¿Qué es lo más probable que sea?`,
              choices: [
                { t: "Un núcleo rocoso envuelto en una gruesa capa de gas o agua.", ok: true },
                { t: "Una bola de hierro desnuda", why: "El hierro sería mucho más denso, alrededor de 8 g/cm³ o más." },
                { t: "Un gigante de hidrógeno puro como Júpiter", why: "Los gigantes de hidrógeno tienen densidades cercanas o inferiores a 1 g/cm³." },
              ],
              explain: r`Demasiado ligero para ser roca desnuda, demasiado denso para un gigante gaseoso: probablemente roca con una profunda envoltura de gas, agua o ambos, un "mini-Neptuno". Los planetas de tamaño comprendido entre la Tierra y Neptuno son los más comunes encontrados por Kepler, pero nuestro sistema solar no tiene ninguno.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un planeta que flota",
              prompt: r`Saturno tiene 95,2 veces la masa de la Tierra y 9,14 veces su radio. ¿Cuál es su densidad, en g/cm³? (Tierra: 5,51 g/cm³.)`,
              unit: "gramos/cm³",
              answer: dens(95.2, 9.14),
              tol: 0.02,
              wrong: [{ v: 5.51 * 95.2 / 9.14 ** 2, tol: 0.05, why: r`Dividir por el radio **al cubo**: $9.14^3 \approx 764$.` }],
              hint: r`$9.14^3 \approx 764$.`,
              explain: r`$5.51 \times \frac{95.2}{764} \approx 0.69$ g/cm³, menos que el agua. Algunos exoplanetas, los "super-puffs", son incluso más bajos, alrededor de 0,1 g/cm³, como el algodón de azúcar: gigantes gaseosos calientes cuyas atmósferas se han hinchado.`,
            },
          ],
          recap: [
            "Los tránsitos dan radio, las oscilaciones dan masa y juntos dan densidad.",
            "La densidad revela la composición: hierro, roca, agua o gas.",
            "Los mini-Neptunos (entre la Tierra y Neptuno en tamaño) son los planetas más comunes encontrados hasta ahora.",
          ],
        },
        {
          id: 'microlensing',
          title: "Microlente",
          summary: "La gravedad como lupa",
          icon: 'eye',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Doblando la luz de las estrellas",
              prompt: "La relatividad general de Einstein dice que la masa desvía el camino de la luz. ¿Qué sucede cuando una estrella pasa casi exactamente por delante de una estrella más distante?",
              choices: [
                { t: "La gravedad de la estrella más cercana enfoca la luz de la estrella distante, por lo que se ilumina temporalmente", ok: true },
                { t: "La estrella distante se esconde detrás de ella.", why: "Las estrellas son pequeñas comparadas con las distancias; En cambio, la luz se curva alrededor de la estrella más cercana." },
                { t: "Nada: las estrellas son demasiado ligeras para desviar la luz.", why: "En 1919, los observadores midieron cómo el Sol desvía la luz de las estrellas en la cantidad que predijo Einstein." },
              ],
              explain: r`La estrella del primer plano actúa como una lente, desviando la luz de la estrella del fondo hacia nosotros desde varias direcciones, por lo que la estrella del fondo se ilumina durante algunas semanas. Einstein descubrió el efecto en 1936, pero pensó que nunca se observaría. Hoy en día, los estudios observan cientos de millones de estrellas hacia el centro de la galaxia y ven miles de eventos al año.`,
            },
            {
              type: 'interactive',
              title: "Una curva de luz tipo lente",
              body: r`La estrella del fondo se mueve detrás de la lente. Su aproximación más cercana, $u_0$, se mide en unidades del **radio de Einstein** de la lente (el anillo que formaría una estrella exactamente alineada). Haz que la estrella brille más de **10 veces** en su punto máximo.`,
              widget: {
                kind: 'graph', xmin: -2, xmax: 2, ymin: 0, ymax: 14, grid: false, height: 300, padL: 46,
                axes: { xlabel: "tiempo (tiempos de cruce de Einstein)", ylabel: "aumento", xticks: 1, yticks: 2 },
                params: { u0: { min: 0.05, max: 1.5, step: 0.01, value: 0.7, label: "aproximación más cercana u₀", color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (t, p) => Math.min(14, magnif(Math.hypot(t, p.u0))), color: 'violet', width: 3, n: 400 }, { f: () => 1, color: 'muted', dash: true }],
                readout: (p) => `Aumento máximo **${magnif(p.u0).toFixed(1)}×**`,
                goal: (p) => magnif(p.u0) > 10,
                hint: r`El aumento máximo es aproximadamente $1/u_0$ para un $u_0$ pequeño.`,
                solution: { u0: 0.08 },
              },
              explain: r`Para una aproximación cercana, el aumento máximo es aproximadamente $\frac{1}{u_0}$, por lo que necesita $u_0 \lesssim 0.1$. Estos eventos de gran aumento son muy apreciados: la luz pasa muy cerca de la estrella de la lente, donde los planetas a su alrededor tienen más posibilidades de añadir su propio pico corto a la curva.`,
            },
            {
              type: 'numeric',
              title: "En el radio de Einstein",
              prompt: r`La ampliación es $A = \dfrac{u^2 + 2}{u\sqrt{u^2 + 4}}$. ¿Qué sucede cuando la estrella del fondo está exactamente a un radio de Einstein de distancia ($u = 1$)? (3 decimales).`,
              answer: magnif(1),
              tol: 0.002,
              wrong: [{ v: 1, why: "Todavía hay algo de brillo en u = 1." }, { v: 1.5, tol: 0.002, why: r`$\sqrt{1 + 4} = \sqrt5 \approx 2.236$, entonces $A = \frac{3}{2.236}$.` }],
              explain: r`$A = \frac{3}{\sqrt5} \approx 1.342$: un brillo del 34%. Los astrónomos suelen definir un "evento" como el tiempo que la estrella pasa dentro de un radio de Einstein, normalmente unas pocas semanas para una estrella lente en nuestra galaxia.`,
            },
            {
              type: 'explain',
              title: "Planetas en el problema",
              body: r`Si la estrella lente tiene un planeta, el planeta actúa como una pequeña lente adicional. Cuando la luz de la estrella de fondo pasa cerca de ella, la curva suave sufre un breve **pico o caída** que dura de horas a días.

La microlente tiene ventajas especiales:
- Encuentra planetas a distancias de la Tierra a Júpiter de sus estrellas, lo que dificulta los tránsitos y las oscilaciones.
- Detecta planetas a miles de años luz de distancia, e incluso **planetas que flotan libremente** sin ninguna estrella.
- Pero cada evento ocurre sólo **una vez**: la alineación nunca se repite, por lo que el planeta nunca podrá volver a observarse.

Se espera que el Telescopio Espacial Romano Nancy Grace de la NASA encuentre más de mil planetas de esta manera.`,
            },
            {
              type: 'mcq',
              title: "Nunca más",
              prompt: "¿Por qué los astrónomos no pueden observar un planeta con microlente por segunda vez?",
              choices: [
                { t: "La lente y las estrellas del fondo se separan y es muy poco probable que vuelvan a alinearse", ok: true },
                { t: "Las lentes destruyen el planeta", why: "Las lentes simplemente desvían la luz que pasa. No le hace nada al planeta." },
                { t: "Los planetas solo se iluminan una vez en su vida por ley", why: "No existe tal ley: lo que pasa es que alineaciones tan precisas son extremadamente raras." },
              ],
              explain: r`La alineación depende de las posiciones exactas de dos estrellas separadas por miles de años luz, ambas moviéndose a través de la galaxia. Una vez que se separan, esa formación en particular prácticamente nunca vuelve a repetirse. Por tanto, la medición es un censo estadístico, no una forma de estudiar mundos individuales en detalle.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un pase cercano",
              prompt: r`¿Cuál es el aumento máximo para una aproximación más cercana a $u_0 = 0.1$? (2 decimales.)`,
              answer: magnif(0.1),
              tol: 0.006,
              wrong: [{ v: 1 / 0.1, tol: 0.004, why: r`$1/u_0 = 10$ es la aproximación. Utilice la fórmula completa: $\frac{0.01 + 2}{0.1\sqrt{4.01}}$.` }],
              hint: r`$A = \frac{u^2 + 2}{u\sqrt{u^2 + 4}}$ con $u = 0.1$: $\sqrt{4.01} \approx 2.0025$.`,
              explain: r`$A = \frac{2.01}{0.1 \times 2.0025} \approx 10.04$, muy cercano a la aproximación $\frac{1}{u_0}$. Los eventos récord tienen aumentos de miles, cuando la alineación es mejor que una parte en mil del radio de Einstein.`,
            },
          ],
          recap: [
            "La gravedad de una estrella en primer plano puede magnificar una estrella en segundo plano: microlente.",
            r`Ampliación $A = \frac{u^2 + 2}{u\sqrt{u^2 + 4}}$, aproximadamente $1/u_0$ en la cima para pases cercanos.`,
            "Los planetas alrededor de la lente añaden breves destellos; cada evento ocurre solo una vez.",
          ],
        },
        {
          id: 'direct-imaging',
          title: "Fotografiar planetas",
          summary: "Imagen directa",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Una luciérnaga junto a un reflector",
              body: r`La mayoría de los exoplanetas se encuentran indirectamente, por el efecto que ejercen sobre su estrella. Tomar una **foto** real de uno es mucho más difícil, por dos razones:
- **contraste**: una estrella similar al Sol eclipsa a un planeta similar a la Tierra aproximadamente 10 mil millones de veces en luz visible;
- **separación**: el planeta se encuentra a un pequeño ángulo de su estrella. Un planeta en $a$ AU de una estrella a $d$ pársecs de distancia aparece a $\frac{a}{d}$ segundos de arco (así es como se define el pársec).

Los astrónomos bloquean la luz de las estrellas con un **coronógrafo** y una imagen en el infrarrojo, donde los planetas jóvenes brillan con su propio calor.`,
            },
            {
              type: 'numeric',
              title: "Un Júpiter lejano",
              prompt: r`Un planeta similar a Júpiter orbita a 5 AU de una estrella a 10 pársecs de distancia. ¿Cuál es su separación angular de la estrella, en segundos de arco?`,
              hint: r`Desde la primera diapositiva de esta lección: un planeta $a$ AU de una estrella a $d$ pársecs de distancia aparece a $\frac{a}{d}$ segundos de arco de ella.`,
              unit: '″',
              answer: 0.5,
              tol: 0.001,
              explain: r`$\frac{5}{10} = 0.5$ segundos de arco, aproximadamente el ancho de una moneda vista desde 10 km de distancia.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Qué tamaño tiene un telescopio?",
              prompt: r`Un coronógrafo puede encontrar planetas sólo más allá de $3\lambda/D$ de la estrella. Observando a $\lambda = 1.6$ µm, encuentre el diámetro de telescopio más pequeño $D$ que puede alcanzar un planeta similar a la Tierra (1 AU) alrededor de una estrella **a 10 pársecs** de distancia.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.25, xmax: 0.25, ymin: -0.25, ymax: 0.25, grid: false, axes: false, maxWidth: 340, pad: 6,
                params: { D: { min: 1, max: 40, step: 0.1, value: 4, label: "diámetro del telescopio", color: 'violet', format: (v) => `${v.toFixed(1)} m` } },
                extra: ({ plot, p, s }) => { const iwa = (3 * 1.6e-6 * 206265) / p.D; return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(iwa) - plot.X(0), class: 'fl-ink', opacity: 0.85 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(0.1) - plot.X(0), fill: 'none', stroke: 'var(--teal)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }), s('circle', { cx: plot.X(0.1), cy: plot.Y(0), r: 5, class: iwa <= 0.1 ? 'fl-teal' : 'fl-muted' }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 4, class: 'fl-amber' })]; },
                readout: (p) => { const iwa = (3 * 1.6e-6 * 206265) / p.D; return `separación detectable más cercana **${iwa.toFixed(3)}″** · planeta a 0.100″ · ${iwa <= 0.1 ? 'visible!' : "escondido detrás de la máscara"}`; },
                goal: (p) => Math.abs(p.D - 9.9) < 0.06,
                hint: r`Resuelva $\frac{3 \times 1.6 \times 10^{-6}}{D}$ radianes $= 0.1$″, con 1 rad $= 206{,}265$″.`,
                solution: { D: 9.9 },
              },
              explain: r`$D = \frac{3 \times 1.6 \times 10^{-6} \times 206{,}265}{0.1} \approx 9.9$ m: tan grande como los telescopios más grandes de la actualidad. Y eso sólo soluciona la separación; bloquear el resplandor diez mil millones de veces es aún más difícil, razón por la cual obtener imágenes de un gemelo de la Tierra es un objetivo para la próxima generación de telescopios y misiones espaciales de 30 a 40 m.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué jóvenes gigantes?",
              prompt: r`Casi todos los planetas fotografiados directamente son planetas jóvenes y masivos, lejos de sus estrellas. ¿Por qué?`,
              choices: [
                { t: "Todavía están calientes después de formarse, por lo que brillan intensamente en el infrarrojo y sus amplias órbitas los alejan del resplandor.", ok: true },
                { t: "Los planetas viejos no reflejan la luz", why: "Reflejan la luz de las estrellas, pero es extremadamente débil en comparación con la estrella." },
                { t: "Las estrellas jóvenes son más tenues", why: "La clave son los planetas: los gigantes jóvenes son calientes y brillantes en el infrarrojo." },
              ],
              explain: r`Un Júpiter joven puede ser miles de veces más brillante en el infrarrojo que uno viejo, lo que reduce el contraste a alrededor de un millón o menos. Los cuatro planetas de HR 8799, fotografiados por primera vez en 2008, son un ejemplo famoso.`,
            },
            {
              type: 'numeric',
              title: "En magnitudes",
              prompt: r`Los astrónomos miden el brillo en magnitudes: un factor de 100 son 5 magnitudes, por lo que una relación $R$ es $2.5\log_{10} R$ magnitudes. ¿Cuántas magnitudes más débil que el Sol es una gemela de la Tierra (10 mil millones de veces más débil)?`,
              answer: 25,
              tol: 0.01,
              explain: r`Magnitudes $2.5 \times \log_{10}(10^{10}) = 2.5 \times 10 = 25$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: 'HR 8799',
              prompt: r`El planeta más externo fotografiado, HR 8799, orbita a unas 68 AU de su estrella, que está a 41 pársecs de distancia. ¿Cuál es su separación angular, en segundos de arco? (2 decimales.)`,
              unit: '″',
              answer: 68 / 41,
              tol: 0.01,
              explain: r`$\frac{68}{41} \approx 1.66$″: lo suficientemente ancho y el joven planeta lo suficientemente brillante como para que telescopios de 8 a 10 m con óptica adaptativa puedan verlo directamente.`,
            },
          ],
          recap: [
            "Separación en segundos de arco = tamaño de la órbita en AU ÷ distancia en parsecs.",
            "Los coronógrafos necesitan el planeta más allá de unos pocos λ/D, por lo que los grandes telescopios son importantes.",
            "Los gigantes jóvenes y calientes en órbitas amplias son los más fáciles de fotografiar.",
          ],
        },
      ],
    },
  ],
};
