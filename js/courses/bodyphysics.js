import { fix } from '../lib/svg.js';
import * as Dr from '../lib/draw.js';

const r = String.raw;
const f1 = (v) => (Math.round(v * 10) / 10).toString();
// Kleiber's law: basal metabolic rate ≈ 3.4 W × (mass in kg)^0.75
const kleiber = (m) => 3.4 * m ** 0.75;
const ANIMALS = [[0.02, "ratón"], [4, "gato"], [70, "humano"], [500, "caballo"], [4000, "elefante"]];
const G = 9.8;
// mean arterial pressure (mmHg) at height h (m) in a standing adult, heart at 1.3 m
const RHO_B = 1060, MMHG = 133.3;
const bodyP = (h) => 100 + ((1.3 - h) * RHO_B * G) / MMHG;
// forearm: 40 N ball at 35 cm, 15 N forearm weight at 15 cm; biceps force with insertion d cm
const biceps = (d) => (40 * 35 + 15 * 15) / d;
// simplified eye: object 25 cm away, retina 2 cm behind the lens
const eyeImage = (P) => 100 / (P - 4);
// live = true keeps one decimal on tonnes, so the slider label does not change length (axis ticks pass false)
const fmtMass = (m, live = true) => (m < 1 ? `${Math.round(m * 1000)} g` : m < 1000 ? `${Math.round(m)} kg` : `${live ? fix(m / 1000, 1) : f1(m / 1000)} t`);

