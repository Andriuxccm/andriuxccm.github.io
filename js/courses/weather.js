import { fix } from '../lib/svg.js';

const r = String.raw;
const H = 8; // scale height, km
const es = (T) => 6.1094 * Math.exp((17.625 * T) / (T + 243.04)); // saturation vapour pressure, hPa
const E_AIR = 14; // vapour pressure of our air parcel, hPa

const updraft = (cape) => Math.sqrt(2 * cape); // m/s, ideal
const hurricaneWind = (dp) => 7 * Math.sqrt(dp); // rough rule of thumb, dp in hPa

// a parcel of air starting at rest, pushed towards low pressure (north) and turned by the Coriolis effect
const GEO = (() => {
  const f = 1, G = 1, lam = 0.15, dt = 0.01, out = [];
  let x = 0, y = 0, u = 0, w = 0;
  for (let i = 0; i <= 2600; i++) {
    out.push([x, y, u, w]);
    const du = f * w - lam * (u - G / f), dw = G - f * u - lam * w; // the loops slowly die away
    u += du * dt; w += dw * dt; x += u * dt; y += w * dt;
  }
  return out;
})();

// A cross-section through the shore. In the first view only the measured data appear.
function escenaCostera(circulacion) {
  return {
    kind:'figure', w:480, h:205,
    label:circulacion ? 'El aire asciende sobre la playa. Cerca del suelo, el aire avanza del mar hacia la playa.' :
      'En este ejemplo el agua está a 20 °C y la arena a 32 °C.',
    draw:({s,arrow})=>{
      const rotulo=(x,y,text)=>s('text',{x,y,text,'text-anchor':'middle',class:'lbl'});
      const mar='var(--blue)', playa='var(--amber)';
      return [
        s('rect',{x:12,y:144,width:228,height:47,fill:'var(--blue-soft)'}),
        s('rect',{x:240,y:144,width:228,height:47,fill:'var(--amber-soft)'}),
        rotulo(126,174,'Mar · 20 °C'),rotulo(354,174,'Arena · 32 °C'),
        ...(circulacion ? [
          arrow(86,121,326,121,{color:mar}),rotulo(196,106,'Aire cerca del suelo'),
          arrow(365,131,365,45,{color:'var(--coral)'}),rotulo(365,30,'Aire que sube'),
        ] : [
          s('circle',{cx:240,cy:43,r:20,fill:playa}),
          ...[126,354].map(x=>arrow(240+(x<240?-22:22),63,x,127,{color:playa,width:2})),
        ]),
      ];
    },
  };
}

