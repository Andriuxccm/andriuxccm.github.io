import { fix } from '../lib/svg.js';

const r = String.raw;
const G = 9.8;

// range of a throw at speed v (m/s), angle d (degrees), released h metres above the ground
const range = (v, h, d) => {
  const t = (d * Math.PI) / 180, vx = v * Math.cos(t), vy = v * Math.sin(t);
  return (vx * (vy + Math.sqrt(vy * vy + 2 * G * h))) / G;
};
const best = (v, h) => {
  let b = 0;
  for (let d = 1; d < 90; d++) b = Math.max(b, range(v, h, d));
  return b;
};

// sprint model: v(t) = vmax(1 − e^{−t/τ})
const VMAX = 12.2;
const sprintDist = (t, tau) => VMAX * (t - tau * (1 - Math.exp(-t / tau)));
// cycling power at speed v (m/s): air drag + rolling resistance
const cyclePower = (v) => 0.5 * 1.2 * 0.3 * v ** 3 + 0.004 * 80 * G * v;

export default {
  id: 'sports',
  subject: 'physics',
  title: "Física del deporte",
  level: "Intermedio",
  cover: 'sports',
  tagline: "Lanzamientos de ángulos, giros, rebotes, sprints, saltos, impactos y ciclismo, explicados por la física.",
  description: r`¿Por qué los lanzadores de peso no lanzan a 45°? ¿Qué hace que una pelota de tenis rebote y una pelota de fútbol se desvíe? ¿Qué tan rápido es realmente el ser humano más rápido del mundo? ¿Cómo superan los saltadores de altura las barras por debajo de las cuales pasa su centro de masa y por qué andar en bicicleta más rápido cuesta tanta energía? Aplicar mecánicas a los juegos que juega la gente.`,
  prereq: "Movimiento",
  chapters: [
    {
      title: "Vuelo de la pelota",
      summary: "Ángulos y giro.",
      lessons: [
        {
          id: 'throwing',
          title: "El mejor ángulo de lanzamiento",
          summary: "¿Por qué no siempre 45°?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "El alcance de un lanzamiento.",
              body: r`Una pelota lanzada (ignorando el aire) hace dos cosas a la vez: se mueve **de lado** a una velocidad constante y sube y baja bajo la gravedad. ¿Qué tan lejos llega?
$$\text{alcance} = (\text{rapidez transversal}) \times (\text{tiempo de vuelo})$$

El ángulo de lanzamiento se intercambia uno contra el otro:
- Lanza **plano**, y casi toda la velocidad va hacia los lados, pero la pelota aterriza casi de inmediato.
- Lanza **fuerte**, y se queda arriba mucho tiempo, pero apenas se mueve hacia los lados.

Desde el nivel del suelo, el mejor equilibrio resulta ser exactamente **a medio camino** entre plano (0°) y recto (90°). El curso Motion derivó esto de la fórmula de rango, rango $= \dfrac{v^2 \sin 2\theta}{g}$.

Sin embargo, los verdaderos atletas rara vez usan 45°. Esta lección trata sobre por qué.`,
            },
            {
              type: 'mcq',
              title: "La respuesta del libro de texto.",
              prompt: r`Ignorando la resistencia del aire, ¿en qué ángulo una pelota lanzada desde **el nivel del suelo** llega más lejos?`,
              cols: 2,
              choices: [
                { t: '45°', ok: true },
                { t: '30°', why: "Un ángulo más bajo proporciona más velocidad horizontal, pero muy poco tiempo de vuelo." },
                { t: '60°', why: "Un ángulo más pronunciado proporciona más tiempo de vuelo, pero muy poca velocidad horizontal." },
                { t: '90°', why: "¡Hacia arriba, la pelota aterriza donde empezó!" },
              ],
              explain: r`El alcance desde el nivel del suelo es $R = \dfrac{v^2 \sin 2\theta}{g}$, que es mayor cuando $2\theta = 90°$, por lo que $\theta = 45°$: el mejor equilibrio entre tiempo de vuelo y velocidad horizontal.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Lanzamiento de un lanzador de peso",
              prompt: r`Un lanzador de peso lanza el tiro a 14 m/s, **a 2 m del suelo**. Encuentra el ángulo (al grado más cercano) que da el lanzamiento más largo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: 0, ymax: 24, grid: 15, gridY: 4, height: 300, axes: { xlabel: "ángulo de lanzamiento (°)", ylabel: "distancia (m)" },
                params: { d: { min: 10, max: 80, step: 1, value: 30, label: "ángulo", color: 'coral', format: (v) => `${v}°` } },
                curves: [{ f: (x) => (x > 0 && x < 90 ? range(14, 2, x) : NaN), color: 'blue' }, { f: (x) => (x > 0 && x < 90 ? range(14, 0, x) : NaN), color: 'ink', dash: true }],
                points: [{ x: (p) => p.d, y: (p) => range(14, 2, p.d), color: 'coral' }],
                readout: (p) => r`en ${p.d}°: $\;${fix(range(14, 2, p.d), 2)}$ m $\;$ (la curva discontinua está a un tiro del nivel del suelo)`,
                goal: (p) => range(14, 2, p.d) >= best(14, 2) - 0.02,
                hint: "El mejor ángulo es ligeramente inferior a 45°, porque el disparo comienza por encima del suelo.",
                solution: { d: 42 },
              },
              explain: r`Lo óptimo es aproximadamente **42°**, no 45°. A partir de 2 m de altura, el disparo ya tiene un tiempo de caída "libre", por lo que vale la pena cambiar un poco de altura por más velocidad de avance. En la práctica, los lanzadores de peso de élite liberan sólo entre 35 y 38°, porque los músculos humanos pueden empujar más rápido en ángulos más bajos, lo que compensa con creces el ángulo menos que ideal.`,
            },
            {
              type: 'mcq',
              title: "Salto de longitud",
              prompt: r`Los saltadores de longitud despegan a sólo unos 20°. ¿Por qué tan por debajo de los 45°?`,
              choices: [
                { t: "No pueden convertir su enorme velocidad de sprint en un despegue pronunciado sin perder la mayor parte.", ok: true },
                { t: "La resistencia del aire es muy fuerte a 45°.", why: "A velocidades de salto, la resistencia del aire es un efecto pequeño. El verdadero límite es el cuerpo del saltador." },
                { t: "Un ángulo bajo proporciona más tiempo de vuelo.", why: "Un ángulo bajo proporciona **menos** tiempo de vuelo. En cambio, los saltadores mantienen su velocidad." },
              ],
              explain: r`Un saltador llega a unos 10 m/s horizontalmente, pero las piernas sólo pueden añadir unos pocos m/s de velocidad vertical en el breve despegue. Intentar salir a 45° significaría frenar bruscamente. Mantener la velocidad horizontal es más importante, por lo que el óptimo real para un ser humano es mucho menor que los 45° del libro de texto.`,
            },
            {
              type: 'numeric',
              title: "Una jabalina",
              prompt: r`Ignorando el aire y la altura de lanzamiento, ¿qué distancia recorre una jabalina lanzada a 28 m/s y 45°? ($R = \frac{v^2}{g}$ a 45°; metro más cercano).`,
              unit: 'm',
              answer: Math.round((28 * 28) / G),
              tol: 1,
              wrong: [{ v: 40, why: r`$\frac{28^2}{9.8} = \frac{784}{9.8}$.` }],
              explain: r`$\frac{784}{9.8} = 80$m. El récord mundial masculino es de 98,48 m (Jan Železný, 1996): las verdaderas jabalinas vuelan como planeadores, utilizando sustentación aerodinámica, por lo que el aire ayuda a la vez que duele.`,
            },
            {
              type: 'mcq',
              title: "Por debajo de 45°",
              prompt: r`Los lanzadores de peso disparan a unos 2 m del suelo y descubren que su mejor ángulo es de 37 a 42°, no de 45°. ¿Por qué bajar?`,
              choices: [
                { t: r`El punto de aterrizaje está por debajo de la altura de lanzamiento y los atletas pueden empujar con más fuerza en ángulos más planos.`, ok: true },
                { t: r`Resistencia del aire en el tiro pesado.`, why: r`La resistencia de un tiro de 7 kg es insignificante; las razones son la altura de lanzamiento y la mecánica del cuerpo.` },
                { t: r`45° siempre es mejor; los atletas están equivocados`, why: r`Tanto las mediciones como los cálculos muestran que el óptimo es menor.` },
              ],
              explain: r`Lanzar por encima del suelo favorece un ángulo más plano, ya que el tiro tiene más tiempo para caer. Y los músculos humanos pueden lanzar un objeto pesado más rápido en un ángulo más bajo. Ambos efectos empujan el mejor ángulo por debajo de 45°.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "En terreno llano",
              prompt: r`Ignorando la resistencia del aire, una pelota lanzada desde el nivel del suelo con una velocidad $v$ y $45°$ viaja $\frac{v^2}{g}$. ¿Hasta dónde llega un lanzamiento de 25 m/s? ($g = 9.8$ m/s²; metro más cercano.)`,
              unit: 'm',
              answer: 625 / 9.8,
              tol: 0.6,
              wrong: [{ v: 625 / 19.6, tol: 0.6, why: r`Esa es $\frac{v^2}{2g}$, la **altura** máxima para un lanzamiento directo. El rango a 45° es $\frac{v^2}{g}$.` }],
              explain: r`$\frac{25^2}{9.8} \approx 64$m. Duplique la velocidad y el alcance se cuadriplica, razón por la cual unos pocos metros adicionales por segundo de velocidad de lanzamiento son mucho más importantes para los lanzadores que perfeccionar el ángulo.`,
            },
          ],
          recap: [
            "Desde el nivel del suelo, sin aire, 45° proporciona el mayor alcance.",
            "Lanzar desde una altura reduce el mejor ángulo (aproximadamente 42° para un lanzamiento de peso).",
            "Los límites humanos reducen aún más los ángulos del mundo real.",
          ],
        },
        {
          id: 'spin',
          title: "Girar y desviarse",
          summary: "El efecto Magnus",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "El efecto Magnus",
              body: r`Una bola que gira arrastra el aire con su superficie. Por un lado, la superficie se mueve **con** el aire que se aproxima, y ​​por el otro lado **contra** él. El flujo de aire se desvía hacia un lado y, según la tercera ley de Newton, la pelota es empujada en dirección opuesta. Este es el **efecto Magnus**:

- **Topspin** (la parte superior de la pelota se mueve hacia adelante) empuja la pelota **hacia abajo**: se hunde bruscamente.
- **Backspin** lo empuja **hacia arriba**: flota.
- **Sidespin** hace que se **curve** hacia los lados.`,
            },
            {
              type: 'mcq',
              title: "Pelotas de golf",
              prompt: r`Un drive de golf deja el palo con un fuerte **retroceso**. ¿Qué hace el giro?`,
              choices: [
                { t: "Crea sustentación, por lo que la pelota permanece en el aire mucho más tiempo y vuela más lejos.", ok: true },
                { t: "Hace que la pelota se hunda en el suelo.", why: "Eso es efecto liftado. El efecto de retroceso empuja la pelota hacia arriba." },
                { t: "Nada: el giro sólo importa en el rebote", why: "El giro tiene un gran efecto en vuelo, a través de la fuerza de Magnus." },
              ],
              explain: r`El giro hacia atrás da elevación, muy parecido a un ala. Las pelotas de golf también tienen **hoyuelos**, que hacen que la capa límite de aire sea turbulenta para que se adhiera a la pelota por más tiempo. Eso reduce drásticamente la resistencia: una bola con hoyuelos vuela aproximadamente el doble de distancia que una lisa.`,
            },
            {
              type: 'mcq',
              title: "Doblar un tiro libre",
              prompt: r`Un jugador diestro golpea el lado derecho de la pelota, por lo que, vista desde arriba, gira **en el sentido contrario a las agujas del reloj**. ¿En qué dirección se curva?`,
              cols: 2,
              choices: [
                { t: "a la izquierda", ok: true },
                { t: "a la derecha", why: "Con un giro en sentido antihorario visto desde arriba, el lado derecho de la pelota se mueve hacia adelante, en el aire que se aproxima, y su lado izquierdo se mueve hacia atrás con ella. La pelota se empuja hacia la izquierda." },
              ],
              explain: r`La pelota se curva hacia el lado cuya superficie se mueve **hacia atrás**, junto con el aire que pasa. Con giro en sentido antihorario, esa es la izquierda. El famoso tiro libre de Roberto Carlos en 1997 contra Francia se desvió tanto que pareció desafiar la física, pero fue el efecto Magnus más una pelota cada vez más lenta y con una curvatura cada vez más cerrada.`,
            },
            {
              type: 'mcq',
              title: "Topspin en el tenis",
              prompt: r`¿Por qué los tenistas modernos golpean con mucho efecto liftado?`,
              choices: [
                { t: "La fuerza de Magnus hacia abajo les permite golpear más fuerte y aún así tener la pelota sumergida en la cancha.", ok: true },
                { t: "Topspin hace que la pelota sea más ligera", why: "El giro no cambia la masa. Agrega una fuerza aerodinámica descendente." },
                { t: "Ralentiza la pelota", why: "Las bolas con efecto liftado se pueden golpear más rápido porque el efecto las empuja hacia abajo dentro de las líneas." },
              ],
              explain: r`Un tiro plano golpeó con fuerza las velas largas. Con efecto liftado, la fuerza Magnus se suma a la gravedad, curvando la pelota bruscamente hacia abajo, para que los jugadores puedan hacer swing más fuerte con márgenes más seguros. La tecnología de las raquetas giratorias y las cuerdas hicieron que este estilo fuera dominante a partir de la década de 1980.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una patada de flexión",
              body: r`Visto desde arriba, una pelota pateada directamente a la portería a 25 m de distancia se curva hacia los lados bajo una fuerza de giro constante. Cambia el giro y observa el camino.`,
              widget: {
                kind: 'graph', xmin: -4.5, xmax: 4.5, ymin: -1, ymax: 26, grid: false, axes: false, maxWidth: 420, height: 380,
                params: { a: { min: -6, max: 6, step: 0.5, value: 3, label: "aceleración lateral", color: 'coral', format: (v) => `${fix(v, 1)} m/s²` } },
                curves: [{ param: { x: (t, p) => 0.5 * p.a * t * t, y: (t) => 25 * t, t0: 0, t1: 1 }, color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(-3.66), x2: plot.X(3.66), y1: plot.Y(25), y2: plot.Y(25), stroke: 'var(--ink)', 'stroke-width': 6 }), s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(0), y2: plot.Y(25), stroke: 'var(--ink-3)', 'stroke-dasharray': '5 5' }), s('line', { x1: plot.X(0), x2: plot.X(0.5 * p.a), y1: plot.Y(0), y2: plot.Y(25), stroke: 'var(--coral)', 'stroke-dasharray': '3 5', 'stroke-width': 2 }), s('circle', { cx: plot.X(0.125 * p.a), cy: plot.Y(12.5), r: 5, class: 'fl-violet' }), s('text', { x: plot.X(-4.3), y: plot.Y(0.5), class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "escala lateral estirada" })],
                readout: (p) => `después de 1 s de vuelo: **${(0.5 * p.a).toFixed(2)} m** de lado · a mitad de camino (punto) solo ${(0.125 * p.a).toFixed(2)} m`,
              },
              after: r`La desviación crece como $t^2$, por lo que la trayectoria es una parábola que se curva tarde: después de la mitad del vuelo la pelota se ha movido sólo un cuarto de su distancia lateral final. Los porteros, a juzgar por el vuelo temprano, están en contra de su objetivo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuánto se dobla?",
              prompt: r`Un tiro libre tarda 1,0 s en llegar a la portería. El giro le da a la pelota una aceleración lateral constante de aproximadamente 4 m/s². ¿Hasta qué punto se curva hacia los lados? (Utilice $\frac12 a t^2$.)`,
              unit: 'm',
              answer: 2,
              tol: 0.01,
              wrong: [{ v: 4, why: r`No te olvides del $\frac12$: $\frac12 \times 4 \times 1^2$.` }],
              explain: r`$\frac12 \times 4 \times 1^2 = 2$ m: suficiente para rodear una pared defensiva y regresar al interior del poste. Debido a que la desviación crece con $t^2$, la curvatura ocurre principalmente en la segunda mitad del vuelo, razón por la cual a los porteros les resulta tan difícil de leer.`,
            },
          ],
          recap: [
            "Una bola que gira desvía el flujo de aire y es empujada en sentido contrario: el efecto Magnus.",
            "Inmersiones con efecto liftado, elevaciones con efecto de retroceso, curvas de efecto lateral.",
            "Los hoyuelos reducen el arrastre de una pelota de golf, aproximadamente duplicando su alcance.",
          ],
        },
      ],
    },
    {
      title: "Cuerpos y bolas",
      summary: "Rebotes y sprints.",
      lessons: [
        {
          id: 'bounce',
          title: "Rebote",
          summary: "El coeficiente de restitución.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "¿Qué tan rebotante es una pelota?",
              body: r`Cuando una pelota golpea el suelo, parte de la energía cinética se pierde en forma de calor y sonido. El **coeficiente de restitución** $e$ compara velocidades:
$$e = \frac{\text{rapidez inmediatamente después}}{\text{rapidez inmediatamente antes}}$$
$e = 1$ es un rebote perfecto y $e = 0$ es un ruido sordo. Dado que la altura del rebote es la velocidad al cuadrado, una pelota que se deja caer desde la altura $H$ rebota hasta $e^2 H$.`,
            },
            {
              type: 'numeric',
              title: "Medida e",
              prompt: r`Una pelota que se deja caer desde 2,0 m rebota hasta 1,28 m. ¿Cuál es su coeficiente de restitución?`,
              lhs: r`$e =$`,
              answer: 0.8,
              tol: 0.005,
              wrong: [{ v: 0.64, tol: 0.005, why: r`Esa es $e^2$, la relación de altura. Saca la raíz cuadrada.` }, { v: 1.56, tol: 0.01, why: "Divide la altura de rebote por la altura de caída, no al revés, y luego saca la raíz cuadrada." }],
              explain: r`$e^2 = \dfrac{1.28}{2.0} = 0.64$, entonces $e = 0.8$. Las pelotas de tenis oficiales deben rebotar hasta aproximadamente el 53-58 % de su altura de caída ($e \approx 0.73$-$0.76$), lo cual se verifica con una prueba de caída estándar.`,
            },
            {
              type: 'numeric',
              title: "Rebote tras rebote",
              prompt: r`Una pelota con $e = 0.8$ se deja caer desde 2 m. ¿A qué altura sube después del **tercer** rebote? (2 decimales.)`,
              unit: 'm',
              answer: 2 * 0.64 ** 3,
              tol: 0.006,
              wrong: [{ v: 1.02, tol: 0.006, why: "Eso es después de dos rebotes. Multiplica por 0,64 una vez más." }, { v: 1.02 * 0.8, tol: 0.006, why: r`Cada rebote multiplica la **altura** por $e^2 = 0.64$, no por $e$.` }],
              explain: r`Cada rebote multiplica la altura por $e^2 = 0.64$: $2 \times 0.64^3 \approx 0.52$ m. Las alturas forman una secuencia geométrica, por lo que el ritmo de una pelota que rebota se acelera cuando se detiene.`,
            },
            {
              type: 'numeric',
              title: "Distancia total",
              prompt: r`Una pelota con $e = 0.8$ se deja caer desde 2 m y sigue rebotando para siempre. La distancia total hacia arriba y hacia abajo es $H \cdot \frac{1 + e^2}{1 - e^2}$. ¿Qué distancia recorre en total? (1 decimal).`,
              unit: 'm',
              answer: (2 * 1.64) / 0.36,
              tol: 0.06,
              wrong: [{ v: 2 / 0.36, tol: 0.06, why: r`Cada rebote sube **y** baja: usa $\frac{1 + e^2}{1 - e^2}$.` }],
              explain: r`$2 \times \frac{1.64}{0.36} \approx 9.1$ m: infinitos rebotes, pero una distancia total finita (una serie geométrica). El tiempo también suma un total finito, por lo que la pelota realmente se detiene.`,
            },
            {
              type: 'interactive',
              title: "Rebote a rebote",
              body: r`Cada rebote se queda con una fracción $e^2$ de la altura (donde $e$ es el coeficiente de restitución). Elige $e$ para que el **tercer** rebote alcance exactamente $\frac18$ de la altura de caída.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 1.05, grid: false, height: 260, axes: { xlabel: "rebote", ylabel: "altura (fracción de caída)", xticks: 1, yticks: 0.25 },
                params: { e: { min: 0.3, max: 0.95, step: 0.001, value: 0.8, label: '$e$', color: 'coral', format: (v) => v.toFixed(3) } },
                extra: ({ plot, p, s }) => Array.from({ length: 6 }, (_, n) => { const h = p.e ** (2 * n); return s('rect', { x: plot.X(n + 0.15), y: plot.Y(h), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(h), rx: 3, class: n === 3 ? 'fl-coral' : 'fl-blue' }); }),
                readout: (p) => `tercer rebote: **${(100 * p.e ** 6).toFixed(1)}%** de la altura de caída`,
                goal: (p) => Math.abs(p.e ** 6 - 0.125) < 0.002,
                hint: "Tres rebotes multiplican la altura por $e^6$.",
                solution: { e: 0.707 },
              },
              explain: r`$e^6 = \frac18$ da $e = \frac{1}{\sqrt2} \approx 0.707$: cada rebote mantiene la mitad de la altura. Las alturas de los rebotes se reducen geométricamente, por lo que la distancia total recorrida es una serie geométrica finita, aunque los rebotes nunca se detienen del todo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Calentando la pelota",
              prompt: r`Los jugadores de squash golpean la pelota antes de un partido porque una pelota de squash fría apenas rebota. ¿Por qué ayuda calentarlo?`,
              choices: [
                { t: "La goma caliente es más elástica y el aire más cálido del interior empuja con más fuerza, por lo que se pierde menos energía en cada rebote (una e más alta)", ok: true },
                { t: "El calor hace que la pelota sea más ligera.", why: "Su masa no cambia. Lo que cambia es cuánta energía devuelve." },
                { t: "La fricción con la pared aumenta.", why: "El cambio clave está dentro del balón: un mayor coeficiente de restitución." },
              ],
              explain: r`Una pelota de squash fría podría tener $e \approx 0.3$; calentado, más cerca de $0.5$. Dado que la altura del rebote aumenta como $e^2$, eso casi triplica la altura del rebote. Las pelotas profesionales (con un doble punto amarillo) están diseñadas para estar muy muertas en frío, lo que recompensa los peloteos largos.`,
            },
          ],
          recap: [
            r`Coeficiente de restitución $e$ = velocidad después ÷ velocidad antes.`,
            r`Relación de altura de rebote $= e^2$.`,
            "Las alturas de rebote sucesivas forman una secuencia geométrica.",
          ],
        },
        {
          id: 'sprint',
          title: "Corriendo",
          summary: "¿Qué tan rápido pueden correr los humanos?",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Tres herramientas para una carrera",
              body: r`Un sprint de 100 m se puede entender con tres ideas que ya has conocido antes:

