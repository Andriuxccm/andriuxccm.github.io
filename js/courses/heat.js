import { fix } from '../lib/svg.js';

const r = String.raw;
const f0 = (v) => Math.round(v).toLocaleString('es-ES').replace(/,/g, '{,}');
// live readouts keep a fixed 3 decimals, so they never change length (DESIGN.md, Live numbers)
const f3 = (v) => fix(v, 3);

// a 10 m² wall: 10 cm of brick plus a layer of insulation, 20 °C warmer inside
const A = 10, DT = 20;
const Rbrick = 0.1 / (0.7 * A);
const loss = (d) => DT / (Rbrick + d / (0.04 * A));

const SIGMA = 5.67e-8;
const wienPeak = (T) => 2.898e-3 / T * 1e9; // nm
// Planck spectrum, relative units, wavelength in nm
const planck = (nm, T) => { const l = nm * 1e-9; return 1 / (l ** 5 * (Math.exp(0.014388 / (l * T)) - 1)); };
const towerGrowth = (dT) => 12e-6 * 300 * dT * 100; // cm, 300 m of iron

export default {
  id: 'heat',
  subject: 'physics',
  title: "Transferencia de calor",
  level: "Intermedio",
  cover: 'heat',
  tagline: "Conducción, convección, radiación, aislamiento, objetos calientes incandescentes y expansión térmica.",
  description: r`¿Por qué el metal se siente más frío que la madera a la misma temperatura? ¿Cómo mantiene un termo el té caliente durante horas? Aprenda las tres formas en que se mueve el calor, calcule cuántas fugas tiene una pared, diseñe el aislamiento como un ingeniero, encuentre las temperaturas de las estrellas a partir de su color y vea por qué los puentes necesitan espacios.`,
  prereq: "Calor y termodinámica",
  chapters: [
    {
      title: "Cómo se mueve el calor",
      summary: "Tres mecanismos.",
      lessons: [
        {
          id: 'three-ways',
          title: "Tres formas en que viaja el calor",
          summary: "Conducción, convección, radiación.",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Tres mecanismos",
              body: r`El calor siempre fluye de lo caliente a lo frío, de tres maneras:
- **Conducción**: las partículas vibrantes empujan a sus vecinas, transmitiendo energía a través de un material. (Una cuchara de metal en sopa caliente).
- **Convección**: un fluido tibio (líquido o gas) se mueve llevando consigo su calor. El líquido tibio es menos denso, por lo que asciende. (Un radiador que calienta una habitación).
- **Radiación**: cada objeto emite luz infrarroja, que puede atravesar el espacio vacío. (La luz del sol calentando tu rostro o el calor de una fogata).`,
            },
            {
              type: 'mcq',
              title: "A través del espacio",
              prompt: r`¿De qué manera llega el calor del Sol a la Tierra?`,
              cols: 3,
              choices: [
                { t: "Radiación", ok: true },
                { t: "Conducción", why: "La conducción necesita materia, pero el espacio entre el Sol y la Tierra está casi vacío." },
                { t: "Convección", why: "La convección necesita un fluido en movimiento. El espacio no tiene ninguno." },
              ],
              explain: r`El espacio es un vacío casi perfecto, por lo que sólo la **radiación** puede cruzarlo. Las ondas electromagnéticas no necesitan medio.`,
            },
            {
              type: 'numeric',
              title: "Calentar una habitación",
              prompt: r`Un radiador, un secador de pelo y el calor del sol en la cara dependen principalmente de un mecanismo. ¿Qué número corresponde al Sol en tu cara: 1 = conducción, 2 = convección, 3 = radiación?`,
              answer: 3,
              wrong: [{ v: 2, why: "No hay aire entre el Sol y la Tierra para transportar calor: llega en forma de luz." }, { v: 1, why: "La conducción necesita contacto." }],
              explain: r`Radiación: la luz del sol atraviesa 150 millones de kilómetros de espacio vacío. Un secador de pelo funciona por convección (soplando aire caliente) y un "radiador", a pesar de su nombre, calienta una habitación principalmente también por convección.`,
            },
            {
              type: 'mcq',
              title: "El matraz de vacío",
              prompt: r`Un termo tiene una doble pared con vacío entre las capas y las superficies interiores son plateadas como un espejo. ¿Qué tipos de transferencia de calor bloquean estas características?`,
              choices: [
                { t: "El vacío bloquea la conducción y la convección; el plateado refleja la radiación", ok: true },
                { t: "El vacío bloquea la radiación.", why: "La radiación atraviesa el vacío fácilmente: así es como nos llega la luz del sol. El plateado se ocupa de la radiación." },
                { t: "El plateado bloquea la conducción.", why: "Una fina capa de metal no detiene la conducción. Refleja la radiación infrarroja hacia el interior." },
              ],
              explain: r`Sin materia en el espacio, no hay nada que conduzca el calor ni fluido que lo convecte. La radiación aún podría cruzar, pero las superficies brillantes reflejan la mayor parte. James Dewar inventó el diseño en 1892 para almacenar gases licuados muy fríos. La misma petaca mantiene las bebidas calientes calientes y las frías frías.`,
            },
            {
              type: 'interactive',
              title: "El doble de brillo",
              body: r`Cada superficie irradia calor a una velocidad proporcional a la **cuarta potencia** de su temperatura absoluta: $P = \sigma T^4$ por metro cuadrado. Una pared a 20 °C irradia unos 420 W/m². Encuentra la temperatura a la que una superficie irradia **el doble** más.`,
              widget: {
                kind: 'graph', xmin: -20, xmax: 150, ymin: 0, ymax: 1600, grid: false, height: 260, axes: { xlabel: "temperatura (°C)", ylabel: "potencia radiada (W/m²)", xticks: 20, yticks: 400, xAt: -20 },
                params: { T: { min: -20, max: 150, step: 0.5, value: 40, label: "temperatura", color: 'coral', format: (v) => `${v.toFixed(1)} °C` } },
                curves: [{ f: (x) => 5.67e-8 * (x + 273.15) ** 4, color: 'violet', width: 3 }, { f: () => 2 * 5.67e-8 * 293.15 ** 4, color: 'teal', dash: true }],
                points: [{ x: (p) => p.T, y: (p) => 5.67e-8 * (p.T + 273.15) ** 4, color: 'coral' }],
                readout: (p) => `${(p.T + 273.15).toFixed(1)} K irradia **${(5.67e-8 * (p.T + 273.15) ** 4).toFixed(0)} W/m²** · ${((p.T + 273.15) ** 4 / 293.15 ** 4).toFixed(2)}× la pared de 20 °C`,
                goal: (p) => Math.abs((p.T + 273.15) ** 4 / 293.15 ** 4 - 2) < 0.02,
                hint: "El doble de potencia necesita la temperatura absoluta multiplicada por la raíz cuarta de 2, aproximadamente 1,19.",
                solution: { T: 75.5 },
              },
              explain: r`$293 \times \sqrt[4]{2} \approx 349$ K, aproximadamente **75 °C**. Gracias a la cuarta potencia, un modesto aumento de la temperatura absoluta duplica la radiación. Trabajar en kelvin: 40 °C no es "el doble de calor" que 20 °C.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Brillando en la habitación",
              prompt: r`Su piel (310 K, aproximadamente 1,8 m²) irradia calor y absorbe radiación de las paredes a 293 K. La pérdida neta es $\sigma A (T_\text{piel}^4 - T_\text{ambiente}^4)$ con $\sigma = 5.67 \times 10^{-8}$ W/m²K4. ¿Aproximadamente de cuántos vatios es eso? (10 W más cercano)`,
              unit: 'W',
              answer: 5.67e-8 * 1.8 * (310 ** 4 - 293 ** 4),
              tol: 6,
              wrong: [{ v: 943, tol: 10, why: r`Ese es el total emitido. Resta lo que absorbes de la habitación a 293 K.` }],
              explain: r`¡Aproximadamente **190 W**, más que tu metabolismo en reposo (aproximadamente 100 W)! La ropa reduce esto drásticamente al colocar una superficie más fresca entre usted y la habitación. Por eso una habitación fría se siente fría incluso sin corrientes de aire.`,
            },
          ],
          recap: [
            "Conducción: a través de materiales, partícula a partícula.",
            "Convección: transportada por fluidos en movimiento. El líquido caliente sube.",
            "Radiación: luz infrarroja, que puede atravesar el vacío.",
          ],
        },
        {
          id: 'conduction',
          title: "Conducción",
          summary: "Buenos y malos conductores.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Ley de fourier",
              body: r`La tasa de flujo de calor a través de una losa es
$$P = \frac{kA\,\Delta T}{d}$$
donde $A$ es el área, $d$ el espesor, $\Delta T$ la diferencia de temperatura y $k$ la **conductividad térmica** del material:

| Materiales | $k$ (W/m·K) |
|---|---|
| Cobre | alrededor de 400 |
| vidrio | alrededor de 1 |
| Ladrillo | alrededor de 0,7 |
| madera | alrededor de 0,15 |
| Aislamiento de fibra de vidrio | aproximadamente 0,04 |
| aire quieto | alrededor de 0,025 |

Los metales conducen bien el calor porque sus electrones libres transportan energía rápidamente.`,
            },
            { /*anim:heat*/
              type: 'explain',
              kicker: "Explora",
              title: "Calor empapándose",
              body: r`Una varilla de metal fría (0 °C) tiene su extremo izquierdo repentinamente a 100 °C y su extremo derecho a 0 °C. Observa la temperatura a lo largo de la varilla y compare el calor que fluye **hacia adentro** en el extremo caliente con el calor que fluye **hacia afuera** en el extremo frío.`,
              widget: {
                kind: 'graph', xmin: -0.05, xmax: 1.05, ymin: -28, ymax: 108, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 0.035, max: 0.6, autoplay: true },
                curves: [{ f: (x, p) => { let T = 100 * (1 - x); for (let n = 1; n <= 60; n++) T -= (200 / (n * Math.PI)) * Math.sin(n * Math.PI * x) * Math.exp(-n * n * Math.PI * Math.PI * p.t); return Math.max(0, T); }, from: 0, to: 1, color: 'coral', width: 3, n: 300 }],
                under: ({ plot, p, s }) => {
                  const els = [];
                  for (let i = 0; i < 40; i++) {
                    const x = (i + 0.5) / 40;
                    let T = 100 * (1 - x);
                    for (let n = 1; n <= 60; n++) T -= (200 / (n * Math.PI)) * Math.sin(n * Math.PI * x) * Math.exp(-n * n * Math.PI * Math.PI * p.t);
                    els.push(s('rect', { x: plot.X(i / 40), y: plot.Y(-8), width: plot.X(1 / 40) - plot.X(0) + 0.5, height: plot.Y(-22) - plot.Y(-8), class: 'fl-coral', opacity: (0.08 + 0.9 * Math.max(0, T) / 100).toFixed(2) }));
                  }
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(1), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(1), y1: plot.Y(100), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '5 5' }));
                  return els;
                },
                readout: (p) => {
                  // heat flow ∝ −dT/dx at each end (in units where the final steady flow is 100)
                  let inn = 100, out = 100;
                  for (let n = 1; n <= 400; n++) { const e = Math.exp(-n * n * Math.PI * Math.PI * Math.max(p.t, 1e-4)); inn += 200 * e; out += 200 * (n % 2 ? -1 : 1) * e; }
                  return `calor que entra en el extremo caliente: ${fix(inn, 0)} · sale en el extremo frío: ${fix(Math.max(0, out), 0)} (en unidades del flujo constante final)`;
                },
              },
              after: r`Al principio, el calor se vierte en el extremo caliente pero no sale nada del extremo frío: se almacena, calentando la varilla. La diferencia se reduce a medida que el perfil se completa y, finalmente, la temperatura cae en una **línea recta** (discontinua) de 100 °C a 0 °C. Luego, el calor entra y sale a la misma velocidad constante, tal como lo describe la ley de Fourier $P = \frac{kA\,\Delta T}{d}$. Los objetos más gruesos o menos conductores tardan más en alcanzar ese estado estable, razón por la cual una pared gruesa permanece fría durante horas en un día caluroso.`,
            },
            {
              type: 'mcq',
              title: "Frio al tacto",
              prompt: r`En una mañana fresca, un banco de metal y un banco de madera están ambos a 10 °C. ¿Por qué el metal se siente mucho más frío?`,
              choices: [
                { t: "El metal aleja el calor de la piel mucho más rápido", ok: true },
                { t: "En realidad, el metal está más frío.", why: "Ambos han estado afuera toda la noche: están a la misma temperatura." },
                { t: "El metal contiene más “frío”", why: "No existe el flujo \"frío\". El calor sale de tu mano caliente y penetra más rápidamente en el metal." },
              ],
              explain: r`Tu piel siente qué tan rápido **pierde calor**, no la temperatura del objeto. La alta conductividad del metal aleja el calor de la mano, por lo que se siente frío. La madera apenas conduce, por lo que la superficie se calienta rápidamente hasta casi la temperatura de la piel y se siente suave.`,
            },
            {
              type: 'numeric',
              title: "Una ventana de un solo acristalamiento",
              prompt: r`Los constructores clasifican las ventanas según su valor U: pérdida de calor por metro cuadrado por grado de diferencia de temperatura. Una ventana de un solo acristalamiento tiene $U = 5.8$ W/(m²·K). ¿Cuánto calor pierde una ventana de 1,5 m² cuando hace 20 °C más en el interior? (Vatios enteros más cercanos).`,
              unit: 'W',
              answer: Math.round(5.8 * 1.5 * 20),
              tol: 1,
              wrong: [{ v: 116, why: "Multiplica también por el área: U × A × ΔT." }],
              explain: r`$5.8 \times 1.5 \times 20 = 174$ W, casi el valor de un calentador pequeño, a través de una ventana. El triple acristalamiento moderno tiene $U \approx 0.8$, lo que lo reduce a aproximadamente 24 W.`,
            },
            {
              type: 'numeric',
              title: "Una pared con goteras",
              prompt: r`Una pared de ladrillos de 10 m² tiene 0,2 m de espesor ($k = 0.7$ W/m·K). En el interior hace 20 °C más que en el exterior. ¿Cuánto calor fluye a través de él?`,
              unit: 'W',
              answer: (0.7 * 10 * 20) / 0.2,
              tol: 2,
              wrong: [{ v: 28, why: r`Dividir por el grosor, no multiplicar: $\frac{0.7 \times 10 \times 20}{0.2}$.` }, { v: 7, why: r`Incluya la diferencia de temperatura: $\Delta T = 20$ K.` }],
              explain: r`$P = \dfrac{0.7 \times 10 \times 20}{0.2} = 700$ W, aproximadamente lo mismo que encender siete bombillas viejas de 100 W, todo el día y toda la noche. El aislamiento puede reducir esto drásticamente.`,
            },
            {
              type: 'interactive',
              title: "Aislar un loft",
              body: r`Un loft de 50 m² separa una casa a 20 °C del espacio del techo a 0 °C. El calor fluye a través del aislamiento en $P = \frac{kA\,\Delta T}{d}$, con $k = 0.04$ W/(m·K) para lana mineral. Encuentra el espesor que reduce la pérdida a **200 W**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 0, ymax: 2000, grid: false, height: 270, axes: { xlabel: "espesor del aislamiento (cm)", ylabel: "pérdida de calor (W)", xticks: 5, yticks: 500 },
                params: { d: { min: 1, max: 30, step: 0.5, value: 3, label: "espesor", color: 'coral', format: (v) => `${v.toFixed(1)} cm` } },
                curves: [{ f: (x) => (0.04 * 50 * 20) / (x / 100), color: 'violet', width: 3, from: 2 }, { f: () => 200, color: 'teal', dash: true }],
                points: [{ x: (p) => p.d, y: (p) => Math.min(2000, (0.04 * 50 * 20) / (p.d / 100)), color: 'coral' }],
                readout: (p) => `Pérdida de calor **${((0.04 * 50 * 20) / (p.d / 100)).toFixed(0)} W** · alrededor de ${((0.04 * 50 * 20) / (p.d / 100) * 24 / 1000).toFixed(1)} kWh al día`,
                goal: (p) => p.d === 20,
                hint: "d = kAΔT / P = 0,04 × 50 × 20 / 200 metros.",
                solution: { d: 20 },
              },
              explain: r`$d = \frac{0.04 \times 50 \times 20}{200} = 0.2$ m: **20 cm**, cerca de la profundidad recomendada para lofts. La curva muestra rendimientos decrecientes: los primeros 5 cm reducen la pérdida de 4.000 W a 800 W, pero pasar de 20 cm a 30 cm ahorra sólo unos 70 W más.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cobre versus acero",
              prompt: r`La conductividad térmica del cobre es de unos 400 W/(m·K); el acero inoxidable es aproximadamente 16. ¿Cuántas veces más rápido fluye el calor a través de una barra de cobre que de una de acero del mismo tamaño y diferencia de temperatura?`,
              unit: '×',
              answer: 400 / 16,
              tol: 0.1,
              explain: r`$\frac{400}{16} = 25$ veces. Por eso las buenas cacerolas tienen una base de cobre o aluminio (para distribuir el calor de manera uniforme) pero mangos de acero inoxidable (que se mantienen fríos).`,
            },
          ],
          recap: [
            r`Ley de Fourier: $P = kA\Delta T / d$.`,
            "Los metales conducen bien el calor. El aire, la espuma y la madera conducen mal.",
            "El tacto detecta la tasa de pérdida de calor, no la temperatura en sí.",
          ],
        },
        {
          id: 'insulation',
          title: "Aislamiento",
          summary: "Capas en serie",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Resistencia térmica",
              body: r`Cada capa de una pared tiene una **resistencia térmica** $R = \dfrac{d}{kA}$ (en K/W). El flujo de calor es como la corriente a través de resistencias en serie: las resistencias simplemente se **suman** y
$$P = \frac{\Delta T}{R_1 + R_2 + \dots}$$
Los materiales aislantes atrapan el aire en pequeñas bolsas: fibras, burbujas de espuma o plumas esponjosas. El aire tranquilo es un conductor muy pobre, por lo que tienen un alto $R$ por centímetro.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Aislar la pared",
              prompt: r`Una pared de 10 m² de ladrillo de 10 cm pierde calor con una diferencia de 20 °C. Añade aislamiento de fibra de vidrio ($k = 0.04$) hasta que la pérdida de calor sea **100 W o menos**. Utilice la capa más fina que funcione.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.2, ymin: 0, ymax: 1500, grid: 0.02, gridY: 250, height: 300, padL: 58, axes: { xlabel: "espesor de aislamiento (m)", ylabel: "pérdida de calor (W)" },
                params: { d: { min: 0, max: 0.2, step: 0.01, value: 0, label: "aislamiento", color: 'amber', format: (v) => `${Math.round(v * 100)} cm` } },
                curves: [{ f: (d) => loss(d), color: 'coral' }, { f: () => 100, color: 'teal', dash: true }],
                points: [{ x: (p) => p.d, y: (p) => loss(p.d), color: 'coral' }],
                readout: (p) => r`ladrillo $R = ${f3(Rbrick)}$ K/W, aislamiento $R = ${f3(p.d / (0.04 * A))}$ K/W $\;\Rightarrow\;$ pérdida de calor $= ${f0(loss(p.d))}$ W`,
                goal: (p) => loss(p.d) <= 100 && loss(p.d - 0.01) > 100,
                hint: r`Necesitas una resistencia total de $20 / 100 = 0.2$ K/W.`,
                solution: { d: 0.08 },
              },
              explain: r`Necesitas $R_{\text{total}} \geq 0.2$ K/W. El ladrillo da sólo $0.014$, por lo que el aislamiento debe proporcionar aproximadamente $0.186$: $d = 0.186 \times 0.04 \times 10 \approx 0.074$ m. Así que **8 cm** de fibra de vidrio reducen la pérdida de 1400 W a menos de 100 W. Los primeros centímetros marcan la mayor diferencia.`,
            },
            {
              type: 'mcq',
              title: "Bolsas de aire",
              prompt: r`La lana, las plumas, la espuma y la fibra de vidrio son excelentes aislantes. ¿Qué tienen en común?`,
              choices: [
                { t: "Atrapan mucho aire estancado en pequeñas bolsas, y el aire estancado es un muy mal conductor.", ok: true },
                { t: "Todos están hechos del mismo material.", why: "Materiales muy diferentes, un truco común: aire atrapado." },
                { t: "Reflejan el calor", why: "Las láminas brillantes reflejan la radiación, pero los materiales esponjosos atrapan el aire." },
              ],
              explain: r`El aire conduce el calor unas 20 veces peor que el ladrillo, pero sólo si no puede moverse: el aire en movimiento transporta el calor por convección. Pequeños bolsillos detienen la convección. Por eso un jersey de lana mojado (con los bolsillos llenos de agua) pierde gran parte de su calor.`,
            },
            {
              type: 'mcq',
              title: "Doble acristalamiento",
              prompt: r`¿Por qué una ventana de doble acristalamiento (dos cristales con una fina brecha de aire o argón) pierde mucho menos calor que una ventana única?`,
              choices: [
                { t: "La capa de gas atrapada es un mal conductor y añade una gran resistencia térmica.", ok: true },
                { t: "Dos paneles de vidrio tienen el doble de espesor", why: "El vidrio es un buen conductor. Duplicarlo ayudaría sólo un poco. La brecha de gas hace el verdadero trabajo." },
                { t: "La brecha refleja el calor.", why: "El gas común no refleja los infrarrojos. Aísla porque conduce muy mal." },
              ],
              explain: r`El gas conduce el calor unas 40 veces peor que el vidrio. El espacio se mantiene delgado (alrededor de 1 a 2 cm) para que el gas no pueda generar fuertes corrientes de convección. Muchas ventanas también añaden una fina capa que refleja los infrarrojos, lo que también reduce las pérdidas de radiación.`,
            },
            {
              type: 'numeric',
              title: "Calor a través de una pared",
              prompt: r`Una pared de 10 m² de superficie tiene un valor U de 0,3 W/(m²·K). ¿Cuánto calor pierde cuando hace 20 °C más por dentro que por fuera, en vatios?`,
              unit: 'W',
              answer: 60,
              explain: r`$0.3 \times 10 \times 20 = 60$ W. Los valores U suman el efecto de todas las capas; Las regulaciones modernas exigen valores bajos (alrededor de 0,2-0,3) para paredes nuevas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Las capas se suman",
              prompt: r`Se suman resistencias térmicas en capas. Una pared tiene una capa de ladrillo con $R = 0.5$ m²K/W y aislamiento con $R = 2.0$. Su valor U es $U = 1/R_\text{total}$. ¿Qué es $U$, en W/(m²·K)?`,
              unit: 'W/(m²K)',
              answer: 1 / 2.5,
              tol: 0.005,
              wrong: [{ v: 2.5, why: r`Esa es la resistencia total. El valor U es su recíproco.` }],
              explain: r`$R_\text{total} = 2.5$, entonces $U = 0.4$ W/(m²·K): cada metro cuadrado pierde 0,4 W por cada grado de diferencia de temperatura. Agregar aislamiento redujo cinco veces la pérdida de calor en comparación con el ladrillo desnudo ($U = 2$).`,
            },
          ],
          recap: [
            r`Resistencia térmica $R = d/(kA)$. Se suman capas en serie.`,
            "Los aisladores atrapan aire o gas, lo que conduce muy mal.",
            "La primera capa de aislamiento ofrece el mayor beneficio.",
          ],
        },
        {
          id: 'convection-radiation',
          title: "Convección y radiación",
          summary: "Brisas, escarcha y color",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Aire en movimiento y brillo invisible.",
              body: r`**Convección.** El aire caliente o el agua se expande, por lo que es menos denso que su entorno y asciende; El líquido más frío se hunde para ocupar su lugar. El resultado es una corriente circulante que transporta calor.

**Radiación.** Todos los objetos brillan, principalmente en infrarrojos que no se pueden ver, y cuanto más caliente está, más emite. Cada metro cuadrado de una superficie a una temperatura $T$ (en kelvin) irradia aproximadamente $\sigma T^4$ vatios, siendo $\sigma = 5.67 \times 10^{-8}$ W/(m²K⁴). También absorbe radiación de su entorno, por lo que su pérdida **neta** es
$$P = \sigma\left(T^4 - T_{\text{entorno}}^4\right)$$

Las superficies difieren: las superficies oscuras y mate absorben y emiten bien, mientras que las blancas o brillantes reflejan la mayor parte de la luz que incide sobre ellas.

El **color** del brillo también depende de la temperatura. Tiene su punto máximo en la longitud de onda
$$\lambda_{\max} = \frac{2898\ \mu\text{m·K}}{T}$$
(**Ley de Wien**): los objetos más calientes alcanzan su punto máximo en longitudes de onda más cortas.`,
            },
            {
              type: 'mcq',
              title: "Brisas marinas",
              prompt: r`En un día soleado en la playa, la tierra se calienta más rápido que el mar. ¿Hacia dónde sopla la brisa durante la tarde?`,
              choices: [
                { t: "Del mar hacia la tierra", ok: true },
                { t: "De la tierra hacia el mar", why: "Esa es la brisa terrestre nocturna, cuando la tierra se enfría más rápido que el mar." },
                { t: "no hay brisa", why: "La diferencia de temperatura impulsa una corriente de convección." },
              ],
              hint: "El aire caliente es menos denso, por lo que asciende. El aire sobre la tierra caliente se eleva por la tarde. ¿Qué tiene que fluir cerca del suelo para ocupar su lugar?",
              explain: r`El aire sobre la tierra caliente se calienta y asciende, y el aire más frío del mar fluye para reemplazarlo: una **brisa marina**. Por la noche la tierra se enfría más rápido y la circulación se invierte. Es una celda de convección en la escala de kilómetros.`,
            },
            {
              type: 'mcq',
              title: "Escarcha en noches claras",
              prompt: r`¿Por qué se forma escarcha más fácilmente en noches despejadas que en noches nubladas, incluso a la misma temperatura del aire?`,
              choices: [
                { t: "Las superficies irradian calor directamente al cielo frío; las nubes irradiarían algo de vuelta", ok: true },
                { t: "Las nubes producen calor", why: "Las nubes no generan calor, pero absorben y reemiten infrarrojos." },
                { t: "El aire frío se hunde desde el espacio", why: "El efecto es radiativo: las superficies pierden calor por radiación hacia un cielo despejado y frío." },
              ],
              hint: "Todo irradia infrarrojos, incluidas las nubes y el cielo. Las superficies pierden calor hacia arriba durante toda la noche y lo recuperan desde arriba. ¿Qué hace que caiga más: un cielo frío y despejado o un manto de nubes?",
              explain: r`El techo de un coche o una brizna de hierba irradian infrarrojos hacia arriba durante toda la noche. Bajo un cielo despejado, muy poco regresa de la fría atmósfera superior, por lo que las superficies pueden enfriarse por debajo de la temperatura del aire y se forma escarcha. Las nubes actúan como una manta y envían rayos infrarrojos hacia abajo.`,
            },
            {
              type: 'numeric',
              title: "Perdiendo calor hacia el cielo",
              prompt: r`En una noche despejada, el techo de un coche a 280 K irradia hacia arriba, mientras que el cielo despejado devuelve sólo la misma cantidad que lo haría una superficie a unos 250 K. Usando $P = \sigma (T^4 - T_{\text{cielo}}^4)$ con $\sigma = 5.67 \times 10^{-8}$ W/(m²K⁴), ¿cuál es la pérdida neta por metro cuadrado? (10 W más cercano)`,
              unit: 'W/m²',
              answer: SIGMA * (280 ** 4 - 250 ** 4),
              tol: 6,
              wrong: [{ v: SIGMA * 280 ** 4, tol: 6, why: "Eso ignora la radiación que regresa del cielo. Utilice T⁴ − T_sky⁴." }],
              explain: r`$5.67 \times 10^{-8} \times (280^4 - 250^4) \approx 130$ W/m², suficiente para enfriar el techo por debajo de la temperatura del aire, de modo que primero se forme escarcha. Una capa de nubes cercana a los 275 K reduciría la pérdida a unos 25 W/m², razón por la cual las noches nubladas permanecen libres de heladas.`,
            },
            {
              type: 'mcq',
              title: "Pintar una casa",
              prompt: r`En un clima cálido y soleado, ¿qué color de techo mantiene la casa más fresca?`,
              cols: 2,
              choices: [
                { t: "blanco", ok: true },
                { t: "negro", why: "El negro absorbe la mayor parte de la luz solar que incide sobre él, calentando el techo." },
              ],
              explain: r`El blanco refleja la mayor parte de la luz solar visible, por lo que se absorbe menos. Por eso los edificios en el Mediterráneo suelen estar encalados. Los investigadores incluso han creado pinturas "súper blancas" que reflejan aproximadamente el 98% de la luz solar e irradian calor a través del cielo despejado, enfriando las superficies por debajo de la temperatura del aire incluso bajo el sol directo.`,
            },
            {
              type: 'interactive',
              title: "El color de las cosas calientes.",
              body: r`El brillo de un objeto caliente alcanza su punto máximo en una longitud de onda $\lambda_{\max} = \frac{2898\ \mu\text{m·K}}{T}$ (ley de Wien). Encuentra la temperatura de la superficie que sitúa el pico en **0,30 µm**, en el ultravioleta, un poco más allá del violeta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3, ymin: 0, ymax: 1.15, grid: false, height: 260, axes: { xlabel: "longitud de onda (μm)", ylabel: "brillo (escalado al máximo)", xticks: 0.5, yticks: 0.25 },
                params: { T: { min: 2500, max: 12000, step: 10, value: 3000, label: "temperatura", color: 'coral', format: (v) => `${v} K` } },
                curves: [{ f: (x, p) => { const B = (l) => 1 / (l ** 5 * (Math.exp(14388 / (l * p.T)) - 1)); return B(x) / B(2897.8 / p.T); }, color: 'violet', width: 3, from: 0.05 }],
                under: ({ plot, s }) => [s('rect', { x: plot.X(0.38), y: plot.Y(1.15), width: plot.X(0.75) - plot.X(0.38), height: plot.Y(0) - plot.Y(1.15), class: 'fl-amber-soft', opacity: 0.6 })],
                extra: ({ plot, s }) => [s('text', { x: plot.X(0.565), y: plot.Y(0) - 8, 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: 'visible' })],
                readout: (p) => `pico en **${(2897.8 / p.T).toFixed(3)} µm** ${2897.8 / p.T < 0.38 ? "(ultravioleta)" : 2897.8 / p.T > 0.75 ? "(infrarrojos)" : '(visible)'}`,
                goal: (p) => Math.abs(2897.8 / p.T - 0.3) < 0.003,
                hint: "T = 2898/0,30 grados Kelvin.",
                solution: { T: 9660 },
              },
              explain: r`Aproximadamente **9.700 K**, como la brillante estrella Vega. Su pico es ultravioleta invisible, pero su espectro todavía emite mucha luz azul, por lo que parece azul-blanco. Los objetos más fríos alcanzan su punto máximo en longitudes de onda más largas: el Sol (5.800 K) en el verde, una bombilla de filamento (3.000 K) en el infrarrojo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un aro de estufa incandescente",
              prompt: r`La ley de Wien da la longitud de onda máxima de emisión de un cuerpo como $\lambda = \frac{2898\ \mu\text{m·K}}{T}$. El aro de una estufa eléctrica brilla de color rojo opaco a aproximadamente 900 K. ¿Dónde alcanza su punto máximo de brillo? (1 decimal, en micrómetros.)`,
              unit: 'µm',
              answer: 2898 / 900,
              tol: 0.06,
              explain: r`$\frac{2898}{900} \approx 3.2\ \mu$m, en el infrarrojo. Sólo la tenue cola de longitud de onda corta de su espectro alcanza el rojo visible; Casi todo el calor que sientes es invisible.`,
            },
          ],
          recap: [
            "La convección impulsa la brisa marina, el clima y las corrientes oceánicas.",
            "Las superficies irradian calor al cielo. Las nubes devuelven algo.",
            "Los colores claros reflejan la luz del sol y se mantienen más frescos.",
          ],
        },
      ],
    },
    {
      title: "Los efectos de la temperatura",
      summary: "Resplandeciente y cada vez más largo.",
      lessons: [
        {
          id: 'glow',
          title: "Por qué brillan los cuerpos calientes",
          summary: "Los colores de las cosas calientes.",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Radiación de cuerpo negro",
              body: r`Todo desprende radiación electromagnética según su temperatura. Un emisor perfecto (un "cuerpo negro") irradia una potencia total por metro cuadrado de $\sigma T^4$ (la **ley de Stefan-Boltzmann**), con un espectro que alcanza su máximo en una longitud de onda
$$\lambda_{\text{máximo}} = \frac{2.9 \times 10^{-3}\ \text{m·K}}{T}$$
(**Ley de Wien**). Los objetos más calientes brillan con más intensidad y color más azul: la hornilla de una estufa brilla de un rojo apagado, el filamento de una lámpara de un color blanco amarillento.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Coincidir con el sol",
              prompt: r`La luz del sol alcanza su punto máximo alrededor de **500 nm**, en color azul verdoso. Encuentra la temperatura cuyo espectro de cuerpo negro alcanza su punto máximo allí.`,
              widget: {
                kind: 'graph', xmin: 100, xmax: 2000, ymin: 0, ymax: 1.1, grid: 200, gridY: 0.25, height: 260, axes: { xlabel: "longitud de onda (nm)", ylabel: "brillo (escalado)", yfmt: () => '', xAt: 100 },
                params: { T: { min: 2000, max: 9000, step: 10, value: 3500, label: "temperatura", color: 'coral', format: (v) => `${v} K` } },
                curves: [{ f: (x, p) => planck(x, p.T) / planck(wienPeak(p.T), p.T), color: 'coral', width: 3 }],
                under: ({ plot, s }) => [s('rect', { x: plot.X(400), y: plot.Y(1.1), width: plot.X(700) - plot.X(400), height: plot.Y(0) - plot.Y(1.1), class: 'fl-amber-soft', opacity: 0.6 })],
                extra: ({ plot, s }) => [s('text', { x: plot.X(550), y: plot.Y(0) - 8, 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: 'visible' })],
                readout: (p) => r`${p.T} K: pico en $\frac{2.898 \times 10^{-3}}{${p.T}} = ${wienPeak(p.T).toFixed(0)}$ nm`,
                goal: (p) => Math.abs(wienPeak(p.T) - 500) < 2,
                hint: r`$T = \frac{2.898 \times 10^{-3}}{500 \times 10^{-9}}$.`,
                solution: { T: 5800 },
              },
              explain: r`Aproximadamente **5.800 K**, la temperatura de la superficie del Sol. Los astrónomos calculan las temperaturas de las estrellas de esta manera: las estrellas rojas como Betelgeuse tienen aproximadamente 3.500 K, las estrellas azul-blancas como Rigel, más de 10.000 K. Una bombilla incandescente de 2.700 K alcanza su máximo en el infrarrojo, razón por la cual desperdicia la mayor parte de su energía en forma de calor.`,
            },
            {
              type: 'numeric',
              title: "Tu brillo infrarrojo",
              prompt: r`¿A qué longitud de onda irradia tu piel (alrededor de 306 K) con más fuerza? Dáselo en micrómetros. (1 decimal).`,
              unit: 'µm',
              answer: 2.898e-3 / 306 * 1e6,
              tol: 0.05,
              wrong: [{ v: 2.898e-3 / 306 * 1e9, relTol: 0.01, why: "Eso está en nanómetros; convertir a micrómetros." }],
              explain: r`$\frac{2.898 \times 10^{-3}}{306} \approx 9.5\ \mu$m, en lo profundo del infrarrojo. Las cámaras térmicas están sintonizadas entre 8 y 14 µm, por lo que ven a las personas brillando en la oscuridad.`,
            },
            {
              type: 'numeric',
              title: "El doble de caliente",
              prompt: r`Si la temperatura absoluta de un objeto se duplica, ¿en qué factor aumenta su potencia radiada total?`,
              unit: '×',
              answer: 16,
              wrong: [{ v: 2, why: r`La energía va como $T^4$.` }, { v: 4, why: r`Es el cuarto poder: $2^4$.` }],
              explain: r`$2^4 = 16$. Esta fuerte dependencia es la razón por la que el filamento de una bombilla, a 2.700 K, eclipsa el fuego de una estufa a 900 K en unas 80 veces por centímetro cuadrado.`,
            },
            {
              type: 'numeric',
              title: "El pico de un filamento",
              prompt: r`Un filamento de tungsteno funciona a unos 3000 K. ¿Dónde alcanza su punto máximo de brillo, según la ley de Wien $\lambda_{\max} = \frac{2898\ \mu\text{m·K}}{T}$? (2 decimales, en µm.)`,
              unit: 'µm',
              answer: 2898 / 3000,
              tol: 0.01,
              explain: r`Aproximadamente 0,97 µm, en el infrarrojo. La mayor parte de la producción de una bombilla de filamento es calor invisible, razón por la cual los LED, que sólo emiten luz visible, utilizan una fracción de la energía.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Al rojo vivo, al rojo vivo.",
              prompt: r`Al calentar un atizador, éste brilla de color rojo opaco a unos 800 °C, luego anaranjado y finalmente de color blanco amarillento a 1.300 °C. ¿Por qué nunca se ve verde?`,
              choices: [
                { t: "Cuando el pico está en verde, el espectro aún se extiende a todos los colores visibles, que juntos parecen blancos.", ok: true },
                { t: "Los metales no pueden emitir luz verde", why: "Emiten un amplio espectro que incluye el verde; la mezcla nunca se ve verde." },
                { t: "Tendría que hacer más frío", why: "Los objetos más fríos alcanzan su punto máximo en el rojo y el infrarrojo." },
              ],
              explain: r`El espectro de un cuerpo negro es amplio. Alcanzar un máximo de 500 nm (como el Sol) también significa mucho rojo y azul, por lo que parece blanco. No hay estrellas verdes por la misma razón.`,
            },
          ],
          recap: [
            r`Stefan-Boltzmann: potencia $\propto T^4$; Viena: $\lambda_{\text{máximo}} = 2.9 \times 10^{-3}/T$.`,
            "La superficie del Sol a 5.800 K alcanza su punto máximo en luz visible; la gente alcanza un máximo cerca de 10 µm.",
            "Los objetos calientes pasan del rojo al blanco a medida que se calientan.",
          ],
        },
        {
          id: 'expansion',
          title: "Expansión térmica",
          summary: "¿Por qué los puentes tienen huecos?",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Creciendo con calor",
              body: r`El calor hace que los átomos se muevan más y se separen un poco más, por lo que la mayoría de los materiales se **expanden** cuando se calientan. Una barra de longitud $L$ crece
$$\Delta L = \alpha L\,\Delta T$$
donde $\alpha$ es el coeficiente de expansión lineal: aproximadamente $12 \times 10^{-6}$ por kelvin para acero y hierro, $23 \times 10^{-6}$ para aluminio y casi cero para algunos vidrios especiales.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Una torre en crecimiento",
              prompt: r`La Torre Eiffel tiene unos 300 m de hierro ($\alpha = 12 \times 10^{-6}$ por K). Calcula el aumento de temperatura que lo hace **15 cm** más alto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 25, grid: 10, gridY: 5, height: 250, axes: { xlabel: "aumento de temperatura (K)", ylabel: "ganancia de altura (cm)" },
                params: { dT: { min: 1, max: 60, step: 0.5, value: 20, slider: false } },
                curves: [{ f: (x) => towerGrowth(x), color: 'coral', width: 3 }, { f: () => 15, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.dT, y: (p) => towerGrowth(p.dT), drag: { x: 'dT' }, color: 'violet' }],
                readout: (p) => r`$\Delta T = ${fix(p.dT, 1)}$ K: $\Delta L = 12 \times 10^{-6} \times 300 \times ${fix(p.dT, 1)} = ${towerGrowth(p.dT).toFixed(1)}$ cm`,
                goal: (p) => Math.abs(towerGrowth(p.dT) - 15) < 0.2,
                hint: r`$\Delta T = \frac{0.15}{12 \times 10^{-6} \times 300}$.`,
                solution: { dT: 41.5 },
              },
              explain: r`$\Delta T \approx 42$ K. Entre una fría noche de invierno y un caluroso día de verano (con el hierro iluminado por el sol calentándose mucho más que el aire), la torre realmente cambia de altura unos 15 cm. En los días soleados también se inclina ligeramente hacia el sol, ya que su lado iluminado se expande más.`,
            },
            {
              type: 'numeric',
              title: "Espacios ferroviarios",
              prompt: r`Se coloca un carril de acero de 25 m ($\alpha = 12 \times 10^{-6}$ por K) cuando la temperatura es de 10 °C. ¿Cuánto dura a 40 °C, en milímetros?`,
              unit: 'mm',
              answer: 12e-6 * 25 * 30 * 1000,
              tol: 0.05,
              wrong: [{ v: 12e-6 * 25 * 30, tol: 0.0001, why: "Eso está en metros; convertir a milímetros." }],
              explain: r`$12 \times 10^{-6} \times 25 \times 30 = 0.009$ m $= 9$ mm. Los viejos ferrocarriles dejaban espacios entre los rieles (el sonido de clic-clac). El moderno riel soldado continuo se estira cuando se coloca, por lo que no se dobla con las olas de calor.`,
            },
            {
              type: 'mcq',
              title: "Tiras bimetálicas",
              prompt: r`Una tira de latón unida a una tira de acero se dobla cuando se calienta. ¿Por qué?`,
              choices: [
                { t: "El latón se expande más que el acero, por lo que la tira se curva con el latón en el exterior de la curva.", ok: true },
                { t: "Los metales se derriten ligeramente.", why: "No es necesario derretirlo: la expansión desigual dobla la tira." },
                { t: "El calor vuelve magnéticos los metales.", why: "La flexión se debe únicamente a diferentes tasas de expansión." },
              ],
              explain: r`El latón más largo termina en el exterior de una curva. Los termostatos antiguos usaban tiras bimetálicas enrolladas para abrir y cerrar un interruptor, y las teteras todavía usan discos bimetálicos que se rompen cuando se calientan.`,
            },
            {
              type: 'numeric',
              title: "Un puente en crecimiento",
              prompt: r`El acero se expande aproximadamente $12 \times 10^{-6}$ de su longitud por kelvin. ¿Cuánto mide, en centímetros, un puente de acero de 500 m en un día 40 °C más cálido?`,
              unit: 'cm',
              answer: 500 * 12e-6 * 40 * 100,
              tol: 0.1,
              explain: r`$500 \times 12 \times 10^{-6} \times 40 = 0.24$ m $= 24$ cm. Los puentes se asientan sobre rodillos y tienen juntas de expansión, los espacios dentados sobre los que se pasa, para poder hacer frente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El agua es rara",
              prompt: r`El agua se contrae a medida que se enfría, pero sólo hasta los 4 °C; por debajo se expande y el hielo es menos denso que el agua. ¿Qué significa esto para los lagos en invierno?`,
              choices: [
                { t: "El agua más densa a 4 °C se hunde hasta el fondo mientras que se forma hielo en la parte superior, por lo que los lagos se congelan de arriba hacia abajo y los peces sobreviven debajo.", ok: true },
                { t: "Los lagos se congelan de abajo hacia arriba", why: "El hielo flota y el agua más fría permanece en la superficie." },
                { t: "Los lagos nunca se congelan", why: "La superficie se congela, pero el hielo aísla el agua de debajo." },
              ],
              explain: r`Si el hielo se hundiera, los lagos y mares podrían congelarse desde el fondo, con consecuencias dramáticas para la vida. La densidad máxima del agua a 4 °C proviene de los enlaces de hidrógeno que forman una estructura abierta similar al hielo cuando se acerca a la congelación.`,
            },
          ],
          recap: [
            r`Expansión lineal: $\Delta L = \alpha L \Delta T$.`,
            "Las estructuras necesitan espacios o pretensado para hacer frente a la expansión.",
            "El agua es inusual: es más densa a 4 °C y el hielo flota.",
          ],
        },
        {
          id: 'cooling',
          title: "Enfriar una taza de café",
          summary: "Ley de enfriamiento de Newton",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Cuanto mayor sea la brecha, más rápido",
              body: r`Una bebida caliente pierde calor más rápidamente cuanto más caliente esté en comparación con la habitación. Newton propuso que la velocidad de enfriamiento es proporcional a la diferencia de temperatura. Eso hace que la diferencia se reduzca exponencialmente:
$$T(t) = T_{\text{ambiente}} + (T_0 - T_{\text{ambiente}})\,e^{-kt},$$
donde $k$ depende del vaso (su tamaño, material, si tiene tapa…).`,
            },
            {
              type: 'numeric',
              title: "Diez minutos después",
              prompt: r`El café comienza a 90 °C en una habitación a 20 °C, con $k = 0.05$ por minuto. ¿Cuál es su temperatura después de 10 minutos? (1 decimal).`,
              unit: '°C',
              answer: 20 + 70 * Math.exp(-0.5),
              tol: 0.1,
              explain: r`$20 + 70e^{-0.5} = 20 + 70 \times 0.607 \approx 62.5$ °C. La brecha de 70 grados se redujo a unos 42,5 grados.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Listo para beber",
              prompt: r`El café es cómodo de beber a unos **60 °C**. Averigua cuándo llega esta copa.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 15, ymax: 95, grid: false, height: 260, axes: { xlabel: "minutos", ylabel: "temperatura (°C)", xticks: 10, yticks: 10, yAt: 15 },
                params: { t: { min: 0, max: 60, step: 0.05, value: 5, label: "tiempo", color: 'coral', format: (v) => `${v.toFixed(2)} min` } },
                curves: [{ f: (x) => 20 + 70 * Math.exp(-0.05 * x), color: 'violet', width: 3 }, { f: () => 60, color: 'teal', dash: true }, { f: () => 20, color: 'muted', dash: true }],
                points: [{ x: (p) => p.t, y: (p) => 20 + 70 * Math.exp(-0.05 * p.t), color: 'coral' }],
                readout: (p) => `café a **${(20 + 70 * Math.exp(-0.05 * p.t)).toFixed(1)} °C** · enfriamiento a ${(0.05 * 70 * Math.exp(-0.05 * p.t)).toFixed(2)} °C por minuto`,
                goal: (p) => Math.abs(20 + 70 * Math.exp(-0.05 * p.t) - 60) < 0.1,
                hint: r`Resuelva $70e^{-0.05t} = 40$, entonces $t = 20\ln\frac{70}{40}$.`,
                solution: { t: 11.19 },
              },
              explain: r`$t = 20 \ln 1.75 \approx 11.2$ minutos. Observa cómo la velocidad de enfriamiento cae a medida que el café se acerca a la temperatura ambiente: 3,5 °C por minuto al principio, 2 °C por minuto a 60 °C.`,
            },
            {
              type: 'mcq',
              title: "¿Leche ahora o más tarde?",
              prompt: r`Quieres que tu café esté lo más frío posible en 10 minutos y agregarás un poco de leche fría. ¿Deberías añadirlo inmediatamente o justo antes de beberlo?`,
              choices: [
                { t: "Justo antes de beber: mientras tanto, el café más caliente pierde calor más rápido", ok: true },
                { t: "Enseguida: la leche empieza a enfriarse antes", why: "Agregar leche temprano reduce la diferencia de temperatura con la habitación, por lo que el café se enfría más lentamente." },
                { t: "No hace ninguna diferencia", why: "Lo hace, porque la velocidad de enfriamiento depende de la diferencia de temperatura." },
              ],
              explain: r`Mantener el café caliente mientras espera significa que desprende calor más rápido (mayor diferencia con la habitación). Agregar la leche al final da la misma gota que habría dado al principio. (Si quieres que se mantenga **caliente**, agrega la leche primero).`,
            },
            {
              type: 'numeric',
              title: "Revisa la leche",
              prompt: r`Mezclando 4 partes de café con 1 parte de leche a 5 °C se obtiene la temperatura media (ponderada 4:1). Si el café esperó primero 10 minutos (llegando a 62,46 °C), ¿cuál es la temperatura después de agregar la leche? (1 decimal).`,
              unit: '°C',
              answer: (4 * (20 + 70 * Math.exp(-0.5)) + 5) / 5,
              tol: 0.1,
              explain: r`$\frac{4 \times 62.46 + 5}{5} \approx 51.0$ °C. Al agregar primero la leche (para obtener 73 °C) y luego esperar 10 minutos, se obtiene $20 + 53e^{-0.5} \approx 52.1$ °C: aproximadamente un grado más caliente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Reducir la brecha a la mitad",
              prompt: r`El té se enfría de 80 °C a 50 °C en 15 minutos en una habitación a 20 °C. ¿Cuántos minutos (desde el inicio) hasta que alcance los 35 °C?`,
              unit: "mín.",
              answer: 30,
              tol: 0.2,
              wrong: [{ v: 22.5, why: "Piensa en términos de la brecha por encima de la temperatura ambiente: 60 → 30 → 15." }],
              explain: r`La diferencia con respecto a la temperatura ambiente pasó de 60 a 30 grados: se reduce a la mitad cada 15 minutos. Alcanzar los 35 °C significa un intervalo de 15, dos mitades: **30 minutos**. La decadencia exponencial siempre tiene una "vida media" fija.`,
            },
          ],
          recap: [
            "La velocidad de enfriamiento es proporcional a la diferencia de temperatura con el entorno.",
            r`Entonces la diferencia decae exponencialmente: $T = T_{\text{ambiente}} + (T_0 - T_{\text{ambiente}})e^{-kt}$.`,
            "Para enfriar una bebida más rápido, agregue leche fría al final.",
          ],
        },
      ],
    },
  ],
};