export default {
  id: 'weather',
  subject: 'physics',
  title: "El tiempo y la atmósfera",
  level: "Intermedio",
  cover: 'weather',
  tagline: "Por qué las montañas son frías, dónde comienzan las nubes y qué hace que sople el viento.",
  description: r`El clima es física en acción. Descubra por qué el aire se adelgaza exponencialmente con la altura, por qué el aire ascendente se enfría casi 10 °C por kilómetro, cómo el punto de rocío predice la altura de las nubes, cómo las diferencias de presión y el giro de la Tierra impulsan los vientos y qué impulsa las tormentas y los huracanes.`,
  prereq: "Calor y termodinámica",
  chapters: [
    {
      title: "El aire arriba",
      summary: "Presión y temperatura con la altura.",
      lessons: [
        {
          id: 'pressure',
          title: "Aire diluido",
          summary: "Presión exponencial",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Un montón de aire",
              body: r`La presión del aire a cualquier altura es el peso de todo el aire que hay encima, por metro cuadrado. Sube más alto y habrá menos aire encima de ti, por lo que la presión caerá.

Pero el aire es **compresible**: las capas inferiores son aplastadas por el peso superior, por lo que son más densas. La densidad de cada capa es proporcional a su presión, y eso hace que la presión caiga **exponencialmente** con la altura $h$:
$$P = P_0\, e^{-h/H}$$
La **altura de escala** $H$ es de unos 8 km para la atmósfera de la Tierra.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Media atmósfera",
              prompt: r`Arrastra el marcador de altitud hasta la altura donde la presión del aire es **la mitad** de su valor al nivel del mar (101 kPa).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 110, grid: 5, gridY: 25, height: 300, padL: 52,
                axes: { xlabel: "altitud (km)", ylabel: "presión (kPa)" },
                params: { h: { min: 0, max: 20, step: 0.1, value: 2, slider: false } },
                curves: [{ f: (x) => 101 * Math.exp(-x / H), color: 'blue', width: 3 }],
                points: [{ x: (p) => p.h, y: (p) => 101 * Math.exp(-p.h / H), drag: { x: 'h' }, color: 'coral' }],
                extra: ({ plot, p, s }) => {
                  const y = 101 * Math.exp(-p.h / H);
                  const marks = [[8.85, 'Everest'], [11, "avión de pasajeros"]];
                  return [
                    s('line', { x1: plot.X(p.h), x2: plot.X(p.h), y1: plot.Y(0), y2: plot.Y(y), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }),
                    s('line', { x1: plot.X(0), x2: plot.X(20), y1: plot.Y(50.5), y2: plot.Y(50.5), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '3 6' }),
                    ...marks.flatMap(([x, t]) => [
                      s('circle', { cx: plot.X(x), cy: plot.Y(101 * Math.exp(-x / H)), r: 4, class: 'fl-ink' }),
                      s('text', { x: plot.X(x) + 6, y: plot.Y(101 * Math.exp(-x / H)) - 10, class: 'tick', text: t }),
                    ]),
                  ];
                },
                readout: (p) => r`a ${p.h.toFixed(1)} km: $P = 101\,e^{-${p.h.toFixed(1)}/8} = ${(101 * Math.exp(-p.h / H)).toFixed(1)}$ kPa`,
                goal: (p) => Math.abs(101 * Math.exp(-p.h / H) - 50.5) < 0.8,
                hint: r`Resuelve $e^{-h/8} = \frac12$: $h = 8 \ln 2$.`,
                solution: { h: 5.5 },
              },
              explain: r`$h = 8 \ln 2 \approx 5.5$ km. La mitad del aire de la atmósfera se encuentra por debajo de los 5,5 km y cada 5,5 km más la presión vuelve a reducirse a la mitad. A la altura de crucero de un avión de pasajeros, alrededor de tres cuartas partes de la atmósfera se encuentran debajo de usted.`,
            },
            {
              type: 'numeric',
              title: "La cima del mundo",
              prompt: r`Usando $H = 8$ km, ¿qué fracción de presión a nivel del mar hay en la cima del Everest (8,85 km)? (2 decimales.)`,
              answer: Math.exp(-8.85 / H),
              tol: 0.006,
              wrong: [{ v: 1 - 8.85 / H, tol: 0.01, why: "La presión cae exponencialmente, no en línea recta." }],
              explain: r`$e^{-8.85/8} \approx 0.33$: aproximadamente un tercio del oxígeno en cada respiración. Los escaladores que superan los 8.000 m entran en la "zona de la muerte", donde el cuerpo no puede aclimatarse. Reinhold Messner y Peter Habeler escalaron el Everest por primera vez sin oxígeno embotellado en 1978.`,
            },
            {
              type: 'numeric',
              title: "Noventa por ciento por debajo",
              prompt: r`Con $P = P_0 e^{-h/8\,\text{km}}$, ¿a qué altura la presión es solo **10%** de su valor al nivel del mar? (En km, 1 decimal.)`,
              hint: r`Resuelva $e^{-h/8} = 0.1$ tomando el logaritmo natural de ambos lados: $\frac{h}{8} = \ln 10$.`,
              unit: 'km',
              answer: 8 * Math.log(10),
              tol: 0.06,
              wrong: [{ v: 72, tol: 0.5, why: r`La presión cae exponencialmente, no linealmente. Resuelva $e^{-h/8} = 0.1$, entonces $h = 8\ln 10$.` }],
              explain: r`$h = 8 \ln 10 \approx 18.4$ km. Nueve décimas partes de todo el aire de la atmósfera se encuentran por debajo de esa altura, aproximadamente el doble de la altura del Everest. Aviones espías y globos meteorológicos sobrevuelan una fina franja de la atmósfera.`,
            },
            {
              type: 'numeric',
              title: "En altitud de crucero",
              prompt: r`La presión cae aproximadamente como $e^{-h/8\,\text{km}}$. Los aviones de pasajeros navegan a unos 11 km. ¿Qué porcentaje de la presión del nivel del mar queda allí? (Número entero más cercano).`,
              unit: '%',
              answer: 100 * Math.exp(-11 / 8),
              tol: 0.6,
              explain: r`$e^{-11/8} \approx 25\%$. Por eso las cabinas están presurizadas (al equivalente de unos 2 km de altitud) y las máscaras de oxígeno caen si se pierde la presión.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Té en el Everest",
              prompt: r`En la cima del Everest el agua hierve a unos 70 °C. ¿Por qué?`,
              choices: [
                { t: "La ebullición ocurre cuando la presión del vapor es igual a la presión del aire; con sólo un tercio de la presión, una temperatura más baja es suficiente", ok: true },
                { t: "El aire frío roba el calor.", why: "El aire frío ralentiza el calentamiento, pero el punto de ebullición disminuye debido a la baja presión." },
                { t: "El agua es diferente allá arriba.", why: "Es la misma agua; la presión circundante establece el punto de ebullición." },
              ],
              explain: r`Las burbujas de vapor sólo se pueden formar cuando la presión de vapor del agua coincide con la presión que la empuja hacia abajo. A un tercio de atmósfera, esto ocurre cerca de los 70 °C, demasiado frío para una taza de té adecuada o para cocinar pasta rápidamente. Las ollas a presión hacen lo contrario: elevan el punto de ebullición hasta unos 120 °C.`,
            },
          ],
          recap: [
            "La presión es el peso del aire que está arriba.",
            r`Cae exponencialmente: $P = P_0 e^{-h/H}$, con $H \approx 8$ km.`,
            "La presión se reduce a la mitad aproximadamente cada 5,5 km.",
          ],
        },
        {
          id: 'lapse',
          title: "Por qué las montañas son frías",
          summary: "El aire ascendente se enfría",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "La tasa de retraso",
              body: r`El aire se calienta principalmente desde **abajo**, por el suelo iluminado por el sol, no directamente por la luz solar. Y el aire que sube pasa a una presión más baja, por lo que se **expande**. Hacer a un lado el aire circundante consume parte de su propia energía, por lo que se **enfría**, aunque no sale calor.

Para aire seco, la velocidad de enfriamiento resulta como $\frac{g}{c_p}$, donde $c_p \approx 1005$ J/(kg·K) es el calor específico del aire:
$$\frac{9.8 \text{ m/s}^2}{1005 \text{ J/(kg·K)}} \approx 9.8 \text{ °C por km}$$
Esta es la **tasa de caída adiabática seca**. El aire que desciende se calienta al mismo ritmo. La atmósfera real tiene un promedio de **6,5 °C por km**, porque la humedad y la mezcla complican las cosas.`,
            },
            {
              type: 'mcq',
              title: "¿Más cerca del Sol?",
              prompt: r`Las cimas de las montañas están más cerca del Sol, pero son más frías que los valles. ¿Cuál es la razón principal?`,
              choices: [
                { t: "El aire ascendente se expande a medida que cae la presión y el gas en expansión se enfría.", ok: true },
                { t: "La luz del sol es más débil en la altitud.", why: "En realidad, la luz del sol es más fuerte en la altitud (menos aire para pasar). El enfriamiento proviene de la expansión." },
                { t: "El aire frío sube", why: "Es aire cálido el que sube. A medida que asciende, se expande y se enfría." },
              ],
              explain: r`El aire se calienta principalmente desde abajo, a través del suelo. Cuando una bolsa de aire se eleva, la presión circundante cae, por lo que el aire se expande, alejando su entorno. Eso requiere energía, que proviene de la propia energía térmica del aire, por lo que se enfría. Un proceso sin intercambio de calor como este se llama **adiabático**.`,
            },
            {
              type: 'numeric',
              title: "Un paquete en ascenso",
              prompt: r`El aire seco a 25 °C se eleva 2 km por la ladera de una montaña. ¿Cuál es su temperatura en la cima? (Utilice 9,8 °C por km.)`,
              unit: '°C',
              answer: 25 - 19.6,
              tol: 0.1,
              wrong: [{ v: 15.2, tol: 0.1, why: "Eso es por 1 km. Subió 2 km." }, { v: 44.6, tol: 0.1, why: "El aire ascendente se enfría; no calienta." }],
              explain: r`$25 - 2 \times 9.8 = 5.4$ °C. Muchas montañas en los trópicos tienen nieve en la cima exactamente por esta razón: la cumbre del Kilimanjaro, de casi 6 km de altura, se encuentra justo al sur del ecuador.`,
            },
            {
              type: 'numeric',
              title: "Calentamiento mientras se hunde",
              prompt: r`El aire seco que desciende se comprime y se calienta a unos 9,8 °C por kilómetro. El aire a -10 °C, a 3 km de altura, desciende hasta el nivel del mar sin ganar ni perder calor. ¿Cuál es su temperatura allí? (1 decimal).`,
              unit: '°C',
              answer: -10 + 3 * 9.8,
              tol: 0.05,
              wrong: [{ v: -10 - 3 * 9.8, tol: 0.1, why: "El aire que desciende se comprime, por lo que se calienta en lugar de enfriarse." }],
              explain: r`$-10 + 29.4 = 19.4$ °C. No es necesario que entre calor: sólo la compresión lo calienta. Por eso el aire que se hunde bajo un sistema de alta presión es cálido y seco, y por eso los vientos que soplan desde las laderas de las montañas (vientos Chinook y Foehn) se sienten tan cálidos.`,
            },
            {
              type: 'interactive',
              title: "Haciendo un viento cálido",
              body: r`Se empuja aire a 20°C sobre una montaña. El aire seco ascendente se enfría 9,8 °C por kilómetro; Por encima de la base de las nubes (a 1 km aquí), la condensación libera calor, por lo que se enfría sólo unos 6 °C por km. En el otro lado desciende seco y se calienta 9,8 °C por kilómetro. Encuentra la altura de la montaña que transporta aire de **30 °C** al valle más alejado.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, height: 280, axes: { ylabel: "altura (km)", yticks: 1, xticks: 20 },
                params: { H: { min: 1, max: 4.5, step: 0.01, value: 2, label: "altura de la montaña", color: 'amber', format: (v) => `${v.toFixed(2)} km` } },
                extra: ({ plot, p, s }) => { const Ts = 20 - 9.8 - 6 * (p.H - 1), Tl = Ts + 9.8 * p.H, T = (x, y, t, c) => s('text', { x: plot.X(x), y: plot.Y(y), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: c, text: t }); return [s('path', { d: `M${plot.X(1)} ${plot.Y(0)} L${plot.X(5)} ${plot.Y(p.H)} L${plot.X(9)} ${plot.Y(0)} Z`, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 }), s('rect', { x: plot.X(1 + 4 / p.H), y: plot.Y(p.H + 0.3), width: plot.X(5) - plot.X(1 + 4 / p.H), height: plot.Y(1) - plot.Y(p.H + 0.3), rx: 12, class: 'fl-muted', opacity: 0.35 }), T(0.8, 0.25, '20.0 °C', 'var(--blue)'), T(2.2, 1.15, `${(20 - 9.8).toFixed(1)} °C`, 'var(--blue)'), T(5, p.H + 0.45, `${Ts.toFixed(1)} °C`, 'var(--ink-2)'), T(9.2, 0.25, `${Tl.toFixed(1)} °C`, 'var(--coral)')]; },
                readout: (p) => { const Ts = 20 - 9.8 - 6 * (p.H - 1); return `cumbre **${Ts.toFixed(1)} °C** · valle lejano **${(Ts + 9.8 * p.H).toFixed(1)} °C**`; },
                goal: (p) => Math.abs(20 - 9.8 - 6 * (p.H - 1) + 9.8 * p.H - 30) < 0.1,
                hint: "Cada kilómetro ascendido en una nube gana una ganancia neta de 9,8 − 6 = 3,8 °C cuando el aire vuelve a descender.",
                solution: { H: 3.63 },
              },
              explain: r`La ganancia neta es $3.8$ °C por cada km de ascenso nublado, por lo que necesitas $10/3.8 \approx 2.6$ km por encima de la base de las nubes: una montaña de **3,6 km**. La humedad que llueve en el lado de barlovento deja el aire más cálido y seco: este es el viento foehn (o chinook).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El devorador de nieve",
              prompt: r`El aire húmedo se eleva sobre una cadena montañosa. A medida que se enfría, su vapor de agua se condensa en nubes y lluvia, liberando calor, por lo que se enfría a sólo unos 5 °C por kilómetro en su camino hacia arriba. Al otro lado desciende como aire seco. ¿Qué ocurre?`,
              choices: [
                { t: "En el descenso se calienta a 9,8 °C por kilómetro y llega más cálido y seco que al principio.", ok: true },
                { t: "Llega exactamente a su temperatura inicial.", why: "Se enfrió lentamente subiendo (la condensación liberó calor) pero se calienta rápidamente bajando, por lo que termina más cálido." },
                { t: "Llega más frío, porque las montañas están frías.", why: "El aire que desciende se comprime y se calienta." },
              ],
              explain: r`Subir 3 km a 5 °C/km y bajar 3 km a 9,8 °C/km da un calentamiento neto de aproximadamente 14 °C. Estos vientos cálidos y secos se denominan vientos **föhn** en los Alpes y **chinooks** en las Montañas Rocosas, donde pueden elevar las temperaturas 20 °C en horas y derretir la nieve tan rápido que "chinook" a veces se traduce como "devorador de nieve".`,
            },
          ],
          recap: [
            "El aire ascendente se expande y enfría adiabáticamente.",
            r`Velocidad de caída adiabática seca: $g/c_p \approx 9.8$ °C por km.`,
            "La condensación ralentiza el enfriamiento, lo que provoca vientos cálidos föhn en el lado de sotavento de las montañas.",
          ],
        },
      ],
    },
    {
      title: "Nubes y viento",
      summary: "Vapor de agua y aire en movimiento.",
      lessons: [
        {
          id: 'clouds',
          title: "Punto de rocío y nubes",
          summary: "Cuando el vapor se condensa",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Saturación",
              body: r`Las moléculas de agua escapan constantemente del agua líquida y regresan a ella. Cuando las dos tasas se equilibran, el aire está **saturado**. La presión de vapor en el momento de saturación depende en gran medida de la temperatura: aumenta aproximadamente un 7 % por °C, aproximadamente **duplicándose** cada 10 °C.

**Humedad relativa** compara la presión de vapor real con el valor de saturación a la temperatura actual. Si el aire se enfría sin cambiar su contenido de agua, la humedad relativa aumenta hasta alcanzar el 100% en el **punto de rocío**. Debajo de eso, el vapor se condensa en rocío, niebla o nubes.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra el punto de rocío",
              prompt: r`Una bolsa de aire a 25 °C tiene una presión de vapor de 14 hPa (la línea discontinua). Déjalo enfriar hasta que se sature.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 35, ymin: 0, ymax: 60, grid: 5, gridY: 10, height: 300, padL: 48,
                axes: { xlabel: "temperatura (°C)", ylabel: "presión de vapor (hPa)", xAt: -5 },
                params: { T: { min: -5, max: 30, step: 0.5, value: 25, label: "temperatura del aire", color: 'blue', format: (v) => `${fix(v, 1)} °C` } },
                curves: [{ f: (x) => es(x), color: 'violet', width: 3 }, { f: () => E_AIR, color: 'coral', dash: true }],
                points: [{ x: (p) => p.T, y: () => E_AIR, color: 'blue' }],
                readout: (p) => {
                  const rh = (100 * E_AIR) / es(p.T);
                  return rh >= 99 ? `Humedad relativa **100%**: saturada, comienza la condensación.` : `saturación a ${fix(p.T, 1)} °C: ${es(p.T).toFixed(1)} hPa, humedad relativa **${rh.toFixed(0)}%**`;
                },
                goal: (p) => Math.abs(p.T - 12) < 0.3,
                hint: "Deslice el punto azul hacia la izquierda a lo largo de la línea discontinua hasta que se encuentre con la curva de saturación violeta.",
                solution: { T: 12 },
              },
              explain: r`El punto de rocío es **12 °C**: allí, la presión de vapor de saturación equivale a los 14 hPa realmente presentes. A 25 °C, el mismo aire tiene una humedad relativa de sólo $14 / 31.6 \approx 44\%$. La misma cantidad de agua puede resultar seca o bochornosa según la temperatura.`,
            },
            {
              type: 'numeric',
              title: "Base de la nube",
              prompt: r`El aire ascendente se enfría a unos 9,8 °C por km, mientras que su punto de rocío desciende más lentamente, aproximadamente 1,8 °C por km. Entonces, la brecha entre la temperatura y el punto de rocío se cierra a aproximadamente 8 °C por km, lo que significa que las nubes se forman aproximadamente **125 m más altas por cada 1 °C de brecha** en el suelo. Si hace 20 °C con un punto de rocío de 12 °C, ¿a qué altura se formarán los cúmulos?`,
              unit: 'm',
              answer: 1000,
              tol: 10,
              wrong: [{ v: 125, why: "Eso es para una diferencia de 1 °C. Aquí la brecha es 20 − 12 = 8 °C." }, { v: 2500, why: "Utiliza la diferencia entre la temperatura y el punto de rocío (8 °C), no la temperatura en sí." }],
              explain: r`Espacio $= 20 - 12 = 8$ °C, por lo que la base es de aproximadamente $8 \times 125 = 1000$ m. Por eso los cúmulos de verano tienen fondos tan planos: el aire que se eleva en todas partes alcanza su punto de rocío a la misma altura.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué el aire ascendente produce nubes?",
              prompt: r`¿Por qué se forman nubes cuando se eleva aire húmedo?`,
              choices: [
                { t: r`Se expande y se enfría hasta que ya no puede retener todo su vapor de agua, que se condensa en pequeñas partículas.`, ok: true },
                { t: r`Se acerca a la fría atmósfera superior, que lo congela.`, why: r`El enfriamiento proviene principalmente de la propia expansión del aire, no del contacto con aire más frío.` },
                { t: r`El vapor es empujado hacia arriba por una presión más alta.`, why: r`La presión es menor en altura. Una presión más baja permite que el aire se expanda y se enfríe.` },
              ],
              explain: r`La presión de vapor de saturación cae abruptamente a medida que baja la temperatura, por lo que el aire que se enfría alcanza su punto de rocío y las gotas se condensan en partículas de polvo, sal y humo (núcleos de condensación de nubes). Las bases de las nubes planas marcan la altura donde el aire ascendente alcanza su punto de rocío.`,
            },
            {
              type: 'numeric',
              title: "El aire caliente retiene más",
              prompt: r`La cantidad de vapor de agua que el aire puede contener aproximadamente se duplica por cada 10 °C de calentamiento. ¿Aproximadamente cuántas veces más puede contener el aire a 30 °C que el aire a 10 °C?`,
              answer: 4,
              explain: r`Dos duplicaciones: $2 \times 2 = 4$. Es por eso que el aire tropical trae lluvias tan intensas y por qué un clima más cálido significa aguaceros más intensos (alrededor de un 7% más de humedad por grado).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Humedad relativa",
              prompt: r`El aire a 30 °C (presión de vapor de saturación de 42,4 hPa) retiene el vapor de agua a 21,2 hPa. ¿Cuál es su humedad relativa?`,
              unit: '%',
              answer: 50,
              wrong: [{ v: 200, why: "Divide la presión de vapor real por el valor de saturación." }],
              explain: r`$\frac{21.2}{42.4} = 50\%$. Dado que la presión de saturación se duplica aproximadamente cada 10 °C, el mismo aire enfriado a unos 20 °C estaría cerca del 100%: brumoso y húmedo. Por eso las mañanas están húmedas incluso después de las tardes secas.`,
            },
          ],
          recap: [
            "La presión de vapor de saturación aproximadamente se duplica cada 10 °C.",
            "El punto de rocío es la temperatura a la que el aire se satura.",
            "La base de las nubes es de unos 125 m por cada °C de diferencia entre la temperatura y el punto de rocío.",
          ],
        },
        {
          id: 'wind',
          title: "¿Por qué sopla el viento?",
          summary: "Cómo se forma una brisa y cómo la rotación de la Tierra desvía el viento.",
          icon: 'right',
          intro: [
            {
              type:'explain', title:'El mismo sol, dos temperaturas',
              body:'Imagina que sales del agua y pisas la arena a primera hora de la tarde. Mira los dos termómetros del dibujo. ¿En qué superficie sentirías más calor en los pies?',
              widget:escenaCostera(false),
              after:'Aquí la arena está 12 °C más caliente que el agua. Durante el día, la superficie de la playa suele calentarse más deprisa. El agua necesita más energía para calentarse y las olas mezclan el agua de la superficie con la que hay debajo.',
            },
            {
              type:'explain', title:'¿Qué le pasa al aire sobre la arena?',
              body:'La arena caliente calienta el aire que la toca. Al calentarse, ese aire se expande: la misma cantidad de aire ocupa más espacio. Eso significa que es **menos denso**. Un litro de ese aire tiene menos masa que un litro del aire más fresco de alrededor a la misma presión.',
              after:'El aire más cálido tiende a subir entre el aire más fresco. Ya tenemos un movimiento hacia arriba. Falta explicar por qué, además, sientes aire que llega de lado.',
            },
            {
              type:'explain', title:'Sigue la flecha que llega a la playa',
              body:'El aire ejerce un empuje sobre cada superficie. Llamamos **presión** al empuje por unidad de superficie. Cuando se establece esta circulación, cerca del suelo la presión sobre el mar es un poco mayor que sobre la playa. El empuje desde el lado del mar es mayor y acelera el aire hacia tierra.',
              widget:escenaCostera(true),
              after:'Pon el dedo en el mar y sigue la flecha horizontal. Esa corriente de aire que notarías en la cara es la **brisa marina**. La flecha vertical muestra lo que ocurre después sobre la playa.',
            },
          ],
          steps: [
            {
              type: 'mcq',
              title: "La brisa del mar",
              prompt: r`Estás en la orilla con el mar a tu izquierda. La arena lleva varias horas calentándose al sol y se ha formado una brisa marina. Si sueltas una pompa de jabón cerca del suelo, ¿hacia dónde empezará a moverse?`,
              choices: [
                { t:'Hacia la derecha, tierra adentro.', ok:true },
                { t:'Hacia la izquierda, mar adentro.', why:'Ese sería el sentido contrario. Sigue el aire cerca de tus pies: viene del mar, que en este caso está a tu izquierda.' },
                { t:'En vertical desde el punto donde la sueltas.', why:'El aire asciende sobre la playa caliente. La pregunta sitúa la pompa en la orilla, en la corriente que llega desde el mar.' },
              ],
              hint:'Localiza la pompa en el dibujo anterior. ¿Qué flecha pasa cerca del suelo en la orilla?',
              explain:'La brisa viene del mar y lleva la pompa hacia la playa, a tu derecha. Por la noche, si la tierra se enfría más que el agua y el viento general es débil, puede formarse una brisa en sentido contrario.',
            },
            {
              type: 'numeric',
              title: "Empujado por la presión",
              body: r`**Ejemplo resuelto.** Dos puntos están a 50 000 m de distancia. La presión difiere en 60 Pa (pascales). Por cada metro, la diferencia media es $60/50\,000 = 0{,}0012$ Pa/m. Esa diferencia por distancia se llama **gradiente de presión**.

Para obtener la magnitud de la **aceleración** $a$, dividimos esa cantidad entre la densidad del aire $\rho$ (masa por volumen). Si $\rho=1{,}2$ kg/m³, sale $a=0{,}001$ m/s². Eso significa que la rapidez aumenta 0,001 m/s cada segundo. Desde el reposo, tras 100 s con esa aceleración, llega a $0{,}1$ m/s.

Ahora cambian la distancia, la presión y el tiempo. En la fórmula, $\Delta P$ es la magnitud de la diferencia de presión y $\Delta x$ es la distancia en metros.`,
              prompt: r`El aire parte del reposo. La diferencia de presión entre dos lugares separados por 100 km es de 1 hPa (100 Pa). Para aire con una densidad de 1,2 kg/m³, la aceleración es $a = \dfrac{\Delta P}{\rho\, \Delta x}$. Si no actuara nada más, ¿a qué velocidad (en m/s) se movería el aire después de una hora?`,
              unit: 'm/s',
              answer: (100 / (1.2 * 1e5)) * 3600,
              tol: 0.05,
              wrong: [{ v: 100 / (1.2 * 1e5), relTol: 0.05, why: "Esa es la aceleración en m/s². Multiplica por los 3600 segundos de una hora." }],
              explain: r`$a = \frac{100}{1.2 \times 10^5} \approx 8.3 \times 10^{-4}$ m/s², y después de 3600 s la velocidad es $\approx 3$ m/s. Un pequeño gradiente de presión, que actúa durante horas, genera un viento real. Pero a gran escala algo más pronto se hace cargo...`,
            },
            { /*anim:weather*/
              type: 'explain',
              kicker: "Explora",
              title: "Cómo se desvía el viento",
              body: r`Una parcela de aire comienza en reposo entre una zona de {blue:alta presión} al sur y otra de {coral:baja presión} al norte en el hemisferio norte. La diferencia de presión lo empuja hacia el norte. El giro de la Tierra desvía el aire en movimiento hacia la **derecha**. Sigue su camino.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 30, ymin: -0.9, ymax: 3.1, grid: false, axes: false, height: 260,
                animate: { param: 't', speed: 2.2, max: 27, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.min(GEO.length - 1, Math.round(p.t / 0.01)), [x, y, u, w] = GEO[k], els = [];
                  [[-0.6, '1008 hPa'], [0.6, '1004 hPa'], [1.8, '1000 hPa'], [3.0, '996 hPa']].forEach(([yy, lab]) => {
                    els.push(s('line', { x1: plot.X(-1), x2: plot.X(30), y1: plot.Y(yy), y2: plot.Y(yy), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '6 6' }));
                    els.push(s('text', { x: plot.X(29.8), y: plot.Y(yy) - 4, 'text-anchor': 'end', class: 'tick', text: lab }));
                  });
                  els.push(s('text', { x: plot.X(-0.6), y: plot.Y(2.75), class: 'halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:800;fill:var(--coral)', text: 'BAJA' }));
                  els.push(s('text', { x: plot.X(-0.6), y: plot.Y(-0.75), class: 'halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:800;fill:var(--blue)', text: 'ALTA' }));
                  const pts = GEO.filter((q, i) => i <= k && i % 5 === 0);
                  els.push(s('path', { d: pts.map(([a, b], i) => `${i ? 'L' : 'M'}${plot.X(a).toFixed(1)} ${plot.Y(b).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 }));
                  // forces on the parcel (drawn in pixels): pressure pushes north, Coriolis pushes at right angles to the right of the motion
                  const cx = plot.X(x), cy = plot.Y(y), sc = 32, sp = Math.hypot(u, w);
                  const arr = (dx, dy, col) => { const x2 = cx + dx * sc, y2 = cy - dy * sc, a = Math.atan2(y2 - cy, x2 - cx); return [s('line', { x1: cx, y1: cy, x2, y2, stroke: `var(--${col})`, 'stroke-width': 3 }), s('path', { d: `M${x2} ${y2}L${x2 - 9 * Math.cos(a - 0.4)} ${y2 - 9 * Math.sin(a - 0.4)}M${x2} ${y2}L${x2 - 9 * Math.cos(a + 0.4)} ${y2 - 9 * Math.sin(a + 0.4)}`, stroke: `var(--${col})`, 'stroke-width': 3 })]; };
                  els.push(arr(0, 1, 'blue'));
                  if (sp > 0.05) els.push(arr(w, -u, 'coral'));
                  els.push(s('circle', { cx, cy, r: 7, class: 'fl-violet', stroke: 'var(--card)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => { const k = Math.min(GEO.length - 1, Math.round(p.t / 0.01)), [, , u, w] = GEO[k], ang = (Math.atan2(w, u) * 180) / Math.PI; return `{blue:empuje de presión} · {coral:empuje de Coriolis} · dirección del viento: ${fix(Math.abs(ang), 0)}° ${ang >= 0 ? "hacia" : "lejos de"} la mínima, medida desde las isobaras`; },
              },
              after: r`La parcela se dirige hacia el nivel bajo, pero a medida que gana velocidad, el empuje de Coriolis crece y lo gira hacia la derecha, hasta que los dos empujes se equilibran: la presión empuja hacia el norte, Coriolis empuja hacia el sur. Luego el viento sopla **a lo largo** de las isobaras, con baja presión a su izquierda: el viento **geostrófico**. (Si se lo dejara solo, seguiría girando alrededor de ese equilibrio para siempre; aquí se permite que los bucles se desvanezcan). Ésa es la ley de Buys Ballot: en el hemisferio norte, párese de espaldas al viento y la baja presión esté a su izquierda.`,
            },
            {
              type: 'mcq',
              title: "A lo largo de las isobaras",
              prompt: r`En los mapas meteorológicos, los vientos a gran escala soplan casi **a lo largo** de las líneas de igual presión (isobaras), no directamente de alta a baja presión. ¿Por qué?`,
              choices: [
                { t: "El efecto Coriolis desvía el aire en movimiento hasta equilibrar la fuerza de presión, por lo que el viento fluye paralelo a las isobaras.", ok: true },
                { t: "Las montañas dirigen todos los vientos", why: "Las montañas importan a nivel local, pero el patrón también se aplica a los océanos abiertos. Es la rotación de la Tierra." },
                { t: "Los mapas meteorológicos están dibujados incorrectamente", why: "Los mapas tienen razón: sobre la tierra, los vientos realmente siguen las isobaras." },
              ],
              explain: r`El aire comienza a fluir hacia baja presión, pero el efecto Coriolis lo desvía (hacia la derecha en el hemisferio norte) hasta que las dos fuerzas se equilibran. El resultado, llamado **viento geostrófico**, fluye a lo largo de las isobaras. Esa es la ley de Buys Ballot (1857): en el hemisferio norte, párese de espaldas al viento y la baja presión esté a su **izquierda**. Cerca del suelo, la fricción permite que el viento atraviese ligeramente las isobaras hacia la baja.`,
            },
            {
              type: 'numeric',
              title: "El viento geostrófico",
              prompt: r`Cuando la fuerza de presión equilibra la fuerza de Coriolis, la velocidad del viento es $v = \dfrac{\Delta P}{\rho f \Delta x}$, donde $f = 2\Omega\sin(\text{latitud})$ es el **parámetro de Coriolis**. A 45° de latitud $f \approx 1.03 \times 10^{-4}$ s⁻¹. Para los mismos 100 Pa por 100 km y $\rho = 1.2$ kg/m³, ¿cuál es la velocidad del viento? (1 decimal).`,
              unit: 'm/s',
              answer: 100 / (1.2 * 1.03e-4 * 1e5),
              tol: 0.06,
              wrong: [{ v: (100 / (1.2 * 1e5)) * 3600, tol: 0.1, why: "Esa es la velocidad después de una hora sin efecto Coriolis. Utilice la fórmula del equilibrio." }],
              hint: r`$v = \dfrac{100}{1.2 \times 1.03 \times 10^{-4} \times 10^5}$.`,
              explain: r`$v \approx 8.1$ m/s, una brisa fresca, que sopla **a lo largo** de las isobaras en lugar de a través de ellas. Las isobaras muy juntas en un mapa meteorológico significan vientos fuertes; los muy espaciados significan calma.`,
            },
            {
              type: 'interactive',
              title: "Viento y latitud",
              body: r`Para el mismo gradiente de presión (1 hPa por 100 km), la velocidad del viento geostrófico es $v = \frac{1}{\rho f}\frac{\Delta p}{\Delta x}$, donde $f = 2\Omega\sin\varphi$ es el parámetro de Coriolis. A 45° eso da unos 8 m/s. Encuentra la latitud donde el mismo gradiente genera un viento **dos veces** más rápido.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: 0, ymax: 50, grid: false, height: 260, axes: { xlabel: "latitud (°)", ylabel: "velocidad del viento (m/s)", xticks: 15, yticks: 10 },
                params: { lat: { min: 5, max: 90, step: 0.1, value: 60, label: "latitud", color: 'teal', format: (v) => `${v.toFixed(1)}°` } },
                curves: [{ f: (x) => 100 / (1.2 * 2 * 7.292e-5 * Math.sin((x * Math.PI) / 180) * 1e5), color: 'violet', width: 3, from: 1 }, { f: () => 2 * 100 / (1.2 * 2 * 7.292e-5 * Math.sin(Math.PI / 4) * 1e5), color: 'teal', dash: true }],
                points: [{ x: (p) => p.lat, y: (p) => 100 / (1.2 * 2 * 7.292e-5 * Math.sin((p.lat * Math.PI) / 180) * 1e5), color: 'coral' }],
                readout: (p) => { const f = 2 * 7.292e-5 * Math.sin((p.lat * Math.PI) / 180); return `f = ${(f * 1e4).toFixed(3)} × 10⁻⁴ /s · viento **${(100 / (1.2 * f * 1e5)).toFixed(1)} m/s**`; },
                goal: (p) => { const v = (x) => 1 / Math.sin((x * Math.PI) / 180); return Math.abs(v(p.lat) / v(45) - 2) < 0.01; },
                hint: "Necesitas que sen φ sea la mitad de sen 45° ≈ 0,354.",
                solution: { lat: 20.7 },
              },
              explain: r`$\sin\varphi = 0.354$ da alrededor de **21°**. Cerca del ecuador, el efecto Coriolis se desvanece, por lo que el equilibrio geostrófico se rompe: las diferencias de presión simplemente se rellenan en lugar de impulsar los vientos a su alrededor. Esta es también la razón por la que los huracanes no pueden formarse dentro de unos 5° del ecuador.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "No hay huracanes en el ecuador",
              prompt: r`Los huracanes casi nunca se forman dentro de unos 5° del ecuador, aunque el mar allí esté muy cálido. ¿Por qué?`,
              choices: [
                { t: "El efecto Coriolis desaparece en el ecuador, por lo que el aire que se precipita hacia un nivel bajo no se puede hacer girar", ok: true },
                { t: "El ecuador tiene muy poco vapor de agua.", why: "El aire ecuatorial es muy húmedo. El ingrediente que falta es el giro." },
                { t: "Los huracanes son arrastrados por los vientos alisios", why: "Los vientos alisios dirigen los huracanes, pero la razón por la que no pueden formarse es la falta del efecto Coriolis." },
              ],
              explain: r`$f = 2\Omega\sin(\text{latitud})$ es cero en el ecuador. Sin él, el aire simplemente fluye hacia un nivel bajo y lo llena, en lugar de girar en espiral a su alrededor. Los huracanes giran en el sentido contrario a las agujas del reloj en el hemisferio norte y en el sentido de las agujas del reloj en el sur, y ningún huracán ha cruzado nunca el ecuador.`,
            },
          ],
          recap: [
            "El calentamiento desigual crea diferencias de presión que impulsan los vientos.",
            "La brisa marina llega a la costa durante el día porque la tierra se calienta más rápido que el agua.",
            "Los vientos a gran escala siguen isobaras debido al efecto Coriolis (equilibrio geostrófico).",
          ],
        },
      ],
    },
    {
      title: "Clima extremo",
      summary: "Tormentas y huracanes.",
      lessons: [
        {
          id: 'storms',
          title: "Tormentas",
          summary: "Aire ascendente, granizo y relámpagos",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Combustible para tormentas",
              body: r`Cuando el aire ascendente permanece más caliente que su entorno, la flotabilidad lo sigue empujando hacia arriba, cada vez más rápido. Los meteorólogos miden esto con **CAPE** (energía potencial convectiva disponible), en julios por kilogramo de aire. Si toda ella se convirtiera en energía cinética, la velocidad de la corriente ascendente sería
$$w = \sqrt{2\,\text{CAPE}}$$
Las corrientes ascendentes reales son más lentas porque el aire ascendente se mezcla con su entorno y arrastra la lluvia, pero la idea es la misma.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Lo suficientemente fuerte como para granizar",
              prompt: r`Para sostener grandes granizos, una tormenta necesita corrientes ascendentes de alrededor de **40 m/s**. Encuentra el CAPE que daría esa velocidad en el caso ideal.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4000, ymin: 0, ymax: 100, grid: 500, gridY: 10, height: 250, axes: { xlabel: "CABO (J/kg)", ylabel: "velocidad de corriente ascendente (m/s)" },
                params: { c: { min: 100, max: 4000, step: 50, value: 2500, slider: false } },
                curves: [{ f: (x) => updraft(x), color: 'violet', width: 3 }, { f: () => 40, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.c, y: (p) => updraft(p.c), drag: { x: 'c' }, color: 'teal' }],
                readout: (p) => r`CAPE ${p.c} J/kg: corriente ascendente ideal $\sqrt{2 \times ${p.c}} = ${updraft(p.c).toFixed(1)}$ m/s`,
                goal: (p) => Math.abs(updraft(p.c) - 40) < 0.3,
                hint: r`Resuelve $\sqrt{2\,\text{CAPE}} = 40$.`,
                solution: { c: 800 },
              },
              explain: r`CAPE $= \frac{40^2}{2} = 800$ J/kg, un día moderadamente inestable. En las Grandes Llanuras de Estados Unidos, la CAPE puede superar los 4.000 J/kg, provocando tormentas de supercélulas con granizo del tamaño de una toronja.`,
            },
            {
              type: 'numeric',
              title: "Contando hasta el trueno",
              prompt: r`Ves un relámpago y escuchas el trueno 9 segundos después. El sonido viaja a unos 340 m/s, mientras que la luz llega casi instantáneamente. ¿A qué distancia estuvo el impacto, en kilómetros? (1 decimal).`,
              unit: 'km',
              answer: 9 * 0.34,
              tol: 0.05,
              wrong: [{ v: 3060, tol: 10, why: "Eso está en metros; convertir a km." }],
              explain: r`$9 \times 340 \approx 3{,}060$ m $\approx 3.1$ km. Regla general: divide los segundos por 3 para kilómetros (o por 5 para millas). Si la brecha es inferior a 30 segundos, estás dentro del alcance del siguiente ataque: busca refugio.`,
            },
            {
              type: 'mcq',
              title: "Como crece el granizo",
              prompt: r`Corta un granizo grande por la mitad y verás capas, como una cebolla. ¿Qué graban?`,
              choices: [
                { t: "La tormenta sube y baja: gana capas de hielo cada vez que fuertes corrientes ascendentes la levantan", ok: true },
                { t: "Años de crecimiento", why: "Un granizo se forma en minutos, dentro de una sola tormenta." },
                { t: "Diferentes tipos de agua", why: "Las capas difieren en la rapidez con la que el hielo se congeló, claro o nublado, en cada viaje." },
              ],
              explain: r`El granizo crece cuando las gotas sobreenfriadas se congelan sobre él. Cada ciclo agrega una capa, hasta que la piedra es demasiado pesada para la corriente ascendente y cae. El granizo más pesado jamás registrado, ocurrido en Bangladesh en 1986, pesó alrededor de 1 kg.`,
            },
            {
              type: 'numeric',
              title: "Energía en una tormenta",
              prompt: r`Una tormenta condensa alrededor de $10^8$ kg de vapor de agua, liberando 2,26 MJ por kg en forma de calor. ¿Cuántos kilotones de TNT son eso? (1 kilotón $= 4.18 \times 10^{12}$ J; número entero más cercano).`,
              unit: 'kt',
              answer: 1e8 * 2.26e6 / 4.184e12,
              tol: 1,
              explain: r`$\frac{2.26 \times 10^{14}}{4.18 \times 10^{12}} \approx 54$ kilotones, el valor de varias bombas atómicas, se liberan suavemente como calor que impulsa las corrientes ascendentes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Más caliente que el sol",
              prompt: r`Un canal de rayos calienta el aire a unos 30.000 K en microsegundos. La superficie del Sol está a unos 5.800 K. ¿Cuántas veces más caliente es el canal del rayo? (1 decimal).`,
              unit: '×',
              answer: 30000 / 5800,
              tol: 0.06,
              wrong: [{ v: 24200, why: "Divide, no restes." }],
              explain: r`$\frac{30{,}000}{5{,}800} \approx 5.2$ veces. El aire se expande explosivamente, creando la onda de choque que escuchamos en forma de trueno. La Tierra ve entre 40 y 50 relámpagos por segundo.`,
            },
          ],
          recap: [
            r`Velocidad de corriente ascendente ideal $w = \sqrt{2\,\text{CAPE}}$.`,
            "Divide los segundos del destello al estallido por 3 para los kilómetros.",
            "El granizo crece en capas en viajes a través de fuertes corrientes ascendentes.",
          ],
        },
        {
          id: 'hurricanes',
          title: "Huracanes",
          summary: "Motores térmicos sobre océanos cálidos",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Impulsado por agua tibia",
              body: r`Un huracán (tifón o ciclón tropical) es una máquina térmica gigante. El agua cálida del océano, de al menos unos 26,5 °C, se evapora en el aire; A medida que ese aire húmedo se eleva en tormentas imponentes, el vapor se condensa y libera calor latente que alimenta la tormenta. El aire gira en espiral hacia la baja presión en el centro, impulsado por el efecto Coriolis.`,
            },
            {
              type: 'mcq',
              title: "Temporada de huracanes",
              prompt: r`En el Atlántico norte, la temporada de huracanes alcanza su punto máximo a principios de septiembre, más de dos meses después del pleno verano. ¿Por qué tan tarde?`,
              choices: [
                { t: "La superficie del mar es más cálida entonces: la enorme capacidad calorífica del agua significa que el océano se mantiene calentándose durante meses después del pleno verano.", ok: true },
                { t: "El efecto Coriolis es más fuerte en septiembre", why: "El efecto Coriolis depende de la latitud y del giro de la Tierra, no de la estación." },
                { t: "El sol es más fuerte en septiembre", why: "La luz del sol alcanza su punto máximo a mediados del verano en junio. El océano se queda atrás." },
              ],
              explain: r`Los huracanes se alimentan de agua cálida (al menos unos 26,5 °C). Debido a que el agua tiene un calor específico tan alto, el mar sigue absorbiendo el calor del verano y alcanza sus semanas más cálidas después del sol más intenso, del mismo modo que la parte más cálida del día llega a media tarde en lugar de al mediodía.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Presión y viento",
              prompt: r`Una regla general vincula la velocidad máxima del viento de un huracán con qué tan lejos está su presión central por debajo de 1010 hPa: $v \approx 7\sqrt{\Delta P}$ m/s (con $\Delta P$ en hPa). Encuentra la caída de presión que produce vientos de **70 m/s**, fuerza de categoría 5.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 150, ymin: 0, ymax: 90, grid: 25, gridY: 10, height: 250, axes: { xlabel: "caída de presión (hPa)", ylabel: "viento superior (m/s)" },
                params: { dp: { min: 5, max: 150, step: 1, value: 40, slider: false } },
                curves: [{ f: (x) => hurricaneWind(x), color: 'violet', width: 3 }, { f: () => 70, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.dp, y: (p) => hurricaneWind(p.dp), drag: { x: 'dp' }, color: 'teal' }],
                readout: (p) => r`presión central ${1010 - p.dp} hPa: vientos máximos alrededor de $${hurricaneWind(p.dp).toFixed(0)}$ m/s ($${(hurricaneWind(p.dp) * 3.6).toFixed(0)}$ km/h)`,
                goal: (p) => Math.abs(hurricaneWind(p.dp) - 70) < 0.4,
                hint: r`Resuelve $7\sqrt{\Delta P} = 70$.`,
                solution: { dp: 100 },
              },
              explain: r`$\Delta P = 100$ hPa, una presión central alrededor de 910 hPa. Los huracanes más intensos jamás registrados, como el tifón Tip (1979, 870 hPa), tuvieron caídas de presión de más de 130 hPa. Dado que la fuerza del viento es $v^2$, los vientos de 70 m/s de Categoría 5 empujan aproximadamente 4 veces más que los 35 m/s de Categoría 1.`,
            },
            {
              type: 'numeric',
              title: "Energía de la lluvia",
              prompt: r`Un huracán podría llover 2 cm de agua por día en un círculo de 300 km de radio. Al condensar cada kilogramo de vapor se liberan 2,3 MJ. ¿Cuánta energía es eso por día, en unidades de $10^{18}$ J? (Agua: 1000 kg/m³; número entero más cercano).`,
              unit: r`$\times 10^{18}$ J`,
              answer: Math.round((Math.PI * 3e5 ** 2 * 0.02 * 1000 * 2.3e6) / 1e18),
              tol: 1,
              wrong: [{ v: Math.round((3e5 ** 2 * 0.02 * 1000 * 2.3e6) / 1e18), tol: 1, why: r`El área del círculo es $\pi r^2$.` }],
              hint: r`Masa de lluvia = área × profundidad × densidad.`,
              explain: r`Área $\approx 2.8 \times 10^{11}$ m², lluvia $\approx 5.7 \times 10^{12}$ kg por día, energía $\approx 1.3 \times 10^{19}$ J por día: alrededor de 150 billones de vatios, muchas veces el consumo total de energía de la humanidad. Sólo una pequeña fracción se convierte en viento.`,
            },
            {
              type: 'numeric',
              title: "El doble de viento",
              prompt: r`El poder del viento (y aproximadamente su potencial de daño) crece con el cubo de su velocidad. ¿Cuántas veces más poderoso es un viento huracanado de 70 m/s que un vendaval de 35 m/s?`,
              answer: 8,
              explain: r`$2^3 = 8$. Es por eso que cada paso en la escala de huracanes trae mucho más daño que proporcionalmente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Recalada",
              prompt: r`¿Por qué los huracanes se debilitan rápidamente una vez que pasan sobre tierra?`,
              choices: [
                { t: "Se quedan sin combustible, el aire cálido y húmedo del océano, y la fricción de la tierra frena los vientos.", ok: true },
                { t: "Las montañas bloquean el efecto Coriolis", why: "El efecto Coriolis no depende del terreno; el suministro de combustible sí lo hace." },
                { t: "La tierra es más fría que el aire.", why: "La tierra puede ser cálida, pero no puede suministrar las enormes cantidades de vapor de agua que necesita la tormenta." },
              ],
              explain: r`Sin la evaporación del agua caliente, la condensación (el motor de la tormenta) disminuye en uno o dos días, aunque las fuertes lluvias aún pueden causar inundaciones devastadoras en el interior. El agua fría tiene el mismo efecto: los huracanes se debilitan ante la estela fría que ellos mismos provocan.`,
            },
          ],
          recap: [
            "Los huracanes son motores térmicos alimentados por el agua tibia del océano y el calor latente.",
            "Necesitan el efecto Coriolis, por lo que no se forman en el ecuador.",
            "Una presión central más baja significa vientos más fuertes; la tierra les corta el combustible.",
          ],
        },
        {
          id: 'forecasting',
          title: "¿Hasta dónde podemos pronosticar?",
          summary: "El caos y los límites de la predicción",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Un error de redondeo",
              body: r`En 1961, Edward Lorenz reinició una simulación meteorológica a mitad de camino, escribiendo un valor de 0,506 en lugar del 0,506127 almacenado en la computadora. En un par de meses simulados, la nueva ejecución parecía completamente diferente a la anterior. La atmósfera es **caótica**: pequeñas diferencias en el estado inicial crecen exponencialmente.

En los modelos meteorológicos actuales, los pequeños errores en el estado inicial aproximadamente **se duplican cada dos días** aproximadamente, hasta que son tan grandes como la variación natural del tiempo de un día a otro. Después de eso, el pronóstico no es mejor que los promedios climáticos.`,
            },
            {
              type: 'numeric',
              title: "Diez días después",
              prompt: r`Si los errores de pronóstico se duplican cada 2 días, ¿en qué factor ha aumentado el error inicial después de 10 días?`,
              answer: 32,
              explain: r`10 días son 5 duplicaciones: $2^5 = 32$. Después de 20 días, se multiplica por mil.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Comprando más días",
              prompt: r`Un pronóstico sigue siendo útil mientras su error esté por debajo de **la mitad** de la propagación natural del clima. Los errores se duplican cada 2 días. Encuentra el error inicial (como porcentaje de ese diferencial) que mantiene el pronóstico útil durante **14 días**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 24, ymin: -3, ymax: 0.3, grid: false, height: 260, axes: { xlabel: "días por delante", ylabel: "error (fracción de la dispersión natural, escala logarítmica)", xticks: 2, yticks: 1, yfmt: (v) => (v === 0 ? '1' : `10^${v}`), yAt: -3 },
                params: { e: { min: 0.1, max: 10, step: 0.01, value: 2, label: "error inicial", color: 'coral', format: (v) => `${v.toFixed(2)}%` } },
                curves: [{ f: (t, p) => Math.min(0, Math.log10((p.e / 100) * 2 ** (t / 2))), color: 'coral', width: 3 }, { f: () => Math.log10(0.5), color: 'teal', dash: true }],
                readout: (p) => { const days = 2 * Math.log2(0.5 / (p.e / 100)); return `útil durante aproximadamente **${days.toFixed(1)} días** (hasta que el error alcance la mitad de la propagación natural)`; },
                goal: (p) => Math.abs(2 * Math.log2(0.5 / (p.e / 100)) - 14) < 0.05,
                hint: r`Necesitas $e_0 \times 2^{14/2} = 0.5$, entonces $e_0 = \frac{0.5}{128}$.`,
                solution: { e: 0.39 },
              },
              explain: r`$e_0 = \frac{0.5}{2^7} \approx 0.0039$: un error inicial de sólo **0,4%** de la variabilidad natural. Cada reducción a la mitad del error inicial compra sólo un tiempo más de duplicación, dos días. Es por eso que mejores satélites y datos mejoran los pronósticos sólo alrededor de un día por década, y por qué un límite de aproximadamente dos semanas parece inevitable.`,
            },
            {
              type: 'mcq',
              title: "Conjuntos",
              prompt: r`Los centros de pronóstico ejecutan su modelo 50 veces desde estados iniciales ligeramente diferentes. ¿Por qué?`,
              choices: [
                { t: "La distribución de los resultados muestra cuán predecible es el clima y ofrece probabilidades como \"70% de probabilidad de lluvia\".", ok: true },
                { t: "Para encontrar el estado inicial correcto", why: "Nunca se podrá saber el estado exacto; en cambio, el conjunto muestra la incertidumbre." },
                { t: "Porque las computadoras cometen errores aleatorios", why: "Las variaciones son deliberadas, para representar incertidumbre en las mediciones." },
              ],
              explain: r`Si las 50 ejecuciones del modelo coinciden, hay poco desacuerdo dentro de ese conjunto. Si divergen, muestran mayor incertidumbre. Todas podrían compartir un mismo sesgo. Así es como se domina el caos en la práctica: no prediciendo un futuro, sino pronosticando las probabilidades.`,
            },
            {
              type: 'numeric',
              title: "Mejores medidas",
              prompt: r`Los ingenieros redujeron el error inicial en un factor de 4. ¿Cuántos días adicionales de pronóstico útil se obtienen con eso?`,
              unit: "dias",
              answer: 4,
              explain: r`Un factor de 4 son dos duplicaciones, cada una de las cuales vale 2 días: **4 días**. El crecimiento exponencial del error significa que enormes mejoras en la medición dan sólo ganancias modestas en el rango.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Tiempo versus clima",
              prompt: r`Si no podemos pronosticar el tiempo más allá de unas dos semanas, ¿cómo pueden los científicos hacer proyecciones del clima con décadas de antelación?`,
              choices: [
                { t: "El clima son las estadísticas del tiempo (promedios y rangos), que dependen de cosas como los gases de efecto invernadero, no del estado exacto actual.", ok: true },
                { t: "Los modelos climáticos son simplemente modelos meteorológicos mucho más precisos.", why: "Tampoco pueden predecir el tiempo en un día concreto del año 2050. Predicen sus estadísticas." },
                { t: "No pueden: las proyecciones climáticas son conjeturas", why: "Los promedios a lo largo de muchos años responden de manera predecible a los cambios en el equilibrio energético, aunque los días individuales no lo hagan." },
              ],
              explain: r`No se puede predecir si lloverá el 3 de julio de 2050, pero sí se puede predecir que los veranos serán más cálidos en promedio si el planeta atrapa más calor, del mismo modo que no se puede predecir el lanzamiento de una moneda, pero sí la frecuencia a largo plazo de una moneda cargada.`,
            },
          ],
          recap: [
            "El ambiente es caótico: los pequeños errores crecen exponencialmente, duplicándose cada dos días.",
            "Cada reducción a la mitad del error inicial permite ganar sólo un tiempo de duplicación, por lo que los pronósticos se limitan a unas dos semanas.",
            "Conjuntos de probabilidades de pronóstico; Las proyecciones climáticas pronostican estadísticas, no días.",
          ],
        },
      ],
    },
  ],
};