- **Velocidad media** $= \dfrac{\text{distancia total}}{\text{tiempo total}}$. No te dice nada sobre cómo cambió la velocidad a lo largo del camino.
- **Energía cinética** $= \tfrac12 m v^2$: la energía que tiene un corredor de masa $m$ a una velocidad $v$.
- **Potencia** $= \dfrac{\text{energía}}{\text{tiempo}}$, en vatios: qué tan rápido se debe suministrar esa energía.

Por ejemplo, un corredor de 60 kg a 8 m/s tiene $\tfrac12 \times 60 \times 8^2 = 1920$ J de energía cinética. Alcanzar esa velocidad en 2 s requiere una potencia promedio de $1920 \div 2 = 960$ W.`,
            },
            {
              type: 'numeric',
              title: "Velocidad media",
              prompt: r`El récord mundial de 100 m de Usain Bolt es de 9,58 s (2009). ¿Cuál fue su velocidad promedio?`,
              unit: 'm/s',
              answer: 100 / 9.58,
              tol: 0.02,
              wrong: [{ v: 958, why: r`Velocidad = distancia ÷ tiempo: $100 / 9.58$.` }, { v: 0.0958, tol: 0.001, why: "Dividiste el tiempo por la distancia. La velocidad es distancia ÷ tiempo." }],
              explain: r`$100 / 9.58 \approx 10.44$ m/s, unos 37,6 km/h. Pero no iba a esa velocidad en todo el camino: partió del reposo.`,
            },
            {
              type: 'mcq',
              title: "Velocidad máxima",
              prompt: r`Dado que Bolt comenzó desde el reposo, ¿cómo se compara su velocidad **máxima** con su promedio de 10,44 m/s?`,
              choices: [
                { t: "Era mayor: alrededor de 12,3 m/s", ok: true },
                { t: "era lo mismo", why: "Pasó los primeros segundos acelerando, por lo que para promediar 10,44 m/s debió haber ido más rápido después." },
                { t: "era mas bajo", why: "¡Un promedio no puede exceder el máximo!" },
              ],
              explain: r`Las mediciones durante la carrera de 2009 mostraron un pico de aproximadamente **12,3 m/s** (más de 44 km/h) entre 60 y 80 m. El comienzo lento arrastra el promedio hacia abajo, y los velocistas en realidad desaceleran ligeramente cerca del final.`,
            },
            {
              type: 'numeric',
              title: "Salida de energía",
              prompt: r`En el primer segundo, un velocista de 90 kg acelera desde el reposo hasta aproximadamente 6 m/s. ¿Qué potencia promedio se necesita sólo para suministrar esa energía cinética?`,
              unit: 'W',
              answer: 0.5 * 90 * 36,
              tol: 10,
              wrong: [{ v: 540, why: r`La energía cinética es $\tfrac12 mv^2$: eleva al cuadrado la velocidad.` }, { v: 3240, why: r`No olvides el $\tfrac12$ en $\tfrac12 mv^2$.` }],
              explain: r`$\tfrac12 \times 90 \times 6^2 = 1620$ J en 1 segundo, es decir, alrededor de **1600 W**: más de dos caballos de fuerza, y esa es solo la energía cinética útil. Los músculos tienen sólo un 25% de eficiencia, por lo que el cuerpo quema energía varias veces más rápido aún. No es de extrañar que los velocistas no puedan mantener el ritmo por mucho tiempo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Modelar un registro",
              prompt: r`Un modelo simple de sprint: $v(t) = v_{\max}(1 - e^{-t/\tau})$ con $v_{\max} = 12.2$ m/s, donde $\tau$ establece qué tan rápido acelera el corredor. Elige $\tau$ para que el corredor cubra 100 m en los 9,58 s de Bolt.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 13, grid: 1, gridY: 2, height: 280, axes: { xlabel: "tiempo(s)", ylabel: "velocidad (m/s)" },
                params: { tau: { min: 0.8, max: 2.5, step: 0.05, value: 2, label: 'τ', color: 'violet', format: (v) => `${v.toFixed(2)} s` } },
                curves: [{ f: (t, p) => VMAX * (1 - Math.exp(-t / p.tau)), color: 'violet', width: 3 }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(9.58), x2: plot.X(9.58), y1: plot.Y(0), y2: plot.Y(13), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '5 5' })],
                readout: (p) => r`distancia después de 9,58 s $= ${sprintDist(9.58, p.tau).toFixed(1)}$ m (el área bajo la curva)`,
                goal: (p) => Math.abs(sprintDist(9.58, p.tau) - 100) < 0.5,
                hint: "Una τ más pequeña significa una aceleración más rápida y más distancia.",
                solution: { tau: 1.35 },
              },
              explain: r`Ajustes $\tau \approx 1.35$–$1.4$: en aproximadamente 4 s, el corredor está cerca de su velocidad máxima. La distancia es el área bajo la gráfica velocidad-tiempo. Los verdaderos velocistas también se desvanecen ligeramente al final, lo que este sencillo modelo ignora.`,
            },
            {
              type: 'numeric',
              title: "Desacelera los bloques",
              prompt: r`Un velocista reacciona al arma 0,15 s más tarde que un rival. Si finalmente ambos funcionan a 12 m/s, ¿aproximadamente cuántos metros cuesta ese retraso a máxima velocidad?`,
              unit: 'm',
              answer: 1.8,
              tol: 0.01,
              explain: r`$0.15 \times 12 = 1.8$ m, un margen enorme en una final de 100 m. Las reacciones más rápidas que 0,1 s se cuentan como comienzos en falso, ya que los humanos realmente no pueden reaccionar tan rápido.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Energía en movimiento",
              prompt: r`Usain Bolt (94 kg) alcanzó una velocidad máxima de unos 12,3 m/s. ¿Cuál era su energía cinética en ese momento, en kilojulios? (1 decimal).`,
              unit: 'kJ',
              answer: (0.5 * 94 * 12.3 ** 2) / 1000,
              tol: 0.06,
              wrong: [{ v: (94 * 12.3 ** 2) / 1000, tol: 0.1, why: r`No olvides el $\frac12$ en $\frac12 mv^2$.` }],
              explain: r`$\frac12 \times 94 \times 12.3^2 \approx 7.1$ kJ, similar a un coche pequeño a 15 km/h. Gran parte del esfuerzo del sprint se destina a alcanzar esa velocidad en los primeros segundos y luego a reemplazar lo que se pierde en cada zancada.`,
            },
          ],
          recap: [
            r`El récord de Bolt en 100 m tiene un promedio de 10,44 m/s, con una velocidad máxima de aproximadamente 12,3 m/s.`,
            "Partir desde el reposo arrastra la media por debajo de la velocidad máxima.",
            "Los arranques a toda velocidad exigen más de un kilovatio de energía.",
          ],
        },
      ],
    },
    {
      title: "Cuerpos en acción",
      summary: "Saltar, golpear y montar.",
      lessons: [
        {
          id: 'highjump',
          title: "El salto de altura",
          summary: "Limpiar una barra que tu centro de masa no",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "El centro de masas gobierna",
              body: r`Una vez que un saltador abandona el suelo, su **centro de masa** sigue una parábola que nada de lo que hace en el aire puede cambiar. Lo que **pueden** cambiar es cómo se organiza su cuerpo a su alrededor.

En 1968, Dick Fosbury ganó el oro olímpico yendo hacia atrás, arqueando la espalda sobre la barra. En ese arco, el cuerpo rodea la barra mientras el centro de masa pasa **debajo** de ella.`,
            },
            {
              type: 'numeric',
              title: "Velocidad de despegue",
              prompt: r`Para elevar su centro de masa 1,2 m, ¿qué velocidad de despegue vertical necesita un saltador? ($v = \sqrt{2gh}$; 2 decimales.)`,
              unit: 'm/s',
              answer: Math.sqrt(2 * G * 1.2),
              tol: 0.01,
              wrong: [{ v: 23.52, tol: 0.1, why: "Saca la raíz cuadrada de 2gh." }],
              explain: r`$\sqrt{2 \times 9.8 \times 1.2} \approx 4.85$ m/s hacia arriba. Cada centímetro extra de altura de la barra necesita más velocidad de despegue, por lo que bajar el centro de masa en relación con la barra es tan valioso.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué ganó el flop?",
              prompt: r`¿Por qué el fracaso de Fosbury reemplazó la antigua técnica de "straddle" en el nivel superior?`,
              choices: [
                { t: "Para el mismo despegue, el cuerpo arqueado puede pasar una barra más alta, ya que el centro de masa puede pasar por debajo de ella.", ok: true },
                { t: "Permite a los saltadores elevarse más en el aire.", why: "El centro de masa se eleva la misma cantidad para la misma velocidad de despegue. El flop cambia lo que supera la barra." },
                { t: "Es más seguro para aterrizar.", why: "Necesitaba alfombras de aterrizaje suaves para volverse práctico, pero la ventaja es geométrica." },
              ],
              explain: r`Arqueada sobre la barra, cada parte del cuerpo se cruza a su vez mientras el centro de masa permanece unos centímetros por debajo de ella. Todos los récords mundiales desde la década de 1970 han utilizado el fracaso. (Solo se volvió práctico cuando las esteras de espuma profunda reemplazaron los pozos de arena).`,
            },
            { /*anim:sports*/
              type: 'explain',
              kicker: "Explora",
              title: "Debajo de la barra",
              body: r`Aquí se muestra el cuerpo de un saltador (grosor incluido) pasando por encima de la barra en la parte superior de un salto, dibujado desde un lado. Observa el {amber:centro de masa} mientras el saltador arquea la espalda.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: 1.3, ymax: 2.55, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 0.7, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const bar = 2.0, half = 0.12, Lb = 1.8, phi = Math.max(0.02, 1.6 * (1 - Math.cos(p.t)) / 2), R = Lb / (2 * phi);
                  // the body's centre line is an arc; its lowest underside point at the top just clears the bar
                  const cy = bar + half + 0.01 - R, els = [];
                  const pts = [];
                  for (let i = 0; i <= 60; i++) { const a = -phi + (2 * phi * i) / 60; pts.push([R * Math.sin(a), cy + R * Math.cos(a)]); }
                  const com = bar + half + 0.01 - R * (1 - Math.sin(phi) / phi);
                  els.push(s('line', { x1: plot.X(-1.2), x2: plot.X(1.2), y1: plot.Y(bar), y2: plot.Y(bar), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '6 6' }));
                  els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': plot.X(2 * half) - plot.X(0), 'stroke-linecap': 'round', opacity: 0.85 }));
                  const [hx, hy] = pts[0];
                  els.push(s('circle', { cx: plot.X(hx), cy: plot.Y(hy), r: plot.X(0.13) - plot.X(0), class: 'fl-blue' }));
                  // the bar, end on
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(bar), r: 6, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 }));
                  const cx0 = plot.X(0), cyp = plot.Y(com);
                  els.push(s('circle', { cx: cx0, cy: cyp, r: 8, class: 'fl-amber', stroke: 'var(--ink)', 'stroke-width': 2 }));
                  els.push(s('path', { d: `M${cx0 - 8} ${cyp}h16M${cx0} ${cyp - 8}v16`, stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                  els.push(s('text', { x: plot.X(1.0), y: plot.Y(bar) + 18, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-3)', text: "altura de la barra" }));
                  return els;
                },
                readout: (p) => { const phi = Math.max(0.02, 1.6 * (1 - Math.cos(p.t)) / 2), R = 1.8 / (2 * phi), d = 100 * (0.13 - R * (1 - Math.sin(phi) / phi)); return `centro de masa **${fix(Math.abs(d), 0)} cm ${d >= 0 ? "arriba" : "abajo"}** la barra`; },
              },
              after: r`Tumbado sobre la barra, el centro de masa debe estar por encima de ella, al menos la mitad del grosor del cuerpo. Arqueado como un puente, el cuerpo cae hacia ambos lados y el centro de masa termina **fuera del cuerpo, debajo de la barra**. Cada centímetro que el centro de masa no tiene que elevarse es energía ahorrada en el despegue, que es como el fracaso de Fosbury supera a las técnicas más antiguas.`,
            },
            {
              type: 'numeric',
              title: "Energía del salto con pértiga",
              prompt: r`Un saltador con pértiga corre a 9,5 m/s. Si toda esa energía cinética se utilizara para elevar el centro de masa, ¿a qué altura se elevaría? ($h = \frac{v^2}{2g}$; 1 decimal.)`,
              unit: 'm',
              answer: 9.5 ** 2 / 19.6,
              tol: 0.06,
              wrong: [{ v: 9.5 ** 2 / 9.8, tol: 0.1, why: r`Es $\frac{v^2}{2g}$, no $\frac{v^2}{g}$.` }],
              explain: r`$\frac{9.5^2}{2 \times 9.8} \approx 4.6$m. Añade la altura inicial del centro de masa (aproximadamente 1 m) y un empujón final desde la pértiga, y llegará a las barras de 6 m superadas por los saltadores de élite. El poste almacena la energía cuando se dobla y la devuelve en forma de altura.`,
            },
            {
              type: 'interactive',
              title: "Despejando 2 metros",
              body: r`El centro de masa de un saltador de altura comienza 1,0 m arriba en el despegue. Con el flop de Fosbury puede pasar aproximadamente 0,1 m **por debajo** de la barra. Elige la velocidad de despegue vertical necesaria para superar una barra de 2,0 m.`,
              widget: {
                kind: 'graph', xmin: 3, xmax: 5.5, ymin: 0, ymax: 2.6, grid: false, height: 260, axes: { xlabel: "velocidad de despegue vertical (m/s)", ylabel: "altura máxima del centro de masa (m)", xticks: 0.5, yticks: 0.5, xAt: 3 },
                params: { v: { min: 3, max: 5.5, step: 0.05, value: 3.8, label: "velocidad de despegue", color: 'coral', format: (v) => `${v.toFixed(2)} m/s` } },
                curves: [{ f: (x) => 1 + (x * x) / (2 * 9.8), color: 'violet', width: 3 }, { f: () => 1.9, color: 'teal', dash: true }, { f: () => 2.0, color: 'muted', dash: true }],
                points: [{ x: (p) => p.v, y: (p) => 1 + (p.v * p.v) / (2 * 9.8), color: 'coral' }],
                readout: (p) => `el centro de masa alcanza su punto máximo en **${(1 + (p.v * p.v) / (2 * 9.8)).toFixed(2)} m** (necesita 1,90 m para un flop de más de 2,00 m)`,
                goal: (p) => 1 + (p.v * p.v) / (2 * 9.8) >= 1.9 && p.v <= 4.25,
                hint: "La subida es $\\frac{v^2}{2g}$ y debe ser de 0,9 m.",
                solution: { v: 4.2 },
              },
              explain: r`Un desnivel de 0,9 m necesita $v = \sqrt{2 \times 9.8 \times 0.9} \approx 4.2$ m/s. Sin el flop, el centro de masa tendría que pasar 0,1 m **por encima** de la barra, necesitando 4,6 m/s: la técnica vale mucha energía.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Saltando a la luna",
              prompt: r`Un saltador que puede elevar su centro de masa 1,2 m en la Tierra despega con la misma velocidad en la Luna ($g$ es $\frac16$ igual de fuerte). ¿A qué altura se elevaría allí su centro de masa?`,
              unit: 'm',
              answer: 7.2,
              tol: 0.01,
              wrong: [{ v: 0.2, tol: 0.01, why: r`Una gravedad más débil significa saltos **más altos**: $h = \frac{v^2}{2g}$ crece a medida que $g$ se reduce.` }],
              explain: r`$h = \frac{v^2}{2g}$, por lo que $\frac16$ de la gravedad da 6 veces la altura: 7,2 m (aparte de los voluminosos trajes espaciales). A los astronautas del Apolo les resultó más fácil saltar que caminar.`,
            },
          ],
          recap: [
            "En el aire, el centro de masa sigue una parábola fija.",
            r`La velocidad de despegue $v = \sqrt{2gh}$ determina la elevación del centro de masa.`,
            "El fracaso de Fosbury permite que el cuerpo supere una barra por debajo de la cual pasa su centro de masa.",
          ],
        },
        {
          id: 'impacts',
          title: "Impactos",
          summary: "Fuerzas en unos pocos milisegundos.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Impulso",
              body: r`Un saque de tenis, una patada de fútbol y un tiro de cricket cambian el impulso de una pelota en unas pocas milésimas de segundo. La segunda ley de Newton en la forma
$$F = \frac{\Delta p}{\Delta t}$$
significa que un gran cambio de impulso en un tiempo minúsculo necesita una fuerza enorme. El producto $F\,\Delta t$ es el **impulso**.`,
            },
            {
              type: 'numeric',
              title: "Un servicio de tenis",
              prompt: r`Una pelota de tenis de 57 g pasa del reposo a 50 m/s en 4 milisegundos. ¿Qué fuerza promedio aplica la raqueta? (10 N más cercano)`,
              unit: 'N',
              answer: 710,
              tol: 10,
              wrong: [{ v: 0.71, tol: 0.05, why: "Convierta 4 ms a 0,004 s y 57 g a 0,057 kg." }, { v: 2850, tol: 20, why: r`$\Delta p = 0.057 \times 50 = 2.85$ kg·m/s; dividir por 0,004 s.` }],
              explain: r`$\Delta p = 0.057 \times 50 = 2.85$ kg·m/s, entonces $F = \frac{2.85}{0.004} \approx 710$ N: como el peso de una persona de 72 kg, aplicado en un abrir y cerrar de ojos. La pelota se aplasta notablemente durante el contacto.`,
            },
            {
              type: 'mcq',
              title: "Seguir adelante",
              prompt: r`Los entrenadores les dicen a los jugadores que "seguin adelante" después de golpear una pelota. ¿Por qué ayuda?`,
              choices: [
                { t: "Mantiene la raqueta o el palo moviéndose a máxima velocidad mediante el contacto en lugar de disminuir la velocidad antes del impacto.", ok: true },
                { t: "Empuja la pelota después de que ha salido.", why: "Una vez que la pelota sale, ya no se puede hacer nada más. El seguimiento garantiza que el swing no se desacelere durante el contacto." },
                { t: "No tiene ningún efecto físico.", why: "Un swing que comienza a detenerse temprano es más lento en el momento del impacto y transfiere menos impulso." },
              ],
              explain: r`Si planeas detenerte en la pelota, tus músculos comenzarán a frenar antes del impacto. El seguimiento mantiene alta la velocidad (y la duración del contacto), maximizando el impulso entregado.`,
            },
            {
              type: 'numeric',
              title: "Golpear una pelota de béisbol",
              prompt: r`Una pelota de béisbol de 0,145 kg llega a 40 m/s y sale del bate a 45 m/s en dirección opuesta, después de 0,7 ms de contacto. ¿Cuál es la fuerza promedio sobre la pelota? (100 N más cercano)`,
              unit: 'N',
              answer: (0.145 * 85) / 0.0007,
              relTol: 0.03,
              wrong: [{ v: (0.145 * 5) / 0.0007, relTol: 0.05, why: "La velocidad se invierte, por lo que el cambio es 40 + 45 = 85 m/s, no 5." }],
              explain: r`Cambio de impulso: $0.145 \times (40 + 45) = 12.3$ kg·m/s. Dividido por 0,0007 s: aproximadamente **17.600 N**, el peso de casi dos toneladas, durante menos de una milésima de segundo.`,
            },
            {
              type: 'interactive',
              title: "Contacto largo",
              body: r`Un bate cambia la velocidad de una pelota de 0,145 kg en 85 m/s. El impulso es fijo, por lo que un mayor tiempo de contacto significa una fuerza promedio menor. ¿Cuánto tiempo debe durar el contacto para mantener la fuerza por debajo de **10 000 N**?`,
              widget: {
                kind: 'graph', xmin: 0.3, xmax: 3, ymin: 0, ymax: 45000, grid: false, height: 260, padL: 56, axes: { xlabel: "tiempo de contacto (ms)", ylabel: "fuerza media (N)", xticks: 0.5, yticks: 10000, xAt: 0.3 },
                params: { t: { min: 0.3, max: 3, step: 0.01, value: 0.7, label: "tiempo de contacto", color: 'coral', format: (v) => `${v.toFixed(2)} ms` } },
                curves: [{ f: (x) => (0.145 * 85) / (x / 1000), color: 'violet', width: 3 }, { f: () => 10000, color: 'teal', dash: true }],
                points: [{ x: (p) => p.t, y: (p) => Math.min(45000, (0.145 * 85) / (p.t / 1000)), color: 'coral' }],
                readout: (p) => `impulso 12,3 N·s sobre ${p.t.toFixed(2)} ms: fuerza media **${((0.145 * 85) / (p.t / 1000)).toFixed(0)} N**`,
                goal: (p) => (0.145 * 85) / (p.t / 1000) <= 10000 && p.t <= 1.25,
                hint: "Fuerza × tiempo = 12,3 N·s.",
                solution: { t: 1.24 },
              },
              explain: r`Al menos **1,24 ms**. Extender el tiempo de contacto es la idea de acolchado, bolsas de aire y doblar las rodillas al aterrizar: el mismo cambio de impulso distribuido durante más tiempo significa una fuerza menor.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El punto dulce",
              prompt: r`Golpear una pelota en el "punto óptimo" de un bate se siente sin esfuerzo y la envía más lejos. ¿Qué tiene de especial ese lugar?`,
              choices: [
                { t: "Se gasta poca energía en hacer vibrar el bate o sacudir las manos, por lo que se destina más a la pelota.", ok: true },
                { t: "El murciélago es más grueso allí.", why: "El espesor no es el punto: es donde las vibraciones y las fuerzas discordantes son menores." },
                { t: "Es el centro de masa del murciélago.", why: "El punto óptimo suele estar más alejado que el centro de masa." },
              ],
              explain: r`Un impacto en otro lugar hace que el murciélago suene (sientes el aguijón) y lo retuerce en tus manos, desperdiciando energía. Cerca del punto óptimo, una zona entre el principal nodo de vibración del murciélago y su "centro de percusión", esas pérdidas son mínimas.`,
            },
          ],
          recap: [
            r`Impulso: $F\,\Delta t = \Delta p$; impactos breves significan fuerzas enormes.`,
            "El seguimiento mantiene alta la velocidad de golpe durante el contacto.",
            "El punto óptimo minimiza las vibraciones y sacudidas desperdiciadas.",
          ],
        },
        {
          id: 'cycling',
          title: "Ciclismo y resistencia al aire",
          summary: "La potencia crece a medida que la velocidad se eleva al cubo",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Luchando contra el aire",
              body: r`A velocidades de carrera, la mayor parte del esfuerzo del ciclista se destina a empujar el aire hacia un lado. La fuerza de arrastre crece como la velocidad al cuadrado, $F = \tfrac12 \rho C_d A v^2$, y la potencia es fuerza × velocidad, por lo que la potencia necesaria crece como la velocidad **al cubo**:
$$P \approx \tfrac12 \rho C_d A\, v^3 + \text{(resistencia a la rodadura)}$$
Para un ciclista de carreras, $C_d A \approx 0.3$ m² y densidad del aire $\rho \approx 1.2$ kg/m³.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Tu velocidad máxima",
              prompt: r`Un aficionado fuerte puede mantener 250 W durante una hora. Encuentra la velocidad más rápida (al 0,5 m/s más cercano) que pueden mantener en un terreno plano.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 16, ymin: 0, ymax: 700, grid: 2, gridY: 100, height: 280, padL: 48, axes: { xlabel: "velocidad (m/s)", ylabel: "potencia (W)" },
                params: { v: { min: 4, max: 15, step: 0.5, value: 8, slider: false } },
                curves: [{ f: (v) => cyclePower(v), color: 'violet', width: 3 }, { f: () => 250, color: 'coral', dash: true, width: 2 }],
                points: [{ x: (p) => p.v, y: (p) => cyclePower(p.v), drag: { x: 'v' }, color: 'teal' }],
                readout: (p) => r`${fix(p.v, 1)} m/s (${(p.v * 3.6).toFixed(1)} km/h) necesita $${cyclePower(p.v).toFixed(0)}$ W`,
                goal: (p) => cyclePower(p.v) <= 250 && cyclePower(p.v + 0.5) > 250,
                hint: "Encuentra dónde la curva cruza la línea discontinua de 250 W, manteniéndose en ella o debajo de ella.",
                solution: { v: 10.5 },
              },
              explain: r`Aproximadamente 10,5 m/s (38 km/h). Para ir un 20% más rápido, necesitarías alrededor de un 70% más de potencia, gracias al cubo. Por eso es tan difícil batir récords y por eso la aerodinámica es tan importante.`,
            },
            {
              type: 'numeric',
              title: "Duplica la velocidad",
              prompt: r`Ignorando la resistencia a la rodadura, ¿en qué factor debe aumentar la potencia para viajar dos veces más rápido?`,
              unit: '×',
              answer: 8,
              wrong: [{ v: 4, why: "La fuerza de arrastre se cuadriplica, pero también cubres terreno dos veces más rápido: potencia = fuerza × velocidad." }, { v: 2, why: r`La energía va como $v^3$.` }],
              explain: r`$2^3 = 8$. La fuerza de arrastre es $v^2$ (4×), y debes suministrarla al doble de velocidad (2×): $4 \times 2 = 8$.`,
            },
            {
              type: 'numeric',
              title: "Potencia del pedal",
              prompt: r`La potencia de un ciclista es aproximadamente $P = \frac12 \rho C_d A\, v^3 + C_r m g v$, con $\frac12 \rho C_d A = 0.18$ kg/m y una resistencia a la rodadura $C_r m g = 3.1$ N. ¿Cuánta potencia se necesita a 10 m/s (36 km/h)? (vatios más cercanos).`,
              unit: 'W',
              answer: 0.18 * 1000 + 3.1 * 10,
              tol: 2,
              wrong: [{ v: 180, why: "Suma también la potencia de resistencia a la rodadura: 3,1 N × 10 m/s." }],
              explain: r`$0.18 \times 10^3 + 3.1 \times 10 = 180 + 31 = 211$ W, con una resistencia del aire de alrededor del 85%. Un aficionado en forma puede soportar unos 200 W, por lo que 35 km/h en llano es el ritmo típico de un buen club.`,
            },
            {
              type: 'numeric',
              title: "Yendo más rápido",
              prompt: r`Un ciclista necesita 150 W para circular a 30 km/h en llano (principalmente luchando contra la resistencia del aire, que necesita potencia $\propto v^3$). ¿Cuánta potencia se necesita para 40 km/h? (5 W más cercano).`,
              unit: 'W',
              answer: 150 * Math.pow(4 / 3, 3),
              tol: 3,
              explain: r`$150 \times \left(\frac43\right)^3 \approx 356$ W, más del doble para un tercio más de velocidad. Por eso las posiciones aerodinámicas y el drafting son tan importantes en las carreras.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Redacción",
              prompt: r`Andar muy cerca detrás de otro ciclista puede reducir la resistencia en aproximadamente un 30 %. Con la misma potencia, ¿cuánto más rápido puedes ir? (Ignore la resistencia a la rodadura; como porcentaje, el número entero más cercano).`,
              unit: '%',
              answer: Math.round((1 / 0.7) ** (1 / 3) * 100 - 100),
              tol: 0.6,
              wrong: [{ v: 30, why: r`Potencia $\propto C_d A\, v^3$: con 0,7 de resistencia, $v$ crece en $(1/0.7)^{1/3}$.` }, { v: 43, why: r`Eso es $\frac{1}{0.7}$, pero la velocidad crece sólo como la raíz cúbica.` }],
              explain: r`$v \propto (C_d A)^{-1/3}$, entonces $(1/0.7)^{1/3} \approx 1.126$: aproximadamente **13 % más rápido** de forma gratuita. Es por eso que los ciclistas de carrera viajan en grupos reducidos (pelotones) y se turnan al frente.`,
            },
          ],
          recap: [
            r`La resistencia crece como $v^2$; el poder para superarlo crece a medida que $v^3$.`,
            "Duplicar la velocidad requiere aproximadamente 8 veces más potencia.",
            "El drafting puede reducir la resistencia en aproximadamente un 30%, lo que proporciona aproximadamente un 13% más de velocidad.",
          ],
        },
      ],
    },
  ],
};
