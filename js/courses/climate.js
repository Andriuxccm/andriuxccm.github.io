import { fix } from '../lib/svg.js';

const r = String.raw;
const SIGMA = 5.67e-8;
const f0 = (v) => Math.round(v).toLocaleString('es-ES').replace(/,/g, '{,}');
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);

const forcing = (c) => 5.35 * Math.log(c / 280); // W/m², CO₂ in ppm
const warming = (c) => 0.8 * forcing(c); // equilibrium, sensitivity 0.8 K per W/m²

// an illustrative path: emissions grow until 2025 (40 Gt a year), hold until 2035, then fall to zero by 2070
const BUDGET = (() => {
  const E = (y) => (y <= 2025 ? 40 * ((y - 1850) / 175) ** 2 : y <= 2035 ? 40 : y <= 2070 ? 40 * (2070 - y) / 35 : 0);
  const out = [];
  let C = 0;
  for (let y = 1850; y <= 2120; y += 0.5) { out.push({ y, e: E(y), c: C }); C += E(y) * 0.5; }
  return out;
})();

export default {
  id: 'climate',
  subject: 'physics',
  title: "Energía y clima",
  level: "Intermedio",
  cover: 'climate',
  tagline: "Kilovatios-hora, combustibles, sol y viento, y la física de un planeta en calentamiento.",
  description: r`Pon números a la energía que gobierna el mundo. Compara combustibles y baterías, descubra cuánta energía pueden ofrecer realmente la luz solar y el viento y utilice la física simple para calcular la temperatura de la Tierra, comprenda el efecto invernadero, calcule cuánto calentamiento traerá más CO₂ y vea por qué un presupuesto de carbono significa cero neto.`,
  prereq: "Calor y termodinámica",
  chapters: [
    {
      title: "Energía en números",
      summary: "Potencia, energía y combustible.",
      lessons: [
        {
          id: 'kwh',
          title: "Vatios y kilovatios-hora",
          summary: "Poder versus energía",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Tasa versus cantidad",
              body: r`**Potencia** es la **tasa** de uso de energía, medida en vatios (1 W = 1 J/s). **Energía** es la **cantidad**: potencia × tiempo.

Las facturas de electricidad utilizan **kilovatios-hora** (kWh): la energía utilizada por un electrodoméstico de 1 kW funcionando durante 1 hora:
$$1\ \text{kWh} = 1000\ \text{W} \times 3600\ \text{s} = 3.6\ \text{millones de julios}$$`,
            },
            {
              type: 'numeric',
              title: "Una taza de te",
              prompt: r`Una tetera de 2 kW hierve agua en 3 minutos. ¿Cuánta energía utiliza, en kWh?`,
              unit: 'kWh',
              answer: 0.1,
              wrong: [{ v: 6, why: r`3 minutos son $\frac{3}{60} = 0.05$ horas, no 3 horas.` }, { v: 360000, why: r`Esa es la energía en julios. Convertir a kWh: $2\ \text{kW} \times 0.05\ \text{h}$.` }, { v: 0.67, tol: 0.01, why: r`Energía = potencia × tiempo: multiplica, no divides.` }],
              explain: r`$2\ \text{kW} \times \tfrac{3}{60}\ \text{h} = 0.1$ kWh. A unos 30 céntimos por kWh, son 3 céntimos de electricidad.`,
            },
            {
              type: 'numeric',
              title: "Poder humano",
              prompt: r`Se consumen unas 2.000 kcal de alimento al día (1 kcal = 4.184 J). ¿Cuántos Watts son en promedio? (Un día tiene 86.400 s.)`,
              unit: 'W',
              answer: (2000 * 4184) / 86400,
              tol: 2,
              wrong: [{ v: 2000, why: "Eso es energía por día en kcal. Convierta a julios y luego divida por los segundos de un día." }, { v: 23, tol: 1, why: r`Utiliza kcal → J primero: $2000 \times 4184$ J, luego divida por 86,400 s.` }],
              explain: r`$\dfrac{2000 \times 4184\ \text{J}}{86{,}400\ \text{s}} \approx 97$ W. Un ser humano en reposo funciona aproximadamente con la potencia de una **bombilla de 100 W** antigua y emite aproximadamente esa misma cantidad de calor. ¡Es por eso que las habitaciones llenas de gente se calientan!`,
            },
            {
              type: 'numeric',
              title: "Una ducha eléctrica",
              prompt: r`Una ducha eléctrica de 9 kW funciona durante 10 minutos. ¿Cuántos kWh consume?`,
              unit: 'kWh',
              answer: 9 * 10 / 60,
              tol: 0.01,
              wrong: [{ v: 90, why: r`Convierta los minutos a horas: 10 minutos son $\frac{1}{6}$ h.` }],
              explain: r`$9\ \text{kW} \times \frac{10}{60}\ \text{h} = 1.5$ kWh, hasta quince teteras. Calentar agua es uno de los mayores usos energéticos en un hogar.`,
            },
            {
              type: 'interactive',
              title: "La energía es área.",
              body: r`La energía es potencia × tiempo: el **área** de un rectángulo potencia-tiempo. Una bombilla vieja de 60 W que se deja encendida todo el día es un rectángulo largo y bajo. Una tetera de 2 kW es alta y delgada. Calcula cuánto tiempo debe funcionar la tetera para utilizar **la misma energía** que la bombilla en 24 horas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 24, ymin: 0, ymax: 2200, grid: false, height: 280, axes: { xlabel: "tiempo (horas)", ylabel: "potencia (W)", xticks: 4, yticks: 500 },
                params: { t: { min: 1, max: 90, step: 0.1, value: 10, label: "tiempo de hervidor", color: 'coral', format: (v) => `${v.toFixed(1)} min` } },
                extra: ({ plot, p, s }) => [s('rect', { x: plot.X(0), y: plot.Y(60), width: plot.X(24) - plot.X(0), height: plot.Y(0) - plot.Y(60), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 1.5 }), s('rect', { x: plot.X(0), y: plot.Y(2000), width: plot.X(p.t / 60) - plot.X(0), height: plot.Y(0) - plot.Y(2000), class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 1.5 })],
                readout: (p) => `bombilla: 60 W × 24 h = **1,44 kWh** · hervidor: 2 kW × ${(p.t / 60).toFixed(3)} h = **${((2 * p.t) / 60).toFixed(2)} kWh**`,
                goal: (p) => Math.abs((2 * p.t) / 60 - 1.44) < 0.004,
                hint: "1,44 kWh ÷ 2 kW da horas; multiplica por 60 para los minutos.",
                solution: { t: 43.2 },
              },
              explain: r`$1.44 / 2 = 0.72$ h, aproximadamente **43 minutos** de ebullición, aproximadamente 15 teteras de agua. Una potencia alta durante un período breve puede consumir tanta energía como una potencia baja durante mucho tiempo: los vatios indican la velocidad, los kilovatios-hora la cantidad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "En espera",
              prompt: r`Un televisor en espera consume 5 W durante todo el año. ¿Aproximadamente cuánta energía es eso por año?`,
              cols: 2,
              choices: [
                { t: "Alrededor de 44 kWh", ok: true },
                { t: "Alrededor de 5 kWh", why: r`Multiplicar por las horas en un año: $5\ \text{W} \times 8760\ \text{h}$.` },
                { t: "Unos 1.800 kWh", why: r`Demasiado: $5\ \text{W} \times 8760\ \text{h} = 43{,}800$ Wh, que son unos 44 kWh.` },
                { t: "Alrededor de 0,5 kWh", why: r`Un año tiene 8.760 horas: $5 \times 8760$ Wh.` },
              ],
              explain: r`$5\ \text{W} \times 8760\ \text{h} = 43{,}800\ \text{Wh} \approx 44$ kWh, aproximadamente lo mismo que hervir la tetera 440 veces. Los poderes pequeños se acumulan durante largos períodos de tiempo.`,
            },
          ],
          recap: [
            "La potencia (W) es una tasa. La energía (J o kWh) es potencia × tiempo.",
            r`1 kWh $= 3.6 \times 10^6$ J.`,
            "Un humano corre a aproximadamente 100 W.",
          ],
        },
        {
          id: 'density',
          title: "Combustibles y baterías",
          summary: "Energía por kilogramo",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Densidad de energía",
              body: r`¿Cuánta energía almacena cada kilogramo?

| Tienda | Energía por kg |
|---|---|
| Batería de iones de litio | aproximadamente 0,9 MJ (0,25 kWh) |
| madera | alrededor de 16 MJ |
| Gasolina (gasolina) | alrededor de 46 MJ |
| Hidrógeno | alrededor de 120-140 MJ |
| Uranio-235 (completamente fisionado) | alrededor de 80.000.000 MJ |

Los combustibles químicos liberan energía reorganizando los enlaces de electrones. El combustible nuclear libera energía almacenada en el núcleo, millones de veces más por kilogramo.`,
            },
            {
              type: 'numeric',
              title: "Gasolina vs batería",
              body: r`Energía almacenada por kilogramo:

| Tienda | Energía por kg |
|---|---|
| Batería de iones de litio | aproximadamente 0,9 MJ (0,25 kWh) |
| madera | alrededor de 16 MJ |
| Gasolina (gasolina) | alrededor de 46 MJ |
| Hidrógeno | alrededor de 120-140 MJ |
| Uranio-235 (completamente fisionado) | unos 80.000.000 MJ |`,
              prompt: r`Usando la tabla, ¿cuántas veces más energía contiene un kilogramo de gasolina que un kilogramo de batería de iones de litio?`,
              unit: '×',
              answer: 51,
              tol: 4,
              wrong: [{ v: 0.02, tol: 0.005, why: "Dividiste al revés. La gasolina aguanta más." }, { v: 45, tol: 0.9, why: r`Dividir en lugar de restar: $46 / 0.9$.` }],
              explain: r`$46 / 0.9 \approx 50$. Entonces, ¿cómo compiten los coches eléctricos? Principalmente a través de la **eficiencia**.`,
            },
            {
              type: 'mcq',
              title: "La brecha de eficiencia",
              prompt: r`Un motor de gasolina pone en movimiento entre el 25 y el 30% de la energía del combustible. Un motor eléctrico y una batería gestionan entre el 85% y el 90%. ¿En qué medida reduce esto la brecha del factor de 50?`,
              choices: [
                { t: "Aproximadamente a un factor de 15", ok: true },
                { t: "Lo cierra por completo", why: r`Las ganancias de eficiencia son aproximadamente un factor de 3, no de 50.` },
                { t: "No hace ninguna diferencia", why: "Lo que importa a la hora de conducir es la energía útil, por eso la eficiencia cuenta." },
              ],
              explain: r`Energía útil por kg: gasolina aproximadamente $46 \times 0.28 \approx 13$ MJ, batería aproximadamente $0.9 \times 0.88 \approx 0.8$ MJ, por lo que la diferencia es de aproximadamente 16×. Las baterías siguen siendo mucho más pesadas por unidad de energía útil, razón por la cual los vehículos eléctricos transportan cientos de kilogramos de batería y por qué las baterías tienen dificultades en los aviones.`,
            },
            {
              type: 'numeric',
              title: "Hidrógeno versus gasolina",
              prompt: r`El hidrógeno almacena unos 33 kWh por kilogramo y la gasolina unos 12,9 kWh/kg. ¿Cuántas veces más energía por kilogramo contiene el hidrógeno? (1 decimal).`,
              unit: '×',
              answer: 33 / 12.9,
              tol: 0.06,
              explain: r`Aproximadamente **2,6 veces** más por kilogramo, pero como gas es tan liviano que por **litro** contiene mucho menos, incluso comprimido a 700 bar. Los tanques, no la química, son el gran problema del hidrógeno.`,
            },
            {
              type: 'interactive',
              title: "Una batería a juego con un tanque",
              body: r`La gasolina almacena alrededor de 46 MJ/kg, pero un motor sólo pone en movimiento alrededor del 25%. Una batería de iones de litio almacena alrededor de 0,9 MJ/kg, y un motor eléctrico utiliza alrededor del 90% (después de las pérdidas de carga, llamémoslo 90% en total). Encuentra la masa de la batería que proporciona tanta energía **útil** como **40 kg** de gasolina.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: 0, ymax: 800, grid: false, height: 260, axes: { ylabel: "energía útil (MJ)", yticks: 200, xticks: 10 },
                params: { m: { min: 50, max: 1000, step: 5, value: 300, label: "masa de la batería", color: 'coral', format: (v) => `${v} kg` } },
                extra: ({ plot, p, s }) => { const pet = 40 * 46 * 0.25, bat = p.m * 0.9 * 0.9; return [s('rect', { x: plot.X(0.6), y: plot.Y(pet), width: plot.X(1.4) - plot.X(0.6), height: plot.Y(0) - plot.Y(pet), class: 'fl-amber' }), s('rect', { x: plot.X(2.6), y: plot.Y(Math.min(bat, 800)), width: plot.X(1.4) - plot.X(0.6), height: plot.Y(0) - plot.Y(Math.min(bat, 800)), class: 'fl-teal' }), s('text', { x: plot.X(1), y: plot.Y(pet) - 8, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "40 kilos de gasolina" }), s('text', { x: plot.X(3), y: plot.Y(Math.min(bat, 800)) - 8, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: `Batería ${p.m} kg` })]; },
                readout: (p) => `gasolina: 40 × 46 × 0,25 = **460 MJ** útil · batería: ${p.m} × 0,9 × 0,9 = **${(p.m * 0.81).toFixed(0)} MJ** útil`,
                goal: (p) => Math.abs(p.m * 0.81 - 460) < 6,
                hint: "Masa de la batería = 460 ÷ (0,9 × 0,9) kg.",
                solution: { m: 570 },
              },
              explain: r`Unos **570 kg** de batería sustituyen a 40 kg de gasolina. La brecha de densidad de energía bruta es de aproximadamente 50 veces, pero la eficiencia mucho mejor del propulsor eléctrico la reduce a aproximadamente 14 veces. Por eso los coches eléctricos llevan baterías pesadas y por eso las baterías son más difíciles de utilizar en los aviones.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un gramo de uranio",
              prompt: r`La fisión completa de 1 gramo de uranio-235 libera aproximadamente $8 \times 10^{10}$ J. ¿Aproximadamente cuántos kilogramos de gasolina (46 MJ/kg) contienen la misma energía?`,
              unit: 'kg',
              answer: 8e10 / 46e6,
              tol: 60,
              wrong: [{ v: 1.74, tol: 0.1, why: r`Comprueba las potencias de diez: $\frac{8 \times 10^{10}}{4.6 \times 10^{7}}$.` }, { v: 1739000, relTol: 0.05, tol: 50000, why: "Esa es la respuesta en gramos. Dáselo en kilogramos." }],
              explain: r`$\dfrac{8 \times 10^{10}}{4.6 \times 10^{7}} \approx 1{,}700$ kg: casi dos toneladas de gasolina por un gramo de uranio. Esa enorme proporción proviene de $E = mc^2$: la fisión convierte alrededor del 0,1% de la masa en energía, mientras que la combustión convierte sólo alrededor de una milmillonésima parte.`,
            },
          ],
          recap: [
            "La gasolina almacena aproximadamente 50 veces más energía por kg que una batería de iones de litio.",
            "Los motores eléctricos son aproximadamente 3 veces más eficientes que los motores, lo que reduce la brecha.",
            "El combustible nuclear almacena millones de veces más energía por kg que el combustible químico.",
          ],
        },
        {
          id: 'renewables',
          title: "Sol y viento",
          summary: "¿Cuánta potencia pueden dar?",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Luz del sol",
              body: r`Por encima de la atmósfera, la luz solar produce aproximadamente **1.361 W por metro cuadrado** (la **constante solar**). Después de atravesar el aire, un sol claro de mediodía produce aproximadamente **1.000 W/m²** en la superficie que está frente a él. Promediando las noches, las estaciones y las nubes, una ubicación típica obtiene alrededor de **100–250 W/m²**.

Los buenos paneles solares convierten alrededor del **20%** de la luz solar que les llega en electricidad.`,
            },
            {
              type: 'numeric',
              title: "Un panel en la azotea",
              prompt: r`Un panel solar de 2 m² con un 20% de eficiencia se enfrenta al sol del mediodía (1.000 W/m²). ¿Qué potencia produce?`,
              unit: 'W',
              answer: 400,
              wrong: [{ v: 2000, why: "Esa es toda la luz del sol que lo golpea. Sólo el 20% se convierte en electricidad." }, { v: 200, why: r`El panel es de 2 m²: $2 \times 1000 \times 0.2$.` }],
              explain: r`$2\ \text{m}^2 \times 1000\ \text{W/m}^2 \times 0.20 = 400$ W al mediodía. En promedio, durante el día y la noche, es mucho menor, quizás entre 40 y 60 W.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La ley del cubo del viento",
              body: r`La potencia transportada por el viento a través del área de barrido de una turbina $A$ es
$$P = \tfrac12 \rho A v^3$$
donde $\rho \approx 1.2$ kg/m³ es la densidad del aire. Ajusta la longitud de la hoja y la velocidad del viento.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 16, ymin: 0, ymax: 30, grid: 2, gridY: 5, height: 320, axes: { xlabel: "velocidad del viento (m/s)", ylabel: 'MW' },
                params: {
                  R: { min: 20, max: 80, step: 5, value: 50, label: "longitud de la hoja", color: 'teal', format: (v) => `${v} m` },
                  v: { min: 2, max: 15, step: 0.5, value: 8, label: "velocidad del viento", color: 'blue', format: (v) => `${fix(v, 1)} m/s` },
                },
                curves: [{ f: (x, p) => (0.5 * 1.2 * Math.PI * p.R * p.R * x ** 3) / 1e6, color: 'blue' }],
                points: [{ x: (p) => p.v, y: (p) => (0.5 * 1.2 * Math.PI * p.R * p.R * p.v ** 3) / 1e6, color: 'coral' }],
                readout: (p) => {
                  const P = 0.5 * 1.2 * Math.PI * p.R * p.R * p.v ** 3;
                  return r`energía eólica a través de las aspas: $${f2(P / 1e6)}$ MW $\;$ (como máximo se puede capturar el 59% de ella)`;
                },
              },
              after: r`Debido a que la energía crece a medida que $v^3$, **duplicar la velocidad del viento da 8 veces la potencia**. Es por eso que las turbinas se construyen altas (los vientos son más fuertes en las zonas más altas) y se colocan en colinas ventosas y en el mar. Las hojas más largas también ayudan: el área crece a medida que la longitud de la hoja se eleva al cuadrado.`,
            },
            {
              type: 'mcq',
              title: "El límite de Betz",
              prompt: r`¿Podría una turbina perfecta capturar **toda** la energía del viento?`,
              choices: [
                { t: "No: como máximo 16/27 ≈ 59%", ok: true },
                { t: "Si, con cuchillas perfectas", why: "Para capturar toda la energía, el aire tendría que detenerse detrás de la turbina y entonces ya no podría fluir más aire." },
                { t: "No: como máximo alrededor del 25%", why: "El límite teórico es superior, alrededor del 59%. Las turbinas modernas alcanzan entre el 40% y el 50%." },
              ],
              explain: r`Si una turbina absorbiera **toda** la energía del viento, el aire se detendría detrás de ella y bloquearía el flujo. Albert Betz demostró en 1919 que la mejor turbina posible captura $\tfrac{16}{27} \approx 59.3\%$. Las turbinas reales alcanzan entre el 40% y el 50%.`,
            },
            {
              type: 'numeric',
              title: "Un año de viento",
              prompt: r`Un aerogenerador de 2 MW tiene un **factor de capacidad** del 35%: en un año produce el 35% de lo que produciría funcionando a pleno rendimiento. ¿Cuántos MWh genera en un año (8.760 horas)?`,
              unit: 'MWh',
              answer: 2 * 0.35 * 8760,
              tol: 5,
              explain: r`$2 \times 0.35 \times 8760 \approx 6{,}100$ MWh, suficiente para unos 1.700 hogares típicos del Reino Unido. El factor de capacidad es la forma honesta de comparar las centrales eléctricas: la energía solar en Gran Bretaña gestiona alrededor del 11%, la nuclear alrededor del 90%.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Calma versus brisa",
              prompt: r`Una turbina produce 300 kW con un viento de 6 m/s. ¿Aproximadamente cuánto produciría a 9 m/s (suponiendo que se mantenga por debajo de su clasificación máxima)?`,
              unit: 'kW',
              answer: 300 * 1.5 ** 3,
              tol: 15,
              wrong: [{ v: 450, why: r`La potencia no es proporcional a $v$: crece como $v^3$.` }, { v: 675, why: r`Ese es $1.5^2$. El poder va como el **cubo**: $1.5^3 = 3.375$.` }],
              explain: r`La relación de velocidad es $9/6 = 1.5$, por lo que la relación de potencia es $1.5^3 \approx 3.4$: aproximadamente **1000 kW**. Un modesto aumento del viento marca una gran diferencia.`,
            },
          ],
          recap: [
            r`Luz solar: unos 1.000 W/m² al mediodía. Los paneles convierten alrededor del 20%.`,
            r`Energía eólica $= \tfrac12\rho A v^3$: duplicar la velocidad del viento da 8 veces más potencia.`,
            "El límite de Betz: ninguna turbina puede captar más del 59% de la energía eólica.",
          ],
        },
      ],
    },
    {
      title: "Un planeta en equilibrio",
      summary: "Por qué la Tierra tiene la temperatura que tiene.",
      lessons: [
        {
          id: 'balance',
          title: "El equilibrio energético de la Tierra",
          summary: "La luz del sol entra, el calor sale",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Adentro es igual a afuera",
              body: r`La Tierra absorbe la luz solar e irradia calor al espacio en forma de infrarrojos. Si absorbe más de lo que emite, se calienta hasta que los dos coincidan. Entonces su temperatura está determinada por el **equilibrio energético**.

Cada objeto irradia a una velocidad determinada por la **ley de Stefan-Boltzmann**:
$$P = \sigma T^4 \ \text{por metro cuadrado}, \qquad \sigma = 5.67 \times 10^{-8}\ \text{W/m}^2\text{K}^4$$
con $T$ en kelvin. Los objetos más calientes irradian **mucho** más: duplicar $T$ significa 16 veces la potencia.`,
            },
            {
              type: 'mcq',
              title: "Dividir por cuatro",
              prompt: r`La luz del sol llega a 1.361 W/m² sobre una superficie orientada al Sol. Promediada sobre **toda la superficie** de la Tierra, ¿cuál es la velocidad de entrada?`,
              cols: 2,
              choices: [
                { t: "Aproximadamente 340 W/m² (un cuarto)", ok: true },
                { t: "Aproximadamente 680 W/m² (la mitad)", why: "La mitad del planeta está a oscuras, pero la mitad iluminada por el sol también está inclinada. En conjunto eso da un factor de 4." },
                { t: '1,361 W/m²', why: "Sólo una superficie que mira directamente al Sol obtiene esto. La mayor parte del mundo está de espaldas o en ángulo." },
              ],
              hint: r`La Tierra capta la luz del sol con su sombra, un disco de área $\pi R^2$. Pero esa energía se comparte en toda la esfera giratoria, el área $4\pi R^2$. ¿Cuántas veces mayor es el área de la esfera?`,
              explain: r`La Tierra intercepta la luz solar sobre un **disco** de área $\pi R^2$ (su sombra), pero la propaga sobre una **esfera** de área $4\pi R^2$. Entonces el promedio es $\tfrac{1361}{4} \approx 340$ W/m².`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La temperatura de la Tierra",
              body: r`La Tierra refleja alrededor del 30% de la luz solar (su **albedo**, de las nubes, el hielo y los desiertos). Equilibre la luz solar absorbida con el calor emitido:
$$(1 - \alpha)\frac{S}{4} = \sigma T^4$$
Ajusta el albedo y la luz solar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.9, ymin: 150, ymax: 320, grid: 0.1, gridY: 25, height: 320, axes: { xlabel: 'albedo α', ylabel: 'T (K)' },
                params: {
                  a: { min: 0, max: 0.9, step: 0.05, value: 0.3, label: 'albedo', color: 'teal', format: (v) => v.toFixed(2) },
                  S: { min: 1000, max: 1800, step: 20, value: 1360, label: "luz del sol", color: 'amber', format: (v) => `${v} W/m²` },
                },
                curves: [{ f: (x, p) => ((1 - x) * p.S / 4 / SIGMA) ** 0.25, color: 'coral' }],
                points: [{ x: (p) => p.a, y: (p) => ((1 - p.a) * p.S / 4 / SIGMA) ** 0.25, color: 'coral' }],
                readout: (p) => {
                  const T = ((1 - p.a) * p.S / 4 / SIGMA) ** 0.25;
                  return r`$T = ${f0(T)}$ K $= ${f0(T - 273)}$ °C`;
                },
              },
              after: r`Con $\alpha = 0.3$ y $S = 1360$ W/m², la balanza arroja aproximadamente **255 K (−18 °C)**. Pero la temperatura media real de la superficie de la Tierra es de unos **288 K (+15 °C)**. Los 33 °C que faltan son el **efecto invernadero**. Observa también que un planeta más blanco (albedo más alto) es más frío: el derretimiento del hielo, que reduce el albedo, aumenta el calentamiento.`,
            },
            {
              type: 'numeric',
              title: "Comprueba el número",
              prompt: r`La luz solar absorbida es $(1 - 0.3) \times 340 = 238$ W/m². Resuelva $\sigma T^4 = 238$ para $T$ en kelvin.`,
              unit: 'K',
              answer: (238 / SIGMA) ** 0.25,
              tol: 1.5,
              wrong: [{ v: 64786, tol: 100, why: r`Esa es la raíz cuadrada. Necesitas la raíz **cuarta**: saca la raíz cuadrada dos veces.` }, { v: 288, why: "Esa es la temperatura real de la superficie. El simple equilibrio da menos: falta el efecto invernadero." }],
              explain: r`$T^4 = \dfrac{238}{5.67 \times 10^{-8}} \approx 4.2 \times 10^9$, entonces $T = \sqrt[4]{4.2 \times 10^9} \approx 255$ K. Esta es la **temperatura de radiación efectiva** de la Tierra: la temperatura a la que brilla en el espacio.`,
            },
            {
              type: 'numeric',
              title: "Lo que la Tierra absorbe",
              prompt: r`La luz del sol llega a una media de 340 W/m² sobre toda la superficie de la Tierra, y la Tierra refleja el 30% de ella (su albedo). ¿Cuánto se absorbe, en W/m²?`,
              unit: 'W/m²',
              answer: 238,
              tol: 0.5,
              explain: r`$0.7 \times 340 = 238$ W/m². En equilibrio, la Tierra debe irradiar al espacio la misma cantidad de radiación infrarroja.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Duplicar el CO₂",
              prompt: r`Duplicar el CO₂ en el aire añade aproximadamente 3,7 W/m² de calentamiento adicional (un "forzamiento radiativo"). Los modelos climáticos y los climas pasados ​​sugieren alrededor de 0,8 °C de calentamiento final por W/m². ¿Cuánto calentamiento produce eso por el doble de CO₂? (1 decimal).`,
              unit: '°C',
              answer: 0.8 * 3.7,
              tol: 0.06,
              explain: r`$0.8 \times 3.7 \approx 3.0$ °C: estimación central de la **sensibilidad climática** del IPCC (rango probable entre 2,5 y 4 °C). El efecto directo del CO₂ solo es de sólo 1,1 °C aproximadamente; las retroalimentaciones del vapor de agua, el hielo derretido y las nubes casi lo triplican.`,
            },
          ],
          recap: [
            r`Stefan–Boltzmann: la potencia radiada por m² es $\sigma T^4$.`,
            "La Tierra absorbe (1 − albedo) × S/4. El factor 4 es área de la esfera ÷ área del disco.",
            "El equilibrio da 255 K, pero la superficie es 288 K: el efecto invernadero compensa la diferencia.",
          ],
        },
        {
          id: 'greenhouse',
          title: "El efecto invernadero",
          summary: "Infrarrojos, CO₂ y calentamiento",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Dos tipos de luz",
              body: r`Los objetos calientes brillan con mayor intensidad en una longitud de onda determinada por la **ley de Wien**: $\lambda_{\max} = \dfrac{2.9 \times 10^{-3}\ \text{m·K}}{T}$.

- El Sol (5.800 K) alcanza su punto máximo alrededor de 0,5 µm: **luz visible**.
- La Tierra (alrededor de 288 K) alcanza su punto máximo alrededor de 10 µm: **infrarrojos**.

La atmósfera es mayoritariamente **transparente** a la luz solar visible. Pero el vapor de agua, el CO₂ y el metano **absorben** los infrarrojos. Captan parte del calor que irradia la Tierra y envían parte hacia abajo, calentando la superficie.`,
            },
            {
              type: 'numeric',
              title: "El resplandor de la Tierra",
              prompt: r`Utilizando la ley de Wien, ¿a qué longitud de onda alcanza su punto máximo la radiación térmica de la Tierra? Toma $T = 288$ K y dé la respuesta en micrómetros.`,
              unit: 'µm',
              answer: (2.9e-3 / 288) * 1e6,
              tol: 0.2,
              wrong: [{ v: 0.5, why: "Ese es el pico del sol. La Tierra es mucho más fría, por lo que su longitud de onda máxima es mucho más larga." }, { v: 0.835, tol: 0.05, why: r`Divide por $T$, no multiplique: $\frac{2.9 \times 10^{-3}}{288}$ m.` }],
              explain: r`$\lambda_{\max} = \dfrac{2.9 \times 10^{-3}}{288} \approx 1.0 \times 10^{-5}$ m $= 10$ µm: profundo en el infrarrojo, invisible a nuestros ojos pero fuertemente absorbido por el CO₂ (alrededor de 15 µm) y el vapor de agua.`,
            },
            {
              type: 'mcq',
              title: "No como un verdadero invernadero.",
              prompt: r`¿Qué gases son los más responsables del efecto invernadero natural?`,
              choices: [
                { t: "Vapor de agua y dióxido de carbono.", ok: true },
                { t: "Nitrógeno y oxígeno", why: "El N₂ y el O₂ constituyen el 99% del aire, pero las moléculas formadas por dos átomos idénticos apenas absorben los infrarrojos." },
                { t: "Solo ozono", why: "El ozono es un gas de efecto invernadero, pero de menor importancia. Es más conocido por absorber los rayos ultravioleta." },
              ],
              explain: r`El vapor de agua aporta la mayor proporción y el CO₂ el siguiente en importancia, mientras que el metano, el ozono y otros aportan cantidades menores. El nitrógeno y el oxígeno apenas absorben los infrarrojos. Sin el efecto invernadero natural, la temperatura media de la Tierra rondaría los -18 °C.`,
            },
            {
              type: 'explain',
              title: "Añadiendo CO₂",
              body: r`El CO₂ atmosférico ha aumentado de aproximadamente **280 ppm** antes de la era industrial a más de **420 ppm** en la actualidad, principalmente debido a la quema de combustibles fósiles. El CO₂ extra atrapa el calor extra: un **forzamiento radiativo** de aproximadamente
$$\Delta F \approx 5.35 \ln\!\left(\frac{C}{C_0}\right)\ \text{W/m}^2$$
El logaritmo significa que cada **duplicación** de CO₂ añade el mismo forzamiento, aproximadamente 3,7 W/m². Los modelos climáticos y los climas pasados ​​sugieren que una duplicación eventualmente calienta la Tierra en aproximadamente **3 °C** (rango probable de aproximadamente 2,5 a 4 °C), una vez que se incluyen retroalimentaciones como el vapor de agua y el derretimiento del hielo.`,
            },
            {
              type: 'interactive',
              title: "Una manta de aire",
              body: r`En el modelo más simple, la atmósfera absorbe una fracción $\varepsilon$ del infrarrojo que emite el suelo e irradia la mitad hacia abajo. Luego la superficie se asienta en $T_s = 255\ \text{K} \times \left(\frac{2}{2 - \varepsilon}\right)^{1/4}$. Encuentra la absorción que da el promedio real de la Tierra, **15 °C (288 K)**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 250, ymax: 310, grid: false, height: 260, axes: { xlabel: "fracción de infrarrojos absorbidos ε", ylabel: "temperatura de la superficie (K)", xticks: 0.2, yticks: 10, yAt: 0 },
                params: { eps: { min: 0, max: 1, step: 0.005, value: 0.3, label: "absorbido", color: 'coral', format: (v) => v.toFixed(3) } },
                curves: [{ f: (x) => 255 * (2 / (2 - x)) ** 0.25, color: 'violet', width: 3 }, { f: () => 288, color: 'teal', dash: true }],
                points: [{ x: (p) => p.eps, y: (p) => 255 * (2 / (2 - p.eps)) ** 0.25, color: 'coral' }],
                readout: (p) => { const T = 255 * (2 / (2 - p.eps)) ** 0.25; return `superficie **${T.toFixed(1)} K = ${(T - 273.15).toFixed(1)} °C**`; },
                goal: (p) => Math.abs(255 * (2 / (2 - p.eps)) ** 0.25 - 288) < 0.4,
                hint: "Resuelva (2 / (2 − ε)) = (288/255)⁴ ≈ 1,63.",
                solution: { eps: 0.77 },
              },
              explain: r`Acerca de $\varepsilon \approx 0.77$: el aire absorbe aproximadamente las tres cuartas partes de los infrarrojos del suelo. Sin ningún efecto invernadero ($\varepsilon = 0$), la Tierra se encontraría a 255 K, una temperatura helada de -18 °C. La adición de CO₂ empuja a $\varepsilon$ hacia arriba y la superficie debe calentarse para restablecer el equilibrio.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Forzando hasta ahora",
              prompt: r`Utiliza $\Delta F = 5.35 \ln(C / C_0)$ para estimar el forzamiento del CO₂ que aumenta de 280 ppm a 420 ppm.`,
              unit: 'W/m²',
              answer: 5.35 * Math.log(1.5),
              tol: 0.05,
              wrong: [{ v: 0.94, tol: 0.03, why: r`Utiliza el registro natural (ln), no $\log_{10}$: $\ln 1.5 \approx 0.405$.` }, { v: 8.03, tol: 0.05, why: r`Toma el registro primero: $5.35 \times \ln(1.5)$, no $5.35 \times 1.5$.` }],
              explain: r`$5.35 \times \ln(420/280) = 5.35 \times \ln 1.5 \approx 5.35 \times 0.405 \approx 2.2$ W/m². Distribuido en toda la Tierra, eso equivale aproximadamente a un petavatio ($10^{15}$ W) de calor adicional retenido, docenas de veces el uso total de energía de la humanidad.`,
            },
          ],
          recap: [
            "El Sol brilla en luz visible. La Tierra brilla en infrarrojo (aproximadamente 10 µm).",
            "El vapor de agua y el CO₂ absorben los infrarrojos y calientan la superficie unos 33 °C.",
            r`Forzado de CO₂ $\approx 5.35\ln(C/C_0)$ W/m²: aproximadamente 3,7 W/m² por duplicación.`,
          ],
        },
      ],
    },
    {
      title: "¿Cuánto calentamiento?",
      summary: "Sensibilidad y presupuestos.",
      lessons: [
        {
          id: 'sensitivity',
          title: "Sensibilidad climática",
          summary: "Forzados, retroalimentaciones y calentamiento.",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Forzamiento radiativo",
              body: r`La adición de CO₂ atrapa el calor adicional, medido como **forzamiento radiativo** $\Delta F$ en vatios por metro cuadrado. Como las bandas de absorción de CO₂ ya están parcialmente saturadas, el forzamiento crece con el **logaritmo** de la concentración:
