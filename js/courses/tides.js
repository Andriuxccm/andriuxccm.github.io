import { fix } from '../lib/svg.js';
const r = String.raw;
const D = Math.PI / 180;

// combined tidal range for Moon–Sun angle phi (Sun's effect 0.46 of the Moon's)
const tideRange = (phi) => Math.sqrt(1 + 0.46 ** 2 + 2 * 0.46 * Math.cos(2 * phi * D));
// quarter-wave resonance period (hours) of a bay of length L km and depth 70 m
const bayPeriod = (L) => (4 * L * 1000) / Math.sqrt(9.8 * 70) / 3600;

export default {
  id: 'tides',
  subject: 'physics',
  title: "Mareas y rotación planetaria",
  level: "Intermedio",
  cover: 'tides',
  tagline: "Por qué hay dos mareas altas al día, por qué la Luna muestra una cara y cómo un péndulo demuestra que la Tierra gira.",
  description: r`La gravedad no sólo mantiene a los planetas en órbita: los estira. Descubra por qué los océanos se hinchan a ambos lados de la Tierra, cómo el Sol y la Luna se unen para generar mareas vivas, por qué la Luna se aleja lentamente y qué sucede realmente en un planeta que gira, desde los huracanes hasta el péndulo de Foucault. Finalmente, vea por qué algunas bahías tienen mareas gigantes y cómo se predicen las tablas de mareas.`,
  prereq: "Gravedad y órbitas",
  chapters: [
    {
      title: "Mareas",
      summary: "Gravedad que se extiende.",
      lessons: [
        {
          id: 'tidalforce',
          title: "La fuerza de marea",
          summary: "Dos bultos, no uno",
          icon: 'moon',
          steps: [
            {
              type: 'explain',
              title: "Gravedad que varía",
              body: r`La Luna atrae todas las partes de la Tierra, pero no por igual: la cara visible está unos 6.400 km más cerca que el centro, y la cara oculta, 6.400 km más lejos. La gravedad se debilita con la distancia, por lo que el lado cercano es atraído un poco **más** que el centro, y el lado lejano un poco **menos**.

Lo que importa para las mareas es la **diferencia** entre la atracción de cada parte de la Tierra y la atracción de su centro. Esa diferencia es la **fuerza de marea**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Estirando la Tierra",
              body: r`Las flechas muestran la fuerza de marea en puntos alrededor de la Tierra (la Luna está a la derecha, no a escala). Cambia la distancia de la Luna.`,
              widget: {
                kind: 'graph', xmin: -2, xmax: 4, ymin: -1.7, ymax: 1.7, grid: false, axes: false, equal: true, height: 300,
                params: { d: { min: 40, max: 90, step: 5, value: 60, label: "distancia de la luna", color: 'violet', format: (v) => `${v} Radios terrestres` } },
                extra: ({ plot, p, s, arrow }) => {
                  const k = (60 / p.d) ** 3, u = plot.X(1) - plot.X(0);
                  const els = [
                    s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: (1 + 0.12 * k) * u, ry: (1 - 0.06 * k) * u, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 0.82 * u, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2.5 }),
                    s('circle', { cx: plot.X(3.3), cy: plot.Y(0), r: 0.27 * u, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('text', { x: plot.X(3.3), y: plot.Y(-0.5), class: 'lbl', 'text-anchor': 'middle', text: "luna" }),
                  ];
                  for (let i = 0; i < 16; i++) {
                    const th = (i * 22.5) * D, x = 0.82 * Math.cos(th), y = 0.82 * Math.sin(th);
                    const ax = 2 * Math.cos(th) * 0.3 * k, ay = -Math.sin(th) * 0.3 * k;
                    els.push(arrow(plot.X(x), plot.Y(y), plot.X(x + ax), plot.Y(y + ay), { color: 'var(--coral)', width: 3, head: 9 }));
                  }
                  return els;
                },
                readout: (p) => r`fuerza de marea $\propto \dfrac{1}{d^3}$: $\;$ ${((60 / p.d) ** 3).toFixed(2)}$\times$ fuerza de hoy`,
              },
              after: r`La fuerza de marea estira la Tierra a lo largo de la línea Tierra-Luna y la aprieta por los lados. Entonces los océanos se hinchan **hacia** la Luna y **se alejan** de ella. A medida que la Tierra gira, una costa pasa a través de ambas protuberancias: alrededor de **dos mareas altas por día**.`,
            },
            {
              type: 'explain',
              title: "Un cubo inverso",
              body: r`La gravedad de la Luna a la distancia $d$ es $\frac{GM}{d^2}$. La diferencia en la Tierra (radio $R$) es aproximadamente la tasa de cambio multiplicada por $R$:
$$a_{\text{de marea}} \approx \frac{2GMR}{d^3}$$
La gravedad disminuye como $\frac{1}{d^2}$, pero las fuerzas de marea disminuyen **más rápido**, como $\frac{1}{d^3}$.`,
            },
            {
              type: 'numeric',
              title: "El doble de lejos",
              prompt: r`Si la Luna estuviera al doble de distancia, ¿cuántas veces más débiles serían las mareas?`,
              unit: '×',
              answer: 8,
              wrong: [{ v: 4, why: r`Así de débil sería la **gravedad** de la Luna. La fuerza de marea es $\frac{1}{d^3}$.` }, { v: 2, why: r`La fuerza de marea cae como $\frac{1}{d^3}$: $2^3 = 8$.` }],
              explain: r`$2^3 = 8$ veces más débil. La fuerte dependencia de $\frac{1}{d^3}$ es la razón por la cual la cercana Luna vence al enorme Sol cuando aumentan las mareas.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué dos bultos?",
              prompt: r`La Luna atrae la cara visible de la Tierra más que el centro y el centro más que la cara oculta. ¿Por qué esto genera **dos** protuberancias de marea, no una?`,
              choices: [
                { t: r`En relación con el centro de la Tierra, el lado cercano es atraído hacia la Luna y el lado lejano "queda atrás", alejándose de ella.`, ok: true },
                { t: r`El Sol hace el segundo abultamiento`, why: r`El Sol forma su propio par de protuberancias; la Luna sola hace dos.` },
                { t: r`El giro de la Tierra arroja agua hacia el otro lado`, why: r`El giro no es la causa; es la diferencia en la atracción de la Luna sobre la Tierra.` },
              ],
              explain: r`Las mareas provienen de la **diferencia** de gravedad en la Tierra. El océano más cercano a la Luna es arrastrado por delante del centro de la Tierra; el centro está adelantado hacia el océano lejano. Ambos lados se abultan hacia afuera, produciendo dos mareas altas por día.`,
            },
            { /*anim:tides*/
              type: 'explain',
              kicker: "Explora",
              title: "Girando bajo los bultos",
              body: r`Visto desde arriba del Polo Norte: las dos protuberancias del agua apuntan hacia y desde la Luna (hacia la derecha), y la Tierra gira debajo de ellas. Siga la {coral:town} y su mareógrafo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 5.6, ymin: -1.5, ymax: 1.5, grid: false, axes: false,
                animate: { param: 't', speed: 4, max: 50, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const hrs = p.t, th = Math.PI + (2 * Math.PI * hrs) / 24.84, els = [];
                  // the water: an ellipse stretched towards the Moon (exaggerated)
                  els.push(s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: plot.X(1.3) - plot.X(0), ry: plot.X(1.02) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-teal', opacity: 0.55 }));
                  const [tx, ty] = [Math.cos(th), Math.sin(th)];
                  els.push(s('circle', { cx: plot.X(tx), cy: plot.Y(ty), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 }));
                  els.push(s('path', { d: `M${plot.X(1.45)} ${plot.Y(0)}h18m-7 -6l7 6l-7 6`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  els.push(s('text', { x: plot.X(1.45), y: plot.Y(0) - 10, class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-3)', text: "luna" }));
                  // tide gauge: water height at the town over two days
                  const X = (h) => plot.X(2.4 + (h / 50) * 3.1), Y = (v) => plot.Y(v * 0.9);
                  els.push(s('line', { x1: X(0), x2: X(50), y1: Y(0), y2: Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  const pts = [];
                  for (let i = 0; i <= 300; i++) { const h = (hrs * i) / 300; pts.push([X(h), Y(Math.cos(2 * (Math.PI + (2 * Math.PI * h) / 24.84)))]); }
                  els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }));
                  for (const h of [0, 24, 48]) els.push(s('text', { x: X(h), y: Y(0) + 18, 'text-anchor': 'middle', class: 'tick', text: `${h} h` }));
                  els.push(s('text', { x: X(25), y: Y(1) - 10, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-3)', text: "nivel del mar en la ciudad" }));
                  return els;
                },
                readout: (p) => { const v = Math.cos(2 * (Math.PI + (2 * Math.PI * p.t) / 24.84)); return `hora ${fix(p.t, 1)} · la marea en el pueblo es ${v > 0.7 ? "**alto**" : v < -0.7 ? "**bajo**" : v > 0 ? "subiendo o bajando (por encima del promedio)" : "subiendo o bajando (por debajo del promedio)"}`; },
              },
              after: r`Cada lugar de la Tierra pasa por **ambas** protuberancias a medida que el planeta gira, por lo que la mayoría de las costas tienen dos mareas altas y dos mareas bajas por día. La Luna también se mueve a lo largo de su órbita en la misma dirección mientras la Tierra gira, por lo que la Tierra necesita unos 50 minutos más para alcanzarla: las mareas altas llegan cada 12 horas y 25 minutos, unos 50 minutos más tarde cada día.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sol versus Luna",
              prompt: r`El Sol tiene $2.7 \times 10^7$ veces la masa de la Luna, pero está 389 veces más lejos. ¿Cuál es el efecto de marea del Sol sobre la Tierra como fracción del de la Luna? (2 decimales.)`,
              answer: 2.7e7 / 389 ** 3,
              tol: 0.01,
              wrong: [{ v: 2.7e7 / 389 ** 2, tol: 2, why: r`Esa es la proporción de sus **atracciones gravitacionales** en la Tierra (la del Sol es mucho más fuerte). Las mareas van como $\frac{M}{d^3}$.` }],
              explain: r`$\dfrac{2.7 \times 10^7}{389^3} \approx 0.46$. La atracción del Sol sobre la Tierra es aproximadamente 180 veces más fuerte que la de la Luna, pero su efecto de marea es menos de la mitad, porque está tan lejos que su gravedad apenas cambia en toda la Tierra.`,
            },
          ],
          recap: [
            "La fuerza de marea es la diferencia de gravedad en un cuerpo.",
            r`Cae como $\frac{1}{d^3}$, más rápido que la propia gravedad.`,
            "Estira la Tierra en dos protuberancias: acercándose y alejándose de la Luna.",
          ],
        },
        {
          id: 'springneap',
          title: "Mareas vivas y muertas",
          summary: "Trabajo en equipo en el cielo",
          icon: 'sun',
          steps: [
            {
              type: 'mcq',
              title: "Haciendo fila",
              prompt: r`En luna nueva y luna llena, el Sol, la Tierra y la Luna están alineados. ¿Qué pasa con las mareas?`,
              choices: [
                { t: "Los protuberancias del Sol y la Luna se alinean, dando lugar a mareas vivas extragrandes", ok: true },
                { t: "Se cancelan porque el Sol y la Luna tiran en direcciones opuestas durante la luna llena.", why: "Cada cuerpo forma protuberancias en **ambos** lados de la Tierra, por lo que en luna llena las protuberancias aún se alinean." },
                { t: "Nada: el Sol no tiene efecto de marea", why: "El efecto de marea del Sol es aproximadamente el 46% del de la Luna." },
              ],
              hint: "De la última lección: el Sol y la Luna estiran cada uno la Tierra a lo largo de la línea que les señala. Cuando los tres están en línea, ¿los dos tramos apuntan en la misma dirección o en direcciones diferentes?",
              explain: r`Debido a que cada cuerpo estira la Tierra a lo largo de su línea (en ambas direcciones), no importa si el Sol y la Luna están en el mismo lado o en lados opuestos. Dos veces al mes los efectos se suman, dando **mareas vivas**. En el primer y último cuarto creciente, la extensión del Sol forma un ángulo recto con la de la Luna y la anula parcialmente: **mareas muertas**.`,
            },
            {
              type: 'numeric',
              title: "Rango alto versus bajo",
              prompt: r`Utilizando el efecto de marea del Sol como 0,46 del de la Luna, ¿cuántas veces mayor es una marea viva que una marea muerta? (1 decimal).`,
              unit: '×',
              answer: 1.46 / 0.54,
              tol: 0.06,
              wrong: [{ v: 1.46, tol: 0.03, why: "Esa es solo la marea viva. Una marea muerta es 1 − 0,46 = 0,54. Divide los dos." }],
              hint: "Considera el efecto de la Luna como 1. Durante la marea viva, el efecto del Sol se suma; con marea muerta va en contra. Calcula ambos y luego divide.",
              explain: r`Marea viva: $1 + 0.46 = 1.46$. Marea muerta: $1 - 0.46 = 0.54$. Relación $\approx 2.7$. En la práctica, las costas y las cuencas oceánicas locales hacen que las mareas reales sean mucho más complicadas (la resonancia de la Bahía de Fundy da mareas de más de 15 m), pero este ritmo aparece en todas partes.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Las mareas más débiles",
              prompt: r`El ángulo entre las direcciones de la Luna y el Sol (visto desde la Tierra) cambia a lo largo del mes. Encuentra el ángulo que proporciona el rango de marea **más pequeño**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 180, ymin: 0, ymax: 1.6, grid: 30, gridY: 0.25, height: 260, axes: { xlabel: "Ángulo Luna-Sol (°)", ylabel: "rango de marea (Luna sola = 1)" },
                params: { phi: { min: 0, max: 180, step: 5, value: 30, slider: false } },
                curves: [{ f: (x) => tideRange(x), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.phi, y: (p) => tideRange(p.phi), drag: { x: 'phi' }, color: 'coral' }],
                readout: (p) => `ángulo ${p.phi}°: rango ${tideRange(p.phi).toFixed(2)} ${p.phi === 0 ? "(luna nueva: marea viva)" : p.phi === 180 ? "(luna llena: marea viva)" : p.phi === 90 ? "(cuarto de luna: marea muerta)" : ''}`,
                goal: (p) => p.phi === 90,
                hint: "El abultamiento del Sol está peor alineado con el de la Luna cuando están en ángulo recto.",
                solution: { phi: 90 },
              },
              explain: r`A 90° (primer o último cuarto), las protuberancias del Sol se ubican donde están las mareas bajas de la Luna, anulándose parcialmente: rango $1 - 0.46 = 0.54$. A 0° y 180°, suman 1,46. El patrón se repite dos veces al mes.`,
            },
            {
              type: 'numeric',
              title: "Más tarde todos los días",
              prompt: r`Las mareas altas siguen a la Luna, que gira alrededor de la Tierra una vez cada 29,5 días (en relación con el Sol) en la misma dirección en la que gira la Tierra. Por eso, cada día, la Tierra tiene que girar un poco más para volver a mirar a la Luna. ¿Aproximadamente cuántos minutos más tarde llega la marea cada día?`,
              unit: "minutos",
              answer: 1440 / 28.5,
              tol: 3,
              wrong: [{ v: 12, tol: 1, why: r`En un día, la Luna se mueve alrededor de $12°$ alrededor de su órbita, pero la pregunta requiere minutos. La Tierra gira $1°$ cada 4 minutos.` }],
              explain: r`La Luna se mueve $\frac{360°}{29.5} \approx 12.2°$ por día. La Tierra gira $1°$ cada 4 minutos, por lo que tarda unos 50 minutos más en alcanzarla. Las mareas (y la salida de la luna) llegan unos **50 minutos más tarde** cada día, y dos mareas altas tienen aproximadamente 12 horas y 25 minutos de diferencia.`,
            },
            {
              type: 'numeric',
              title: "Mareas vivas en un año",
              prompt: r`Las mareas vivas llegan con cada luna nueva y llena, aproximadamente cada 14,8 días. ¿Aproximadamente cuántas mareas vivas hay en un año? (Número entero más cercano).`,
              answer: 365.25 / 14.77,
              tol: 0.6,
              explain: r`$\frac{365.25}{14.77} \approx 25$. Las más grandes se producen cuando una marea viva coincide con el máximo acercamiento de la Luna (perigeo): las llamadas mareas reales.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Mareas de equinoccio",
              prompt: r`Las mayores mareas vivas del año tienden a ocurrir cerca de los equinoccios de marzo y septiembre. ¿Por qué?`,
              choices: [
                { t: r`Entonces el Sol está sobre el ecuador, alineando mejor sus protuberancias de marea con las de la Luna, y la inclinación de la Tierra ya no las divide.`, ok: true },
                { t: r`La Luna está más cerca de la Tierra entonces.`, why: r`El máximo acercamiento de la Luna (perigeo) cambia a lo largo del año. El efecto del equinoccio proviene de la posición del Sol.` },
                { t: r`Las tormentas de primavera y otoño elevan el nivel del agua`, why: r`Las tormentas añaden marejadas, pero las mareas equinocciales son mayores incluso en climas tranquilos.` },
              ],
              explain: r`En los equinoccios, las mareas del Sol se sitúan sobre el ecuador. Cuando la Luna nueva o llena también está cerca del ecuador, las protuberancias se refuerzan fuertemente en la mayoría de los lugares. Combine eso con la Luna en el perigeo y obtendrá las mareas más grandes de todas.`,
            },
          ],
          recap: [
            "Mareas vivas: Sol y Luna alineados (luna nueva y llena). Mareas muertas: en ángulo recto.",
            "Las mareas vivas son aproximadamente 2,7 veces el rango de mareas muertas en este modelo simple.",
            "Las mareas llegan unos 50 minutos más tarde cada día.",
          ],
        },
        {
          id: 'locking',
          title: "Bloqueo de marea",
          summary: "Por qué la Luna muestra una cara",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Fricción de marea",
              body: r`La Tierra gira más rápido (una vez al día) que la Luna (una vez al mes). La fricción arrastra las mareas ligeramente **por delante** de la línea Tierra-Luna. La gravedad de la Luna tira hacia atrás del bulto principal, desacelerando el giro de la Tierra. A cambio, el bulto empuja a la Luna hacia adelante, elevándola a una órbita más alta.

Se han medido ambos efectos:
- Los láseres reflejados en los reflectores dejados por los astronautas del Apolo muestran que la Luna retrocede unos **3,8 cm por año**.
- Los registros de eclipses antiguos y corales fósiles muestran que los días eran más cortos en el pasado. Hace unos 400 millones de años, un año tenía aproximadamente 400 días.`,
            },
            {
              type: 'mcq',
              title: "El giro de la Luna",
              prompt: r`La Luna siempre muestra la misma cara a la Tierra. ¿Qué nos dice eso sobre su rotación?`,
              choices: [
                { t: "Gira exactamente una vez por órbita.", ok: true },
                { t: "No gira en absoluto", why: "Una Luna que no girara nos mostraría todos sus lados durante cada órbita. Intenta caminar alrededor de una silla siempre de cara a ella: giras una vez." },
                { t: "Gira una vez al día, como la Tierra.", why: "Entonces veríamos caras diferentes cada pocas horas." },
              ],
              explain: r`Las mareas de la Tierra en la Luna (unas 20 veces más fuertes que las de la Luna en la Tierra, ya que la Tierra es mucho más masiva) hace mucho tiempo desaceleraron el giro de la Luna hasta que coincidió con su órbita. Esto es **bloqueo de marea**, y es común: la mayoría de las lunas grandes del Sistema Solar están bloqueadas con sus planetas. Plutón y su luna Caronte están unidos **entre sí** y cada uno siempre muestra al otro la misma cara.`,
            },
            {
              type: 'numeric',
              title: "Un millón de años",
              prompt: r`A 3,8 cm por año, ¿cuánto retrocede la Luna en un millón de años, en kilómetros?`,
              unit: 'km',
              answer: 38,
              wrong: [{ v: 380, why: "3,8 cm × 10⁶ = 3,8 × 10⁶ cm = 38.000 m." }, { v: 3.8, why: "Convierta con cuidado: 3,8 × 10⁶ cm = 38 km." }],
              explain: r`$3.8 \times 10^6$ cm $= 38$ km: pequeña en comparación con los 384.000 kilómetros de distancia de la Luna, pero a lo largo de miles de millones de años se suma. Cuando la Luna se formó, estaba quizás 10 veces más cerca, provocando enormes mareas.`,
            },
            {
              type: 'numeric',
              title: "Giro más lento",
              prompt: r`Hoy en día, las mareas de la Luna alargan el día unos 2 milisegundos por siglo. Si ese ritmo se hubiera mantenido estable, ¿cuántas horas habría crecido el día a lo largo de 400 millones de años? (1 decimal).`,
              unit: "horas",
              answer: (4e8 / 100) * 0.002 / 3600,
              tol: 0.06,
              wrong: [{ v: 8000, tol: 1, why: "Eso es en segundos. Divide por 3600 para obtener horas." }],
              explain: r`400 millones de años son $4 \times 10^6$ siglos y $4 \times 10^6 \times 0.002$ s $= 8000$ s $\approx 2.2$ horas. Entonces, un día habría durado aproximadamente 22 horas, una predicción que se puede probar con corales fósiles a continuación. (La velocidad de frenado ha variado con el tiempo, por lo que esto es sólo una comprobación aproximada).`,
            },
            {
              type: 'interactive',
              title: "Contando los días antiguos",
              body: r`Los corales fósiles crecen en bandas diarias y anuales. Los corales de hace unos 400 millones de años muestran aproximadamente **400 días al año**. La duración del año no ha cambiado, pero el día sí. Encuentra la duración del día que se ajuste.`,
              widget: {
                kind: 'graph', xmin: 18, xmax: 26, ymin: 330, ymax: 490, grid: false, height: 260, axes: { xlabel: "duración de un día (horas)", ylabel: "días por año", xticks: 1, yticks: 20, xAt: 18, yAt: 330 },
                params: { h: { min: 18, max: 26, step: 0.05, value: 24, label: "duración del día", color: 'coral', format: (v) => `${v.toFixed(2)} h` } },
                curves: [{ f: (x) => 8766 / x, color: 'violet', width: 3 }, { f: () => 400, color: 'teal', dash: true }],
                points: [{ x: (p) => p.h, y: (p) => 8766 / p.h, color: 'coral' }],
                readout: (p) => `${p.h.toFixed(2)} h días: **${(8766 / p.h).toFixed(1)} días por año** · ${((24 - p.h) * 3600 * 1000 / 4e6).toFixed(1)} ms más largo por siglo en promedio desde`,
                goal: (p) => Math.abs(8766 / p.h - 400) < 1,
                hint: "Un año son 8.766 horas; dividir por 400.",
                solution: { h: 21.9 },
              },
              explain: r`$8766/400 \approx 21.9$ horas. Las mareas de la Luna han estado frenando el giro de la Tierra desde entonces, añadiendo en promedio unos 2 ms por siglo al día. El momento angular que pierde la Tierra pasa a la órbita de la Luna, por lo que la Luna se aleja unos 3,8 cm al año.`,
            },
            {
              type: 'mcq',
              title: "El futuro lejano",
              prompt: r`Si la fricción de las mareas continuara durante el tiempo suficiente (ignorando la eventual evolución del Sol), ¿dónde terminaría el sistema Tierra-Luna?`,
              choices: [
                { t: "El día de la Tierra sería igual al mes (más largo), con cada cuerpo siempre mirando al otro.", ok: true },
                { t: "La Luna se escaparía por completo", why: "La recesión de la Luna se ralentiza a medida que se aleja. El proceso se detiene cuando el giro de la Tierra coincide con la órbita de la Luna." },
                { t: "La Luna chocaría contra la Tierra", why: "La Luna se aleja, no se acerca, porque la Tierra gira más rápido de lo que orbita la Luna." },
              ],
              explain: r`El intercambio se detiene una vez que el giro de la Tierra coincide con el período orbital de la Luna: no más movimiento relativo, no más fricción. Los cálculos sugieren un día y un mes de aproximadamente 47 de los días actuales, pero esto llevaría mucho más tiempo que la vida restante del Sol.`,
            },
          ],
          recap: [
            "La fricción de las mareas ralentiza el giro de la Tierra y empuja a la Luna hacia afuera (3,8 cm por año).",
            "La Luna está bloqueada por mareas: gira una vez por órbita.",
            "El bloqueo es común entre las lunas; Plutón y Caronte están unidos el uno al otro.",
          ],
        },
      ],
    },
    {
      title: "Vida en un planeta que gira",
      summary: "Marcos giratorios.",
      lessons: [
        {
          id: 'coriolis',
          title: "El efecto Coriolis",
          summary: "Caminos curvos en una plataforma giratoria",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Tirando de un tiovivo",
              body: r`Desde el centro de un tiovivo que gira, haces rodar una pelota directamente hacia un amigo en el borde. Vista desde arriba, la pelota viaja en una línea perfectamente recta. Pero mientras rueda, tu amigo se mueve con el tiovivo y la pelota falla.

Para alguien que viaja en el tiovivo, la pelota parece **curvarse**. Los físicos explican esto con una **fuerza de Coriolis** ficticia, que lleva el nombre de Gaspard-Gustave de Coriolis, quien la analizó en 1835.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Míralo curvar",
              prompt: r`El plato giratorio gira en el sentido contrario a las agujas del reloj y la bola tarda 1 segundo en llegar al borde. Cambia entre las dos vistas. Luego ajusta el giro de modo que, **como lo vean los ciclistas**, la pelota aterrice un cuarto de vuelta a la derecha del amigo.`,
              widget: {
                kind: 'graph', xmin: -1.35, xmax: 1.35, ymin: -1.25, ymax: 1.25, grid: false, axes: false, equal: true, height: 320, maxWidth: 440,
                params: {
                  w: { min: 0, max: 180, step: 5, value: 30, label: "girar", color: 'violet', format: (v) => `${v}°/s` },
                  view: { min: 0, max: 1, step: 1, value: 1, label: "ver", color: 'teal', format: (v) => (v ? "montando el tocadiscos" : "desde arriba (sin girar)") },
                },
                extra: ({ plot, p, s }) => {
                  const u = plot.X(1) - plot.X(0), fa = p.view ? 0 : p.w * D;
                  const bx = p.view ? Math.cos(p.w * D) : 1, by = p.view ? -Math.sin(p.w * D) : 0;
                  let path = '';
                  for (let i = 0; i <= 60; i++) {
                    const t = i / 60, x = p.view ? t * Math.cos(p.w * D * t) : t, y = p.view ? -t * Math.sin(p.w * D * t) : 0;
                    path += `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`;
                  }
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: u, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2.5 }),
                    s('path', { d: path, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-linecap': 'round' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-ink' }),
                    s('circle', { cx: plot.X(Math.cos(fa)), cy: plot.Y(Math.sin(fa)), r: 11, class: 'fl-blue' }),
                    s('text', { x: plot.X(1.12 * Math.cos(fa)), y: plot.Y(1.12 * Math.sin(fa)) + 5, class: 'lbl', 'text-anchor': Math.cos(fa) > 0.3 ? 'start' : Math.cos(fa) < -0.3 ? 'end' : 'middle', text: "amigo" }),
                    s('circle', { cx: plot.X(bx), cy: plot.Y(by), r: 8, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => (p.view ? `Los ciclistas ven la curva de la bola **hacia la derecha**, aterrizando ${p.w}° desde el amigo.` : `Desde arriba, la pelota va recta; el amigo se ha movido ${p.w}° cuando llega.`),
                goal: (p) => p.w === 90,
                hint: "La pelota falla exactamente en el ángulo en que gira la plataforma giratoria en 1 segundo.",
                solution: { w: 90, view: 1 },
              },
              explain: r`En 1 segundo, el plato giratorio gira $90°$, por lo que la pelota llega a un cuarto de vuelta del amigo. Ambas vistas describen el mismo movimiento: desde arriba, una línea recta; Desde dentro, una curva a la derecha.`,
            },
            {
              type: 'mcq',
              title: "Huracanes",
              prompt: r`Vista desde arriba del Polo Norte, la Tierra gira en sentido antihorario. El aire se precipita hacia el centro de una tormenta de baja presión. ¿En qué dirección giran los huracanes del hemisferio norte?`,
              choices: [
                { t: "En sentido contrario a las agujas del reloj: el aire entrante se desvía hacia la derecha de su movimiento, creando un remolino en el sentido contrario a las agujas del reloj.", ok: true },
                { t: "En el sentido de las agujas del reloj", why: "Ese es el hemisferio sur, donde la desviación es hacia la izquierda." },
                { t: "De cualquier manera, al azar", why: "En tormentas de cientos de kilómetros de diámetro, el efecto Coriolis domina y fija la dirección." },
              ],
              explain: r`El aire que se dirige hacia la baja se desvía hacia la derecha, por lo que no llega al centro y lo rodea en sentido antihorario. Los ciclones del hemisferio sur giran en el sentido de las agujas del reloj. Pero la famosa afirmación de que los lavabos drenan en direcciones opuestas en cada hemisferio es un mito: en unos segundos y unos centímetros, el efecto Coriolis es minúsculo en comparación con la forma del lavabo y los remolinos que quedan en el agua.`,
            },
            {
              type: 'numeric',
              title: "La velocidad de giro de la Tierra",
              prompt: r`La Tierra gira una vez con respecto a las estrellas cada 23 h 56 min (86 164 s). ¿Cuál es su velocidad angular $\Omega = 2\pi / T$, en radianes por segundo? (Dé 3 cifras significativas, como 7.29e-5.)`,
              answer: 2 * Math.PI / 86164,
              relTol: 0.002,
              wrong: [{ v: 7.27e-5, relTol: 0.001, why: r`Utiliza el día sidéreo (86.164 s), no 86.400 s. ¡Pero cerca!` }],
              explain: r`$\Omega \approx 7.29 \times 10^{-5}$ rad/s. Establece el tamaño del efecto Coriolis, $2\Omega v\sin(\text{latitud})$: para una pelota lanzada a 20 m/s es una aceleración lateral de sólo aproximadamente 0,002 m/s², razón por la cual nunca se nota en juego, pero los huracanes, las corrientes oceánicas y la artillería de largo alcance sí lo notan.`,
            },
            {
              type: 'numeric',
              title: "Un pequeño empujón lateral",
              prompt: r`La aceleración de Coriolis en algo que se mueve horizontalmente con velocidad $v$ es $2\Omega v\sin\varphi$, con $\Omega = 7.29 \times 10^{-5}$ rad/s. Para un viento de 20 m/s en una latitud de 45°, ¿cuánto mide en mm/s²? (2 decimales.)`,
              unit: 'mm/s²',
              answer: 2 * 7.292e-5 * 20 * Math.sin(Math.PI / 4) * 1000,
              tol: 0.02,
              explain: r`Aproximadamente 2,06 mm/s², una cinco milésima parte de la gravedad. Diminuto, pero actúa durante horas a lo largo de cientos de kilómetros y dirige los vientos formando grandes remolinos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una hora fuera de curso",
              prompt: r`Un avión vuela a 250 m/s en una latitud de 45°, por lo que su aceleración de Coriolis es $2\omega v\sin\varphi \approx 0.026$ m/s². Si no se corrige nada, ¿a qué distancia aproximadamente se desplazará lateralmente en una hora? Usa $\frac12 a t^2$ y da la respuesta en km. (10 km más cercanos)`,
              unit: 'km',
              answer: 0.5 * (2 * 7.29e-5 * 250 * Math.sin(45 * D)) * 3600 ** 2 / 1000,
              tol: 6,
              wrong: [{ v: 0.026 * 3600 / 1000, tol: 0.05, why: r`Esa es $at$, una velocidad lateral. La distancia desde una aceleración constante es $\frac12 a t^2$.` }],
              explain: r`$\frac12 \times 0.026 \times 3600^2 \approx 167{,}000$ m: unos **170 km**. Un aumento del 0,3% del $g$ parece insignificante, pero suma. En la práctica, la navegación del avión corrige constantemente su rumbo y las tablas de artillería llevan mucho tiempo incluyendo correcciones Coriolis.`,
            },
          ],
          recap: [
            "En un marco giratorio, los objetos en movimiento aparecen desviados: el efecto Coriolis.",
            "En la Tierra, la desviación es hacia la derecha en el hemisferio norte y hacia la izquierda en el sur.",
            "Da forma a huracanes y vientos, pero no a tu fregadero.",
          ],
        },
        {
          id: 'foucault',
          title: "Demostrando que la Tierra gira",
          summary: "El péndulo de Foucault y la Tierra abultada",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "El Panteón, 1851",
              body: r`Léon Foucault colgó una bola de hierro de 28 kg de un cable de 67 m de la cúpula del Panteón de París. Un péndulo sigue oscilando en el mismo plano en el espacio, mientras la Tierra gira debajo de él. Con el paso de las horas, el columpio pareció girar lentamente por el suelo, derribando un anillo de marcadores.

En el Polo Norte, el suelo gira un círculo completo bajo el péndulo en un día. En el ecuador el suelo no gira en absoluto respecto de la vertical. En el medio, el columpio gira una vez cada
$$T = \frac{24\text{ h}}{\sin\varphi}$$
donde $\varphi$ es la latitud. (Estrictamente, es un día **sideral**, alrededor de las 23,9 h.)`,
            },
            {
              type: 'numeric',
              title: "A 30°",
              prompt: r`¿Cuánto tiempo tarda un péndulo de Foucault en completar una rotación en la latitud $30°$? (Utilice las 24 horas).`,
              unit: "horas",
              answer: 48,
              tol: 0.5,
              wrong: [{ v: 24, why: r`Eso está en los polos. En $30°$, divida por $\sin 30° = 0.5$.` }, { v: 12, why: r`Divide por $\sin 30°$, no multiplique. En latitudes más bajas la rotación es **más lenta**.` }, { v: 27.7, tol: 0.3, why: r`Ese es $24 / \cos 30°$. La fórmula utiliza $\sin\varphi$.` }],
              explain: r`$\frac{24}{\sin 30°} = \frac{24}{0.5} = 48$ horas. En París ($48.85°$ N), son unas 32 horas. El péndulo de Foucault fue la primera demostración sencilla y directa de que la Tierra gira, sin necesidad de mirar al cielo.`,
            },
            {
              type: 'mcq',
              title: "En el ecuador",
              prompt: r`¿Qué hace un péndulo de Foucault en el ecuador?`,
              choices: [
                { t: "Su oscilación no gira en absoluto: allí el suelo no gira en torno a la vertical.", ok: true },
                { t: "Gira una vez al día, como en los polos.", why: r`En el ecuador $\sin\varphi = 0$, el período de rotación es infinito.` },
                { t: "deja de balancearse", why: "Se balancea normalmente; su avión simplemente no gira." },
              ],
              explain: r`En el ecuador, el suelo se desplaza alrededor del eje de la Tierra, pero no gira alrededor de la vertical local. En el hemisferio sur, el giro gira en sentido contrario (en el sentido contrario a las agujas del reloj).`,
            },
            {
              type: 'numeric',
              title: "Más ligero en el ecuador",
              prompt: r`En el ecuador, parte de la gravedad se utiliza para mantenerte en movimiento en círculo con la Tierra que gira. Encuentra la aceleración centrípeta $\omega^2 R$, con $\omega = 7.29 \times 10^{-5}$ rad/s y $R = 6.38 \times 10^6$ m. (En m/s², 3 decimales.)`,
              unit: 'm/s²',
              answer: 7.29e-5 ** 2 * 6.38e6,
              tol: 0.0006,
              wrong: [{ v: 7.29e-5 * 6.38e6, tol: 3, why: r`Esa es $\omega R$, tu velocidad (465 m/s). La aceleración centrípeta es $\omega^2 R$.` }],
              explain: r`$\omega^2 R \approx 0.034$ m/s², alrededor del 0,3% de $g$. Así que pesas alrededor de un 0,3% menos en el ecuador que en los polos sólo por el giro. (La forma de la Tierra añade un poco más.) El mismo efecto hizo que la Tierra joven y fundida se abultara: su radio ecuatorial es aproximadamente 21 km mayor que su radio polar.`,
            },
            {
              type: 'interactive',
              title: "Diez grados por hora",
              body: r`El plano de oscilación de un péndulo de Foucault gira a $15° \times \sin(\text{latitud})$ por hora. Las líneas muestran el avión al inicio y después de cada hora durante 6 horas. Encuentra la latitud donde gira **10° por hora**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.15, xmax: 1.15, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 320,
                params: { lat: { min: 0, max: 90, step: 0.1, value: 20, label: "latitud", color: 'teal', format: (v) => `${v.toFixed(1)}° N` } },
                extra: ({ plot, p, s }) => { const rate = 15 * Math.sin((p.lat * Math.PI) / 180), out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1.05) - plot.X(0), class: 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 2 })]; for (let h = 0; h <= 6; h++) { const a = Math.PI / 2 - (rate * h * Math.PI) / 180; out.push(s('line', { x1: plot.X(-Math.cos(a)), y1: plot.Y(-Math.sin(a)), x2: plot.X(Math.cos(a)), y2: plot.Y(Math.sin(a)), stroke: h === 0 ? 'var(--ink-3)' : 'var(--violet)', 'stroke-width': h === 6 ? 3 : 1.5, opacity: h === 0 ? 1 : 0.35 + h / 10 })); } return out; },
                readout: (p) => { const r = 15 * Math.sin((p.lat * Math.PI) / 180); return `vueltas **${r.toFixed(2)}° por hora** · círculo completo en ${r > 0.01 ? (360 / r).toFixed(1) + " horas" : "nunca"}`; },
                goal: (p) => Math.abs(15 * Math.sin((p.lat * Math.PI) / 180) - 10) < 0.02,
                hint: "Necesitas pecado (latitud) = 10/15 = 2/3.",
                solution: { lat: 41.8 },
              },
              explain: r`$\sin\varphi = \frac23$ da aproximadamente **41,8° N**, aproximadamente la latitud de Roma, Chicago o Barcelona. El avión tarda 36 horas en completar el círculo allí; en el polo tarda un día sidéreo y en el ecuador nunca gira.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "En paris",
              prompt: r`La oscilación de un péndulo de Foucault completa un círculo en $\frac{24\ \text{h}}{\sin(\text{latitud})}$ (usando un día sidéreo de aproximadamente 23,93 h se obtiene una respuesta ligeramente menor). Usando 24 h, ¿cuánto tiempo se tarda en París, en 48,85° N? (1 decimal, en horas.)`,
              unit: 'h',
              answer: 24 / Math.sin(48.85 * Math.PI / 180),
              tol: 0.06,
              explain: r`$\frac{24}{\sin 48.85°} \approx 31.9$ horas. El público de Foucault en 1851 observó cómo el plano del péndulo se desplazaba aproximadamente $11°$ por hora: la primera demostración directa de que la Tierra gira.`,
            },
          ],
          recap: [
            r`La oscilación de un péndulo de Foucault gira una vez cada $24\text{ h}/\sin\varphi$.`,
            r`El giro de la Tierra reduce la gravedad efectiva en el ecuador en $\omega^2 R \approx 0.034$ m/s².`,
            "El giro también aplana la Tierra: se abulta unos 21 km en el ecuador.",
          ],
        },
      ],
    },
    {
      title: "Mareas en los extremos",
      summary: "Bahías resonantes y tablas de mareas.",
      lessons: [
        {
          id: 'bays',
          title: "Mareas en Bahías",
          summary: "Resonancia y la Bahía de Fundy",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "¿Por qué las mareas varían tanto?",
              body: r`En mar abierto, las mareas suben y bajan menos de un metro. Sin embargo, en algunos lugares son enormes: más de 15 m en la Bahía de Fundy en Canadá y alrededor de 14 m en el estuario del Severn en Gran Bretaña, mientras que en partes del Mediterráneo apenas se nota la marea.

La diferencia es **resonancia**. El agua chapotea en una bahía con su propio período natural. Si ese período está cerca del período de marea (12,4 horas), cada marea aumenta la oscilación, como empujar un columpio en los momentos adecuados.`,
            },
            {
              type: 'explain',
              title: "Una cuenca de cuarto de onda",
              body: r`Una larga bahía abierta al océano por un extremo resuena como el tubo de un órgano cerrado por un extremo: la longitud de onda fundamental es **cuatro** veces la longitud de la bahía. Los maremotos en una bahía son olas de aguas poco profundas que viajan a $\sqrt{gh}$, por lo que el período natural es
$$T = \frac{4L}{\sqrt{gh}}$$`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Sintoniza la bahía",
              prompt: r`Una bahía tiene una profundidad media de 70 m. Encuentra la duración que hace que su período natural coincida con la marea de **12,42 horas**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 500, ymin: 0, ymax: 22, grid: 50, gridY: 2, height: 260, axes: { xlabel: "longitud de la bahía (km)", ylabel: "periodo natural (horas)" },
                params: { L: { min: 20, max: 500, step: 1, value: 150, slider: false } },
                curves: [{ f: (L) => bayPeriod(L), color: 'violet', width: 3 }, { f: () => 12.42, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.L, y: (p) => bayPeriod(p.L), drag: { x: 'L' }, color: 'teal' }],
                readout: (p) => r`$L = ${p.L}$ km: periodo natural $${bayPeriod(p.L).toFixed(2)}$ h`,
                goal: (p) => Math.abs(bayPeriod(p.L) - 12.42) < 0.05,
                hint: r`Resuelva $L = \frac{T\sqrt{gh}}{4}$ con $T = 12.42 \times 3600$ s.`,
                solution: { L: 293 },
              },
              explain: r`Aproximadamente **293 kilómetros**. La Bahía de Fundy, junto con el Golfo de Maine, está cerca de esta resonancia, por lo que sus mareas son las más grandes de la Tierra: dos veces al día, entran y salen alrededor de 100 mil millones de toneladas de agua.`,
            },
            {
              type: 'numeric',
              title: "Velocidad en aguas poco profundas",
              prompt: r`¿A qué velocidad viaja un maremoto en agua a 70 m de profundidad? (m/s, 1 decimal.)`,
              unit: 'm/s',
              answer: Math.sqrt(9.8 * 70),
              tol: 0.05,
              wrong: [{ v: 686, why: "Saca la raíz cuadrada de gh." }],
              explain: r`$\sqrt{9.8 \times 70} \approx 26.2$ m/s, unos 94 km/h. Las mareas son olas con longitudes de onda de cientos de kilómetros, por lo que incluso los océanos profundos se consideran "poco profundos" para ellas.`,
            },
            {
              type: 'mcq',
              title: "Energía mareomotriz",
              prompt: r`La central eléctrica de La Rance en Francia genera electricidad a partir de las mareas desde 1966. ¿Por qué se construyen centrales eléctricas mareomotrices en lugares como estuarios con mareas enormes?`,
              choices: [
                { t: "La energía disponible crece con el cuadrado de la amplitud de las mareas, por lo que las mareas grandes dan mucha más potencia.", ok: true },
                { t: "Las grandes mareas son más predecibles", why: "Todas las mareas son predecibles; El beneficio de una gran variedad es la energía." },
                { t: "Los estuarios tienen una gravedad más fuerte.", why: "La gravedad es la misma; la resonancia local amplifica la marea." },
              ],
              explain: r`El agua atrapada detrás de una barrera de área $A$ a la altura $h$ almacena energía proporcional a $A h^2$: el doble de alcance, cuatro veces la energía. La energía mareomotriz es perfectamente predecible en los próximos años, a diferencia de la eólica o la solar, pero los sitios adecuados son raros y las presas afectan la vida silvestre del estuario.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El doble de rango",
              prompt: r`Un sitio de barrera de marea tiene un alcance de 5 m. ¿Cuántas veces más energía por marea almacenaría un sitio con un alcance de 12 m (misma área de cuenca)? (1 decimal).`,
              unit: '×',
              answer: (12 / 5) ** 2,
              tol: 0.05,
              wrong: [{ v: 2.4, tol: 0.01, why: "La energía va como el rango al cuadrado." }],
              explain: r`$\left(\frac{12}{5}\right)^2 = 5.76 \approx 5.8$ veces. Es por eso que el estuario del Severn, con las mareas más grandes de Europa, ha sido estudiado para determinar la energía de las mareas durante más de un siglo.`,
            },
          ],
          recap: [
            "Las bahías resuenan; cuando su período se acerca a las 12,4 h, las mareas crecen enormemente.",
            r`Período de cuenca de cuarto de onda: $T = 4L/\sqrt{gh}$.`,
            "La energía de las mareas crece a medida que el rango se eleva al cuadrado.",
          ],
        },
        {
          id: 'predicting',
          title: "Predicción de mareas",
          summary: "Sumando ritmos",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Mareas como suma de olas.",
              body: r`Las tablas de mareas se calculan con años de antelación sumando **componentes de marea**: ondas sinusoidales con períodos conocidos con precisión, cada una causada por alguna característica del movimiento de la Luna y el Sol. Los dos más grandes son:
- **M2**, la marea principal lunar, con un período de 12,42 horas;
- **S2**, la marea solar principal, con un periodo exacto de 12.00 horas.

Las mediciones locales fijan el tamaño y el horario de cada constituyente en un puerto particular; después de eso, las mareas futuras se derivan de la astronomía.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "De las mareas a las mareas vivas",
              prompt: r`El gráfico agrega una onda M2 (altura 1) y una onda S2 (altura 0,46). Debido a que sus períodos difieren ligeramente, entran y salen del sincronismo. Arrastra hasta la hora de la **próxima marea viva** después del día 0 (donde el sobre vuelve a ser más alto).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: -1.7, ymax: 1.7, grid: 5, gridY: 0.5, height: 270, axes: { xlabel: "dias", ylabel: "nivel del agua" },
                params: { t: { min: 1, max: 29, step: 0.05, value: 5, slider: false } },
                curves: [
                  { f: (d) => Math.cos((2 * Math.PI * d * 24) / 12.42) + 0.46 * Math.cos((2 * Math.PI * d * 24) / 12), color: 'blue', width: 1, n: 1500 },
                  { f: (d) => tideRange(((d * 24) / 12 - (d * 24) / 12.42) * 180), color: 'coral', width: 2.5 },
                  { f: (d) => -tideRange(((d * 24) / 12 - (d * 24) / 12.42) * 180), color: 'coral', width: 2.5 },
                ],
                points: [{ x: (p) => p.t, y: (p) => tideRange(((p.t * 24) / 12 - (p.t * 24) / 12.42) * 180), drag: { x: 't' }, color: 'violet' }],
                readout: (p) => `día ${p.t.toFixed(2)}: altura del sobre ${tideRange(((p.t * 24) / 12 - (p.t * 24) / 12.42) * 180).toFixed(2)}`,
                goal: (p) => Math.abs(p.t - 14.77) < 0.3,
                hint: "Siga la envoltura de coral: se reduce hasta convertirse en una marea muerta y luego vuelve a crecer.",
                solution: { t: 14.75 },
              },
              explain: r`La próxima marea viva llega unos **14,8 días** después. Ese es el **período de latido** de los dos componentes: $\frac{1}{1/12 - 1/12.42}$ horas $\approx 355$ horas. Es exactamente medio mes lunar, coincidiendo con la luna nueva y la luna llena.`,
            },
            {
              type: 'numeric',
              title: "El período del ritmo",
              prompt: r`Calcula el período de latido de M2 (12,42 h) y S2 (12,00 h): $\dfrac{1}{\frac{1}{12} - \frac{1}{12.42}}$ horas. Convertir a días (1 decimal).`,
              unit: "dias",
              answer: 1 / (1 / 12 - 1 / 12.42) / 24,
              tol: 0.06,
              wrong: [{ v: 0.42, tol: 0.05, why: "Resta las frecuencias (1/período), no los períodos." }],
              explain: r`$\frac{1}{0.08333 - 0.08052} \approx 355$ horas $\approx 14.8$ días: un ciclo de marea viva a muerta y de vuelta a viva.`,
            },
            {
              type: 'mcq',
              title: "Máquinas de predicción de mareas",
              prompt: r`En 1872, Lord Kelvin construyó una máquina de poleas y engranajes para predecir mareas. ¿Cómo funcionó?`,
              choices: [
                { t: "Cada polea impulsada por engranajes producía una onda sinusoidal; un solo cordón los recorría a todos, sumando las ondas mecánicamente", ok: true },
                { t: "Usó un tanque de agua como modelo de océano.", why: "Era una computadora analógica que agregaba ondas sinusoidales, no un modelo a escala." },
                { t: "Buscó viejos registros de mareas.", why: "Predijo mareas futuras agregando constituyentes." },
              ],
              explain: r`Máquinas posteriores sumaban hasta 40 componentes y podían calcular un año de mareas para un puerto en un día. Fueron vitales para planificar los desembarcos del Día D en 1944 y permanecieron en uso hasta que las computadoras los reemplazaron en la década de 1960.`,
            },
            {
              type: 'numeric',
              title: "Agregar constituyentes",
              prompt: r`En un puerto, la marea lunar principal (M2) tiene una amplitud de 1,5 m y la marea solar (S2) de 0,7 m. Durante las mareas vivas se alinean. ¿Cuál es el **rango** de marea viva (agua alta menos bajamar), en metros?`,
              unit: 'm',
              answer: 2 * (1.5 + 0.7),
              tol: 0.01,
              explain: r`Las amplitudes suman 2,2 m y el alcance es el doble de la amplitud: **4,4 m**. En mareas muertas se oponen, dando $2 \times 0.8 = 1.6$ m.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Desigualdad diaria",
              prompt: r`Algunos puertos, como los del Golfo de México, tienen sólo **una** marea alta al día, dominada por una constituyente denominada K1 con un período de 23,93 horas. ¿Cuántas mareas altas K1 ocurren en 30 días? (Número entero más cercano).`,
              answer: Math.round((30 * 24) / 23.93),
              tol: 0.6,
              wrong: [{ v: 60, why: "K1 es una marea que ocurre una vez al día, no dos veces al día." }],
              explain: r`$\frac{720}{23.93} \approx 30$. Los componentes diurnos como K1 provienen de la inclinación de las órbitas de la Luna y el Sol con respecto al ecuador. Cuando una cuenca resuena con ellos, las mareas dos veces al día se desvanecen y domina una marea diaria.`,
            },
          ],
          recap: [
            "Las mareas se predicen sumando componentes con períodos astronómicamente conocidos.",
            "M2 (12,42 h) y S2 (12 h) laten cada 14,8 días: el ciclo de mareas vivas y muertas.",
            "Las máquinas mecánicas de Kelvin sumaron las ondas mucho antes que las computadoras.",
          ],
        },
      ],
    },
  ],
};
