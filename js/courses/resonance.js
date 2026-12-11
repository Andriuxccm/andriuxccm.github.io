import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);
// steady-state amplitude of a driven, damped oscillator (natural frequency 1, unit force)
const amp = (w, g) => 1 / Math.sqrt((1 - w * w) ** 2 + (2 * g * w) ** 2);
const L = 0.1e-6; // henries
const fLC = (CpF) => 1 / (2 * Math.PI * Math.sqrt(L * CpF * 1e-12)) / 1e6; // MHz

// undamped oscillator (natural frequency 1 rad/s) driven from rest at frequency w
const drivenFromRest = (w, t) => (Math.abs(w - 1) < 1e-9 ? (t * Math.sin(t)) / 2 : (Math.cos(w * t) - Math.cos(t)) / (w * w - 1));
const peakAmp = (g) => 1 / (2 * g * Math.sqrt(1 - g * g));
// tuned mass damper: primary (mass 1, natural freq 1, damping 2%) with absorber of mass ratio 5%
const MU = 0.05, Z1 = 0.02, ZA = Math.sqrt((3 * MU) / (8 * (1 + MU) ** 3));
const cabs = (re, im) => Math.hypot(re, im);
function tmdResponse(f, w) {
  const k2 = MU * f * f, c2 = 2 * ZA * MU * f;
  const nRe = k2 - MU * w * w, nIm = c2 * w;
  const aRe = 1 - w * w, aIm = 2 * Z1 * w;
  // den = (aRe + i aIm)(nRe + i nIm) − MU w² (k2 + i c2 w)
  const dRe = aRe * nRe - aIm * nIm - MU * w * w * k2, dIm = aRe * nIm + aIm * nRe - MU * w * w * c2 * w;
  return cabs(nRe, nIm) / cabs(dRe, dIm);
}
const tmdPeak = (f) => {
  let m = 0;
  for (let i = 0; i <= 1500; i++) m = Math.max(m, tmdResponse(f, 0.6 + (0.8 * i) / 1500));
  return m;
};
const larmor = (B) => 42.58 * B; // MHz for protons