export default {
  id: 'bodyphysics',
  subject: 'physics',
  title: "Física del cuerpo humano",
  level: "Intermedio",
  cover: 'bodyphysics',
  tagline: "Metabolismo, flujo sanguíneo, nervios, descamación, músculos, caminar y el ojo.",
  description: r`Tu cuerpo obedece a la misma física que los motores, las bombas y los circuitos eléctricos. Calcula cuánto sudas, qué tan duro trabaja tu corazón, qué tan rápido tus nervios transmiten señales y qué tan sensibles son tus ojos y oídos, luego observa cómo cambian las reglas de los ratones a los elefantes. Por último, trate sus brazos como palancas, sus piernas como péndulos y sus ojos como cámaras.

Este curso es sólo para aprendizaje, no para asesoramiento médico.`,
  prereq: "Energía",
  chapters: [
    {
      title: "Energía y bombas",
      summary: "Metabolismo, sudor y corazón.",
      lessons: [
        {
          id: 'metabolism',
          title: "Quemar y enfriar",
          summary: "Metabolismo y sudor.",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Un motor ineficiente",
              body: r`En reposo, su cuerpo convierte la energía de los alimentos a aproximadamente 80-100 W. Durante el ejercicio intenso, esta energía puede aumentar a más de 1000 W. Pero los músculos solo tienen una eficiencia de aproximadamente un **25 %**: tres cuartas partes de la energía se convierten en calor, que debe eliminarse o su temperatura se dispararía.

Su principal sistema de enfriamiento es **sudor**. El agua que se evapora absorbe mucha energía: alrededor de **2,4 MJ por kilogramo** a la temperatura de la piel (su calor latente).`,
            },
            {
              type: 'numeric',
              title: "Trabajo mecanico",
              prompt: r`Los músculos de un ciclista utilizan energía a 800 W, con una eficiencia del 25%. ¿Cuánta potencia mecánica llega a los pedales?`,
              unit: 'W',
              answer: 200,
              wrong: [{ v: 600, why: "Ese es el 75% que se desperdicia en forma de calor." }, { v: 3200, why: "Eficiencia significa que sólo una fracción es útil: multiplíquela por 0,25." }],
              explain: r`$0.25 \times 800 = 200$ W a los pedales, y **600 W** de calor que el cuerpo tiene que eliminar.`,
            },
            {
              type: 'numeric',
              title: "Un dia de descanso",
              prompt: r`En reposo, un cuerpo utiliza alrededor de 80 W. ¿Cuánta energía es esa durante 24 horas, en megajulios? (1 decimal).`,
              unit: 'MJ',
              answer: (80 * 86400) / 1e6,
              tol: 0.05,
              wrong: [{ v: 1.92, tol: 0.01, why: "Eso es kilovatios-hora (80 W × 24 h). Multiplica 80 W por los 86.400 segundos de un día." }, { v: 0.0019, tol: 0.0001, why: "Utiliza segundos: 24 × 3.600 = 86.400." }],
              explain: r`$80 \times 86{,}400 \approx 6.9$ MJ, o alrededor de **1650 kcal** (1 kcal = 4184 J). Esa es la tasa metabólica basal: la energía necesaria para mantenerse vivo, antes de cualquier actividad. Las "calorías" de las etiquetas de los alimentos son kilocalorías.`,
            },
            {
              type: 'mcq',
              title: "Por qué un ventilador te refresca",
              prompt: r`Un ventilador eléctrico no reduce en absoluto la temperatura del aire. Entonces, ¿por qué te hace sentir más genial?`,
              choices: [
                { t: "Elimina la capa de aire cálido y húmedo cerca de la piel, acelerando la convección y la evaporación.", ok: true },
                { t: "El aire en movimiento es más frío que el aire en calma", why: "De hecho, el motor del ventilador calienta ligeramente la habitación. El enfriamiento proviene de lo que hace el aire en movimiento en la piel." },
                { t: "Saca el calor de la habitación", why: "Un ventilador no elimina el calor de la habitación. Acelera la pérdida de calor de su cuerpo." },
              ],
              explain: r`El aire quieto cerca de tu piel se calienta y se llena de vapor de agua, por lo que te aísla y retarda la evaporación. El aire en movimiento lo reemplaza constantemente con aire más frío y seco. Es también por eso que el viento se siente más frío que el aire en calma a la misma temperatura (la "sensación térmica").`,
            },
            {
              type: 'interactive',
              title: "¿Cuánto sudor?",
              body: r`Al evaporar 1 kg de sudor se eliminan aproximadamente 2,4 MJ de calor. Encuentra la potencia de calentamiento que tu cuerpo debe desprender para sudar a **1 litro por hora** para mantener el ritmo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1200, ymin: 0, ymax: 2, grid: false, height: 260, axes: { xlabel: "calor para eliminar (W)", ylabel: "sudor (litros por hora)", xticks: 200, yticks: 0.5 },
                params: { P: { min: 50, max: 1200, step: 1, value: 300, label: "potencia", color: 'coral', format: (v) => `${v} W` } },
                curves: [{ f: (x) => (x * 3600) / 2.4e6, color: 'violet', width: 3 }, { f: () => 1, color: 'teal', dash: true }],
                points: [{ x: (p) => p.P, y: (p) => (p.P * 3600) / 2.4e6, color: 'coral' }],
                readout: (p) => `${p.P} W necesita **${((p.P * 3600) / 2.4e6).toFixed(2)} litros** de sudor por hora`,
                goal: (p) => Math.abs((p.P * 3600) / 2.4e6 - 1) < 0.003,
                hint: "1 litro por hora elimina 2,4 MJ en 3.600 s.",
                solution: { P: 667 },
              },
              explain: r`Aproximadamente **670 W**: el calor residual del funcionamiento intenso. Los corredores de maratón pueden perder más de un litro por hora, razón por la cual la deshidratación (no la falta de energía) a menudo limita la resistencia al calor. El sudor que gotea sin evaporarse no enfría en absoluto.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sudor por un viaje",
              prompt: r`Ese ciclista debe desprender 600 W de calor, todo ello evaporando el sudor, durante una hora. ¿Cuántos kilogramos de sudor deben evaporarse? (Calor latente: 2,4 MJ/kg.)`,
              unit: 'kg',
              answer: (600 * 3600) / 2.4e6,
              tol: 0.02,
              wrong: [{ v: 250, why: r`Convierta MJ a J: $\frac{600 \times 3600}{2.4 \times 10^6}$.` }, { v: 0.00025, tol: 0.00002, why: r`Multiplica la potencia por 3.600 segundos para obtener la energía para una hora.` }],
              explain: r`Energía $= 600 \times 3600 = 2.16$ MJ, por lo tanto sudor $= 2.16 / 2.4 = 0.9$ kg: casi un litro por hora, razón por la cual los atletas de resistencia deben beber tanto. En el aire húmedo, el sudor no puede evaporarse tan fácilmente y eso es lo que hace que el calor húmedo sea tan peligroso.`,
            },
          ],
          recap: [
            "Los músculos tienen aproximadamente un 25% de eficiencia. El resto de la energía se convierte en calor.",
            "El sudor que se evapora absorbe aproximadamente 2,4 MJ por kg.",
            "El ejercicio intenso puede exigir cerca de un litro de sudor por hora.",
          ],
        },
        {
          id: 'heart',
          title: "El corazón como bomba",
          summary: "Flujo de tiempos de presión",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Presión arterial",
              body: r`La presión arterial se escribe como "120/80 mmHg": las presiones máxima (sistólica) y en reposo (diastólica), en milímetros de mercurio por encima de la presión atmosférica. Un mmHg equivale aproximadamente a 133 Pa, por lo que 120 mmHg ≈ 16 kPa.

La potencia de una bomba es **presión × caudal volumétrico**. En reposo, el corazón bombea unos 5 litros de sangre por minuto.`,
            },
            {
              type: 'numeric',
              title: "Poder del corazon",
              prompt: r`Toma una presión promedio de 100 mmHg (13,3 kPa) y un flujo de 5 litros por minuto ($8.3 \times 10^{-5}$ m³/s). ¿Cuál es la potencia mecánica del corazón?`,
              unit: 'W',
              answer: 13300 * 8.3e-5,
              tol: 0.05,
              wrong: [{ v: 66500, tol: 500, why: "Primero convierta el flujo a m³/s: 5 L/min = 8,3 × 10⁻⁵ m³/s." }, { v: 0.0011, tol: 0.0001, why: "Utiliza pascales, no kilopascales: 13,3 kPa = 13.300 Pa." }],
              explain: r`$P = 13{,}300 \times 8.3 \times 10^{-5} \approx 1.1$ W. El corazón hace esto sin parar durante toda la vida: unos 3 mil millones de latidos. Durante el ejercicio intenso, el flujo puede aumentar a 25 litros por minuto o más.`,
            },
            {
              type: 'numeric',
              title: "Un latido",
              prompt: r`Un corazón en reposo bombea 5 litros por minuto a 70 latidos por minuto. ¿Cuánta sangre sale por latido, en mililitros? (Número entero más cercano).`,
              unit: 'mL',
              answer: Math.round(5000 / 70),
              tol: 1,
              wrong: [{ v: 0.071, tol: 0.002, why: "Eso está en litros. Convertir a mililitros." }, { v: 350, why: "Divide el flujo por la frecuencia cardíaca: 5000 ml ÷ 70." }],
              explain: r`$\frac{5000}{70} \approx 71$ ml por latido: el **volumen sistólico**. Los corazones de los atletas tienen mayores volúmenes sistólicos, por lo que pueden bombear la misma sangre con menos latidos: las frecuencias cardíacas en reposo en los 40 años son comunes en los atletas de resistencia.`,
            },
            {
              type: 'mcq',
              title: "Medición en el brazo",
              prompt: r`La presión arterial se mide con un manguito en la parte superior del brazo, sostenido al nivel del corazón. ¿Por qué importa la altura?`,
              choices: [
                { t: "La presión arterial aumenta con la profundidad debajo del corazón, como la presión del agua, por lo que las lecturas cambian con la altura.", ok: true },
                { t: "El brazalete aprieta más cuando se levanta.", why: "La presión del manguito la controla la máquina. Es la propia presión sanguínea la que varía con la altura." },
                { t: "No importa", why: r`Una columna de sangre ejerce una presión $\rho g h$: alrededor de 0,8 mmHg por centímetro de altura.` },
              ],
              explain: r`Al igual que el agua en un tanque, la presión arterial aumenta $\rho g h$ con la profundidad. De pie, la presión en los pies es mucho mayor que en la cabeza: aproximadamente 90 mmHg más en 1,2 m. Una jirafa necesita una presión arterial aproximadamente el doble de la nuestra para elevar la sangre por su largo cuello.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Presión de pies a cabeza",
              body: r`En un adulto de pie, la presión arterial promedio es de aproximadamente 100 mmHg a la altura del corazón (1,3 m). Arriba y abajo, cambia por $\rho g h$. Deslízate hacia arriba y hacia abajo por el cuerpo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1.8, ymin: 0, ymax: 220, grid: 0.2, gridY: 20, height: 280, padL: 48, axes: { xlabel: "altura sobre el suelo (m)", ylabel: "presión (mmHg)" },
                params: { h: { min: 0, max: 1.7, step: 0.05, value: 1.3, label: "altura", color: 'teal', format: (v) => `${v.toFixed(2)} m` } },
                curves: [{ f: (h) => bodyP(h), from: 0, to: 1.7, color: 'coral', width: 3 }],
                points: [{ x: (p) => p.h, y: (p) => bodyP(p.h), color: 'teal' }],
                extra: ({ plot, s }) => [
                  s('line', { x1: plot.X(1.3), x2: plot.X(1.3), y1: plot.Y(0), y2: plot.Y(220), stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4' }),
                  s('text', { x: plot.X(1.3) + 6, y: plot.Y(200), class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "corazón" }),
                ],
                readout: (p) => r`en ${p.h.toFixed(2)} m: aproximadamente $${Math.round(bodyP(p.h))}$ mmHg ${p.h < 0.15 ? "(pies)" : p.h > 1.55 ? "(cabeza)" : ''}`,
              },
              after: r`Sus pies ven unos 200 mmHg y su cabeza sólo unos 70. Si se levanta demasiado rápido, la presión en la cabeza disminuirá antes de que los vasos sanguíneos reaccionen, por lo que puede sentirse mareado. Las venas varicosas en las piernas también se deben a esta presión adicional.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El cuello de una jirafa",
              prompt: r`El cerebro de una jirafa está a unos 2 m por encima de su corazón. ¿Cuánta presión adicional debe suministrar el corazón para elevar la sangre a esa altura? (Sangre: $\rho = 1060$ kg/m³; 1 mmHg = 133,3 Pa. MMHg entero más cercano).`,
              unit: 'mmHg',
              answer: Math.round((RHO_B * G * 2) / MMHG),
              tol: 2,
              wrong: [{ v: 20776, tol: 50, why: "Eso está en pascales. Divide por 133,3 para convertir a mmHg." }],
              explain: r`$\rho g h = 1060 \times 9.8 \times 2 \approx 20{,}800$ Pa $\approx 156$ mmHg, además de la presión necesaria para impulsar la sangre a través del cerebro. Las jirafas tienen una de las presiones arteriales más altas de cualquier animal (aproximadamente el doble que la nuestra), arterias de paredes gruesas y una piel tirante en las patas que funciona como medias de compresión.`,
            },
          ],
          recap: [
            "Potencia de la bomba = presión × caudal.",
            "El corazón en reposo produce sólo alrededor de 1 W de potencia mecánica.",
            r`La presión arterial varía con la altura en $\rho g h$.`,
          ],
        },
        {
          id: 'flow',
          title: "Flujo en tubos",
          summary: "Por qué son tan importantes los vasos estrechos",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Ley de poiseuille",
              body: r`Los vasos sanguíneos y las vías respiratorias son tubos, y el flujo suave a través de un tubo obedece a la **ley de Poiseuille**:
$$Q = \frac{\pi r^4\, \Delta p}{8 \eta L}$$
donde $Q$ es el caudal volumétrico, $r$ el radio, $\Delta p$ la diferencia de presión a lo largo de una longitud $L$ y $\eta$ la viscosidad. La parte llamativa es la **cuarta potencia** del radio.`,
            },
            {
              type: 'numeric',
              title: "La mitad del radio",
              prompt: r`Si el radio de un recipiente se reduce a la mitad, con la misma diferencia de presión, ¿qué fracción del flujo original pasa? Ingréselo como "1 en ___".`,
              lhs: '1 in',
              answer: 16,
              wrong: [{ v: 2, why: r`El flujo depende de $r^4$, no de $r$.` }, { v: 4, why: r`Ese sería $r^2$. La ley de Poiseuille tiene $r^4$: $2^4 = 16$.` }],
              explain: r`$\left(\tfrac12\right)^4 = \tfrac{1}{16}$. Pequeños cambios en el radio tienen efectos enormes, que es la forma en que el cuerpo controla el flujo sanguíneo: los músculos de las paredes de las arterias ensanchan o estrechan ligeramente los vasos para enviar sangre a donde se necesita.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una arteria que se estrecha",
              prompt: r`Los depósitos grasos estrechan una arteria. Arrastra para encontrar el radio (como fracción de lo normal) en el que el flujo se **reduce a la mitad**, a la misma presión.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1.05, ymin: 0, ymax: 1.1, grid: 0.1, gridY: 0.1, height: 280, axes: { xlabel: "radio (fracción de lo normal)", ylabel: "flujo (fracción)", xfmt: (v) => v.toFixed(1), yfmt: (v) => v.toFixed(1) },
                params: { r: { min: 0.5, max: 1, step: 0.01, value: 1, slider: false } },
                curves: [{ f: (x) => x ** 4, color: 'coral', width: 3 }, { f: () => 0.5, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.r, y: (p) => p.r ** 4, drag: { x: 'r' }, color: 'teal' }],
                readout: (p) => r`radio $${p.r.toFixed(2)}$ → flujo $${(p.r ** 4).toFixed(3)}$ de normal`,
                goal: (p) => Math.abs(p.r ** 4 - 0.5) < 0.01,
                hint: "Busca dónde la curva cruza la línea discontinua en 0,5.",
                solution: { r: 0.84 },
              },
              explain: r`$r = 2^{-1/4} \approx 0.84$: reducir el radio en tan solo un 16 % reduce el caudal a la mitad. Para compensar, el corazón tendría que duplicar la diferencia de presión, que es una de las razones por las que las arterias estrechas provocan presión arterial alta.`,
            },
            {
              type: 'numeric',
              title: "Ralentización en los capilares.",
              prompt: r`La sangre sale del corazón a través de la aorta (sección transversal de unos 3 cm²) a una velocidad de 83 cm³/s. ¿A qué velocidad se mueve allí, en cm/s? (Velocidad = flujo ÷ área; número entero más cercano).`,
              unit: 'cm/s',
              answer: 28,
              tol: 1,
              wrong: [{ v: 249, tol: 2, why: "Divide el flujo por el área, no multiplique." }],
              explain: r`$\frac{83}{3} \approx 28$ cm/s. La aorta se ramifica en miles de millones de capilares cuya sección transversal **total** es de unos 2.000 cm², por lo que allí la sangre se ralentiza hasta menos de 1 mm/s: lo suficientemente lenta como para que el oxígeno y los nutrientes entren y salgan.`,
            },
            {
              type: 'numeric',
              title: "Ampliando un vaso",
              prompt: r`La ley de Poiseuille dice que el flujo es proporcional a la cuarta potencia del radio. Si un vaso sanguíneo se ensancha un 10%, ¿en qué factor aumenta el flujo (a la misma presión)? (2 decimales.)`,
              answer: Math.pow(1.1, 4),
              tol: 0.01,
              explain: r`$1.1^4 \approx 1.46$: un vaso un 10% más ancho transporta un 46% más de sangre. Así es como el cuerpo redirige la sangre de manera tan efectiva, simplemente relajando ligeramente los músculos que rodean las arterias.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Burbujas en los pulmones",
              prompt: r`Los pulmones contienen alrededor de 500 millones de pequeños sacos de aire (alvéolos), revestidos por una fina película de agua. La presión dentro de una burbuja es $p = \frac{2\gamma}{r}$ ($\gamma$: tensión superficial). ¿Qué problema causa esto y cómo lo soluciona el cuerpo?`,
              choices: [
                { t: "Los sacos pequeños tendrían mayor presión y colapsarían en otros grandes; Un tensioactivo similar al jabón reduce la tensión superficial.", ok: true },
                { t: "Los sacos grandes estallarían; el cuerpo agrega agua extra", why: r`La presión crece a medida que $r$ **se contrae**, por lo que son las burbujas pequeñas las que son inestables.` },
                { t: "No hay problema: las burbujas siempre son estables.", why: "Dos burbujas conectadas de diferentes tamaños son inestables: la más pequeña desemboca en la más grande." },
              ],
              explain: r`Conecta una burbuja pequeña y una grande y la pequeña se vacía en la grande. Los pulmones producen **surfactante**, que reduce aún más la tensión superficial a medida que los sacos se encogen, manteniéndolos todos abiertos. Los bebés prematuros a menudo carecen de él y el surfactante artificial ha salvado muchas vidas.`,
            },
          ],
          recap: [
            r`Ley de Poiseuille: flujo $\propto r^4\,\Delta p$.`,
            "Estrechar un vaso en un 16% reduce a la mitad su flujo.",
            "La sangre se ralentiza en los capilares porque su área total es enorme.",
            "El surfactante evita que los diminutos sacos de aire de los pulmones colapsen.",
          ],
        },
      ],
    },
    {
      title: "Señales y escalamiento",
      summary: "Nervios, sentidos y tamaño.",
      lessons: [
        {
          id: 'nerves',
          title: "Nervios y sentidos",
          summary: "Cables rápidos y detectores sensibles.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Señales eléctricas",
              body: r`Los nervios transportan impulsos eléctricos, pero no como la corriente en un alambre de cobre: un impulso viaja como una onda de iones que entra y sale a través de la membrana celular. En 1850, Hermann von Helmholtz midió por primera vez la velocidad en el nervio de una rana: unos 27 m/s. En los humanos, los nervios más rápidos, envueltos en **mielina** aislante, alcanzan alrededor de 100 m/s, mientras que los nervios delgados y amielínicos se arrastran a alrededor de 1 m/s.`,
            },
            {
              type: 'numeric',
              title: "Golpearse un dedo del pie",
              prompt: r`Una señal de dolor viaja 1,8 m desde el dedo del pie hasta el cerebro a 60 m/s. ¿Cuánto tiempo lleva, en milisegundos?`,
              unit: 'ms',
              answer: 30,
              wrong: [{ v: 0.03, why: "Eso es en segundos. Convertir a milisegundos." }, { v: 108, why: "Dividir distancia por velocidad: 1,8 ÷ 60." }],
              explain: r`$1.8 / 60 = 0.03$ s $= 30$ ms. Una persona alta realmente siente un golpe en el dedo del pie unos milisegundos más tarde que una persona baja. El dolor sordo y doloroso viaja a través de fibras más lentas, por lo que a menudo se siente primero un dolor agudo y un momento después, una punzada.`,
            },
            {
              type: 'numeric',
              title: "Atrapa al gobernante",
              prompt: r`A un amigo se te cae una regla entre los dedos y la recoges cuando ha caído 15 cm. Usando $d = \tfrac12 g t^2$, ¿cuál es tu tiempo de reacción, en milisegundos? (5 ms más cercano)`,
              unit: 'ms',
              answer: 175,
              tol: 3,
              wrong: [{ v: 0.175, tol: 0.005, why: "Eso es en segundos. Convertir a milisegundos." }, { v: 30.6, tol: 1, why: r`Resuelva $t = \sqrt{2d/g}$, con $d$ en metros.` }],
              explain: r`$t = \sqrt{\frac{2 \times 0.15}{9.8}} \approx 0.175$ s. Las señales nerviosas en sí mismas tardan sólo decenas de milisegundos: la mayor parte del tiempo de reacción se pasa en el cerebro, reconociendo la caída y decidiendo actuar.`,
            },
            {
              type: 'mcq',
              title: "Por que ayuda la mielina",
              prompt: r`La mielina envuelve las fibras nerviosas con un aislamiento, con pequeños espacios cada milímetro aproximadamente. ¿Cómo acelera esto las señales?`,
              choices: [
                { t: "La señal salta de un espacio a otro y solo se regenera en los espacios.", ok: true },
                { t: "La mielina conduce la electricidad como el cobre.", why: "La mielina es un aislante. Detiene la fuga de señal entre los espacios." },
                { t: "Hace que las fibras sean más cortas.", why: "Las fibras tienen la misma longitud; la señal los salta." },
              ],
              explain: r`Entre los espacios (nodos de Ranvier), la fibra aislada transmite la señal casi instantáneamente. Sólo en los nodos es necesario que ocurra el lento proceso de iones que cruzan la membrana. Esta conducción "saltatoria" (salto) es hasta 100 veces más rápida. La esclerosis múltiple daña la mielina, ralentizando o bloqueando las señales.`,
            },
            {
              type: 'mcq',
              title: "Sensibilidad extrema",
              prompt: r`¿Qué tan sensibles son los sentidos humanos, en el mejor de los casos?`,
              choices: [
                { t: "Los bastones en un ojo adaptado a la oscuridad responden a fotones individuales y el tímpano detecta movimientos más pequeños que un átomo", ok: true },
                { t: "Detectan sólo señales grandes, miles de veces por encima de los límites físicos.", why: "Nuestros sentidos están sorprendentemente cerca de los límites físicos." },
                { t: "El ojo es sensible pero el oído no.", why: "Ambos son extraordinariamente sensibles: el sonido más débil que escuchamos mueve el tímpano menos del ancho de un átomo." },
              ],
              explain: r`Un solo fotón puede activar una célula bastón, y en experimentos las personas a veces pueden reportar destellos de sólo un puñado de fotones. El sonido más débil que podemos escuchar, una variación de presión de $2 \times 10^{-5}$ Pa (0 dB), mueve el tímpano alrededor de $10^{-11}$ m, más pequeño que un átomo. La evolución ha acercado ambos sentidos a los límites establecidos por la física.`,
            },
            {
              type: 'explain',
              title: "Decibeles",
              body: r`El oído maneja intensidades de sonido desde aproximadamente $10^{-12}$ W/m² (el sonido más débil) hasta alrededor de 1 W/m² (doloroso): un rango de un billón de veces. Para hacer frente a ese rango, utilizamos una escala logarítmica, el **decibelio**:
$$L = 10 \log_{10}\frac{I}{I_0}, \qquad I_0 = 10^{-12}\ \text{W/m}^2$$
Cada **+10 dB** significa **10 veces** la intensidad. Nuestro sentido del volumen también es aproximadamente logarítmico: +10 dB suena aproximadamente el doble de alto.`,
            },
            {
              type: 'interactive',
              title: "Velocidad de la señal",
              body: r`Una señal del dedo del pie viaja aproximadamente 1,8 m hasta el cerebro. Elige la velocidad del nervio para la que llega en **18 ms**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 130, ymin: 0, ymax: 100, grid: false, height: 260, axes: { xlabel: "velocidad nerviosa (m/s)", ylabel: "tiempo de viaje (ms)", xticks: 20, yticks: 20 },
                params: { v: { min: 2, max: 130, step: 1, value: 30, label: "velocidad", color: 'coral', format: (v) => `${v} m/s` } },
                curves: [{ f: (x) => (x > 0.5 ? 1800 / x : NaN), color: 'violet', width: 3 }, { f: () => 18, color: 'teal', dash: true }],
                points: [{ x: (p) => p.v, y: (p) => Math.min(100, 1800 / p.v), color: 'coral' }],
                readout: (p) => `${p.v} m/s: **${(1800 / p.v).toFixed(1)} ms** desde el dedo del pie hasta el cerebro`,
                goal: (p) => p.v === 100,
                hint: "tiempo = distancia ÷ velocidad.",
                solution: { v: 100 },
              },
              explain: r`**100 m/s**, aproximadamente lo correcto para fibras táctiles mielinizadas rápidas. El dolor de un dedo golpeado se transmite a través de fibras lentas y amielínicas a alrededor de 1 m/s, casi dos segundos: por eso se siente el impacto primero y el dolor un momento después.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un concierto de rock",
              prompt: r`La conversación es de unos 60 dB; un concierto de rock puede alcanzar los 110 dB. ¿Cuántas veces más intenso es el concierto?`,
              unit: '×',
              answer: 100000,
              wrong: [{ v: 50, why: "Los decibeles son logarítmicos: cada 10 dB es un factor de 10." }, { v: 5, why: r`50 dB son cinco factores de 10: $10^5$.` }],
              explain: r`50 dB más significa $10^{5} = 100{,}000$ veces la intensidad, aunque suena "sólo" aproximadamente $2^5 = 32$ veces más fuerte. La exposición prolongada por encima de unos 85 dB daña las células ciliadas del oído interno y no vuelven a crecer.`,
            },
          ],
          recap: [
            "Los pulsos nerviosos viajan entre 1 y 100 m/s, mucho más rápido con la mielina.",
            "Las señales de los pies al cerebro tardan decenas de milisegundos.",
            "Los ojos y los oídos se acercan a los límites físicos de la sensibilidad.",
            r`Los decibelios son logarítmicos: +10 dB significa 10 veces la intensidad.`,
          ],
        },
        {
          id: 'scaling',
          title: "De ratones a elefantes",
          summary: "La ley de kleiber",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Metabolismo y tamaño.",
              body: r`En la década de 1930, Max Kleiber observó que la tasa metabólica en reposo de un animal aumenta con su masa $M$ aproximadamente
$$P \propto M^{3/4}$$
Deslízate de un ratón a un elefante.`,
              widget: {
                kind: 'graph', xmin: -2, xmax: 4, ymin: -1, ymax: 1.5, grid: 1, gridY: 1, height: 300, padL: 56, axes: { xlabel: "masa (escala logarítmica)", ylabel: "vatios por kg", xfmt: (v) => fmtMass(10 ** v, false), yfmt: (v) => `${10 ** v}`, xAt: -2, yAt: -1 },
                params: { lg: { min: -1.7, max: 3.6, step: 0.01, value: 1.845, label: "masa", color: 'teal', format: (v) => fmtMass(10 ** v) } },
                curves: [{ f: (x) => Math.log10(kleiber(10 ** x) / 10 ** x), color: 'coral', width: 3 }],
                extra: ({ plot, s }) => ANIMALS.map(([m, n]) => s('text', { x: plot.X(Math.log10(m)), y: plot.Y(Math.log10(kleiber(m) / m)) - 12, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: n })),
                points: [{ x: (p) => p.lg, y: (p) => Math.log10(kleiber(10 ** p.lg) / 10 ** p.lg), color: 'teal' }],
                readout: (p) => {
                  const m = 10 ** p.lg;
                  return r`${fmtMass(m)}: potencia en reposo $\approx ${fix(kleiber(m), 1)}$ W, $\;$ o $${fix(kleiber(m) / m, 1)}$ W por kg`;
                },
              },
              after: r`Un animal grande utiliza más energía en total, pero mucha **menos por kilogramo**: un ratón quema energía aproximadamente 8 veces más rápido por kilogramo que un humano. Por eso los animales pequeños deben comer casi constantemente, respirar rápido y tener latidos cardíacos acelerados.`,
            },
            {
              type: 'numeric',
              title: "Dieciséis veces más pesado",
              prompt: r`Si un animal pesa 16 veces más que otro, ¿cuántas veces mayor es su tasa metabólica, según la ley de Kleiber?`,
              unit: '×',
              answer: 8,
              wrong: [{ v: 16, why: r`El metabolismo crece más lentamente que la masa: $16^{3/4}$.` }, { v: 12, why: r`$16^{3/4} = (16^{1/4})^3 = 2^3$.` }, { v: 2, why: r`Ese es $16^{1/4}$. Cúbrelo: $16^{3/4} = 8$.` }],
              explain: r`$16^{3/4} = \left(16^{1/4}\right)^3 = 2^3 = 8$. Dieciséis veces la masa necesita sólo ocho veces la energía, por lo que cada kilogramo del animal más grande corre a la mitad de velocidad.`,
            },
            {
              type: 'numeric',
              title: "Frecuencia cardíaca y tamaño",
              prompt: r`La frecuencia cardíaca en reposo aumenta aproximadamente como $M^{-1/4}$. Si un animal pesa 81 veces más que otro, ¿cuántas veces **más lento** late su corazón?`,
              unit: '×',
              answer: 3,
              wrong: [{ v: 81, why: r`Toma la raíz cuarta: $81^{1/4}$.` }, { v: 9, why: r`Esa es la raíz cuadrada. La raíz cuarta de 81 es 3.` }],
              explain: r`$81^{1/4} = 3$, desde $3^4 = 81$. Un humano de 70 kg (unas 70 latidos/min) frente a un elefante de 5,6 t (80 veces más pesado) predice unas 23 latidos/min, cerca de los 25-30 reales.`,
            },
            {
              type: 'mcq',
              title: "¿Hormigas gigantes?",
              prompt: r`Las hormigas pueden levantar muchas veces su propio peso. Si una hormiga fuera ampliada 100 veces en cada longitud, ¿qué pasaría?`,
              choices: [
                { t: "Le costaría incluso mantenerse en pie: la fuerza muscular aumenta 10.000 veces, pero el peso crece 1.000.000 veces", ok: true },
                { t: "Podría levantar automóviles, manteniendo su relación fuerza-peso.", why: "La fuerza depende de la sección transversal del músculo (longitud²), pero el peso del volumen (longitud³)." },
                { t: "nada cambiaría", why: "El área y el volumen se escalan de manera diferente, por lo que las proporciones que funcionan en pequeño fracasan en grande." },
              ],
              explain: r`Fuerza $\propto L^2$ y peso $\propto L^3$, por lo que la fuerza por peso cae como $1/L$: 100 veces peor. Las criaturas gigantes necesitan patas más gruesas en proporción: compare las patas de un elefante con las de una gacela. Los insectos también respiran por difusión a través de tubos, lo que sólo funciona cuando son pequeños.`,
            },
            {
              type: 'numeric',
              title: "Por kilogramo",
              prompt: r`La tasa metabólica crece como $M^{3/4}$, por lo que por kilogramo crece como $M^{-1/4}$. ¿Cuántas veces más rápido, por kilogramo, es el metabolismo de un ratón de 20 g que el de un elefante de 4000 kg? (Número entero más cercano).`,
              answer: Math.pow(4000 / 0.02, 0.25),
              tol: 0.6,
              explain: r`$\left(\frac{4000}{0.02}\right)^{1/4} = (200{,}000)^{1/4} \approx 21$. Gramo a gramo, un ratón quema comida unas 21 veces más rápido, razón por la cual los pequeños mamíferos deben comer casi constantemente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Latidos del corazón en toda la vida",
              prompt: r`El corazón de un ratón late unas 600 veces por minuto y vive unos 2 años. Un elefante late unas 30 veces por minuto y vive unos 60 años. ¿Aproximadamente cómo se comparan los latidos totales de su vida?`,
              choices: [
                { t: "Son similares: entre 600 y 1000 millones cada uno", ok: true },
                { t: "El ratón tiene 20 veces más", why: r`El corazón del ratón es 20 veces más rápido, pero su vida es 30 veces más corta. Multiplícalos.` },
                { t: "El elefante tiene 30 veces más", why: "Su vida es 30 veces más larga, pero su corazón late 20 veces más lento." },
              ],
              explain: r`Ratón: $600 \times 60 \times 24 \times 365 \times 2 \approx 630$ millones. Elefante: $30 \times 60 \times 24 \times 365 \times 60 \approx 950$ millones. Muchos mamíferos tienen aproximadamente mil millones de latidos: una curiosa consecuencia de cómo la frecuencia cardíaca y la esperanza de vida aumentan con el tamaño (los humanos son un caso atípico, con cerca de 3 mil millones).`,
            },
          ],
          recap: [
            r`Ley de Kleiber: tasa metabólica $\propto M^{3/4}$.`,
            "Por kilogramo, los animales pequeños queman energía mucho más rápido.",
            "Muchos mamíferos viven aproximadamente mil millones de latidos.",
          ],
        },
      ],
    },
    {
      title: "Moverse y ver",
      summary: "Los músculos como palancas, las piernas como péndulos, el ojo como cámara.",
      lessons: [
        {
          id: 'levers',
          title: "Músculos y palancas",
          summary: "Grandes fuerzas para manos rápidas",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "La palanca del antebrazo",
              body: r`Su antebrazo es una palanca que gira a la altura del codo. El bíceps se inserta a solo **4 cm** del codo, mientras que una pelota en la mano se ubica a unos **35 cm** de distancia. Para que el brazo permanezca quieto, los pares deben equilibrarse:
$$F_{\text{bíceps}} \times 4 = W \times 35$$`,
              widget: {
                kind: 'figure', w: 560, h: 270, maxWidth: 520, label: "El antebrazo como palanca con el codo como pivote.",
                draw: ({ s, arrow }) => {
                  const ex = 100, ey = 150, sc = 11.4;
                  const hx = ex + 35 * sc, bx = ex + 4 * sc;
                  return [
                    s('rect', { x: ex - 18, y: 10, width: 36, height: ey - 10, rx: 16, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('rect', { x: ex - 14, y: ey - 14, width: hx - ex + 28, height: 28, rx: 14, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('circle', { cx: ex, cy: ey, r: 7, class: 'fl-ink' }),
                    s('circle', { cx: hx, cy: ey - 36, r: 22, class: 'fl-coral' }),
                    arrow(bx, ey - 10, bx, ey - 110, { color: 'var(--teal)', width: 4.5 }),
                    arrow(hx, ey + 16, hx, ey + 80, { color: 'var(--violet)', width: 4.5 }),
                    s('text', { x: bx + 10, y: ey - 92, class: 'lbl fl-teal', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: "bíceps" }),
                    s('text', { x: hx - 12, y: ey + 64, 'text-anchor': 'end', class: 'lbl fl-violet', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: "peso W" }),
                    s('text', { x: ex - 26, y: ey + 5, 'text-anchor': 'end', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "codo" }),
                    s('line', { x1: ex, x2: bx, y1: ey + 26, y2: ey + 26, stroke: 'var(--teal)', 'stroke-width': 2 }),
                    s('text', { x: (ex + bx) / 2, y: ey + 46, 'text-anchor': 'middle', class: 'lbl fl-teal', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: '4 cm' }),
                    s('line', { x1: ex, x2: hx, y1: ey + 96, y2: ey + 96, stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }),
                    s('text', { x: (ex + hx) / 2, y: ey + 116, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: '35 cm' }),
                  ];
                },
              },
            },
            {
              type: 'numeric',
              title: "Sosteniendo una pelota",
              prompt: r`Sostienes una pelota de 40 N (unos 4 kg) con el antebrazo en posición horizontal. Ignorando el propio peso del antebrazo, ¿qué fuerza debe ejercer el bíceps?`,
              unit: 'N',
              answer: 350,
              tol: 1,
              wrong: [{ v: 40, why: "El bíceps está mucho más cerca del pivote, por lo que debe tirar mucho más fuerte que el peso." }, { v: 4.57, tol: 0.05, why: r`Pares de equilibrio: $F \times 4 = 40 \times 35$.` }],
              explain: r`$F = \frac{40 \times 35}{4} = 350$ N: casi nueve veces el peso de la pelota. Los músculos y tendones habitualmente soportan fuerzas muchas veces superiores a las cargas que manejamos.`,
            },
            {
              type: 'mcq',
              title: "¿Un mal diseño?",
              prompt: r`¿Por qué la evolución uniría el bíceps tan cerca del codo, obligándolo a tirar con tanta fuerza?`,
              choices: [
                { t: "Una pequeña contracción muscular mueve la mano a gran distancia y rápidamente: la palanca cambia fuerza por velocidad", ok: true },
                { t: "Es un defecto que la evolución nunca solucionó", why: "Es una compensación. Un brazo de palanca corto multiplica la velocidad y la amplitud de movimiento." },
                { t: "Fortalece los bíceps.", why: "Hace que los bíceps tiren más fuerte con la misma carga, lo cual es un costo, no una fuerza." },
              ],
              explain: r`Cuando el bíceps se acorta 1 cm, la mano se mueve aproximadamente $\frac{35}{4} \approx 9$ cm y 9 veces más rápido. Las manos rápidas son importantes para lanzar, atrapar y agarrar: la mayoría de nuestras extremidades son palancas de tercera clase diseñadas para la velocidad.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mover el archivo adjunto",
              prompt: r`Ahora incluya el propio peso del antebrazo (15 N, actuando a 15 cm del codo), por lo que la fuerza del bíceps es $\frac{40 \times 35 + 15 \times 15}{d}$. El bíceps de un chimpancé se inserta más lejos del codo. Arrastra para encontrar la distancia de sujeción $d$ en la que el bíceps solo necesita 250 N.`,
              widget: {
                kind: 'graph', xmin: 2, xmax: 10, ymin: 0, ymax: 900, grid: 1, gridY: 100, height: 280, padL: 48, axes: { xlabel: "distancia de fijación d (cm)", ylabel: "fuerza del bíceps (N)", xAt: 2 },
                params: { d: { min: 2.5, max: 9.5, step: 0.1, value: 4, slider: false } },
                curves: [{ f: (d) => biceps(d), from: 2, to: 10, color: 'teal', width: 3 }, { f: () => 250, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.d, y: (p) => biceps(p.d), drag: { x: 'd' }, color: 'violet' }],
                readout: (p) => r`$d = ${p.d.toFixed(1)}$ cm: fuerza del bíceps $${Math.round(biceps(p.d))}$ N, $\;$ la mano se mueve $${(35 / p.d).toFixed(1)}\times$ más rápido que el músculo`,
                goal: (p) => Math.abs(biceps(p.d) - 250) < 2,
                hint: "Encuentra dónde la curva se encuentra con la línea discontinua de 250 N.",
                solution: { d: 6.5 },
              },
              explain: r`$d = \frac{1625}{250} = 6.5$ cm. El brazo es más fuerte, pero la mano ahora se mueve sólo $\frac{35}{6.5} \approx 5.4$ veces más rápido que el músculo en lugar de aproximadamente 9. Esto es parte de por qué los chimpancés son mucho más fuertes que los humanos para su tamaño, mientras que los humanos son mucho mejores lanzadores.`,
            },
            {
              type: 'numeric',
              title: "De puntillas",
              widget: {
                kind: 'figure', h: 268, label: "El pie como palanca: tendón 5 cm detrás del tobillo, metatarso 15 cm delante", maxWidth: 480,
                draw: () => {
                  const y = 150, heel = 130, ankle = 220, ball = 490;
                  return [Dr.seg([heel, y], [ball, y], { color: 'amber', width: 12 }), Dr.poly([[ankle - 16, y - 40], [ankle + 16, y - 40], [ankle, y - 6]], { fill: 'ink-3', stroke: 'ink', width: 2 }), Dr.label(ankle, y - 50, "tobillo (pivote)", { size: 13, color: 'ink-2' }),
                    Dr.pointer(heel, y - 10, heel, y - 90, 'coral', 4), Dr.label(heel, y - 100, "¿tendón T = ?", { size: 14, color: 'coral' }),
                    Dr.pointer(ball, y + 80, ball, y + 10, 'blue', 4), Dr.label(ball, y + 100, "700 N (tu peso)", { size: 14, color: 'blue' }),
                    Dr.seg([heel, y + 30], [ankle, y + 30], { width: 1.5 }), Dr.label((heel + ankle) / 2, y + 50, '5 cm', { size: 14 }),
                    Dr.seg([ankle, y + 30], [ball, y + 30], { width: 1.5 }), Dr.label((ankle + ball) / 2, y + 50, '15 cm', { size: 14 })];
                },
              },
              prompt: r`De puntillas, su peso (700 N) presiona hacia abajo a través de la punta del pie, 15 cm por delante del tobillo, mientras que el tendón de Aquiles tira hacia arriba 5 cm por detrás. ¿Aproximadamente qué fuerza debe suministrar el tendón, en newtons?`,
              hint: "Equilibre los efectos de giro sobre el tobillo: fuerza × distancia en un lado es igual a fuerza × distancia en el otro.",
              unit: 'N',
              answer: 2100,
              explain: r`Torsiones sobre el tobillo: $T \times 5 = 700 \times 15$, entonces $T = 2{,}100$ N, tres veces tu peso. Al igual que el bíceps, el tendón de Aquiles intercambia fuerza por velocidad y rango de movimiento.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Levantando con la espalda",
              prompt: r`Al inclinarse para levantar objetos, los músculos de la espalda actúan a unos 5 cm del pivote de la parte inferior de la columna, mientras que la parte superior del cuerpo (aproximadamente 400 N) actúa a unos 30 cm de distancia. ¿Qué fuerza deben ejercer los músculos de la espalda solo para mantener la parte superior del cuerpo inclinada?`,
              unit: 'N',
              answer: 2400,
              tol: 10,
              wrong: [{ v: 400, why: "Los músculos actúan mucho más cerca del pivote que el peso." }, { v: 66.7, tol: 0.5, why: r`Pares de equilibrio: $F \times 5 = 400 \times 30$.` }],
              explain: r`$F = \frac{400 \times 30}{5} = 2400$ N, seis veces el peso de la parte superior de tu cuerpo, incluso antes de que hayas levantado algo. La columna se aprieta aún más. Por eso el consejo es levantar con la espalda recta y las rodillas dobladas, manteniendo las cargas cerca del cuerpo.`,
            },
          ],
          recap: [
            "Las extremidades son palancas: los momentos de torsión sobre la articulación deben equilibrarse.",
            "Los músculos se insertan cerca de las articulaciones, tirando con muchas veces la carga.",
            "La compensación compra velocidad y rango de movimiento.",
          ],
        },
        {
          id: 'walking',
          title: "Caminar y correr",
          summary: "Piernas como péndulos",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Un péndulo invertido",
              body: r`Cuando caminas, cada pierna actúa como un péndulo invertido: tu cuerpo salta sobre la pierna plantada recta, subiendo y bajando a lo largo de un arco circular de radio $L$ (la longitud de tu pierna).

Moverse en círculo con velocidad $v$ necesita una aceleración centrípeta $\frac{v^2}{L}$, y al caminar, la gravedad la proporciona. Así que caminar sólo es posible mientras
$$\frac{v^2}{L} \le g \quad\Longrightarrow\quad v \le \sqrt{gL}$$
Más rápido que eso, te levantarías del suelo: tienes que **correr**.`,
            },
            { /*anim:bodyphysics*/
              type: 'explain',
              kicker: "Explora",
              title: "Saltar sobre una pierna rígida",
              body: r`Observa cómo las caderas de un caminante saltan sobre cada pierna plantada (longitud de la pierna 0,9 m). Acelere y compare las dos flechas en la parte superior de cada arco: la {coral:aceleración necesaria para seguir el arco}, $v^2/L$, y la {blue:la mayor gravedad que puede proporcionar}, $g$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.2, xmax: 3.8, ymin: -0.15, ymax: 1.85, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 1, autoplay: true },
                params: { v: { min: 0.5, max: 4, step: 0.5, value: 1.5, label: "velocidad al caminar", color: 'coral', format: (v) => `${fix(v, 1)} m/s` } },
                clipExtra: true,
                extra: ({ plot, p, s }) => {
                  const L = 0.9, half = 0.32, step = 2 * half, run = p.v * p.t, n = Math.floor(run / step), u = run / step - n;
                  const shift = (n * step) % (4 * step), foot = shift + step / 2 + 0.2, hx = foot - half + u * step, hy = Math.sqrt(L * L - (hx - foot) ** 2);
                  const X = (x) => plot.X(x), Y = (y) => plot.Y(y), els = [];
                  const lift = p.v * p.v / L > 9.8;
                  els.push(s('line', { x1: X(-0.2), x2: X(3.8), y1: Y(0), y2: Y(0), stroke: 'var(--axis)', 'stroke-width': 2 }));
                  // the arc the hip follows over this foot
                  const arc = [];
                  for (let i = 0; i <= 30; i++) { const x = foot - half + (step * i) / 30; arc.push([X(x), Y(Math.sqrt(L * L - (x - foot) ** 2))]); }
                  els.push(s('path', { d: arc.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }));
                  // swing leg: swings from the previous footprint to the next one
                  const prev = foot - step, next = foot + step, sw = prev + (next - prev) * u, swy = 0.06 * Math.sin(Math.PI * u);
                  els.push(s('line', { x1: X(hx), y1: Y(hy), x2: X(sw), y2: Y(swy), stroke: 'var(--ink-3)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
                  els.push(s('line', { x1: X(hx), y1: Y(hy), x2: X(foot), y2: Y(0), stroke: lift ? 'var(--coral)' : 'var(--ink)', 'stroke-width': 7, 'stroke-linecap': 'round' }));
                  els.push(s('line', { x1: X(hx), y1: Y(hy), x2: X(hx + 0.05), y2: Y(hy + 0.6), stroke: 'var(--ink)', 'stroke-width': 8, 'stroke-linecap': 'round' }));
                  els.push(s('circle', { cx: X(hx + 0.07), cy: Y(hy + 0.75), r: X(0.11) - X(0), class: 'fl-ink' }));
                  // arrows at the top of the arc, scaled 1 m/s² = 0.03 m
                  const ax = 3.35, top = 1.55, k = 0.03, need = (p.v * p.v) / L;
                  const arr = (x, len, col) => { const y2 = top - len; return [s('line', { x1: X(x), y1: Y(top), x2: X(x), y2: Y(y2) - 6, stroke: `var(--${col})`, 'stroke-width': 4 }), s('path', { d: `M${X(x) - 7} ${Y(y2) - 8}L${X(x) + 7} ${Y(y2) - 8}L${X(x)} ${Y(y2) + 2}Z`, fill: `var(--${col})` })]; };
                  els.push(arr(ax - 0.15, Math.min(1.5, need * k), 'coral'), arr(ax + 0.15, 9.8 * k, 'blue'));
                  const lab = (x, text, col) => s('text', { x: X(x), y: Y(top) - 10, 'text-anchor': 'middle', class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--${col})`, text });
                  els.push(lab(ax - 0.17, 'v²/L', 'coral'), lab(ax + 0.17, 'g', 'blue'));
                  return els;
                },
                readout: (p) => { const need = (p.v * p.v) / 0.9; return `necesario $v^2/L$ = ${fix(need, 1)} m/s² · gravedad $g$ = 9,8 m/s² · ${need > 9.8 ? "**no hay suficiente gravedad: el andador despegaría, así que esto tiene que ser una carrera**" : "La gravedad puede mantener las caderas en el arco."}`; },
              },
              after: r`Para moverse a lo largo de un círculo de radio $L$ con velocidad $v$, las caderas necesitan una aceleración hacia abajo de $v^2/L$ en la parte superior, y sólo la gravedad la proporciona: la pierna puede empujar pero nunca tirar. Entonces caminar solo funciona mientras $v^2/L \le g$, es decir $v \le \sqrt{gL} \approx 3$ m/s para una pierna de 0,9 m. En la práctica, la gente pasa a correr un poco antes, aproximadamente al 70% del límite (alrededor de 2 m/s), pero el límite explica por qué los niños empiezan a correr antes que los adultos, y por qué los astronautas en la Luna, con una sexta parte de la gravedad, saltaban en lugar de caminar.`,
            },
            {
              type: 'numeric',
              title: "Velocidad máxima al caminar",
              prompt: r`Un adulto tiene piernas de unos 0,9 m de largo. ¿Cuál es su velocidad máxima teórica al caminar, $\sqrt{gL}$? (1 decimal).`,
              unit: 'm/s',
              answer: Math.sqrt(G * 0.9),
              tol: 0.05,
              wrong: [{ v: 8.8, tol: 0.1, why: "Saque la raíz cuadrada de gL." }],
              explain: r`$\sqrt{9.8 \times 0.9} \approx 3.0$ m/s (unos 11 km/h). En la práctica, la gente pasa a correr a unos 2 m/s, aproximadamente el 70% de este límite, porque correr se vuelve más eficiente. Los caminantes alcanzan unos 4 m/s sólo moviendo las caderas para aplanar el arco.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Piernas cortas",
              prompt: r`Arrastra a lo largo de la curva de la Tierra para encontrar la longitud de la pierna a la que la velocidad máxima al caminar es de 2 m/s: el límite para caminar de un niño pequeño.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1.3, ymin: 0, ymax: 4, grid: 0.1, gridY: 0.5, height: 280, axes: { xlabel: "longitud de pierna L (m)", ylabel: "velocidad máxima al caminar (m/s)", xfmt: (v) => v.toFixed(1) },
                params: { L: { min: 0.2, max: 1.2, step: 0.01, value: 0.9, slider: false } },
                curves: [
                  { f: (L) => Math.sqrt(G * L), color: 'teal', width: 3 },
                  { f: (L) => Math.sqrt(1.62 * L), color: 'violet', width: 2, dash: true },
                ],
                points: [{ x: (p) => p.L, y: (p) => Math.sqrt(G * p.L), drag: { x: 'L' }, color: 'coral' }],
                extra: ({ plot, s }) => [
                  s('text', { x: plot.X(1.15), y: plot.Y(Math.sqrt(G * 1.15)) - 10, 'text-anchor': 'middle', class: 'lbl fl-teal', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "tierra" }),
                  s('text', { x: plot.X(1.15), y: plot.Y(Math.sqrt(1.62 * 1.15)) - 10, 'text-anchor': 'middle', class: 'lbl fl-violet', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "luna" }),
                ],
                readout: (p) => r`$L = ${p.L.toFixed(2)}$ m: velocidad máxima al caminar $${Math.sqrt(G * p.L).toFixed(2)}$ m/s en la Tierra, $\;${Math.sqrt(1.62 * p.L).toFixed(2)}$ m/s en la Luna`,
                goal: (p) => Math.abs(Math.sqrt(G * p.L) - 2) < 0.02,
                hint: r`Resuelva $\sqrt{9.8 L} = 2$ o arrastre hasta que la lectura muestre 2,00.`,
                solution: { L: 0.41 },
              },
              explain: r`$L = \frac{4}{9.8} \approx 0.41$m. Un niño pequeño tiene que echar a correr para seguir el ritmo de un adulto que pasea. La misma física explica por qué los animales pequeños se escabullen.`,
            },
            {
              type: 'numeric',
              title: "Caminando sobre la luna",
              prompt: r`En la Luna, $g = 1.62$ m/s². ¿Cuál es la velocidad máxima al caminar para un astronauta con piernas de 0,9 m? (2 decimales.)`,
              unit: 'm/s',
              answer: Math.sqrt(1.62 * 0.9),
              tol: 0.01,
              wrong: [{ v: 1.458, tol: 0.01, why: "Saque la raíz cuadrada de gL." }],
              explain: r`$\sqrt{1.62 \times 0.9} \approx 1.21$ m/s: un paseo lento. A los astronautas del Apolo les resultó incómodo caminar y, en cambio, utilizaron un modo de andar saltando y saltando para moverse, tal como lo predice este modelo.`,
            },
            {
              type: 'numeric',
              title: "Piernas como péndulos",
              prompt: r`Una pierna oscilante actúa como un péndulo. Modelándolo como una varilla uniforme de 0,9 m de longitud, su período natural es $2\pi\sqrt{\frac{2L}{3g}}$. ¿Qué es eso, en segundos? (2 decimales.)`,
              unit: 's',
              answer: 2 * Math.PI * Math.sqrt(2 * 0.9 / (3 * 9.8)),
              tol: 0.02,
              explain: r`$T \approx 1.55$ s. Balancear una pierna hacia adelante requiere aproximadamente medio período, aproximadamente 0,8 s. Caminar a ese ritmo natural permite que la gravedad haga gran parte del trabajo; caminar más rápido que el movimiento natural de la pierna requiere un esfuerzo muscular adicional.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Resortes en tus piernas",
              prompt: r`Al caminar, el cuerpo intercambia energía cinética y potencial como un péndulo. ¿Qué juega el papel equivalente al correr?`,
              choices: [
                { t: "Los tendones, como el tendón de Aquiles, se estiran al aterrizar y retroceden, almacenando y devolviendo energía elástica.", ok: true },
                { t: "Nada: toda la energía la aportan los músculos frescos en cada zancada.", why: "Gran parte se recicla: los tendones estirados devuelven aproximadamente la mitad de la energía de cada aterrizaje." },
                { t: "Los brazos balanceándose", why: "El balanceo del brazo ayuda con el equilibrio y la torsión, pero la principal reserva de energía está en los tendones estirados." },
              ],
              explain: r`Correr es como rebotar en un saltador. Al aterrizar, el tendón de Aquiles y el arco del pie se estiran, almacenan energía elástica y retroceden al impulsarse. Los canguros llevan esto al extremo: a partir de cierta velocidad, saltar más rápido apenas les cuesta energía extra.`,
            },
          ],
          recap: [
            "Caminar es un péndulo invertido: el cuerpo salta sobre cada pierna.",
            r`La gravedad limita la marcha a $v \le \sqrt{gL}$, unos 3 m/s para adultos.`,
            "Correr es rebotar sobre tendones elásticos.",
          ],
        },
        {
          id: 'eye',
          title: "El ojo como cámara",
          summary: "Enfocando con una lente viva",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Dioptrías",
              body: r`El ojo enfoca la luz en la retina utilizando la **córnea** curva (que realiza aproximadamente dos tercios de la curvatura) y la **lente** flexible. Los ópticos miden la potencia de enfoque en **dioptrías**: $P = \frac{1}{f}$, $f$ en metros. Las potencias simplemente se suman y la ecuación de la lente se convierte en
$$P = \frac{1}{d_o} + \frac{1}{d_i}$$
En un ojo simplificado, la retina está $d_i = 2$ cm detrás del cristalino. Para un objeto distante ($\frac{1}{d_o} \approx 0$), necesita $P = \frac{1}{0.02} = 50$ D.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Centrarse en la página",
              prompt: r`Miras una página a 25 cm de distancia. Los músculos aprietan el cristalino para hacerlo más potente. Ajusta la potencia del ojo hasta que los rayos se encuentren exactamente en la retina.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.6, xmax: 3.2, ymin: -1.5, ymax: 1.5, grid: false, axes: false, maxWidth: 560,
                params: { P: { min: 48, max: 60, step: 0.5, value: 50, label: "potencia", color: 'violet', format: (v) => `${fix(v, 1)} D` } },
                extra: ({ plot, p, s }) => {
                  const di = eyeImage(p.P);
                  const cx = 1, rx = 1, ry = 1.15;
                  const wall = (y) => cx + rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2));
                  const els = [
                    s('ellipse', { cx: plot.X(cx), cy: plot.Y(0), rx: plot.X(cx + rx) - plot.X(cx), ry: plot.Y(-ry) - plot.Y(0), class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: 7 + (p.P - 48) * 0.7, ry: plot.Y(-0.85) - plot.Y(0), class: 'fl-blue', opacity: 0.35, stroke: 'var(--blue)', 'stroke-width': 2 }),
                    s('path', { d: `M${plot.X(wall(0.8))} ${plot.Y(0.8)} Q${plot.X(2.12)} ${plot.Y(0)} ${plot.X(wall(-0.8))} ${plot.Y(-0.8)}`, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 }),
                    s('text', { x: plot.X(2.3), y: plot.Y(0.95), class: 'lbl fl-coral', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: 'retina' }),
                    s('text', { x: plot.X(-4.4), y: plot.Y(1.2), class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "← desde un punto a 25 cm de distancia" }),
                  ];
                  for (const h of [0.7, 0.35, -0.35, -0.7]) {
                    const yIn = (x) => (h * (x + 25)) / 25;
                    const yOut = (x) => h * (1 - x / di);
                    let lo = 0, hi = 3;
                    for (let i = 0; i < 40; i++) {
                      const m = (lo + hi) / 2;
                      if (m < wall(yOut(m))) lo = m; else hi = m;
                    }
                    const xe = lo;
                    els.push(s('path', { d: `M${plot.X(-4.6)} ${plot.Y(yIn(-4.6))} L${plot.X(0)} ${plot.Y(h)} L${plot.X(xe)} ${plot.Y(yOut(xe))}`, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2 }));
                    if (di > xe + 0.02) els.push(s('path', { d: `M${plot.X(xe)} ${plot.Y(yOut(xe))} L${plot.X(di)} ${plot.Y(0)}`, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  }
                  return els;
                },
                readout: (p) => {
                  const di = eyeImage(p.P);
                  const where = Math.abs(di - 2) < 0.03 ? "en la retina: ¡agudo!" : di > 2 ? "detrás de la retina: borroso" : "delante de la retina: borroso";
                  return r`potencia $${fix(p.P, 1)}$ D: los rayos se encuentran $${di.toFixed(2)}$ cm detrás de la lente, ${where}`;
                },
                goal: (p) => Math.abs(eyeImage(p.P) - 2) < 0.03,
                hint: r`Necesitas $P = \frac{1}{0.25} + \frac{1}{0.02}$.`,
                solution: { P: 54 },
              },
              explain: r`$P = 4 + 50 = 54$ D. Para enfocar un objeto cercano se necesitan 4 dioptrías adicionales en comparación con uno lejano. Esta capacidad de cambiar de poder es **acomodación**. Los niños pequeños pueden añadir 10 D o más, pero la lente se endurece con la edad.`,
            },
            {
              type: 'numeric',
              title: "Miope",
              prompt: r`Un ojo miope es demasiado potente: no puede enfocar más de 50 cm. Una lente correctora debe hacer que los objetos distantes parezcan estar a 50 cm de distancia, por lo que su potencia es $-\frac{1}{0.5}$. ¿Qué potencia de gafas se necesita?`,
              unit: 'D',
              answer: -2,
              wrong: [{ v: 2, why: "El ojo ya es demasiado fuerte, por eso la lente correctora debe ser divergente: potencia negativa." }, { v: -0.5, why: "La potencia es 1 dividida por la distancia en metros." }],
              explain: r`$-2$ D, una lente divergente. Las recetas para la miopía son números negativos; a largo plazo, positivo. La mayor parte de la visión corta proviene de un globo ocular que es un poco demasiado largo.`,
            },
            {
              type: 'numeric',
              title: "Gafas de lectura",
              prompt: r`A los 60 años, el ojo de una persona sólo puede añadir 1 D de acomodación, por lo que no puede enfocar a menos de 1 m. ¿Qué potencia de las gafas de lectura les permite leer a 25 cm? (Necesario: $\frac{1}{0.25}$ D extra; el ojo suministra 1 D.)`,
              unit: 'D',
              answer: 3,
              wrong: [{ v: 4, why: "El ojo todavía puede suministrar 1 D de las 4 D necesarias." }, { v: -3, why: "Necesitan un poder convergente adicional: una lente positiva." }],
              explain: r`$4 - 1 = +3$ D. Este endurecimiento del cristalino con la edad (**presbicia**) le sucede a todo el mundo, por lo que casi todos acabamos necesitando gafas para leer.`,
            },
            {
              type: 'numeric',
              title: "La distancia focal del ojo",
              prompt: r`La córnea y el cristalino juntos tienen una potencia de unas 60 dioptrías. ¿Qué distancia focal es esa, en milímetros? (1 decimal).`,
              unit: 'mm',
              answer: 1000 / 60,
              tol: 0.1,
              explain: r`$\frac{1}{60}$ m $\approx 16.7$ mm, aproximadamente la distancia desde la óptica del ojo a la retina. La mayor parte del enfoque (alrededor de 40 D) lo realiza la córnea curva, por lo que deja de funcionar bajo el agua.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Borroso bajo el agua",
              prompt: r`¿Por qué todo se ve borroso cuando abres los ojos bajo el agua, pero vuelve a ser nítido con las gafas?`,
              choices: [
                { t: "El agua tiene casi el mismo índice de refracción que la córnea, por lo que la córnea deja de desviar la luz; Las gafas restauran el aire frente a él.", ok: true },
                { t: "El agua dispersa la luz", why: "El agua clara apenas dispersa la luz en distancias cortas. El problema es centrarse." },
                { t: "La sal irrita los ojos.", why: "Incluso el agua dulce provoca desenfoque. Se trata de refracción en la córnea." },
              ],
              explain: r`La córnea desvía la luz debido al salto en el índice de refracción del aire (1,00) al ojo (aproximadamente 1,38). El agua (1.33) casi elimina ese salto, borrando alrededor de 40 D de potencia: te vuelves extremadamente hipermétrope. Una capa de aire en las gafas lo restaura. Algunas aves buceadoras y focas tienen lentes especialmente adaptadas para ello.`,
            },
          ],
          recap: [
            r`Potencia en dioptrías: $P = 1/f$ y $P = \frac{1}{d_o} + \frac{1}{d_i}$.`,
            "El ojo añade poder (acomodación) para enfocar los objetos cercanos.",
            "La miopía necesita lentes negativos; La visión a largo plazo y la edad necesitan señales positivas.",
            "La córnea realiza la mayor parte del enfoque, pero sólo en el aire.",
          ],
        },
      ],
    },
  ],
};