$$\Delta F \approx 5.35 \ln\frac{C}{C_0}$$
donde $C_0 = 280$ ppm (partes por millón) es el nivel preindustrial. El planeta eventualmente se calienta hasta que irradia la energía extra: $\Delta T = \lambda\,\Delta F$, donde $\lambda$, el **parámetro de sensibilidad climática**, es de aproximadamente 0,8 K por W/m² una vez que se incluyen las retroalimentaciones.`,
            },
            {
              type: 'numeric',
              title: "Forzar desde una duplicación",
              prompt: r`¿Cuál es el efecto de duplicar el CO₂ ($C = 2C_0$)? (W/m², 1 decimal.)`,
              unit: 'W/m²',
              answer: 5.35 * Math.log(2),
              tol: 0.05,
              wrong: [{ v: 10.7, tol: 0.1, why: r`Es $5.35 \ln 2$, no $5.35 \times 2$.` }],
              explain: r`$5.35 \ln 2 \approx 3.7$ W/m². Con $\lambda = 0.8$, esto da alrededor de 3 °C de calentamiento final: la famosa "sensibilidad climática de equilibrio", que el IPCC evalúa como probable entre 2,5 y 4 °C.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El nivel de 1,5 °C",
              prompt: r`Usando este modelo simple, encuentre la concentración de CO₂ cuyo calentamiento de **equilibrio** es de 1,5 °C.`,
              widget: {
                kind: 'graph', xmin: 280, xmax: 800, ymin: 0, ymax: 5, grid: 50, gridY: 0.5, height: 260, axes: { xlabel: 'CO₂ (ppm)', ylabel: "calentamiento de equilibrio (°C)", xAt: 280 },
                params: { c: { min: 280, max: 800, step: 1, value: 560, slider: false } },
                curves: [{ f: (x) => warming(x), color: 'coral', width: 3 }, { f: () => 1.5, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.c, y: (p) => warming(p.c), drag: { x: 'c' }, color: 'violet' }],
                readout: (p) => r`${p.c} ppm: forzando $${forcing(p.c).toFixed(2)}$ W/m², calentando $${warming(p.c).toFixed(2)}$ °C`,
                goal: (p) => Math.abs(warming(p.c) - 1.5) < 0.01,
                hint: r`Resuelve $0.8 \times 5.35 \ln\frac{C}{280} = 1.5$.`,
                solution: { c: 397 },
              },
              explain: r`Aproximadamente **400 ppm**, un nivel que superamos en 2015 (ahora supera los 420). El calentamiento va por detrás de la concentración porque los océanos tardan décadas en calentarse y otros gases y aerosoles complican el panorama, pero la forma logarítmica es real: cada duplicación añade aproximadamente el mismo calentamiento.`,
            },
            {
              type: 'mcq',
              title: "Retroalimentación del albedo del hielo",
              prompt: r`A medida que el Ártico se calienta, el hielo marino se derrite, dejando al descubierto el océano oscuro. ¿Cómo afecta eso al calentamiento?`,
              choices: [
                { t: "Lo amplifica: el agua oscura absorbe mucha más luz solar que el hielo brillante, provocando más calentamiento y más derretimiento.", ok: true },
                { t: "Lo reduce: el agua almacena calor", why: "El almacenamiento de calor no refleja la luz del sol. Perder hielo brillante significa absorber más energía." },
                { t: "Sin efecto", why: "El hielo refleja alrededor del 60% o más de la luz solar, el mar abierto sólo alrededor del 6%: una gran diferencia." },
              ],
              explain: r`Este es un **comentario positivo**. Otros incluyen el vapor de agua (el aire más cálido contiene más gas de efecto invernadero). La principal retroalimentación negativa es que el planeta irradia más calor a medida que se calienta ($\sigma T^4$). Los comentarios explican por qué la sensibilidad es de aproximadamente 0,8 en lugar de los 0,3 K por W/m² que daría el CO₂ solo.`,
            },
            {
              type: 'numeric',
              title: "El resto de la duplicación.",
              prompt: r`El CO₂ es ahora de aproximadamente 420 ppm. Usando $\Delta F = 5.35\ln\frac{C}{C_0}$, ¿cuánto **más** forzamiento añadiría un aumento a 560 ppm (el doble de preindustrial)? (2 decimales.)`,
              unit: 'W/m²',
              answer: 5.35 * Math.log(560 / 420),
              tol: 0.01,
              wrong: [{ v: 3.71, tol: 0.02, why: r`Esa es la duplicación total de 280 ppm. Aquí $C_0 = 420$, así que use $\ln(560/420)$.` }],
              explain: r`$5.35 \ln\frac{560}{420} = 5.35 \ln\frac{4}{3} \approx 1.54$ W/m². Ya hemos añadido alrededor de 2,17 de los 3,71 W/m² que aporta una duplicación, por lo que ya se ha aplicado más de la mitad del forzamiento de una duplicación.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sin comentarios",
              prompt: r`Sin realimentación, la sensibilidad sería de aproximadamente 0,3 K por W/m². ¿Cuánto calentamiento causaría entonces duplicar el CO₂? (1 decimal).`,
              unit: '°C',
              answer: 0.3 * 5.35 * Math.log(2),
              tol: 0.05,
              wrong: [{ v: 3, tol: 0.05, why: "Eso es con retroalimentaciones (λ = 0,8)." }],
              explain: r`$0.3 \times 3.7 \approx 1.1$ °C. Los comentarios aproximadamente lo triplican. La mayor parte de la incertidumbre sobre el calentamiento futuro proviene de la fuerza de las retroalimentaciones, especialmente de las nubes.`,
            },
          ],
          recap: [
            r`Forzamiento de CO₂ $\Delta F \approx 5.35 \ln(C/C_0)$: logarítmico.`,
            r`Calentamiento de equilibrio $\Delta T = \lambda \Delta F$, aproximadamente 3 °C por duplicación.`,
            "Las retroalimentación (hielo, vapor de agua, nubes) triplican aproximadamente el efecto directo.",
          ],
        },
        {
          id: 'budget',
          title: "Presupuestos de carbono",
          summary: "Las emisiones totales marcan el calentamiento",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Es el total lo que cuenta",
              body: r`El CO₂ permanece en la atmósfera durante siglos, por lo que el calentamiento depende principalmente de las emisiones **acumuladas**, el total jamás emitido, no de un solo año. Los modelos climáticos encuentran una relación más o menos lineal: alrededor de **0,45 °C** de calentamiento por cada billón de toneladas (gigatoneladas, Gt) de CO₂.

Por tanto, cualquier límite de temperatura implica un "presupuesto de carbono" total. Una vez que se agote, las emisiones deben ser netas cero.`,
            },
            { /*anim:climate*/
              type: 'explain',
              kicker: "Explora",
              title: "El nivel en la bañera.",
              body: r`El área {amber:amber} son las emisiones anuales de CO₂ a lo largo de una trayectoria ilustrativa: aumentando hasta hoy, estabilizándose y luego cayendo a cero en 2070. La línea {coral:coral} es el calentamiento que causan, utilizando la regla de aproximadamente 0,45 °C por cada 1.000 Gt emitidas en total.`,
              widget: {
                kind: 'graph', xmin: 1850, xmax: 2120, ymin: -6, ymax: 52, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 18, max: 285, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const yr = Math.min(2120, 1850 + p.t), pts = BUDGET.filter((b) => b.y <= yr), els = [];
                  els.push(s('path', { d: `M${plot.X(1850)} ${plot.Y(0)}` + pts.map((b) => `L${plot.X(b.y).toFixed(1)} ${plot.Y(b.e).toFixed(1)}`).join('') + `L${plot.X(yr)} ${plot.Y(0)}Z`, class: 'fl-amber', opacity: 0.55 }));
                  // warming on its own scale: 2 °C at the top
                  const W = (c) => plot.Y((0.45 * c / 1000) * 24);
                  els.push(s('path', { d: pts.map((b, i) => `${i ? 'L' : 'M'}${plot.X(b.y).toFixed(1)} ${W(b.c).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3.5 }));
                  els.push(s('line', { x1: plot.X(1850), x2: plot.X(2120), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.4 }));
                  for (const yy of [1900, 2000, 2100]) els.push(s('text', { x: plot.X(yy), y: plot.Y(0) + 16, 'text-anchor': 'middle', class: 'tick', text: String(yy) }));
                  els.push(s('line', { x1: plot.X(2025), x2: plot.X(2025), y1: plot.Y(0), y2: plot.Y(50), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '4 5' }));
                  els.push(s('text', { x: plot.X(2025), y: plot.Y(50) - 4, 'text-anchor': 'middle', class: 'tick', text: "hoy" }));
                  return els;
                },
                readout: (p) => { const yr = Math.min(2120, 1850 + p.t), b = BUDGET[Math.min(BUDGET.length - 1, Math.round((yr - 1850) * 2))]; return `${fix(yr, 0)}: emitiendo ${fix(b.e, 1)} Gt al año · emitido hasta el momento ${fix(b.c, 0)} Gt · calentamiento ≈ ${fix((0.45 * b.c) / 1000, 2)} °C`; },
              },
              after: r`El calentamiento sigue el **total** emitido, el área bajo la curva ámbar, no la tasa anual. Entonces, incluso aunque las emisiones disminuyan, el calentamiento sigue aumentando, porque cada año sigue aumentando el total. Sólo deja de aumentar cuando las emisiones llegan a **cero**, y luego se mantiene aproximadamente nivelado durante siglos en lugar de retroceder. Como cuando se llena una bañera con un grifo: al bajar el grifo se frena la subida, pero sólo al cerrarlo se detiene.`,
            },
            {
              type: 'numeric',
              title: "Calentamiento hasta ahora",
              prompt: r`La humanidad ha emitido alrededor de 2.500 Gt de CO₂ desde 1850. A 0,45 °C por 1.000 Gt, ¿cuánto calentamiento implica eso? (1 decimal).`,
              unit: '°C',
              answer: 2.5 * 0.45,
              tol: 0.05,
              wrong: [{ v: 1125, why: "Utilizar 0,45 °C por 1.000 Gt: 2,5 × 0,45." }],
              explain: r`$2.5 \times 0.45 \approx 1.1$ °C, cercano al calentamiento observado de alrededor de 1,2 a 1,3 °C (otros gases añaden un poco más, mientras que la contaminación del aire ha enmascarado algunos).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ajustarse al presupuesto",
              prompt: r`Supongamos que las emisiones son de 40 Gt al año y el presupuesto restante para un objetivo es **400 Gt**. Si las emisiones caen en línea recta hasta cero, calcule el número de años que puede tardar esa disminución.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 45, grid: 5, gridY: 10, height: 260, axes: { xlabel: "años a partir de ahora", ylabel: "emisiones (Gt CO₂ por año)" },
                params: { T: { min: 2, max: 40, step: 1, value: 30, label: "años hasta cero neto", color: 'coral', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => [s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(0)} ${plot.Y(40)} L${plot.X(p.T)} ${plot.Y(0)} Z`, class: p.T * 20 <= 400 ? 'fl-teal' : 'fl-coral', opacity: 0.45, stroke: 'var(--ink-3)', 'stroke-width': 2 })],
                readout: (p) => `disminución en línea recta durante ${p.T} años: total emitido ½ × 40 × ${p.T} = **${20 * p.T} Gt** ${20 * p.T <= 400 ? "(dentro del presupuesto)" : "(por encima del presupuesto)"}`,
                goal: (p) => p.T === 20,
                hint: "El total es el área del triángulo: ½ × 40 × T.",
                solution: { T: 20 },
              },
              explain: r`$\frac12 \times 40 \times T = 400$ le da años a $T = 20$. Esperar cinco años al ritmo actual consumiría primero 200 Gt, dejando sólo 10 años para el descenso. El retraso hace que los recortes necesarios sean mucho más pronunciados.`,
            },
            {
              type: 'mcq',
              title: "Por qué es importante detenerse",
              prompt: r`Si las emisiones de CO₂ se detuvieran por completo mañana, ¿qué pasaría aproximadamente con la temperatura global durante las próximas décadas, según los modelos climáticos?`,
              choices: [
                { t: "Se mantendría más o menos nivelado, no retrocedería rápidamente, porque el CO₂ permanece durante siglos.", ok: true },
                { t: "Volvería a niveles preindustriales en unos pocos años.", why: "El CO₂ es eliminado lentamente por los océanos y las rocas, por lo que el calentamiento persiste." },
                { t: "Seguiría aumentando durante siglos al mismo ritmo.", why: "Los modelos encuentran que el calentamiento se detiene en gran medida una vez que las emisiones netas llegan a cero." },
              ],
              explain: r`La absorción de CO₂ por los océanos y el lento calentamiento del océano se anulan aproximadamente, por lo que las temperaturas se estabilizan. Por eso el objetivo clave es el cero neto: detener el calentamiento, pero deshacerlo requeriría eliminar activamente el CO₂.`,
            },
            {
              type: 'numeric',
              title: "Años restantes",
              prompt: r`Supongamos que el presupuesto de carbono restante para un límite de calentamiento determinado es de 400 mil millones de toneladas de CO₂, y que el mundo emite 40 mil millones de toneladas al año. A ese ritmo, ¿cuántos años faltan para que se agote?`,
              unit: "años",
              answer: 10,
              explain: r`$\frac{400}{40} = 10$ años. Dado que el calentamiento sigue las emisiones acumuladas, reducir la tasa estira el presupuesto: reducir a la mitad las emisiones duplicaría el tiempo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Por persona",
              prompt: r`Las emisiones mundiales de CO₂ son de unas 40 Gt al año y hay alrededor de 8 mil millones de personas. ¿Cuál es el promedio por persona, en toneladas por año?`,
              unit: 't',
              answer: 5,
              wrong: [{ v: 0.2, tol: 0.01, why: "40 × 10⁹ t ÷ 8 × 10⁹ personas = 5 t." }],
              explain: r`$\frac{40 \times 10^9}{8 \times 10^9} = 5$ toneladas cada uno, aunque esto varía enormemente: alrededor de 15 toneladas por persona en Estados Unidos, alrededor de 5 toneladas en el Reino Unido y menos de 1 tonelada en muchos países africanos.`,
            },
          ],
          recap: [
            "El calentamiento sigue el CO₂ acumulado: alrededor de 0,45 °C por 1.000 Gt.",
            "Los límites de temperatura implican presupuestos de carbono finitos.",
            "Alcanzar el cero neto detiene un mayor calentamiento; La demora intensifica los recortes necesarios.",
          ],
        },
      ],
    },
  ],
};