export default {
  id: 'resonance',
  subject: 'physics',
  title: "Resonancia",
  level: "Intermedio",
  cover: 'resonance',
  tagline: "Frecuencias naturales, oscilaciones impulsadas, puentes tambaleantes, sintonización de radio, amortiguadores de rascacielos y resonancia magnética.",
  description: r`Empuja un columpio en el momento justo y se elevará. Explore lo que sucede cuando un sistema se acerca a su frecuencia natural: por qué los cantantes pueden romper cristales, por qué se tambaleó un famoso puente de Londres, cómo la amortiguación controla la resonancia, cómo cada radio selecciona una estación entre miles, cómo un péndulo gigante estabiliza un rascacielos y cómo la resonancia en los átomos nos proporciona el efecto invernadero y los escáneres de resonancia magnética.`,
  prereq: "Ondas y oscilaciones",
  chapters: [
    {
      title: "Oscilaciones de conducción",
      summary: "Frecuencias naturales y resonancia.",
      lessons: [
        {
          id: 'natural',
          title: "Frecuencia natural",
          summary: "Cada sistema tiene un ritmo favorito",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Oscilación libre",
              body: r`Tira de un columpio hacia atrás y suéltalo: se balancea a su propia **frecuencia natural**, determinada por su longitud (como viste en el curso Olas). Una misa sobre un resorte, la cuerda de una guitarra y una copa de vino también tienen frecuencias naturales.

Ahora presiónelo repetidamente con una **frecuencia de conducción** de su elección. ¿Qué tan grandes se vuelven las oscilaciones?`,
            },
            {
              type: 'mcq',
              title: "Empujando un columpio",
              prompt: r`Para que un niño en un columpio suba lo más alto posible con pequeños empujones, ¿con qué frecuencia se debe empujar?`,
              choices: [
                { t: "Una vez por swing, al compás de su ritmo natural.", ok: true },
                { t: "Lo más rápido posible", why: "Los empujones rápidos a menudo golpearían el columpio mientras se acerca hacia ti, cancelando los empujones anteriores." },
                { t: "En momentos aleatorios", why: "Los empujones aleatorios a veces añaden energía y otras la eliminan." },
              ],
              explain: r`Empujar a la frecuencia natural significa que cada empujón llega en el momento adecuado, añadiendo energía cada vez. Los pequeños empujones se convierten en grandes oscilaciones: eso es **resonancia**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Constrúyelo",
              prompt: r`Un oscilador con frecuencia natural 1 (en unidades adecuadas) comienza en reposo y es impulsado con un ritmo constante. Encuentra la frecuencia de conducción que hace que los cambios **sigan creciendo** en lugar de subir y bajar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: -30, ymax: 30, grid: 10, gridY: 10, height: 260, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: "tiempo", ylabel: "desplazamiento" },
                params: { w: { min: 0.5, max: 1.5, step: 0.05, value: 0.8, label: "frecuencia de conducción", color: 'blue', format: (v) => `${v.toFixed(2)}×` } },
                curves: [{ f: (t, p) => drivenFromRest(p.w, t), color: 'violet', width: 2 }],
                readout: (p) => {
                  let m = 0;
                  for (let t = 0; t <= 60; t += 0.05) m = Math.max(m, Math.abs(drivenFromRest(p.w, t)));
                  return r`mayor oscilación en este tiempo: $${m.toFixed(1)}$`;
                },
                goal: (p) => Math.abs(p.w - 1) < 1e-9,
                hint: "Fuera de la resonancia, los empujones entran y salen del ritmo del swing, provocando ritmos.",
                solution: { w: 1 },
              },
              explain: r`Exactamente a la frecuencia natural, cada empujón añade energía y la amplitud crece de manera constante, en línea recta, hasta que la fricción o la rotura lo detiene. Ligeramente desviados, los empujones se desvían: ayudan por un tiempo, luego luchan contra el movimiento, dando **latidos**.`,
            },
            {
              type: 'numeric',
              title: "Un columpio en el patio de recreo",
              prompt: r`Un columpio cuelga de cadenas de 2,5 m, por lo que se comporta como un péndulo con período $T = 2\pi\sqrt{L/g}$. ¿Con qué frecuencia debes presionarlo, en segundos? (1 decimal).`,
              unit: 's',
              answer: 2 * Math.PI * Math.sqrt(2.5 / 9.8),
              tol: 0.05,
              wrong: [{ v: 2 * Math.PI * (2.5 / 9.8), tol: 0.05, why: "Saca la raíz cuadrada de L/g." }],
              explain: r`$2\pi\sqrt{2.5/9.8} \approx 3.2$ s: un empujón cada 3,2 segundos, al mismo tiempo que el movimiento.`,
            },
            {
              type: 'numeric',
              title: "Una sacudida más pesada",
              prompt: r`Una masa sobre un resorte oscila con período $2\pi\sqrt{m/k}$. Si la masa se duplica, ¿en qué factor cambia el período? (3 decimales).`,
              answer: Math.sqrt(2),
              tol: 0.001,
              explain: r`$\sqrt2 \approx 1.414$. (Un péndulo es diferente: su período no depende en absoluto de la masa, porque la atracción de la gravedad crece en proporción).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cada dos swing",
              prompt: r`Empujas el columpio en el momento adecuado, pero solo **cada segundo** swing (una vez cada 6,4 s). ¿Qué ocurre?`,
              choices: [
                { t: "Todavía se acumula, sólo que más lentamente: cada empujón todavía llega al punto correcto del swing.", ok: true },
                { t: "Nada: debes empujar cada swing", why: "Cada empujón llega en el momento adecuado, por lo que sigue añadiendo energía." },
                { t: "El columpio se detiene", why: "Los empujones en fase siempre añaden energía, incluso si se saltan ciclos." },
              ],
              explain: r`Conducir a la mitad (o un tercio…) de la frecuencia natural aún agrega energía cada vez, siempre que cada impulso llegue en fase. Por eso los edificios pueden verse sacudidos por vibraciones en fracciones o múltiplos de su frecuencia natural.`,
            },
          ],
          recap: [
            "Todo sistema oscilante tiene una frecuencia natural.",
            "Conducirlo a esa frecuencia agrega energía en cada ciclo.",
            "Esta acumulación se llama resonancia.",
          ],
        },
        {
          id: 'driven',
          title: "La curva de resonancia",
          summary: "Amplitud, amortiguación y Q",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Barrer la frecuencia",
              body: r`Este gráfico muestra la amplitud constante de un oscilador impulsado por un empujón suave y de fuerza constante, contra la frecuencia de conducción (medida en unidades de la frecuencia natural). Cambiar la amortiguación (fricción).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2.5, ymin: 0, ymax: 12, grid: 0.5, gridY: 2, height: 320, axes: { xlabel: "conducción ÷ frecuencia natural", ylabel: "amplitud" },
                params: {
                  g: { min: 0.04, max: 0.7, step: 0.02, value: 0.1, label: "amortiguación", color: 'coral', format: (v) => v.toFixed(2) },
                  w: { min: 0.1, max: 2.4, step: 0.05, value: 0.6, label: "frecuencia de conducción", color: 'blue', format: (v) => `${v.toFixed(2)}×` },
                },
                curves: [{ f: (x, p) => amp(x, p.g), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.w, y: (p) => Math.min(12, amp(p.w, p.g)), color: 'blue' }],
                readout: (p) => r`amplitud en ${p.w.toFixed(2)}×: $${f2(amp(p.w, p.g))}$ $\;$ (pico $\approx ${f2(amp(Math.sqrt(Math.max(0.01, 1 - 2 * p.g * p.g)), p.g))}$, aproximadamente ${f2(1 / (2 * p.g))}× la respuesta a un empujón muy lento)`,
              },
              after: r`Lejos de la frecuencia natural, la respuesta es pequeña. Cerca de él, la amplitud se dispara, y cuanto **menos amortiguación**, más alto y estrecho es el pico. Con una amortiguación muy ligera, un pequeño empujón produce una respuesta enorme.`,
            },
            {
              type: 'mcq',
              title: "Afilado o ancho",
              prompt: r`El **factor de calidad** $Q$ mide qué tan nítida es una resonancia: un $Q$ alto significa poca amortiguación y un pico alto y estrecho. ¿Cuál tiene el $Q$ más alto?`,
              choices: [
                { t: "El cristal de un reloj de cuarzo suena decenas de miles de veces antes de desvanecerse.", ok: true },
                { t: "La suspensión de un coche.", why: "Los amortiguadores están diseñados para amortiguar las oscilaciones rápidamente: Q muy bajo." },
                { t: "una almohada", why: "Una almohada apenas oscila: casi todos los movimientos se amortiguan inmediatamente." },
              ],
              explain: r`Un cristal de cuarzo puede tener $Q$ en decenas de miles o más, por lo que responde sólo a un rango de frecuencias delgadas. Eso es lo que hace que los relojes de cuarzo sean tan precisos. Las suspensiones de coches son deliberadamente bajas de $Q$ por lo que los baches mueren.`,
            },
            {
              type: 'mcq',
              title: "Vidrio roto",
              prompt: r`Un cantante entrenado a veces puede romper una fina copa de vino con su voz. ¿Qué se necesita?`,
              choices: [
                { t: "Una nota fuerte que se mantiene exactamente en la frecuencia natural del vaso, por lo que sus vibraciones aumentan hasta que se rompe.", ok: true },
                { t: "La nota más alta posible", why: "La altura por sí sola no importa. La nota debe coincidir con la frecuencia natural del vaso." },
                { t: "Cualquier sonido muy fuerte", why: "El volumen ayuda, pero sin igualar la frecuencia natural, la energía no se acumula." },
              ],
              explain: r`Golpee el vaso para escuchar su "sonido" natural. El cristal fino tiene un $Q$ alto, por lo que una nota fuerte y sostenida exactamente en ese tono sigue agregando energía hasta que el borde flexible cruje. Es difícil y raro, pero se ha demostrado ante la cámara.`,
            },
            {
              type: 'numeric',
              title: "¿Qué altura tiene el pico?",
              prompt: r`Para una amortiguación ligera, la amplitud máxima es aproximadamente $Q$ multiplicada por la respuesta a un empujón muy lento, donde en este modelo es $Q = \frac{1}{2 \times \text{amortiguamiento}}$. Con una amortiguación de 0,05, ¿cuántas veces mayor es la respuesta resonante?`,
              unit: '×',
              answer: 10,
              wrong: [{ v: 20, why: r`$Q = \frac{1}{2 \times 0.05}$.` }, { v: 0.1, why: "La respuesta resonante es mayor, no menor." }],
              explain: r`$Q = \frac{1}{0.1} = 10$: empujar en resonancia da aproximadamente 10 veces el desplazamiento que produciría la misma fuerza lentamente.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Limitar el pico",
              prompt: r`Un ingeniero quiere un soporte de máquina cuya respuesta nunca exceda **el doble** de la respuesta de empuje lento, cualquiera que sea la frecuencia de conducción. Encuentra la amortiguación **más pequeña** que logre esto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2.5, ymin: 0, ymax: 6, grid: 0.5, gridY: 1, height: 260, axes: { xlabel: "conducción ÷ frecuencia natural", ylabel: "amplitud" },
                params: { g: { min: 0.1, max: 0.7, step: 0.02, value: 0.12, label: "amortiguación", color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x, p) => amp(x, p.g), color: 'violet', width: 3 }, { f: () => 2, color: 'ink', dash: true, width: 1.5 }],
                readout: (p) => r`amplitud máxima $= ${f2(p.g < 0.707 ? peakAmp(p.g) : 1)}$`,
                goal: (p) => peakAmp(p.g) <= 2 && peakAmp(p.g - 0.02) > 2,
                hint: "Aumente la amortiguación hasta que la parte superior de la curva caiga justo por debajo de la línea discontinua.",
                solution: { g: 0.26 },
              },
              explain: r`Una amortiguación de aproximadamente 0,26 reduce el pico a 2. Una mayor amortiguación lo reduce aún más, pero también desperdicia energía y ralentiza la respuesta, por lo que los ingenieros eligen la menor cantidad que haga el trabajo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿En sintonía o fuera de sintonía?",
              prompt: r`Conduzca un oscilador muy lentamente y se moverá al ritmo del empuje. Condúcelo muy rápido y se moverá exactamente en sentido contrario. ¿Cuál es el momento exacto en la resonancia?`,
              choices: [
                { t: "El movimiento está retrasado con respecto al empujón en un cuarto de ciclo (90°), por lo que el empujón siempre es en la dirección de la velocidad.", ok: true },
                { t: "exactamente en el paso", why: "El paso ocurre muy por debajo de la resonancia. En resonancia, el desplazamiento se retrasa un cuarto de ciclo." },
                { t: "exactamente lo contrario", why: "Eso sucede muy por encima de la resonancia." },
              ],
              explain: r`En resonancia, la fuerza está en fase con la **velocidad**, por lo que realiza un trabajo positivo todo el tiempo, que es exactamente la razón por la que la energía se acumula de manera tan eficiente. El cambio de fase de 90° es la forma en que los físicos identifican con precisión una resonancia.`,
            },
            { /*anim:resonance*/
              type: 'explain',
              kicker: "Explora",
              title: "Tres velocidades de empuje",
              body: r`Tres osciladores idénticos (frecuencia natural $f_0$), cada uno impulsado por un {blue:hand} que se mueve hacia arriba y hacia abajo. Uno se conduce lentamente, otro exactamente en $f_0$, el otro rápido. Compara cada {coral:mass} con sus propias manos. (Los columpios están escalados al mismo tamaño para que puedas comparar su sincronización).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 9, ymin: -2.2, ymax: 2.4, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const g = 0.25, els = [];
                  [[0.45, "lento"], [1, "en resonancia"], [1.8, "rapido"]].forEach(([w, lab], i) => {
                    const cx = 1.5 + 3 * i, ph = Math.atan2(g * w, 1 - w * w), th = 2.2 * w * p.t;
                    const hy = 1.6 + 0.35 * Math.cos(th), my = -0.6 + 0.9 * Math.cos(th - ph);
                    // spring as a zigzag from the hand down to the mass
                    const n = 12, pts = [[cx, hy]];
                    for (let k = 1; k < n; k++) pts.push([cx + (k % 2 ? 0.18 : -0.18), hy + ((my + 0.25 - hy) * k) / n]);
                    pts.push([cx, my + 0.25]);
                    els.push(s('path', { d: pts.map(([x, y], j) => `${j ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                    els.push(s('rect', { x: plot.X(cx - 0.45), y: plot.Y(hy + 0.1), width: plot.X(0.9) - plot.X(0), height: plot.Y(0) - plot.Y(0.2), rx: 4, class: 'fl-blue' }));
                    els.push(s('rect', { x: plot.X(cx - 0.3), y: plot.Y(my + 0.25), width: plot.X(0.6) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), rx: 6, class: 'fl-coral' }));
                    els.push(s('text', { x: plot.X(cx), y: plot.Y(-2.0), 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: `${lab}: retrasa ${fix((ph * 180) / Math.PI, 0)}°` }));
                  });
                  return els;
                },
                readout: () => r`conducido en $0.45f_0$, $f_0$ y $1.8f_0$`,
              },
              after: r`Impulsada lentamente, la masa simplemente sigue la mano, **al paso**. Impulsado por resonancia, se retrasa **un cuarto de ciclo**: se mueve más rápido exactamente cuando la mano empuja con más fuerza, por lo que cada empujón le alimenta de energía y el balanceo se vuelve enorme. Conducido rápido, no puede seguir el ritmo y se mueve casi **opuesto** a la mano, medio ciclo detrás. Ese cambio de paso de adentro a opuesto, pasando por 90° en resonancia, es la forma en que los ingenieros ubican una resonancia con precisión.`,
            },
          ],
          recap: [
            "Picos de amplitud impulsados ​​cerca de la frecuencia natural.",
            "Menos amortiguación significa un pico más alto y más estrecho: Q más alto.",
            "Los objetos de alta calidad responden fuertemente sólo a un rango estrecho de frecuencias.",
          ],
        },
      ],
    },
    {
      title: "Resonancia en el mundo",
      summary: "Puentes y radios.",
      lessons: [
        {
          id: 'bridges',
          title: "Puentes tambaleantes",
          summary: "Cuando la resonancia sale mal",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Empuja en el tiempo",
              body: r`Un puente es un oscilador gigante. Como un columpio, tiene **frecuencias naturales**: una para rebotar hacia arriba y hacia abajo, otra para balancearse hacia los lados y otra para girar.

- **Los empujones en el tiempo se suman.** Los pequeños empujones que se repiten a una frecuencia natural crean un gran movimiento, ciclo tras ciclo: resonancia, exactamente como en el swing.
- **Los empujones fuera del paso se cancelan.** Una multitud que camina a pasos aleatorios empuja en todo tipo de momentos, y los empujones en su mayoría se cancelan. Una multitud que se pone a caminar se junta.
- **Algunas estructuras se sacuden solas.** Incluso un viento constante no tiene un ritmo que iguale, sin embargo, una plataforma mal formada puede girar de modo que su propio movimiento cambie el flujo de aire, y el viento luego empuja con más fuerza en cada movimiento. Los ingenieros llaman a este movimiento de autoalimentación **aleteo**.

Tenga en cuenta estas tres ideas para los puentes famosos de esta lección.`,
            },
            {
              type: 'mcq',
              title: "El Puente del Milenio",
              prompt: r`El Puente del Milenio de Londres se inauguró en junio de 2000 y en cuestión de días comenzó a balancearse hacia los lados bajo una multitud de caminantes. ¿Qué lo causó?`,
              choices: [
                { t: "Los caminantes ajustaron sus pasos al balanceo, empujando en sincronía y alimentando la oscilación.", ok: true },
                { t: "Fuertes vientos", why: "El viento ese día fue moderado. La causa fue el propio pueblo." },
                { t: "El puente era demasiado pesado.", why: "El peso no era el problema. Se produjo una resonancia lateral cercana a la frecuencia de la marcha." },
              ],
              hint: "Piensa en empujar un columpio: pequeños empujones a la frecuencia natural se suman. Cuando caminas, tu cuerpo se balancea ligeramente de un lado a otro con cada paso.",
              explain: r`Cuando caminamos, empujamos ligeramente hacia los lados con cada paso, aproximadamente una vez por segundo. El puente tenía una frecuencia natural lateral cercana a esa. Cuando comenzó a balancearse, las personas instintivamente adaptaron sus pasos al movimiento, empujando al mismo tiempo y empeorando las cosas: **excitación lateral sincrónica**. Los ingenieros lo arreglaron agregando amortiguadores y se reabrió en 2002.`,
            },
            {
              type: 'mcq',
              title: "Estrechos de Tacoma",
              prompt: r`El puente Tacoma Narrows se derrumbó en 1940 después de girar violentamente con un viento de 64 km/h. A menudo se la llama "resonancia", pero los físicos la describen con mayor precisión. ¿Qué pasó?`,
              choices: [
                { t: "Aleteo aeroelástico: la propia torsión del puente cambió el flujo de aire para que el viento bombeara energía hacia él", ok: true },
                { t: "Las ráfagas llegaron exactamente a la frecuencia natural del puente.", why: "El viento era bastante constante y no soplaba rítmicamente. El propio movimiento del puente creó el forzamiento." },
                { t: "un terremoto", why: "No hubo ningún terremoto. El viento y la forma de la cubierta fueron los responsables." },
              ],
              explain: r`Un viento constante no tiene una frecuencia comparable. En cambio, la torsión de la plataforma alteró el flujo de aire a su alrededor de una manera que lo empujó más en cada ciclo: una inestabilidad autoexcitada **aleteo**, prima de la resonancia. Los tableros de puentes modernos se prueban en túneles de viento y se les da forma para evitarlo.`,
            },
            {
              type: 'numeric',
              title: "Un ritmo de lado",
              prompt: r`Un caminante rápido da 2 pasos por segundo. Cada paso empuja ligeramente hacia el lado del pie que está aterrizando, por lo que se alternan la izquierda y la derecha. ¿Cuántas veces por segundo el empuje lateral repite su patrón completo?`,
              unit: 'Hz',
              answer: 1,
              wrong: [{ v: 2, why: "Los empujones hacia la izquierda y hacia la derecha se realizan en direcciones opuestas, por lo que el patrón completo de izquierda a derecha requiere dos pasos." }],
              explain: r`Un ciclo completo de izquierda a derecha cada dos pasos: 1 Hz. El Puente del Milenio tenía un modo lateral cercano a 1 Hz, mientras que sus modos verticales estaban lejos del forzamiento vertical de 2 Hz.`,
            },
            {
              type: 'mcq',
              title: "¡Rompe paso!",
              prompt: r`A los soldados se les ordena "frenar el paso" cuando cruzan puentes. ¿Por qué?`,
              choices: [
                { t: "Marchar con paso perfecto aplica una fuerte fuerza rítmica que podría igualar la frecuencia natural del puente.", ok: true },
                { t: "Para evitar el desgaste de la superficie de la carretera", why: "El desgaste no es la preocupación: el forzamiento sincronizado sí lo es." },
                { t: "Es una vieja superstición sin fundamento.", why: "En 1831, el puente colgante de Broughton, cerca de Manchester, se derrumbó bajo el paso de los soldados que marchaban al paso." },
              ],
              explain: r`Los pasos aleatorios en su mayoría se anulan; los sincronizados se suman. Después del colapso del puente de Broughton en 1831, el ejército británico introdujo la orden de frenar el paso en los puentes.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Pasos y balanceo",
              body: r`Un caminante empuja hacia los lados una vez por paso, alternativamente hacia la izquierda y hacia la derecha, por lo que el empuje lateral se repite a **la mitad** del ritmo del paso. El Puente del Milenio tenía un modo lateral a aproximadamente 1 Hz. Cambia el ritmo de marcha y la amortiguación, y observe el balanceo.`,
              widget: {
                kind: 'graph', xmin: 1.2, xmax: 2.8, ymin: 0, ymax: 12, grid: false, height: 260, axes: { xlabel: "pasos por segundo", ylabel: "influencia (relativa)", xticks: 0.2, yticks: 2, xAt: 1.2, yAt: 0 },
                params: { f: { min: 1.2, max: 2.8, step: 0.01, value: 1.7, label: "ritmo al caminar", color: 'coral', format: (v) => `${v.toFixed(2)} pasos/s` }, z: { min: 0.04, max: 0.3, step: 0.01, value: 0.05, label: "amortiguación", color: 'teal', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x, p) => { const r = x / 2; return 1 / Math.sqrt((1 - r * r) ** 2 + (2 * p.z * r) ** 2); }, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.f, y: (p) => { const r = p.f / 2; return 1 / Math.sqrt((1 - r * r) ** 2 + (2 * p.z * r) ** 2); }, color: 'coral' }],
                readout: (p) => { const r = p.f / 2, A = 1 / Math.sqrt((1 - r * r) ** 2 + (2 * p.z * r) ** 2); return `empuje lateral a **${(p.f / 2).toFixed(2)} Hz** · balanceo **${A.toFixed(1)}×** un empuje lento`; },
              },
              after: r`La marcha normal, de unos 2 pasos por segundo, empuja exactamente a 1 Hz: justo en la resonancia. Peor aún, las personas que se encuentran en una plataforma que se balancea siguen su ritmo, alimentándolo más. La solución fue agregar amortiguadores: aumentar la amortiguación aplana la cima, por lo que ningún ritmo puede generar un gran balanceo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Diseñarlo",
              prompt: r`¿Cuál de estas **no** es una forma de proteger una estructura de la resonancia?`,
              choices: [
                { t: "Hacerlo exactamente tan flexible como las fuerzas que actúan sobre él.", ok: true },
                { t: "Desplazar su frecuencia natural lejos de las frecuencias de forzamiento esperadas.", why: "Esto funciona: endurecer una estructura aumenta su frecuencia natural." },
                { t: "Agregar amortiguación", why: "Esto funciona: la amortiguación reduce y amplía el pico de resonancia." },
              ],
              explain: r`Las tres estrategias reales: mover la frecuencia natural (endurecer o agregar masa), agregar amortiguación o agregar un **amortiguador de masa sintonizado**, un oscilador que absorbe energía en la frecuencia peligrosa. Una lección posterior de este curso explora esta última.`,
            },
          ],
          recap: [
            "El forzamiento rítmico cerca de la frecuencia natural de una estructura puede causar oscilaciones peligrosas.",
            "El Puente del Milenio se tambaleó porque los caminantes se sincronizaron con su balanceo.",
            "Tacoma Narrows falló por aleteo aeroelástico, una inestabilidad autoexcitada.",
          ],
        },
        {
          id: 'tuning',
          title: "Sintonizar una radio",
          summary: "Resonancia electrica",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Un columpio eléctrico",
              body: r`Un circuito con un inductor ($L$) y un condensador ($C$) es un oscilador eléctrico: la energía oscila entre el campo eléctrico del condensador y el campo magnético del inductor. Su frecuencia natural es
$$f = \frac{1}{2\pi\sqrt{LC}}$$
Una antena capta señales de miles de estaciones a la vez, pero el circuito $LC$ resuena fuertemente con una sola frecuencia, amplificando esa estación e ignorando el resto.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encontrar la estacion",
              prompt: r`El circuito de sintonización tiene $L = 0.1$ µH. Ajusta el condensador para sintonizar una estación que transmita a **100 MHz** (dentro de 1 MHz).`,
              widget: {
                kind: 'graph', xmin: 85, xmax: 110, ymin: 0, ymax: 1.15, grid: 5, gridY: 0.25, height: 260, axes: { xlabel: "frecuencia (MHz)", ylabel: "respuesta" },
                params: { C: { min: 18, max: 40, step: 0.5, value: 32, label: "capacitancia", color: 'violet', format: (v) => `${fix(v, 1)} pF` } },
                curves: [{ f: (x, p) => { const f0 = fLC(p.C), q = 60; return 1 / Math.sqrt(1 + (q * (x / f0 - f0 / x)) ** 2); }, color: 'violet', width: 3 }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(100), x2: plot.X(100), y1: plot.Y(0), y2: plot.Y(1.1), stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-dasharray': '6 5' }), s('text', { x: plot.X(100) + 6, y: plot.Y(1.08), class: 'lbl', text: "estación" })],
                readout: (p) => r`frecuencia de resonancia $= \dfrac{1}{2\pi\sqrt{LC}} = ${f2(fLC(p.C))}$ MHz`,
                goal: (p) => Math.abs(fLC(p.C) - 100) < 1,
                hint: "Una capacitancia más baja significa una frecuencia de resonancia más alta.",
                solution: { C: 25.5 },
              },
              explain: r`Resolviendo $f = \dfrac{1}{2\pi\sqrt{LC}}$ para $C$: $C = \dfrac{1}{4\pi^2 f^2 L} \approx 25$ pF. Al girar la perilla de sintonización de una radio vieja, se hacen girar las placas de un capacitor variable, deslizando la resonancia de una estación a otra.`,
            },
            {
              type: 'mcq',
              title: "¿Qué tan afilado debería ser?",
              prompt: r`El circuito de sintonización de una radio podría realizarse con $Q$ muy alto (una resonancia extremadamente estrecha). ¿Por qué no es eso ideal?`,
              choices: [
                { t: "La señal de una estación ocupa una banda de frecuencias; una resonancia demasiado estrecha corta parte de ella, mientras que una resonancia demasiado amplia deja entrar a las estaciones vecinas.", ok: true },
                { t: "Los circuitos de alta Q siempre son ruidosos", why: "El ruido no es el problema. La señal en sí abarca una gama de frecuencias." },
                { t: "No hay inconveniente: cuanto más estrecho, mejor", why: "La música y el habla necesitan una banda de frecuencias alrededor de la portadora; un filtro ultraestrecho los eliminaría." },
              ],
              explain: r`Una estación de FM se extiende aproximadamente a 200 kHz alrededor de su portadora. El ancho de banda del circuito de sintonización, aproximadamente $f/Q$, debe pasar esa banda pero rechazar estaciones a 200 kHz o más de distancia: un compromiso de ingeniería clásico.`,
            },
            {
              type: 'numeric',
              title: "Sintonización de FM",
              prompt: r`El circuito sintonizado de una radio resuena en $f = \frac{1}{2\pi\sqrt{LC}}$. Con $L = 0.1\ \mu$H, ¿qué capacitancia lo sintoniza a 100 MHz, en picofaradios? (pF más cercano).`,
              unit: 'pF',
              answer: 1 / (4 * Math.PI ** 2 * 1e16 * 0.1e-6) * 1e12,
              tol: 0.6,
              explain: r`$C = \frac{1}{4\pi^2 f^2 L} = \frac{1}{4\pi^2 \times 10^{16} \times 10^{-7}} \approx 25$ pF. Pequeñas capacitancias como esta son la razón por la cual los sintonizadores de FM son sensibles a las capacitancias parásitas, incluso si tiene la mano cerca de la antena.`,
            },
            {
              type: 'numeric',
              title: "Un pequeño circuito",
              prompt: r`Un circuito LC tiene $L = 1\ \mu$H y $C = 100$ pF. Su frecuencia de resonancia es $f = \frac{1}{2\pi\sqrt{LC}}$. ¿Qué es, en MHz? (1 decimal).`,
              unit: 'MHz',
              answer: 1 / (2 * Math.PI * Math.sqrt(1e-6 * 100e-12)) / 1e6,
              tol: 0.1,
              explain: r`$\sqrt{LC} = 10^{-8}$ s, es decir, $f = \frac{1}{2\pi \times 10^{-8}} \approx 15.9$ MHz, en la banda de radio de onda corta.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cuádruple el condensador",
              prompt: r`Si aumenta la capacitancia 4 veces, ¿en qué factor cambia la frecuencia de resonancia?`,
              unit: '×',
              answer: 0.5,
              wrong: [{ v: 0.25, why: r`$f \propto 1/\sqrt{C}$: 4× la capacitancia divide $f$ por $\sqrt4 = 2$.` }, { v: 2, why: "Una capacitancia mayor da una frecuencia más baja, no una más alta." }],
              explain: r`$f \propto \dfrac{1}{\sqrt{C}}$, entonces $4\times$ la capacitancia le da a $\dfrac{1}{\sqrt4} = \dfrac12$ la frecuencia.`,
            },
          ],
          recap: [
            r`Un circuito $LC$ resuena en $f = 1/(2\pi\sqrt{LC})$.`,
            "Las radios seleccionan una estación por resonancia.",
            r`$f \propto 1/\sqrt{C}$: un condensador más grande da una frecuencia más baja.`,
          ],
        },
      ],
    },
    {
      title: "Domar y usar la resonancia",
      summary: "Amortiguadores, átomos y escáneres médicos.",
      lessons: [
        {
          id: 'tmd',
          title: "Amortiguadores de masa sintonizados",
          summary: "Un péndulo que protege un rascacielos",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Una pelota gigante",
              body: r`Cerca de la cima del Taipei 101, un rascacielos de 508 metros, cuelga de cables una bola de acero de 660 toneladas. Es un péndulo **sintonizado** a la misma frecuencia que el balanceo del edificio. Cuando el viento o un terremoto hacen que la torre se balancee, la bola gira en dirección opuesta y sus amortiguadores hidráulicos absorben la energía.

Este es un **amortiguador de masa sintonizado**: un pequeño oscilador unido a uno grande, diseñado para robar energía en la frecuencia peligrosa.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué sintonizarlo?",
              prompt: r`¿Por qué la frecuencia natural de la compuerta debe ser cercana a la del edificio?`,
              choices: [
                { t: "Sólo entonces resuena con el balanceo del edificio y se balancea con suficiente fuerza como para absorber mucha energía.", ok: true },
                { t: "entonces se ve bien", why: "Taipei 101 muestra su amortiguación a los visitantes, pero la puesta a punto es cuestión de física." },
                { t: "No importa: cualquier peso pesado ayuda", why: "Un peso muerto simplemente reduce un poco la frecuencia natural del edificio. La afinación hace resonar el amortiguador." },
              ],
              explain: r`Una compuerta sintonizada es impulsada por su propia resonancia por el edificio, por lo que incluso una masa pequeña oscila con gran amplitud, moviéndose en dirección opuesta al edificio y absorbiendo energía a través de sus compuertas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Sintoniza el amortiguador",
              prompt: r`Una torre (frecuencia natural 1, muy poca amortiguación) está equipada con un amortiguador que pesa el 5% del edificio. Ajusta la afinación del amortiguador para que el pico **más alto** de la respuesta de la torre sea lo más bajo posible.`,
              widget: {
                kind: 'graph', xmin: 0.6, xmax: 1.4, ymin: 0, ymax: 26, grid: 0.1, gridY: 5, height: 280, axes: { xlabel: "conducción ÷ frecuencia del edificio", ylabel: "amplitud de balanceo", xAt: 0.6 },
                params: { f: { min: 0.8, max: 1.1, step: 0.01, value: 1.05, label: "ajuste del amortiguador", color: 'violet', format: (v) => `${v.toFixed(2)}×` } },
                curves: [
                  { f: (w) => Math.min(26, amp(w, Z1)), color: 'muted', dash: true, width: 1.5 },
                  { f: (w, p) => tmdResponse(p.f, w), color: 'violet', width: 3 },
                ],
                readout: (p) => r`pico más alto: $${tmdPeak(p.f).toFixed(2)}$ (sin amortiguador: 25)`,
                goal: (p) => tmdPeak(p.f) < 5.45,
                hint: "El único pico se divide en dos. Hazlos igualmente altos.",
                solution: { f: 0.95 },
              },
              explain: r`La mejor sintonización es ligeramente **por debajo** de la frecuencia del edificio, aproximadamente $\frac{1}{1 + 0.05} \approx 0.95$, lo que hace que los dos picos sean iguales. La oscilación en el peor de los casos cae de 25 a aproximadamente 5,4. Esta regla fue elaborada por Jacob Den Hartog en la década de 1930.`,
            },
            {
              type: 'numeric',
              title: "Una pequeña fracción",
              prompt: r`Taipei 101 pesa aproximadamente 700.000 toneladas. ¿Qué porcentaje de eso es su amortiguador de 660 toneladas? (2 decimales.)`,
              unit: '%',
              answer: (100 * 660) / 700000,
              tol: 0.005,
              wrong: [{ v: 0.94, tol: 0.01, why: "Multiplica por 100 para obtener un porcentaje, pero comprueba el decimal: 660/700.000 ≈ 0,00094." }],
              explain: r`$\frac{660}{700{,}000} \approx 0.09\%$. El amortiguador sólo necesita ser lo suficientemente pesado como para oscilar de manera útil; la mayor parte de la amortiguación proviene de la resonancia que hace el trabajo. Reduce el balanceo del edificio ante vientos fuertes hasta aproximadamente un 40%.`,
            },
            {
              type: 'mcq',
              title: "La solución del puente",
              prompt: r`¿Cómo se arregló finalmente el tambaleante Puente del Milenio de Londres?`,
              choices: [
                { t: "Añadiendo amortiguadores viscosos y docenas de amortiguadores de masa sintonizados debajo de la plataforma", ok: true },
                { t: "Al prohibir las multitudes", why: "Reabrió sus puertas al público en 2002 después de que se instalaron las compuertas." },
                { t: "Haciéndolo mucho más pesado", why: "La masa añadida por sí sola no lo resolvería. Los amortiguadores eliminaron la energía." },
              ],
              explain: r`Los ingenieros instalaron 37 amortiguadores viscosos y unos 50 amortiguadores de masa sintonizados. Las pruebas multitudinarias no mostraron ninguna influencia significativa y el puente se ha mantenido estable desde entonces.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuánto mejor?",
              prompt: r`Sin el amortiguador, la respuesta máxima de la torre fue 25. Con la mejor sintonización, es aproximadamente 5,4. ¿En qué factor se ha reducido la influencia en el peor de los casos? (1 decimal).`,
              unit: '×',
              answer: 25 / 5.38,
              tol: 0.1,
              wrong: [{ v: 19.6, tol: 0.1, why: "Esa es la diferencia. La pregunta pide la proporción." }],
              explain: r`$\frac{25}{5.4} \approx 4.6$ veces más pequeño, gracias a un amortiguador que pesa sólo el 5% de la estructura. Los amortiguadores de masa sintonizados protegen rascacielos, puentes, chimeneas e incluso algunas líneas eléctricas (los "amortiguadores Stockbridge" en forma de mancuerna).`,
            },
          ],
          recap: [
            "Un amortiguador de masa sintonizado resuena con la estructura y absorbe su energía.",
            "Mejor sintonización: ligeramente por debajo de la frecuencia de la estructura, formando dos picos iguales.",
            "Un pequeño amortiguador puede reducir varias veces la respuesta en el peor de los casos.",
          ],
        },
        {
          id: 'atoms',
          title: "Resonancia en átomos",
          summary: "Del efecto invernadero a la resonancia magnética",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Las moléculas tienen frecuencias naturales.",
              body: r`Los átomos de una molécula están unidos por enlaces que actúan como resortes, por lo que las moléculas vibran a frecuencias naturales, normalmente billones de veces por segundo. La luz (u otras ondas electromagnéticas) exactamente en esas frecuencias se **absorbe** fuertemente, mientras que otras frecuencias pasan directamente.

Es por eso que cada gas tiene su propia huella digital de colores absorbidos, y por qué los químicos pueden identificar sustancias mediante las frecuencias infrarrojas que absorben.`,
            },
            {
              type: 'numeric',
              title: "Dióxido de carbono",
              prompt: r`El dióxido de carbono tiene una vibración de flexión que absorbe la luz infrarroja con una longitud de onda de 15 μm. ¿Cuál es su frecuencia, en terahercios ($10^{12}$ Hz)? ($f = c/\lambda$, $c = 3 \times 10^8$ m/s.)`,
              unit: 'THz',
              answer: 20,
              wrong: [{ v: 2e13, relTol: 0.01, why: "Eso está en hercios. Convertir a terahercios." }, { v: 0.02, tol: 0.001, why: "Convierta 15 μm a 1,5 × 10⁻⁵ m." }],
              explain: r`$\frac{3 \times 10^8}{1.5 \times 10^{-5}} = 2 \times 10^{13}$ Hz $= 20$ THz. La Tierra irradia intensamente calor cerca de esta longitud de onda y el CO₂ lo absorbe: el corazón del efecto invernadero.`,
            },
            {
              type: 'mcq',
              title: "Hornos microondas",
              prompt: r`Una afirmación común es que los hornos microondas funcionan a 2,45 GHz porque esa es la frecuencia de resonancia de las moléculas de agua. ¿Es así?`,
              choices: [
                { t: "No: el agua absorbe microondas en un amplio rango; Se eligió 2,45 GHz por razones prácticas como la profundidad de penetración y las bandas de frecuencia permitidas.", ok: true },
                { t: "Sí: 2,45 GHz es la aguda resonancia del agua", why: "La absorción del agua es amplia y alcanza su punto máximo en frecuencias mucho más altas (decenas de GHz)." },
                { t: "No, el microondas solo calienta grasa.", why: "Calientan el agua de forma muy eficaz, pero no mediante una resonancia aguda." },
              ],
              explain: r`Las moléculas de agua son dipolos eléctricos que intentan seguir el campo oscilante, y la fricción con las vecinas convierte ese movimiento en calor (**calentamiento dieléctrico**). A frecuencias mucho más altas, los alimentos absorberían la energía en una fina capa superficial; a 2,45 GHz penetra unos pocos centímetros y esa banda está reservada para esos usos.`,
            },
            {
              type: 'explain',
              title: "Resonancia magnética",
              body: r`Los protones (núcleos de hidrógeno) actúan como pequeños imanes giratorios. En un fuerte campo magnético $B$, se tambalean (precesión) en la **frecuencia de Larmor**:
$$f = 42.58 \text{ MHz por tesla} \times B$$
Un pulso de radio exactamente en esa frecuencia los vuelca; mientras se relajan, emiten señales de radio. Los escáneres **MRI** utilizan esta resonancia magnética nuclear para mapear el hidrógeno, principalmente en agua y grasa, dentro del cuerpo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Configurar el escáner",
              prompt: r`Un escáner de investigación transmite pulsos de radio a **127,7 MHz**. ¿Qué intensidad de campo magnético debe tener para que los protones resuenen?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 7.5, ymin: 0, ymax: 320, grid: 0.5, gridY: 50, height: 260, padL: 48, axes: { xlabel: "campo magnético (tesla)", ylabel: "frecuencia de protones (MHz)" },
                params: { B: { min: 0.5, max: 7, step: 0.05, value: 1, slider: false } },
                curves: [{ f: (B) => larmor(B), color: 'violet', width: 3 }, { f: () => 127.7, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.B, y: (p) => larmor(p.B), drag: { x: 'B' }, color: 'coral' }],
                readout: (p) => r`$B = ${p.B.toFixed(2)}$ T: los protones resuenan a $${larmor(p.B).toFixed(1)}$ MHz`,
                goal: (p) => Math.abs(larmor(p.B) - 127.7) < 1,
                hint: r`$B = \frac{127.7}{42.58}$.`,
                solution: { B: 3 },
              },
              explain: r`$B = \frac{127.7}{42.58} \approx 3.0$ T, aproximadamente 60.000 veces el campo magnético de la Tierra. Los escáneres hospitalarios suelen utilizar 1,5 T o 3 T, producidos por imanes superconductores enfriados con helio líquido.`,
            },
            {
              type: 'numeric',
              title: "Un escáner estándar",
              prompt: r`¿A qué frecuencia debe transmitir un escáner de 1,5 T? (1 decimal).`,
              unit: 'MHz',
              answer: larmor(1.5),
              tol: 0.06,
              wrong: [{ v: 28.4, tol: 0.1, why: "Multiplica por 42,58, no dividas." }],
              explain: r`$42.58 \times 1.5 \approx 63.9$ MHz, en el mismo rango que la radio FM, razón por la cual las salas de resonancia magnética están blindadas con cobre para mantener alejadas las señales de radio externas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Haciendo una imagen",
              prompt: r`La resonancia le dice a un escáner de resonancia magnética que hay hidrógeno presente, pero ¿cómo sabe **dónde**?`,
              choices: [
                { t: "Las bobinas de gradiente adicionales hacen que el campo sea ligeramente más fuerte en un extremo, por lo que cada posición tiene su propia frecuencia de resonancia.", ok: true },
                { t: "El paciente se mueve un milímetro a la vez.", why: "Eso llevaría demasiado tiempo. El campo en sí varía según la posición." },
                { t: "Cada órgano tiene una frecuencia natural diferente.", why: "Es el mismo hidrógeno en todas partes. La posición se codifica haciendo que el campo varíe a lo largo del cuerpo." },
              ],
              explain: r`Con un gradiente de campo, la frecuencia se asigna a la posición, al igual que la frecuencia de la cóclea se asigna a la posición a lo largo de su longitud. Paul Lauterbur y Peter Mansfield compartieron el Premio Nobel de Medicina de 2003 por esta idea. (Los clics y golpes en un escáner son el cambio de las bobinas de gradiente).`,
            },
          ],
          recap: [
            "Las moléculas absorben la luz en sus frecuencias de vibración naturales.",
            r`Los protones en un campo $B$ resuenan a $42.58$ MHz por tesla: la base de la resonancia magnética.`,
            "Los gradientes de campo convierten la frecuencia en posición para construir una imagen.",
          ],
        },
        {
          id: 'coupled',
          title: "Péndulos y ritmos acoplados",
          summary: "Energía que se intercambia de un lado a otro",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Dos péndulos, un resorte",
              body: r`Cuelga dos péndulos idénticos uno al lado del otro y únelos con un resorte débil. Empiece a balancearse y mantenga quieto al otro, luego suéltelo. Gradualmente, el primero frena hasta detenerse mientras el segundo toma el relevo, y luego la energía vuelve a fluir, una y otra vez.

El sistema tiene dos **modos normales**: balanceo conjunto (el resorte nunca se estira, frecuencia $f_1$) y balanceo opuesto (el resorte agrega fuerza, una frecuencia ligeramente mayor $f_2$). Al iniciar un péndulo se mezclan ambos modos por igual y, a medida que entran y salen del paso, la energía chapotea entre los péndulos.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto tiempo para entregar?",
              prompt: r`El movimiento del primer péndulo es $\cos(2\pi \bar f t)\cos(\pi \Delta f\, t)$, donde $\Delta f = f_2 - f_1$. Su swing desaparece por completo cuando $\pi \Delta f\, t = \frac{\pi}{2}$. Con $f_1 = 1.00$ Hz y $f_2 = 1.05$ Hz, ¿después de cuántos segundos queda toda la energía en el segundo péndulo?`,
              unit: 's',
              answer: 10,
              tol: 0.05,
              explain: r`$t = \frac{1}{2\Delta f} = \frac{1}{2 \times 0.05} = 10$ s. Después de otros 10 s todo vuelve al principio.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Sintonice el acoplamiento",
              prompt: r`Un resorte más rígido separa más las dos frecuencias de modo. Elige la diferencia de frecuencia para que la energía pase completamente al segundo péndulo (violeta) en **15 segundos**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: -2.6, ymax: 2.6, grid: false, height: 260, axes: { xticksBelow: true, xlabel: "tiempo(s)", xticks: 5, yticks: 10, xlabelBelow: 'edge' },
                params: { df: { min: 0.01, max: 0.15, step: 0.0005, value: 0.08, label: "diferencia de frecuencia", color: 'teal', format: (v) => `${v.toFixed(4)} Hz` } },
                curves: [{ f: (t, p) => 1.3 + Math.cos(2 * Math.PI * (1 + p.df / 2) * t) * Math.cos(Math.PI * p.df * t), color: 'coral', width: 1.5, n: 1600 }, { f: (t, p) => -1.3 + Math.sin(2 * Math.PI * (1 + p.df / 2) * t) * Math.sin(Math.PI * p.df * t), color: 'violet', width: 1.5, n: 1600 }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(1 / (2 * p.df)), x2: plot.X(1 / (2 * p.df)), y1: plot.Y(-2.5), y2: plot.Y(2.5), stroke: 'var(--teal)', 'stroke-dasharray': '4 4' })],
                readout: (p) => `toda la energía en el segundo péndulo después de **${(1 / (2 * p.df)).toFixed(1)} s** (línea discontinua) · ciclo completo ${(1 / p.df).toFixed(1)} s`,
                goal: (p) => Math.abs(1 / (2 * p.df) - 15) < 0.1,
                hint: r`Necesitas $\frac{1}{2\Delta f} = 15$.`,
                solution: { df: 0.0333 },
              },
              explain: r`$\Delta f = \frac{1}{30} \approx 0.033$ Hz. Un resorte más débil significa una diferencia menor y un cambio más lento. La misma idea, con electrones en lugar de péndulos, rige la transferencia de energía entre moléculas y el funcionamiento de algunas puertas cuánticas.`,
            },
            {
              type: 'mcq',
              title: "Escucharlo",
              prompt: r`Dos cuerdas de guitarra destinadas a tocar la misma nota están ligeramente desafinadas. ¿Qué escuchas cuando ambos son juntados?`,
              choices: [
                { t: "Un aumento y una caída regulares del volumen: latidos, en la diferencia de las dos frecuencias.", ok: true },
                { t: "Dos notas separadas", why: "Cuando las frecuencias están muy cerca, el oído escucha una nota que aumenta y se desvanece." },
                { t: "Una nota en la suma de las frecuencias.", why: "El tono que escuchas es el promedio; El volumen pulsa por la diferencia." },
              ],
              explain: r`Agregar $\cos(2\pi f_1 t)$ y $\cos(2\pi f_2 t)$ da un tono en la frecuencia promedio cuyo volumen pulsa $|f_1 - f_2|$ veces por segundo, las mismas matemáticas que los péndulos acoplados.`,
            },
            {
              type: 'numeric',
              title: "Cuenta los latidos",
              prompt: r`Un diapasón a 440 Hz y una cuerda a 443 Hz suenan juntos. ¿Cuántos latidos por segundo escuchas?`,
              answer: 3,
              explain: r`$443 - 440 = 3$ latidos por segundo. A medida que la cuerda se afina, los ritmos se ralentizan y finalmente desaparecen.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Afilado o plano?",
              prompt: r`Una cuerda late 4 veces por segundo contra un tenedor de 440 Hz. Apretar ligeramente la cuerda (lo que eleva su tono) hace que los ritmos sean **más rápidos**, 5 por segundo. ¿Cuál era la frecuencia original de la cuerda?`,
              unit: 'Hz',
              answer: 444,
              wrong: [{ v: 436, why: "Si comenzara en 436 Hz, aumentar el tono lo acercaría a 440 y ralentizaría los tiempos." }],
              explain: r`4 tiempos significan 436 o 444 Hz. Al aumentar el tono, se movió **más** de 440, por lo que ya debe haber estado por encima de: **444 Hz**. La cuerda debe estar aflojada.`,
            },
          ],
          recap: [
            "Los osciladores acoplados tienen modos normales con frecuencias ligeramente diferentes.",
            "La energía se intercambia entre ellos, completamente después de 1/(2Δf).",
            "Dos tonos cercanos producen ritmos en la frecuencia diferente.",
          ],
        },
      ],
    },
  ],
};
