import { fix } from '../lib/svg.js';
const r = String.raw;
const G = 9.8;
const speed = (lam, d) => Math.sqrt(((G * lam) / (2 * Math.PI)) * Math.tanh((2 * Math.PI * d) / lam));
const hours = (d) => 1.06e7 / Math.sqrt(G * d) / 3600; // 10,600 km crossing

const D = Math.PI / 180;
// deep-water group speed for period T (s)
const cg = (T) => (G * T) / (4 * Math.PI);
const swellDelay = (km) => (km * 1000) * (1 / cg(12) - 1 / cg(16)) / 3600; // hours between 16 s and 12 s swell
// wave power per metre of crest (kW/m), significant height H (m), period T (s)
const wavePower = (H, T) => (1025 * G * G * H * H * T) / (64 * Math.PI) / 1000;
// refraction of a crest from 20 m deep water at 40° into depth d2
const refrAngle = (d2) => Math.asin(Math.sqrt(d2 / 20) * Math.sin(40 * D)) / D;

export default {
  id: 'oceanwaves',
  subject: 'physics',
  title: "Olas y tsunamis",
  level: "Intermedio",
  cover: 'oceanwaves',
  tagline: "Por qué los tsunamis cruzan océanos a la velocidad de un jet, por qué las olas rompen y se alinean con las playas, cómo el oleaje revela tormentas distantes y cuánta energía transportan las olas.",
  description: r`Las olas del océano transportan energía a lo largo de miles de kilómetros, mientras que el agua misma apenas se mueve. Aprenda cómo las partículas de agua giran cuando pasa una ola, por qué la velocidad de la ola depende de la profundidad, cómo un tsunami de un metro de altura en medio del océano se convierte en un muro de agua en la costa, por qué las olas se inclinan hacia las playas, qué hace que las olas rebeldes, cómo los tiempos de llegada del oleaje señalan una tormenta a miles de kilómetros de distancia y cuánta energía transportan las olas.`,
  prereq: "Ondas y oscilaciones",
  chapters: [
    {
      title: "Cómo se mueven las olas del agua",
      summary: "Órbitas y velocidades.",
      lessons: [
        {
          id: 'orbits',
          title: "Círculos en el agua",
          summary: "La energía se mueve, el agua no.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Balanceándose, no viajando",
              body: r`Observa una gaviota flotante mientras pasan las olas: sube y baja, moviéndose ligeramente hacia adelante en cada cresta y hacia atrás en cada valle, pero apenas viaja a ninguna parte. En aguas profundas, cada trozo de agua se mueve en un **círculo** cuando pasa una ola. La **energía** de la ola avanza; la mayor parte del agua permanece quieta.

Los círculos se reducen rápidamente con la profundidad: aproximadamente media longitud de onda hacia abajo, el movimiento casi desaparece. Por eso los submarinos resisten las tormentas buceando.`,
            },
            {
              type: 'mcq',
              title: "En el fondo",
              prompt: r`Las olas del océano tienen longitudes de onda de unos 100 m. ¿A qué profundidad llega aproximadamente el movimiento del agua?`,
              choices: [
                { t: "A unos 50 m: por debajo de media longitud de onda, el agua apenas se mueve", ok: true },
                { t: "Todo el camino hasta el fondo del mar, kilómetros de profundidad", why: "En aguas profundas, el movimiento circular se reduce exponencialmente con la profundidad y desaparece en aproximadamente media longitud de onda." },
                { t: "Sólo los primeros centímetros", why: "El movimiento se extiende mucho más profundamente: aproximadamente hasta media longitud de onda." },
              ],
              explain: r`A una profundidad de media longitud de onda, los círculos tienen sólo aproximadamente el 4% de su tamaño en la superficie ($e^{-\pi} \approx 0.04$). El agua es "profunda" para una ola cuando la profundidad excede aproximadamente la mitad de su longitud de onda, lo cual es muy importante para la velocidad, como veremos.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Mira el agua",
              body: r`Cada punto es una porción de agua bajo una ola que pasa. Avanza el tiempo y sigue un punto.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 20, ymin: -7, ymax: 2.2, grid: false, axes: false, maxWidth: 620,
                params: { t: { min: 0, max: 2, step: 0.02, value: 0, label: "tiempo (períodos)", color: 'blue', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => {
                  const k = (2 * Math.PI) / 10, a = 1.2, ph = 2 * Math.PI * p.t, els = [];
                  const surf = [];
                  for (let x = 0; x <= 20; x += 0.1) surf.push(`${surf.length ? 'L' : 'M'}${plot.X(x)} ${plot.Y(a * Math.cos(k * x - ph))}`);
                  els.push(s('path', { d: `${surf.join('')} L${plot.X(20)} ${plot.Y(-7)} L${plot.X(0)} ${plot.Y(-7)} Z`, class: 'fl-blue-soft' }));
                  els.push(s('path', { d: surf.join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }));
                  for (const z0 of [0, -1.5, -3, -4.5, -6]) for (let x0 = 1; x0 < 20; x0 += 2) {
                    const r0 = a * Math.exp(k * z0), th = k * x0 - ph;
                    if (x0 === 5) els.push(s('circle', { cx: plot.X(x0), cy: plot.Y(z0), r: (plot.X(r0) - plot.X(0)), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }));
                    els.push(s('circle', { cx: plot.X(x0 - r0 * Math.sin(th)), cy: plot.Y(z0 + r0 * Math.cos(th)), r: x0 === 5 ? 6 : 4, class: x0 === 5 ? 'fl-coral' : 'fl-ink' }));
                  }
                  return els;
                },
              },
              after: r`Las crestas marchan hacia la derecha, pero cada parcela simplemente recorre su propio círculo y regresa al punto de partida después de cada período. Los círculos se reducen rápidamente con la profundidad: la fila inferior apenas se mueve.`,
            },
            {
              type: 'numeric',
              title: "Un cuarto de longitud de onda hacia abajo",
              prompt: r`En aguas profundas, el tamaño del círculo se reduce como $e^{-2\pi z/\lambda}$ en la profundidad $z$. A un cuarto de longitud de onda hacia abajo, ¿qué porcentaje del tamaño del círculo de la superficie queda? (Porcentaje entero más cercano).`,
              unit: '%',
              answer: Math.round(100 * Math.exp(-Math.PI / 2)),
              tol: 0.6,
              wrong: [{ v: 75, why: r`Se contrae exponencialmente, no linealmente: $e^{-\pi/2}$.` }, { v: 4, why: r`Eso es a media longitud de onda, $e^{-\pi}$.` }],
              explain: r`$e^{-\pi/2} \approx 0.21$: sólo el 21% a un cuarto de longitud de onda y aproximadamente el 4% a media longitud de onda.`,
            },
            {
              type: 'numeric',
              title: "Cabalgando una tormenta",
              prompt: r`Bajo olas de aguas profundas, las órbitas se reducen en un factor $e^{-2\pi z/\lambda}$ a una profundidad $z$. Un submarino quiere que el movimiento de las olas de una tormenta a 100 m sea solo el **1%** de su valor en superficie. ¿A qué profundidad debe llegar, en metros? (Metro más cercano.)`,
              hint: r`Resuelva $e^{-2\pi z/\lambda} = 0.01$ tomando el logaritmo natural de ambos lados: $\frac{2\pi z}{\lambda} = \ln 100$.`,
              unit: 'm',
              answer: (100 * Math.log(100)) / (2 * Math.PI),
              tol: 0.6,
              wrong: [{ v: 50, why: r`A media longitud de onda el movimiento sigue siendo aproximadamente el 4% del valor de la superficie. Resuelve $e^{-2\pi z/100} = 0.01$.` }],
              explain: r`$e^{-2\pi z/100} = 0.01$ da $z = \frac{100 \ln 100}{2\pi} \approx \frac{100 \times 4.61}{6.28} \approx 73$ m. Cada 37 m adicionales (aproximadamente $\frac{\lambda}{2.7}$) reduce el movimiento diez veces, razón por la cual los submarinos simplemente se sumergen para escapar de las tormentas y por qué los nadadores pueden agacharse bajo las olas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Momento del oleaje",
              prompt: r`Para las olas de aguas profundas, el período y la longitud de onda están vinculados por $T = \sqrt{\frac{2\pi\lambda}{g}}$. ¿Cuál es el período de un oleaje con una longitud de onda de 100 m? (1 decimal).`,
              unit: 's',
              answer: Math.sqrt((2 * Math.PI * 100) / G),
              tol: 0.05,
              wrong: [{ v: 64.1, tol: 0.2, why: "Saca la raíz cuadrada." }],
              explain: r`$\sqrt{\frac{2\pi \times 100}{9.8}} \approx 8.0$ s. Mide los espacios entre las olas en una playa y podrás calcular la longitud de onda del oleaje en el mar: $\lambda = \frac{gT^2}{2\pi} \approx 1.56\,T^2$ metros.`,
            },
          ],
          recap: [
            "Las partículas de agua se mueven en círculos cuando pasa una ola; La energía viaja, el agua no.",
            "El movimiento desaparece aproximadamente media longitud de onda hacia abajo.",
            "El agua se considera “profunda” cuando la profundidad excede la mitad de la longitud de onda.",
            r`Período de aguas profundas: $T = \sqrt{2\pi\lambda/g}$.`,
          ],
        },
        {
          id: 'speed',
          title: "Olas en aguas profundas y someras",
          summary: "La velocidad depende de la profundidad.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dos regímenes",
              body: r`Las ondas del agua son inusuales: su velocidad depende de la longitud de onda **y** la profundidad. La fórmula completa es $v = \sqrt{\frac{g\lambda}{2\pi}\tanh\frac{2\pi d}{\lambda}}$, pero tiene dos límites simples:

- **Aguas profundas** ($d \gg \lambda$): $v = \sqrt{\dfrac{g\lambda}{2\pi}}$. Las ondas más largas viajan más rápido.
- **Aguas poco profundas** ($d \ll \lambda$): $v = \sqrt{g d}$. Todas las olas viajan a la misma velocidad, determinada únicamente por la profundidad.

Cambia la longitud de onda.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 150, ymin: 0, ymax: 28, grid: 25, gridY: 5, height: 280, padL: 48,
                axes: { xlabel: "profundidad (m)", ylabel: "velocidad (m/s)" },
                params: { lam: { min: 20, max: 400, step: 10, value: 100, label: "longitud de onda", color: 'violet', format: (v) => `${v} m` } },
                curves: [
                  { f: (d) => Math.sqrt(G * d), color: 'teal', dash: true, width: 2 },
                  { f: (d, p) => Math.sqrt((G * p.lam) / (2 * Math.PI)), color: 'coral', dash: true, width: 2 },
                  { f: (d, p) => speed(p.lam, d), color: 'violet', width: 3.5 },
                ],
                readout: (p) => r`velocidad en aguas profundas $\sqrt{g\lambda/2\pi} = ${Math.sqrt((G * p.lam) / (2 * Math.PI)).toFixed(1)}$ m/s; $\;$ la ola "siente" el fondo debajo aproximadamente ${(p.lam / 2).toFixed(0)} m`,
              },
              after: r`La curva violeta sigue la fórmula de aguas poco profundas (verde azulado) para profundidades pequeñas, luego se nivela a la velocidad de aguas profundas (coral) una vez que la profundidad pasa aproximadamente la mitad de una longitud de onda. Las olas largas del océano provenientes de tormentas distantes superan a las olas más cortas, por lo que los surfistas ven llegar primero las olas más grandes y más largas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cruzando el Pacífico",
              prompt: r`Los tsunamis tienen longitudes de onda de 100 a 500 km, por lo que incluso las profundidades del océano son "poco profundas" para ellos: $v = \sqrt{gd}$. El tsunami chileno de 1960 cruzó unos 10.600 kilómetros del Pacífico hasta Hawaii en unas 15 horas. Encuentra la profundidad promedio del océano que da este tiempo de viaje.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6000, ymin: 0, ymax: 46, grid: 1000, gridY: 10, height: 280, padL: 48,
                axes: { xlabel: "profundidad del océano (m)", ylabel: "horas" },
                params: { d: { min: 500, max: 6000, step: 100, value: 1500, label: "profundidad promedio", color: 'blue', format: (v) => `${v} m` } },
                curves: [{ f: (d) => hours(d), from: () => 300, color: 'blue', width: 3 }, { f: () => 15, color: 'coral', dash: true, width: 2 }],
                points: [{ x: (p) => p.d, y: (p) => hours(p.d), color: 'blue' }],
                readout: (p) => r`$v = \sqrt{9.8 \times ${p.d}} = ${Math.sqrt(G * p.d).toFixed(0)}$ m/s $= ${(Math.sqrt(G * p.d) * 3.6).toFixed(0)}$ km/h $\;\Rightarrow\;$ ${hours(p.d).toFixed(1)} horas`,
                goal: (p) => Math.abs(hours(p.d) - 15) < 0.1,
                hint: r`Necesitas $v = \frac{1.06 \times 10^7 \text{ m}}{15 \times 3600 \text{ s}} \approx 196$ m/s. Entonces $d = \frac{v^2}{g}$.`,
                solution: { d: 3900 },
              },
              explain: r`Una profundidad media de unos **3900 m** da $\sqrt{9.8 \times 3900} \approx 196$ m/s, unos 700 km/h: tan rápido como un avión de pasajeros. Los centros de alerta utilizan exactamente este cálculo para predecir cuándo llegará un tsunami a cada costa.`,
            },
            {
              type: 'numeric',
              title: "Velocidad del período",
              prompt: r`En aguas profundas, la velocidad de una ola también se puede escribir $v = \frac{gT}{2\pi}$. ¿A qué velocidad viaja un oleaje de 10 segundos? (1 decimal).`,
              unit: 'm/s',
              answer: (G * 10) / (2 * Math.PI),
              tol: 0.05,
              wrong: [{ v: 98, why: r`Dividir por $2\pi$.` }],
              explain: r`$\frac{9.8 \times 10}{2\pi} \approx 15.6$ m/s, unos 56 km/h. El período es fácil de medir desde una playa o una boya, por eso los pronosticadores utilizan esta forma.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto duran las olas?",
              prompt: r`En aguas profundas, una onda de período $T$ tiene una longitud de onda $\lambda = \frac{gT^2}{2\pi}$. ¿Cuánto duran las olas del océano de 10 segundos, en metros? (Metro más cercano.)`,
              unit: 'm',
              answer: 9.8 * 100 / (2 * Math.PI),
              tol: 1,
              explain: r`$\frac{9.8 \times 100}{2\pi} \approx 156$ m entre crestas, desplazándose a unos 15,6 m/s. Oleajes largos como estos pueden cruzar océanos enteros después de una tormenta distante y llegar como un oleaje perfectamente regular.`,
            },
            {
              type: 'numeric',
              title: "La velocidad de un tsunami",
              prompt: r`Un tsunami es una ola en aguas poco profundas, incluso en las profundidades del océano, que viaja a $\sqrt{gh}$. ¿A qué velocidad cruza el océano a 4000 m de profundidad, en km/h? (10 más cercano.)`,
              unit: "kilómetros por hora",
              answer: Math.sqrt(9.8 * 4000) * 3.6,
              tol: 5,
              explain: r`$\sqrt{9.8 \times 4000} \approx 198$ m/s $\approx 710$ km/h, tan rápido como un avión de pasajeros. Puede cruzar el Pacífico en menos de un día.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Lo suficientemente superficial?",
              prompt: r`Una ola con una longitud de onda de 40 m entra en un puerto de 2 m de profundidad. ¿Es allí una ola de aguas poco profundas ($d < \lambda/20$ es una regla común)? Si es así, ¿cuál es su velocidad? (1 decimal).`,
              unit: 'm/s',
              answer: Math.sqrt(G * 2),
              tol: 0.05,
              wrong: [{ v: Math.sqrt((G * 40) / (2 * Math.PI)), tol: 0.05, why: "Esa es la velocidad en aguas profundas. A 2 m (exactamente λ/20) se aplica la fórmula de poca profundidad." }],
              explain: r`$\frac{40}{20} = 2$ m, por lo que es (simplemente) poco profundo: $v = \sqrt{9.8 \times 2} \approx 4.4$ m/s, mucho más lento que su velocidad en aguas profundas de 7,9 m/s.`,
            },
          ],
          recap: [
            r`Aguas profundas: $v = \sqrt{g\lambda/2\pi}$. Aguas poco profundas: $v = \sqrt{gd}$.`,
            "Los tsunamis son olas de aguas poco profundas, incluso en las profundidades del océano.",
            "En 4 km de agua, un tsunami se propaga a unos 700 km/h.",
          ],
        },
      ],
    },
    {
      title: "Las olas se encuentran con la orilla",
      summary: "Shoaling, refracción y extremos.",
      lessons: [
        {
          id: 'shoaling',
          title: "Por qué crecen y rompen las olas",
          summary: "¿Por qué los tsunamis se elevan en la costa?",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Ralentizando, acumulando",
              body: r`Cuando una ola se adentra en aguas menos profundas, disminuye su velocidad. La parte posterior de la ola alcanza al frente, la longitud de onda se acorta y la misma energía se comprime en un volumen más pequeño de agua, por lo que la ola crece **más alta**. Esto es **banco de arena**. Para olas de aguas poco profundas, la altura crece aproximadamente como
$$H \propto d^{-1/4}$$
(Ley de Green). Finalmente, cuando la altura alcanza aproximadamente 0,8 de la profundidad, la cresta supera a la base y la ola **rompe**.`,
            },
            {
              type: 'numeric',
              title: "Llega un tsunami",
              prompt: r`Un tsunami tiene 1 m de altura en agua a 4000 m de profundidad. Usando la ley de Green, $H \propto d^{-1/4}$, ¿a qué altura llega cuando llega al agua a 10 m de profundidad? (1 decimal).`,
              unit: 'm',
              answer: 400 ** 0.25,
              tol: 0.06,
              wrong: [{ v: 400, why: r`La profundidad cae 400 veces, pero la altura crece sólo como la cuarta raíz: $400^{1/4}$.` }, { v: 20, why: r`Ese es $\sqrt{400}$. La ley de Green utiliza la raíz cuarta.` }],
              explain: r`$H = 1 \times \left(\frac{4000}{10}\right)^{1/4} = 400^{1/4} \approx 4.5$ m, y sigue creciendo en aguas aún menos profundas. Un barco en el mar podría ni siquiera notar el paso de un tsunami por debajo de él, debido a que su pendiente es muy suave en una longitud de onda de 200 km. En la costa se vuelve devastador, en parte porque toda la ola larga continúa llegando a la orilla durante muchos minutos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cinco metros de altura",
              prompt: r`Ese tsunami de 1 m (en 4000 m de agua) se dirige hacia la costa. Arrastra a lo largo de la curva para encontrar la profundidad a la que la ley de Green hace que tenga **5 m** de altura.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 10, grid: 5, gridY: 1, height: 260, axes: { xlabel: "profundidad del agua (m)", ylabel: "altura del tsunami (m)" },
                params: { d: { min: 1, max: 50, step: 0.1, value: 30, slider: false } },
                curves: [{ f: (d) => (4000 / d) ** 0.25, from: 0.3, color: 'blue', width: 3 }, { f: () => 5, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.d, y: (p) => (4000 / p.d) ** 0.25, drag: { x: 'd' }, color: 'coral' }],
                readout: (p) => r`profundidad $${p.d.toFixed(1)}$ m: altura $\left(\frac{4000}{${p.d.toFixed(1)}}\right)^{1/4} = ${((4000 / p.d) ** 0.25).toFixed(2)}$ m`,
                goal: (p) => Math.abs((4000 / p.d) ** 0.25 - 5) < 0.05,
                hint: r`Resuelve $\left(\frac{4000}{d}\right)^{1/4} = 5$: $d = \frac{4000}{5^4}$.`,
                solution: { d: 6.4 },
              },
              explain: r`$d = \frac{4000}{625} = 6.4$m. La cuarta raíz hace que el crecimiento sea lento al principio y luego rápido en los últimos metros de profundidad, justo donde está la gente.`,
            },
            {
              type: 'numeric',
              title: "Donde se rompe",
              prompt: r`Una ola de 2 m de altura se acerca a una playa de suave pendiente. Usando la regla de que las olas rompen cuando la altura ≈ 0,8 × profundidad, ¿a qué profundidad rompen?`,
              unit: 'm',
              answer: 2.5,
              wrong: [{ v: 1.6, why: "Eso es 0,8 × 2. Necesitas profundidad = altura ÷ 0,8." }],
              explain: r`$d = \frac{2}{0.8} = 2.5$m. Los surfistas buscan dónde empiezan a romper las olas para juzgar la profundidad, y los bancos de arena aparecen como líneas de olas que rompen temprano.`,
            },
            {
              type: 'numeric',
              title: "La ley de Green",
              prompt: r`A medida que una ola larga se mueve hacia aguas menos profundas, su altura crece como $h^{-1/4}$ (ley de Green). ¿En qué factor crece una ola que se mueve desde un agua de 3000 m de profundidad hasta un agua de 30 m de profundidad? (2 decimales.)`,
              answer: Math.pow(100, 0.25),
              tol: 0.01,
              wrong: [{ v: 100, tol: 0.5, why: "Esa es la relación de profundidad en sí. La ley de Green tiene su raíz cuarta." }, { v: 10, tol: 0.05, why: r`Esa es la raíz cuadrada de la relación de profundidad. La ley de Green utiliza la raíz cuarta: $100^{1/4}$.` }],
              explain: r`$\left(\frac{3000}{30}\right)^{1/4} = 100^{1/4} = \sqrt{10} \approx 3.16$. Una caída de cien veces en profundidad sólo triplica la altura: la cuarta raíz domina las proporciones grandes, por lo que la mayor parte del crecimiento se produce en los últimos metros.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El mar retrocede",
              prompt: r`Antes de algunos tsunamis, el mar retrocede repentinamente, dejando al descubierto el fondo marino. ¿Qué significa eso?`,
              choices: [
                { t: "El valle de la ola ha llegado primero; La cresta llegará en cuestión de minutos, por lo que la gente debe dirigirse a terreno elevado inmediatamente.", ok: true },
                { t: "El peligro ha pasado", why: "Es todo lo contrario: la cima está en camino." },
                { t: "La marea ha bajado temprano", why: "Las mareas tardan horas. Una retirada repentina en cuestión de minutos es una señal de alerta de tsunami." },
              ],
              explain: r`Puede llegar primero el valle de la onda, lo que explica el retroceso del agua. En 2004, una niña británica de 10 años, Tilly Smith, reconoció el retroceso del mar en una lección de geografía y advirtió a la gente en una playa de Tailandia, salvando alrededor de cien vidas.`,
            },
          ],
          recap: [
            "Las olas disminuyen y crecen a medida que el agua se vuelve menos profunda (bajíos).",
            r`Ley de Green: $H \propto d^{-1/4}$.`,
            "Las olas rompen cuando su altura alcanza aproximadamente el 0,8 de la profundidad.",
          ],
        },
        {
          id: 'refraction',
          title: "Por qué giran las olas al acercarse a la costa",
          summary: "Refracción de ondas",
          icon: 'right',
          steps: [
            {
              type: 'mcq',
              title: "Alineado con la orilla",
              prompt: r`En el mar, las olas pueden acercarse a la playa en ángulo. Sin embargo, cuando se rompen, las crestas son casi paralelas a la costa. ¿Por qué?`,
              choices: [
                { t: "La parte de cada cresta en aguas menos profundas se desacelera primero, por lo que la cresta gira para mirar hacia la orilla.", ok: true },
                { t: "El viento siempre sopla directo en la playa.", why: "Las marejadas pueden provenir de tormentas lejanas y en cualquier ángulo. El giro se produce cerca de la orilla." },
                { t: "Las olas se reflejan en el fondo del mar.", why: "Es refracción, no reflexión: diferentes partes de la cresta se mueven a diferentes velocidades." },
              ],
              hint: "Recuerda lecciones anteriores: las olas disminuyen en aguas menos profundas. Una cresta que llega en ángulo tiene un extremo en aguas menos profundas que el otro. ¿Qué hace ese extremo más lento?",
              explain: r`Dado que la velocidad depende de la profundidad, el extremo de una cresta en aguas poco profundas se retrasa mientras que el extremo en aguas más profundas continúa, por lo que la cresta gira, como la luz que se dobla cuando entra en el vidrio. Esto es **refracción**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Girando una cresta",
              prompt: r`Los rayos ondulatorios obedecen la ley de Snell: $\frac{\sin\theta_1}{v_1} = \frac{\sin\theta_2}{v_2}$, con $v = \sqrt{gd}$. Un oleaje se desplaza desde agua a 20 m de profundidad a 40° hasta la curva de nivel de profundidad. Elige la profundidad menor para que gire a **20°**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -4.5, ymax: 4.5, grid: false, axes: false, maxWidth: 440,
                params: { d: { min: 1, max: 20, step: 0.1, value: 12, label: "poca profundidad", color: 'teal', format: (v) => `${v.toFixed(1)} m` } },
                extra: ({ plot, p, s, arrow }) => {
                  const a2 = refrAngle(p.d) * D, a1 = 40 * D, L = 5;
                  return [
                    s('rect', { x: plot.X(-6), y: plot.Y(4.5), width: plot.X(0) - plot.X(-6), height: plot.Y(-4.5) - plot.Y(4.5), class: 'fl-blue-soft' }),
                    s('rect', { x: plot.X(0), y: plot.Y(4.5), width: plot.X(6) - plot.X(0), height: plot.Y(-4.5) - plot.Y(4.5), class: 'fl-teal-soft' }),
                    s('line', { x1: plot.X(-6), x2: plot.X(6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '4 4' }),
                    arrow(plot.X(-L * Math.cos(a1)), plot.Y(-L * Math.sin(a1)), plot.X(0), plot.Y(0), { color: 'var(--blue)', width: 4, head: 12 }),
                    arrow(plot.X(0), plot.Y(0), plot.X(L * Math.cos(a2)), plot.Y(L * Math.sin(a2)), { color: 'var(--teal)', width: 4, head: 12 }),
                    s('text', { x: plot.X(-5.6), y: plot.Y(4), class: 'lbl', text: "de profundidad (20 m)" }),
                    s('text', { x: plot.X(0.4), y: plot.Y(4), class: 'lbl', text: `poco profundo (${p.d.toFixed(1)} m)` }),
                  ];
                },
                readout: (p) => r`ángulo del rayo a la normal del contorno: $40°$ → $${refrAngle(p.d).toFixed(1)}°$`,
                goal: (p) => Math.abs(refrAngle(p.d) - 20) < 0.15,
                hint: r`Necesitas $\frac{v_2}{v_1} = \frac{\sin 20°}{\sin 40°} \approx 0.53$ y $\frac{v_2}{v_1} = \sqrt{\frac{d_2}{20}}$.`,
                solution: { d: 5.7 },
              },
              explain: r`$\sqrt{d_2/20} = 0.532$ da $d_2 \approx 5.7$ m. A medida que la profundidad va disminuyendo hacia la playa, el ángulo sigue reduciéndose, por lo que los rayos terminan casi perpendiculares a la orilla: las crestas se alinean con la playa.`,
            },
            {
              type: 'mcq',
              title: "Promontorios y bahías",
              prompt: r`Un promontorio rocoso se adentra en el mar entre dos bahías de arena. ¿Dónde enfoca la refracción la energía de las ondas?`,
              choices: [
                { t: "En el promontorio, donde las crestas se curvan hacia adentro desde ambos lados", ok: true },
                { t: "en las bahías", why: "En las bahías, la refracción extiende las crestas, debilitando las olas. Por eso las bahías son más tranquilas y acumulan arena." },
                { t: "Uniformemente a lo largo de toda la costa", why: "La refracción concentra la energía donde sobresalen las aguas poco profundas: en los promontorios." },
              ],
              explain: r`El agua poco profunda se extiende desde un promontorio, por lo que las crestas frenan allí primero y la envuelven, convergiendo su energía en la punta. A lo largo de los siglos, los promontorios se erosionan mientras las bahías se llenan de arena, enderezando gradualmente la costa.`,
            },
            {
              type: 'explain',
              title: "Olas rebeldes",
              body: r`El 1 de enero de 1995, los sensores de la plataforma petrolera Draupner en el Mar del Norte registraron una única ola de 25,6 m desde el valle hasta la cresta, en un mar donde las otras grandes olas medían unos 12 m. Durante mucho tiempo descartadas como cuentos de marineros, ahora se sabe que las **olas rebeldes** (más del doble de la altura de las grandes olas circundantes) son reales. Pueden surgir cuando trenes de olas con diferentes velocidades y direcciones se superponen y se suman brevemente, y por efectos no lineales que concentran la energía de las olas.`,
            },
            {
              type: 'numeric',
              title: "Sumando",
              prompt: r`Tres trenes de olas, con alturas de 6 m, 5 my 4 m, se alinean de cresta con cresta en un punto. ¿Qué altura tiene la onda combinada allí?`,
              unit: 'm',
              answer: 15,
              wrong: [{ v: 6, why: "Cuando las crestas coinciden, las alturas se suman (superposición)." }, { v: Math.sqrt(77), tol: 0.1, why: "Así es como se combinan las alturas en promedio, para fases aleatorias. De cresta a cresta, simplemente añaden." }],
              explain: r`$6 + 5 + 4 = 15$m. La superposición lineal por sí sola puede crear breves gigantes cuando los trenes se alinean, y el enfoque no lineal los hace más comunes de lo que sugiere esta simple imagen.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué tan raro?",
              prompt: r`Los barcos informan sobre olas rebeldes con más frecuencia de lo que predicen las simples estadísticas. ¿Qué ayuda a explicar esto?`,
              choices: [
                { t: "Los efectos no lineales permiten que una onda \"robe\" energía de sus vecinas, concentrándola en un gigante", ok: true },
                { t: "Los marineros exageran", why: "Instrumentos como el sensor Draupner y los satélites lo han confirmado." },
                { t: "Las olas rebeldes sólo se producen en aguas poco profundas", why: "Muchos han sido registrados en aguas profundas y abiertas." },
              ],
              explain: r`En aguas profundas, una "inestabilidad modulacional" (la inestabilidad de Benjamin-Feir) puede hacer que un grupo de olas concentre su energía en una sola ola grande. Los estudios satelitales realizados a principios de la década de 2000 encontraron muchas olas de más de 25 m en los océanos del mundo.`,
            },
          ],
          recap: [
            "La refracción dobla las crestas de las olas para que corran paralelas a la orilla.",
            "Los promontorios concentran la energía de las olas; las bahías lo extienden.",
            "Las olas rebeldes, de más del doble de altura que sus vecinas, son reales.",
          ],
        },
      ],
    },
    {
      title: "Oleaje y poder",
      summary: "Energía a través de los océanos.",
      lessons: [
        {
          id: 'swell',
          title: "Oleaje de tormentas lejanas",
          summary: "Velocidad del grupo y previsión.",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Grupos de olas",
              body: r`Las olas viajan en **grupos**: conjuntos de olas más grandes con espacios más tranquilos entre ellas. Los surfistas esperan los sets. En aguas profundas, las crestas individuales se mueven a la velocidad de fase $v = \frac{gT}{2\pi}$, pero el **grupo** y la energía se mueven solo a la **mitad** de eso:
$$c_g = \frac{gT}{4\pi}$$
Observa de cerca un grupo y verá aparecer crestas en su parte posterior, avanzar a través de él y desvanecerse en su frente.`,
            },
            { /*anim:oceanwaves*/
              type: 'explain',
              kicker: "Explora",
              title: "Las crestas superan a su grupo",
              body: r`Un grupo de olas de aguas profundas que viajan hacia la derecha. Siga el escudo marcado {coral:} y el centro {blue: del grupo}.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: -1.4, ymax: 1.4, grid: false, axes: false, height: 240,
                animate: { param: 't', speed: 9, max: 125, autoplay: true },
                curves: [
                  { f: (x, p) => { const k = 1, w = 1, cg = 0.5, xc = 20 + cg * p.t; return Math.exp(-(((x - xc) / 10) ** 2)) * Math.cos(k * x - w * p.t); }, color: 'blue', width: 2.5, n: 700 },
                  { f: (x, p) => Math.exp(-(((x - 20 - 0.5 * p.t) / 10) ** 2)), color: 'muted', dash: true, width: 1.5 },
                ],
                extra: ({ plot, p, s }) => {
                  const cg = 0.5, xc = 20 + cg * p.t, D = 30 / cg, c0 = Math.floor(p.t / D) * D;
                  // follow one crest from the back of the group (x − ct = 2πm) until it passes the front
                  const m = Math.ceil((20 + cg * c0 - 15 - c0) / (2 * Math.PI)), x = 2 * Math.PI * m + p.t;
                  const y = Math.exp(-(((x - xc) / 10) ** 2)) * Math.cos(x - p.t);
                  return [
                    s('path', { d: `M${plot.X(xc)} ${plot.Y(1.32)}l-7 -10h14z`, class: 'fl-blue' }),
                    s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 }),
                  ];
                },
                readout: () => `la cresta se mueve a la velocidad de la onda $v$ · el grupo se mueve solo a $\\tfrac12 v$`,
              },
              after: r`Cada cresta nace en la parte trasera del grupo, crece a medida que avanza por el medio y se desvanece en la parte delantera: viaja **dos veces más rápido** que el grupo. En aguas profundas, la velocidad del grupo es exactamente la mitad de la velocidad de las olas individuales. La energía viaja con el grupo, por lo que el tiempo de llegada del oleaje (y el cálculo "¿A qué distancia está la tormenta?") utiliza la velocidad del grupo, no la velocidad de cresta.`,
            },
            {
              type: 'numeric',
              title: "Un oleaje de 14 segundos",
              prompt: r`¿A qué velocidad viaja la energía de un oleaje de 14 segundos a través de aguas profundas? (1 decimal).`,
              unit: 'm/s',
              answer: cg(14),
              tol: 0.05,
              wrong: [{ v: (G * 14) / (2 * Math.PI), tol: 0.05, why: "Esa es la velocidad de fase de las crestas. La energía se mueve a la mitad." }],
              explain: r`$c_g = \frac{9.8 \times 14}{4\pi} \approx 10.9$ m/s, unos 39 km/h, o aproximadamente 940 km por día.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿A qué distancia está la tormenta?",
              prompt: r`Una tormenta distante provoca olas de todos los períodos a la vez. En una playa, el oleaje de 16 segundos llega primero y el de 12 segundos llega **10 horas después**. Encuentra la distancia de la tormenta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3000, ymin: 0, ymax: 25, grid: 500, gridY: 5, height: 260, axes: { xlabel: "distancia a la tormenta (km)", ylabel: "retraso (horas)" },
                params: { D: { min: 100, max: 3000, step: 10, value: 600, slider: false } },
                curves: [{ f: (km) => swellDelay(km), color: 'violet', width: 3 }, { f: () => 10, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.D, y: (p) => swellDelay(p.D), drag: { x: 'D' }, color: 'coral' }],
                readout: (p) => r`tormenta ${p.D} km de distancia: 16 s de oleaje tarda $${((p.D * 1000) / cg(16) / 3600).toFixed(1)}$ h, 12 s de oleaje $${((p.D * 1000) / cg(12) / 3600).toFixed(1)}$ h; retraso $${swellDelay(p.D).toFixed(1)}$ h`,
                goal: (p) => Math.abs(swellDelay(p.D) - 10) < 0.1,
                hint: r`Retraso $= D\left(\frac{1}{c_g(12)} - \frac{1}{c_g(16)}\right)$.`,
                solution: { D: 1350 },
              },
              explain: r`Aproximadamente **1.350 km**. Cuanto mayor sea el intervalo entre la llegada de períodos largos y cortos, más lejos estará la tormenta. En la década de 1960, el oceanógrafo Walter Munk siguió el oleaje de las tormentas cerca de la Antártida hasta Alaska, a más de 10.000 kilómetros.`,
            },
            {
              type: 'mcq',
              title: "Ordenado por tamaño",
              prompt: r`¿Por qué el oleaje de una tormenta distante llega de manera tan ordenada y regular, mientras que las olas cercanas a la tormenta son un caos?`,
              choices: [
                { t: "Diferentes períodos viajan a diferentes velocidades, por lo que en largas distancias la mezcla se clasifica por períodos.", ok: true },
                { t: "El océano filtra todas las olas menos una.", why: "No se filtra nada: los períodos se separan porque viajan a diferentes velocidades." },
                { t: "El viento los suaviza en el camino.", why: "Lejos de la tormenta, a menudo no hay viento. La dispersión hace la clasificación." },
              ],
              explain: r`Las ondas cuya velocidad depende de la longitud de onda son **dispersivas**. Como la luz a través de un prisma, el revoltijo de la tormenta se separa en trenes ordenados, primero durante largos períodos.`,
            },
            {
              type: 'numeric',
              title: "Período de longitud de onda",
              prompt: r`En aguas profundas el periodo de una onda de longitud de onda $\lambda$ es $T = \sqrt{\frac{2\pi\lambda}{g}}$. ¿Cuál es el período de un oleaje de 156 m de largo, en segundos? (Número entero más cercano).`,
              unit: 's',
              answer: Math.sqrt(2 * Math.PI * 156 / 9.81),
              tol: 0.3,
              explain: r`$T = \sqrt{\frac{2\pi \times 156}{9.81}} \approx 10$ s. Las ondas largas tienen períodos prolongados y viajan rápido, por lo que llegan primero desde una tormenta distante.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "A través de un océano",
              prompt: r`¿Cuántos días tarda la energía de un oleaje de 20 segundos en recorrer 10.000 km? (1 decimal).`,
              unit: "dias",
              answer: 1e7 / cg(20) / 86400,
              tol: 0.06,
              wrong: [{ v: 1e7 / ((G * 20) / (2 * Math.PI)) / 86400, tol: 0.06, why: "Utiliza la velocidad de grupo (la mitad de la velocidad de fase)." }],
              explain: r`$c_g = \frac{9.8 \times 20}{4\pi} \approx 15.6$ m/s, entonces $\frac{10^7}{15.6} \approx 641{,}000$ s $\approx 7.4$ días. Los meteorólogos pueden predecir un gran oleaje una semana antes de que llegue.`,
            },
          ],
          recap: [
            r`En aguas profundas, la energía de las olas viaja a la velocidad del grupo $c_g = gT/4\pi$, la mitad de la velocidad de cresta.`,
            "La dispersión clasifica las ondas de tormenta por período, empezando por las más largas.",
            "Los intervalos entre la hora de llegada revelan la distancia de una tormenta.",
          ],
        },
        {
          id: 'power',
          title: "Energía de las olas",
          summary: "¿Cuánta energía transportan las ondas?",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Energía en una ola",
              body: r`La energía de una onda crece como el **cuadrado** de su altura, y la energía se mueve a la velocidad del grupo, que crece con el período. En aguas profundas, la potencia transportada por metro de cresta de ola es aproximadamente
$$P \approx 0.49\, H^2 T \text{ kW por metro}$$
con la altura de ola $H$ en metros (la "altura significativa", propia del tercio mayor) y el período $T$ en segundos.`,
            },
            {
              type: 'numeric',
              title: "Un oleaje típico del Atlántico",
              prompt: r`Olas de 3 m de altura con un período de 10 s llegan a la costa atlántica. ¿Cuántos kilovatios transportan por metro de costa? (Número entero más cercano).`,
              unit: "kilovatios/m",
              answer: Math.round(wavePower(3, 10)),
              tol: 1,
              wrong: [{ v: 15, why: r`La altura está al cuadrado: $0.49 \times 3^2 \times 10$.` }],
              explain: r`$0.49 \times 9 \times 10 \approx 44$ kW por metro: cada metro de playa recibe tanta energía como unas pocas docenas de hervidores eléctricos funcionando sin parar.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Treinta kilovatios",
              prompt: r`Una máquina de energía de las olas necesita unos 30 kW por metro para que valga la pena. Con un período de 10 segundos, arrastre para encontrar la altura de la ola que la genera.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5, ymin: 0, ymax: 120, grid: 0.5, gridY: 20, height: 260, padL: 48, axes: { xlabel: "altura de ola H (m)", ylabel: "potencia (kW/m)" },
                params: { H: { min: 0.5, max: 5, step: 0.05, value: 1, slider: false } },
                curves: [{ f: (H) => wavePower(H, 10), color: 'violet', width: 3 }, { f: () => 30, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.H, y: (p) => wavePower(p.H, 10), drag: { x: 'H' }, color: 'coral' }],
                readout: (p) => r`$H = ${p.H.toFixed(2)}$ m: $P \approx ${wavePower(p.H, 10).toFixed(1)}$ kW/m`,
                goal: (p) => Math.abs(wavePower(p.H, 10) - 30) < 0.7,
                hint: r`Resuelve $0.49 H^2 \times 10 = 30$.`,
                solution: { H: 2.45 },
              },
              explain: r`$H = \sqrt{\frac{30}{4.9}} \approx 2.5$m. Debido a que la energía crece a medida que $H^2$, un día tranquilo con olas de 1 m produce sólo alrededor de 5 kW/m, mientras que un mar tormentoso de 10 m genera casi 500 kW/m.`,
            },
            {
              type: 'numeric',
              title: "Duplica la altura",
              prompt: r`Si la altura de la ola se duplica (mismo período), ¿en qué factor aumenta la potencia?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 2, why: r`La energía va como $H^2$.` }, { v: 8, why: r`Sólo cambia la altura: $2^2 = 4$.` }],
              explain: r`$2^2 = 4$ veces la potencia. La energía de las ondas, como la energía de un resorte, se expresa como amplitud al cuadrado.`,
            },
            {
              type: 'numeric',
              title: "Un oleaje más grande",
              prompt: r`La potencia de las olas en aguas profundas por metro de frente de onda es aproximadamente $P \approx 0.49\,H^2T$ kW/m, siendo $H$ en metros y $T$ en segundos. ¿Cuánto es para un oleaje de 3 m y 12 s? (Kw/m más cercano)`,
              unit: "kilovatios/m",
              answer: 0.49 * 9 * 12,
              tol: 0.6,
              explain: r`$0.49 \times 9 \times 12 \approx 53$ kW/m, suficiente a lo largo de un solo metro de costa para alimentar decenas de hogares. Las olas de tormenta pueden transportar más de 1 MW por metro.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué tan difícil?",
              prompt: r`Costas como la occidental de Escocia reciben una enorme energía de las olas, pero la energía de las olas casi no suministra electricidad. ¿Qué lo hace tan difícil?`,
              choices: [
                { t: "Las máquinas deben sobrevivir a olas tormentosas con una potencia cien veces superior a la media, y al mismo tiempo funcionar bien en mares normales.", ok: true },
                { t: "Las olas realmente no transportan mucha energía", why: "Transportan mucho: decenas de kW por metro en costas expuestas." },
                { t: "La energía de las olas no se puede convertir en electricidad", why: "Puede, y muchos prototipos lo han hecho. Sobrevivir económicamente al mar es la parte difícil." },
              ],
              explain: r`Un dispositivo diseñado para olas de 3 m debe sobrevivir a olas de 15 m, que transportan 25 veces más potencia, además de la corrosión del agua salada y la fatiga constante. Muchos prototipos prometedores, como la "serpiente marina" de Pelamis probada en las Islas Orcadas, han tenido dificultades para resultar económicos.`,
            },
          ],
          recap: [
            r`Potencia de las olas en aguas profundas: $P \approx 0.49 H^2 T$ kW por metro de cresta.`,
            "El poder crece con la altura al cuadrado: las tormentas conllevan un poder enorme.",
            "Sobrevivir a mares extremos hace que la energía de las olas sea difícil de aprovechar.",
          ],
        },
        {
          id: 'seiches',
          title: "Seiches y chapoteo",
          summary: "Lagos y puertos que resuenan",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Agua en una bañera",
              body: r`Deslízate hacia adelante y hacia atrás en un baño y el agua comenzará a chapotear de un extremo a otro, cada vez más alto si sigues el ritmo. Los lagos y puertos hacen lo mismo a gran escala: estas ondas estacionarias se llaman **seiches** (pronunciado "saysh").

El chapoteo es una ola larga, por lo que viaja a la velocidad en aguas poco profundas $\sqrt{gh}$. En una cuenca cerrada de longitud $L$, el modo más lento va y viene, dando **fórmula de Merian**:
$$T = \frac{2L}{\sqrt{gh}}.$$`,
            },
            {
              type: 'numeric',
              title: "Hora del baño",
              prompt: r`Un baño tiene 1,5 m de largo y el agua tiene 0,3 m de profundidad. ¿Cuál es el período de su chapoteo más lento, en segundos? (2 decimales; $g = 9.81$ m/s².)`,
              unit: 's',
              answer: (2 * 1.5) / Math.sqrt(9.81 * 0.3),
              tol: 0.02,
              explain: r`$T = \frac{2 \times 1.5}{\sqrt{9.81 \times 0.3}} = \frac{3}{1.72} \approx 1.75$ s. Muévete al mismo tiempo que eso y el agua se acumula sobre el borde.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un puerto peligroso",
              prompt: r`Una dársena portuaria de 10 m de profundidad está abierta al mar por un extremo. Su modo más lento tiene un nodo en la boca, por lo que la onda viaja **cuatro** longitudes por período: $T = \frac{4L}{\sqrt{gh}}$. Siguen llegando olas oceánicas largas con un período de **60 s**. Encuentra la longitud de la cuenca que resonará con ellos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: -1.6, ymax: 1.6, grid: false, axes: false, maxWidth: 520, height: 220,
                params: { L: { min: 50, max: 300, step: 0.5, value: 100, label: "longitud de la cuenca", color: 'blue', format: (v) => `${v.toFixed(1)} m` } },
                curves: [{ f: (x) => Math.cos((Math.PI * x) / 2), color: 'blue', width: 3 }, { f: (x) => -Math.cos((Math.PI * x) / 2), color: 'blue', width: 1.5, dash: true }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.4), y2: plot.Y(1.4), stroke: 'var(--ink)', 'stroke-width': 6 }), s('text', { x: plot.X(0.03), y: plot.Y(1.4), class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "muro del puerto" }), s('text', { x: plot.X(0.97), y: plot.Y(1.4), 'text-anchor': 'end', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "mar abierto (nodo)" })],
                readout: (p) => { const T = (4 * p.L) / Math.sqrt(9.81 * 10); return `periodo natural **${T.toFixed(1)} s** · ondas entrantes 60 s · ${Math.abs(T - 60) < 0.5 ? "**¡resonancia!**" : Math.abs(T - 60) < 6 ? "cerca de la resonancia" : "desafinado"}`; },
                goal: (p) => Math.abs((4 * p.L) / Math.sqrt(9.81 * 10) - 60) < 0.3,
                hint: r`$L = \frac{T\sqrt{gh}}{4} = \frac{60 \times 9.9}{4}$ m.`,
                solution: { L: 148.5 },
              },
              explain: r`$L = \frac{60 \times \sqrt{98.1}}{4} \approx 149$m. Un puerto de ese tamaño amplificaría olas de 60 segundos, golpeando a los barcos amarrados. En Ciutadella, Menorca, estas "rissagas" han elevado el agua varios metros en cuestión de minutos; Los diseñadores de puertos ahora comparan las formas de las cuencas con los períodos típicos de olas largas.`,
            },
            {
              type: 'numeric',
              title: "Lago Erie",
              prompt: r`El lago Erie tiene unos 390 km de largo y una profundidad media de sólo 19 m. Utilizando la fórmula de Merian, estime su período de seiche más lento en horas. (1 decimal).`,
              unit: 'h',
              answer: (2 * 390000) / Math.sqrt(9.81 * 19) / 3600,
              tol: 0.2,
              explain: r`$T = \frac{780{,}000}{\sqrt{186}} \approx 57{,}000$ s $\approx 15.9$ h. El período medido es de aproximadamente 14 horas (el lago no es una caja uniforme). Los vientos fuertes pueden acumular agua en un extremo y provocar seiches de 2 a 3 m, inundando las costas.`,
            },
            {
              type: 'mcq',
              title: "¿Qué los desencadena?",
              prompt: r`¿Qué suele iniciar un lago seiche?`,
              choices: [
                { t: "El viento o un cambio en la presión del aire empuja el agua hacia un extremo, que luego chapotea hacia atrás.", ok: true },
                { t: "Las mareas de la Luna", why: "Las fuerzas de marea en un lago son pequeñas; Los seiches son impulsados ​​principalmente por el clima." },
                { t: "Solo terremotos", why: "Los terremotos pueden provocar esto, pero las tormentas y los saltos de presión son causas mucho más comunes." },
              ],
              explain: r`Una tormenta arrastra agua hacia el extremo a favor del viento; cuando disminuye, el agua regresa y oscila según el período natural de la cuenca. Como una campana, el lavabo "suena" con su propia frecuencia, independientemente de lo que lo golpee.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La Bahía de Fundy",
              prompt: r`La Bahía de Fundy en Canadá tiene las mareas más grandes de la Tierra, más de 15 m. Su período de chapoteo natural (como cuenca abierta al océano) es de aproximadamente 13 horas. ¿Por qué importa eso?`,
              choices: [
                { t: "Está cerca del período de 12,4 horas de la marea oceánica, por lo que la marea lleva a la bahía cerca de la resonancia.", ok: true },
                { t: "Un período de 13 horas significa que la bahía se vacía completamente dos veces al día.", why: "Lo que importa es la cercanía de los dos períodos: la casi resonancia amplifica el forzamiento." },
                { t: "No tiene nada que ver con las mareas.", why: "La coincidencia entre el período de la bahía y el período de las mareas es exactamente la razón por la que sus mareas son tan grandes." },
              ],
              explain: r`La marea del océano empuja la bahía cada 12,4 horas, cerca de su período natural de 13 horas, por lo que cada empujón aumenta el chapoteo, como empujar un columpio en el momento adecuado. El resultado es una amplitud de mareas varias veces mayor que en el Atlántico abierto.`,
            },
          ],
          recap: [
            r`Una cuenca cerrada chapotea con el período $T = 2L/\sqrt{gh}$; un lavabo abierto por un extremo, $4L/\sqrt{gh}$.`,
            "Los seiches son ondas estacionarias provocadas por el viento, cambios de presión o terremotos.",
            "La resonancia con las olas o mareas entrantes puede amplificarlas enormemente.",
          ],
        },
      ],
    },
  ],
};
