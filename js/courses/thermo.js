import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const f2 = (v) => (Math.round(v * 100) / 100).toString();

// heat pump delivering 35 °C water, achieving 50% of the Carnot COP
const realCOP = (tc) => (0.5 * 308.15) / (308.15 - (tc + 273.15));
// adiabatic compression of air (γ = 1.4) from 300 K by volume ratio r
const adiabaticT = (rr) => 300 * rr ** 0.4;

// 1 kg of ice from −20 °C: ice 2.1 kJ/K, melt 334 kJ, water 4.19 kJ/K, boil 2260 kJ, steam 2.0 kJ/K
const iceState = (q) => {
  if (q < 42) return { T: -20 + q / 2.1, ice: 1, water: 0, steam: 0 };
  if (q < 376) { const m = (q - 42) / 334; return { T: 0, ice: 1 - m, water: m, steam: 0 }; }
  if (q < 795) return { T: (q - 376) / 4.19, ice: 0, water: 1, steam: 0 };
  if (q < 3055) { const b = (q - 795) / 2260; return { T: 100, ice: 0, water: 1 - b, steam: b }; }
  return { T: 100 + (q - 3055) / 2.0, ice: 0, water: 0, steam: 1 };
};

export default {
  id: 'thermo',
  subject: 'physics',
  title: "Calor y termodinámica",
  level: "Intermedio",
  cover: 'energy',
  tagline: "Temperatura, gases, motores, entropía, bombas de calor y compresión: la física del calor.",
  description: r`¿Qué es realmente la temperatura? Observa cómo las moléculas oscilantes explican las leyes de los gases, calcula cuánta energía se necesita para hervir agua y descubre por qué el calor fluye en una sola dirección, por qué ningún motor puede ser perfecto, cómo las bombas de calor mueven el calor cuesta arriba y cómo los motores diésel encienden el combustible exprimiendo aire.`,
  prereq: "Energía",
  chapters: [
    {
      title: "Calor y temperatura",
      summary: "Moléculas que se mueven y la energía que transportan.",
      lessons: [
        {
          id: 'temperature',
          title: "¿Qué es la temperatura?",
          summary: "Moléculas en movimiento",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Metal frio",
              prompt: "En una mañana fría, un banco de metal parece más frío que uno de madera al lado. ¿Cuál es realmente más frío?",
              choices: [
                { t: "Tampoco: tienen la misma temperatura", ok: true },
                { t: "el banco de metal", why: "Ambos han estado sentados en el mismo aire toda la noche, por lo que han alcanzado la misma temperatura." },
                { t: "el banco de madera", why: "Están a la misma temperatura. La diferencia es la rapidez con la que cada uno extrae calor de tu mano." },
              ],
              hint: "Si se dejan afuera toda la noche, ambos bancos alcanzan la misma temperatura que el aire que los rodea. Entonces, ¿por qué el metal podría sentirse aún más frío? Piense en lo rápido que cada uno le quita calor a su mano cálida.",
              explain: r`Ambos están a la temperatura del aire. El metal **conduce** el calor mucho más rápido que la madera, por lo que drena el calor de la mano rápidamente y se siente frío. Tu piel siente el flujo de calor, no la temperatura.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Moléculas en movimiento",
              body: r`Un gas está formado por moléculas que vuelan y rebotan entre sí y en las paredes. Sube la temperatura.`,
              widget: { kind: 'gas', N: 60, params: { T: { min: 50, max: 900, step: 10, value: 300, label: '$T$' } }, readout: (p) => r`Las moléculas se mueven más rápido a mayor temperatura: velocidad promedio $\propto \sqrt{T}$` },
              after: r`**Temperatura** mide la energía cinética promedio del movimiento aleatorio de las moléculas. Más caliente significa movimientos más rápidos. Los colores muestran velocidad: {blue:slow}, {amber:medium}, {coral:fast}. Incluso a una misma temperatura, las velocidades varían mucho.`,
            },
            {
              type: 'explain',
              title: "La escala Kelvin",
              body: r`Enfriar algo y sus moléculas se ralentizan. En **cero absoluto** el movimiento aleatorio es lo más pequeño posible. Nada puede volverse más frío.

La escala **Kelvin** comienza ahí:
$$T_\text{K} = T_\text{°C} + 273.15$$
El cero absoluto es 0 K $= -273.15$ °C. El agua se congela a 273,15 K y hierve a 373,15 K. Un kelvin tiene el mismo tamaño que un grado Celsius; sólo difiere el punto de partida.`,
            },
            {
              type: 'numeric',
              title: "Convertir",
              prompt: "La temperatura ambiente es de unos 20 °C. ¿Qué es eso en kelvin? (Utilice 273.)",
              unit: 'K',
              answer: 293,
              wrong: [{ v: 253, why: r`Suma 273, no restes: $20 + 273$.` }],
              explain: r`$20 + 273 = 293$ K.`,
            },
            {
              type: 'numeric',
              title: "Energía de una molécula",
              prompt: r`La energía cinética promedio de una molécula de gas es $\frac32 k_BT$. ¿Cuánto es a temperatura ambiente (300 K), en unidades de $10^{-21}$ J? (2 decimales; $k_B = 1.38 \times 10^{-23}$ J/K.)`,
              unit: '$\\times 10^{-21}$ J',
              answer: 1.5 * 1.380649e-23 * 300 / 1e-21,
              tol: 0.01,
              explain: r`$\frac32 \times 1.38 \times 10^{-23} \times 300 \approx 6.21 \times 10^{-21}$ J. La temperatura es solo una medida de esta energía oscilante promedio, razón por la cual la temperatura absoluta (kelvin) es la escala natural.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Dos veces más caliente?",
              prompt: "¿Son 40 °C “dos veces más calientes” que 20 °C, en términos de energía cinética molecular?",
              choices: [
                { t: "No: sólo un 7% más, porque 313 K frente a 293 K", ok: true },
                { t: "si", why: r`Celsius tiene un cero arbitrario. La energía cinética es proporcional a la temperatura **absoluta**: $313/293 \approx 1.07$.` },
              ],
              explain: r`La energía cinética promedio es proporcional a la temperatura en **kelvin**: $\frac{313}{293} \approx 1.07$. Para duplicarlo, necesitarías $586$ K $\approx 313$ °C.`,
            },
          ],
          recap: [
            "La temperatura mide la energía cinética promedio del movimiento molecular.",
            r`Kelvin: $T_\text{K} = T_\text{°C} + 273.15$. El cero absoluto es 0 K.`,
            "Las proporciones de temperaturas sólo tienen sentido en kelvin.",
          ],
        },
        {
          id: 'heat',
          title: "Calor y calor específico",
          summary: 'Q = mcΔT',
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Calor específico",
              body: r`**Calor** es energía que fluye debido a una diferencia de temperatura. Siempre fluye de lo caliente a lo frío, hasta que ambos alcanzan la misma temperatura (**equilibrio térmico**).

El calor $Q$ necesario para calentar una masa $m$ por $\Delta T$ es
$$Q = m\,c\,\Delta T$$
donde $c$ es el **calor específico** del material: la energía necesaria para que 1 kg aumente 1 K.

| Materiales | $c$ (J/kg·K) |
|---|---|
| agua | 4186 |
| Aluminio | 900 |
| arena | ~800 |
| hierro | 450 |`,
            },
            {
              type: 'mcq',
              title: "Dia de playa",
              prompt: "En un día soleado, la arena se calienta mientras el mar se mantiene fresco. ¿Por qué?",
              choices: [
                { t: "El agua necesita mucha más energía para calentarse por cada grado", ok: true },
                { t: "El sol brilla menos sobre el agua.", why: "Ambos reciben aproximadamente la misma luz solar. El agua apenas resiste los cambios de temperatura." },
                { t: "El agua refleja toda la luz del sol.", why: "El agua absorbe la mayor parte de la luz solar que incide sobre ella. Simplemente se necesita mucha energía para calentarse." },
              ],
              explain: r`El agua tiene una **capacidad calorífica específica** inusualmente alta: se necesita mucha energía para elevar su temperatura. La misma luz del sol calienta la arena seca varias veces más.`,
            },
            {
              type: 'numeric',
              title: "Hervir la tetera",
              prompt: "¿Cuánta energía se necesita para calentar 1 kg de agua de 20 °C a 100 °C? Da la respuesta en kJ.",
              unit: 'kJ',
              answer: (4186 * 80) / 1000,
              tol: 0.5,
              wrong: [
                { v: 418.6, tol: 0.5, why: r`La temperatura aumenta $100 - 20 = 80$ K, no 100 K.` },
                { v: 334.88 * 1000, tol: 100, why: "Eso está en julios. Divide por 1000 para kJ." },
              ],
              explain: r`$Q = mc\Delta T = 1 \times 4186 \times 80 \approx 334{,}900$ J $\approx 335$ kJ. Un hervidor de agua de 2 kW lo suministra en menos de 3 minutos.`,
            },
            {
              type: 'numeric',
              title: "Mezclando",
              widget: {
                kind: 'figure', h: 200, label: "2 kg de agua a 20 °C mezclados con 1 kg a 80 °C", maxWidth: 480,
                draw: () => {
                  const cup = (x, w, h, col, t1, t2) => [Dw.poly([[x, 60], [x + 10, 60 + h], [x + w - 10, 60 + h], [x + w, 60]], { fill: col, stroke: 'ink', width: 2.5 }), Dw.label(x + w / 2, 60 + h + 24, t1, { size: 14 }), Dw.label(x + w / 2, 50, t2, { size: 14, color: col === 'coral' ? 'coral' : col === 'blue' ? 'blue' : 'violet' })];
                  return [...cup(40, 140, 90, 'blue', '2 kg', '20 °C'), ...cup(220, 90, 60, 'coral', '1 kg', '80 °C'), Dw.pointer(330, 100, 380, 100, 'ink-2', 3), ...cup(400, 170, 110, 'violet', '3 kg', '? °C'),
                    Dw.label(195, 125, '+', { size: 22 })];
                },
              },
              prompt: "Se mezclan 2 kg de agua a 20 °C con 1 kg de agua a 80 °C. Ignorando cualquier pérdida de calor, ¿cuál es la temperatura final?",
              hint: r`No se pierde calor, por lo que el calor emitido por el agua caliente es igual al calor absorbido por el agua fría: $1 \cdot c \cdot (80 - T) = 2 \cdot c \cdot (T - 20)$. El $c$ se cancela.`,
              unit: '°C',
              answer: 40,
              wrong: [{ v: 50, why: "Esa sería la respuesta para masas iguales. Hay el doble de agua fría." }, { v: 60, why: "Hay más agua fría que caliente, por lo que el resultado se acerca más a los 20 °C." }],
              explain: r`Calor perdido por el agua caliente = calor ganado por el agua fría: $1 \cdot c \cdot (80 - T) = 2 \cdot c \cdot (T - 20)$. Entonces $80 - T = 2T - 40$, dando $T = 40$ °C. Es un promedio ponderado.`,
            },
            {
              type: 'interactive',
              title: "Calentar hielo para vaporizar",
              body: r`Añade calor de manera constante a 1 kg de hielo a -20 °C. Mientras se derrite o hierve, la temperatura permanece fija: la energía (calor latente, 334 kJ/kg para la fusión y 2260 kJ/kg para la ebullición) se destina a romper los enlaces. Encuentra el calor necesario para **simplemente derretir todo el hielo**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3300, ymin: -30, ymax: 130, grid: false, height: 280, axes: { xlabel: "calor añadido (kJ)", ylabel: "temperatura (°C)", xticks: 500, yticks: 20 },
                params: { Q: { min: 0, max: 3300, step: 1, value: 200, label: "calor añadido", color: 'coral', format: (v) => `${v} kJ` } },
                curves: [{ f: (q) => (q < 42 ? -20 + q / 2.1 : q < 376 ? 0 : q < 794 ? (q - 376) / 4.18 : q < 3054 ? 100 : 100 + (q - 3054) / 2.0), color: 'violet', width: 3, n: 600 }],
                points: [{ x: (p) => p.Q, y: (p) => { const q = p.Q; return q < 42 ? -20 + q / 2.1 : q < 376 ? 0 : q < 794 ? (q - 376) / 4.18 : q < 3054 ? 100 : 100 + (q - 3054) / 2.0; }, color: 'coral' }],
                readout: (p) => { const q = p.Q; return q < 42 ? `calentamiento del hielo: **${(-20 + q / 2.1).toFixed(1)} °C**` : q < 376 ? `fusión a 0 °C: **${((100 * (q - 42)) / 334).toFixed(0)}%** fundido` : q < 794 ? `calentamiento del agua: **${((q - 376) / 4.18).toFixed(1)} °C**` : q < 3054 ? `hirviendo a 100 °C: **${((100 * (q - 794)) / 2260).toFixed(0)}%** convertido en vapor` : `vapor: **${(100 + (q - 3054) / 2).toFixed(1)} °C**`; },
                goal: (p) => Math.abs(p.Q - 376) <= 2,
                hint: "Primero caliente el hielo a 20 °C (2,1 kJ por kg por °C), luego agregue el calor latente de fusión.",
                solution: { Q: 376 },
              },
              explain: r`$2.1 \times 20 + 334 = 376$ kJ. Predominan los pasos planos: derretirla requiere tanta energía como calentar el agua a 80 °C, y hervirla requiere cinco veces más que calentarla de 0 a 100 °C. Por eso el sudor refresca tan bien.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Plancha caliente en agua",
              prompt: "Un bloque de hierro de 0,5 kg a 200 °C se deja caer en 2 kg de agua a 20 °C. ¿A qué temperatura se asientan? (c_hierro = 450, c_agua = 4186 J/kg·K. Ignore el calor perdido hacia los alrededores y suponga que no hay ebullición).",
              unit: '°C',
              answer: (0.5 * 450 * 200 + 2 * 4186 * 20) / (0.5 * 450 + 2 * 4186),
              tol: 0.2,
              wrong: [{ v: 56, tol: 0.5, why: r`Ese es el promedio ponderado solo por masa. Peso por $m \times c$: el $c$ del agua es mucho más grande.` }, { v: 110, why: "El hierro tiene un calor específico bajo y menos masa, por lo que el agua apenas se calienta." }],
              explain: r`Ajusta calor perdido = calor ganado: $0.5 \cdot 450 \,(200 - T) = 2 \cdot 4186\,(T - 20)$, entonces $225(200 - T) = 8372(T - 20)$. Luego $45{,}000 + 167{,}440 = 8597\,T$, dando $T \approx 24.7$ °C. El agua apenas cambia porque su capacidad calorífica es muy grande.`,
            },
          ],
          recap: [
            "El calor fluye de lo caliente a lo frío hasta que las temperaturas se igualan.",
            r`$Q = mc\Delta T$. El elevado calor específico del agua estabiliza los climas y los cuerpos.`,
            "En problemas de mezcla: calor perdido = calor ganado.",
          ],
        },
      ],
    },
    {
      title: "Gases y Fases",
      summary: "La ley de los gases ideales, fusión y ebullición.",
      lessons: [
        {
          id: 'gas-law',
          title: "Las leyes de los gases",
          summary: 'PV = nRT',
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Presión por colisiones",
              body: r`La presión es el empuje de innumerables moléculas que rebotan en las paredes. Cambia el volumen, la temperatura y el número de moléculas, y compare la presión medida con la predicción.`,
              widget: {
                kind: 'gas',
                params: {
                  V: { min: 0.3, max: 1, step: 0.05, value: 1, label: '$V$' },
                  T: { min: 100, max: 900, step: 50, value: 300, label: '$T$' },
                  N: { min: 10, max: 120, step: 10, value: 60, label: '$N$' },
                },
                ready: true,
              },
              after: r`La presión medida ( fluctua, porque las moléculas golpean las paredes al azar) rastrea la predicción: la presión va **up** con más moléculas o temperaturas más altas, y **down** con más volumen.`,
            },
            {
              type: 'mcq',
              title: "Apretar",
              prompt: "Empujas una jeringa sellada, reduciendo a la mitad el volumen de aire en el interior (manteniendo la temperatura igual). ¿Qué pasa con la presión?",
              cols: 2,
              choices: [
                { t: "se duplica", ok: true },
                { t: "se reduce a la mitad", why: "Menos espacio significa colisiones más frecuentes con las paredes, por lo que la presión aumenta." },
                { t: "sigue igual", why: "Puedes sentir cómo empuja hacia atrás con más fuerza a medida que aprietas." },
              ],
              explain: r`Las mismas moléculas, que se mueven a las mismas velocidades, ahora tienen la mitad del espacio, por lo que cada pared recibe golpes con el doble de frecuencia. La presión se duplica. Esta es la **ley de Boyle**: $PV$ = constante (a temperatura constante).`,
            },
            {
              type: 'explain',
              title: "La ley de los gases ideales",
              body: r`Todos estos efectos se combinan en una ley:
$$PV = nRT$$
donde $P$ es la presión, $V$ es el volumen, $n$ es la cantidad de gas (en moles), $R = 8.31$ J/(mol·K) y $T$ es la temperatura **en kelvin**.

Casos especiales: en $T$ fijo, $PV$ es constante (Boyle). En $P$ fijo, $V \propto T$ (Charles). En $V$ fijo, $P \propto T$.`,
            },
            {
              type: 'numeric',
              title: "Globo en el congelador",
              prompt: "Un globo contiene 3,0 L de aire a 300 K. Lo pones en un congelador a 250 K (la presión permanece igual). ¿Cuál es su nuevo volumen?",
              unit: 'L',
              answer: 2.5,
              wrong: [{ v: 3.6, why: r`El gas más frío se contrae: $V_2 = V_1 \times \frac{T_2}{T_1} = 3 \times \frac{250}{300}$.` }, { v: 0, why: "Se reduce, pero no llega a cero. Utilice proporciones Kelvin." }],
              explain: r`A presión constante, $V \propto T$: $V_2 = 3.0 \times \frac{250}{300} = 2.5$ L.`,
            },
            {
              type: 'numeric',
              title: "Neumáticos calientes",
              prompt: "Un recipiente rígido y sellado de gas se calienta de 27 °C a 127 °C. ¿En qué factor aumenta su presión? (Dé un decimal).",
              answer: 400 / 300,
              tol: 0.01,
              wrong: [{ v: 127 / 27, tol: 0.05, why: r`¡Usa Kelvin! $27$ °C $= 300$ K y $127$ °C $= 400$ K.` }],
              explain: r`Convertir a kelvin: 300 K → 400 K. A volumen constante $P \propto T$, la presión aumenta en $\frac{400}{300} \approx 1.33$. Usar Celsius daría un factor tremendamente erróneo de 4,7.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Aperitivos de montaña",
              prompt: "Una bolsa sellada de patatas fritas, envasada al nivel del mar, se hincha en la cima de una montaña. ¿Por qué?",
              choices: [
                { t: "La presión del aire exterior es menor, por lo que el gas del interior se expande.", ok: true },
                { t: "Hace más calor en la montaña", why: "Las montañas suelen ser más frías, lo que haría que la bolsa se encogiera. La caída de presión gana." },
                { t: "Las patatas fritas sueltan gas en la altura", why: "La cantidad de gas en el interior sigue siendo la misma. Simplemente se expande cuando cae la presión exterior." },
              ],
              explain: r`El gas del interior sale hasta equilibrar la presión exterior. En las alturas, la presión del aire es menor (aproximadamente el 70% del nivel del mar a 3000 m), por lo que el gas se expande hasta que su presión iguala.`,
            },
          ],
          recap: [
            "La presión del gas proviene de las moléculas que chocan con las paredes.",
            r`$PV = nRT$, con $T$ en kelvin.`,
            r`Boyle: $PV$ constante. Carlos: $V \propto T$. A volumen constante: $P \propto T$.`,
          ],
        },
        {
          id: 'phases',
          title: "Derretir y hervir",
          summary: "Calor latente",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Curva de calefacción",
              body: r`Calentar 1 kg de hielo desde -20 °C hasta vapor a 120 °C a un ritmo constante da un gráfico con dos secciones largas **planas**: fusión a 0 °C y ebullición a 100 °C.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3200, ymin: -30, ymax: 130, grid: 400, gridY: 20, height: 300, axes: { xlabel: "calor añadido (kJ)", ylabel: 'T (°C)' },
                curves: [{
                  f: (q) => {
                    // ice −20→0: 42 kJ; melt 334; water 0→100: 419; boil 2260; steam 100→120: 40
                    if (q < 42) return -20 + q / 2.1;
                    if (q < 376) return 0;
                    if (q < 795) return ((q - 376) / 419) * 100;
                    if (q < 3055) return 100;
                    return 100 + (q - 3055) / 2.0;
                  },
                  color: 'coral', from: () => 0, to: () => 3095,
                }],
                extra: ({ plot, s }) => [
                  s('text', { x: plot.X(200), y: plot.Y(8), class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "derritiéndose" }),
                  s('text', { x: plot.X(1700), y: plot.Y(108), class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "hirviendo (¡el paso más largo!)" }),
                ],
              },
              after: r`La energía absorbida durante un cambio de fase es el **calor latente**: $Q = mL$. Para agua, $L_\text{fusión} = 334$ kJ/kg y $L_\text{ebullición} = 2260$ kJ/kg. ¡Hervir un kilogramo de agua consume 5 veces más energía que calentarlo de 0 °C a 100 °C!`,
            },
            {
              type: 'mcq',
              title: "Atascado en cero",
              body: r`Calientas una cacerola con cubitos de hielo desde −10 °C a un ritmo constante y registras la temperatura.`,
              prompt: "¿Qué sucede con la temperatura mientras el hielo se derrite?",
              choices: [
                { t: "Se mantiene a 0 °C hasta que todo el hielo se haya derretido.", ok: true },
                { t: "Sigue subiendo constantemente", why: "Mientras se derrite, la energía se destina a romper la estructura cristalina del hielo, no a aumentar la temperatura." },
                { t: "Cae por debajo de 0 °C", why: "No se enfría. Simplemente deja de subir por un tiempo." },
              ],
              explain: r`Durante la fusión, el calor rompe los enlaces que mantienen unido el cristal de hielo, en lugar de acelerar las moléculas. La temperatura se mantiene estable en 0 °C hasta que desaparece todo el hielo.`,
            },
            {
              type: 'numeric',
              title: "Derretir el hielo",
              prompt: "¿Cuánta energía se necesita para derretir 0,5 kg de hielo que ya está a 0 °C? (L_fusión = 334 kJ/kg)",
              unit: 'kJ',
              answer: 167,
              wrong: [{ v: 668, why: r`Multiplicar: $Q = mL = 0.5 \times 334$.` }, { v: 0, why: "Aunque la temperatura no cambia, la fusión requiere energía." }],
              explain: r`$Q = mL = 0.5 \times 334 = 167$ kJ, todo ello sin ningún cambio de temperatura.`,
            },
            {
              type: 'mcq',
              title: "Sudor",
              prompt: "¿Por qué la sudoración te enfría?",
              choices: [
                { t: "El sudor que se evapora absorbe el calor latente de la piel.", ok: true },
                { t: "El sudor está frío cuando sale.", why: "El sudor sale de tu cuerpo a la temperatura corporal. El enfriamiento proviene de la evaporación." },
                { t: "La piel mojada refleja la luz del sol.", why: "El efecto principal es la evaporación, que elimina el calor." },
              ],
              explain: r`Convertir un líquido en vapor requiere mucha energía (2260 kJ por kg de agua, un poco más a la temperatura de la piel). Esa energía proviene de tu piel, por lo que se enfría. También es por eso que la brisa se siente más fresca cuando estás mojado: acelera la evaporación.`,
            },
            {
              type: 'numeric',
              title: "Hirviéndolo",
              prompt: r`Convertir agua a 100 °C en vapor requiere 2260 kJ por kg. ¿Cuánta energía se necesita para hervir medio kilogramo, en kJ?`,
              unit: 'kJ',
              answer: 1130,
              explain: r`$0.5 \times 2260 = 1{,}130$ kJ, más de cinco veces los 210 kJ necesarios para calentar esa agua de 0 a 100 °C. Por eso una sartén tarda tanto en secarse.`,
            },
            { /*ix:thermo.phases*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Alimentarlo con calor",
              body: r`Comience con 1 kg de hielo a -20 °C y agregue calor. Observa cómo el termómetro se detiene mientras el hielo se derrite y el agua hierve. Añade suficiente calor para hervir **la mitad** del agua.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3200, ymin: -30, ymax: 130, grid: 400, gridY: 20, height: 300, axes: { xlabel: "calor añadido (kJ)", ylabel: 'T (°C)', yAt: -30 },
                params: { q: { min: 0, max: 3095, step: 5, value: 200, label: "calor", color: 'coral', format: (v) => `${Math.round(v)} kJ` } },
                curves: [{ f: (q) => iceState(q).T, color: 'coral', from: () => 0, to: () => 3095, n: 400 }],
                under: ({ plot, p, s }) => {
                  const st = iceState(p.q), X = (v) => plot.X(v), Y = (v) => plot.Y(v), x0 = 1950, x1 = 2850, y0 = 22, y1 = 94, els = [];
                  // the pan: liquid level from the unboiled mass, ice cubes floating in it, steam above
                  const lvl = y0 + 52 * (st.ice + st.water);
                  els.push(s('rect', { x: X(x0), y: Y(lvl), width: X(x1) - X(x0), height: Math.max(0, Y(y0) - Y(lvl)), class: st.water > 0 ? 'fl-blue-soft' : 'fl-surface' }));
                  const cubes = Math.round(st.ice * 6);
                  for (let i = 0; i < cubes; i++) els.push(s('rect', { x: X(x0 + 60 + i * 135), y: Y(y0 + 40), width: X(110) - X(0), height: Y(0) - Y(28), rx: 4, fill: 'var(--card)', stroke: 'var(--blue)', 'stroke-width': 2 }));
                  const puffs = Math.round(st.steam * 8);
                  for (let i = 0; i < puffs; i++) els.push(s('circle', { cx: X(x0 + 90 + (i % 4) * 240), cy: Y(lvl + 14 + Math.floor(i / 4) * 16 + (i % 2) * 6), r: 7, fill: 'var(--ink-3)', opacity: 0.35 }));
                  els.push(s('path', { d: `M${X(x0)} ${Y(y1)} L${X(x0)} ${Y(y0)} L${X(x1)} ${Y(y0)} L${X(x1)} ${Y(y1)}`, fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  return els;
                },
                points: [{ x: (p) => p.q, y: (p) => iceState(p.q).T, color: 'coral' }],
                readout: (p) => {
                  const st = iceState(p.q), pc = (v) => fix(100 * v, 0);
                  return `T = **${fix(st.T, 1)} °C** · hielo ${pc(st.ice)}% · agua ${pc(st.water)}% · hervido ${pc(st.steam)}%`;
                },
                goal: (p) => Math.abs(iceState(p.q).steam - 0.5) <= 0.02,
                hint: r`Suma las etapas: calentar el hielo ($42$ kJ), derretirlo ($334$ kJ), calentar el agua a 100 °C ($419$ kJ) y luego hervir la mitad.`,
                solution: { q: 1925 },
              },
              explain: r`$42 + 334 + 419 + 1130 = 1925$ kJ. Desde el hielo a -20 °C hasta el agua hirviendo se necesitaron 795 kJ, y para hervir solo la mitad se necesitan 1130 kJ más, todo a una temperatura constante de 100 °C. En ambos tramos planos, la energía se destina a separar las moléculas, no a hacerlas moverse más rápido, por lo que la temperatura no puede aumentar hasta que se complete el cambio de estado.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Hielo en una bebida",
              prompt: "¿Cuántos kilogramos de hielo a 0 °C se necesitan para enfriar 1 kg de agua desde 30 °C hasta 0 °C? (El hielo se derrite y termina a 0 °C. c_agua = 4186 J/kg·K, L = 334.000 J/kg.)",
              hint: r`El calor que emite el agua al enfriarse a 0 °C ($mc\Delta T$) se utiliza para derretir el hielo ($mL$). Igualarlos.`,
              unit: 'kg',
              answer: (4186 * 30) / 334000,
              tol: 0.005,
              wrong: [{ v: 0.09, tol: 0.004, why: r`Comprueba sus unidades: $4186 \times 30 = 125{,}580$ J, luego divida por $334{,}000$ J/kg.` }, { v: 1, why: "El hielo derretido absorbe mucha energía, por lo que necesitas mucho menos de 1 kg." }],
              explain: r`Calor liberado por el agua que se enfría a 0 °C: $1 \times 4186 \times 30 = 125{,}580$ J. Masa de hielo que mucho calor puede derretir: $\frac{125{,}580}{334{,}000} \approx 0.38$ kg. Derretirlo es una forma poderosa de enfriar una bebida, razón por la cual el hielo funciona mucho mejor que el agua helada.`,
            },
          ],
          recap: [
            "Durante la fusión y la ebullición, la temperatura permanece constante mientras se absorbe el calor.",
            r`Calor latente: $Q = mL$. Agua: 334 kJ/kg para derretir, 2260 kJ/kg para hervir.`,
            "La evaporación enfría: así es como funciona la sudoración.",
          ],
        },
      ],
    },
    {
      title: "Las leyes de la termodinámica",
      summary: "Motores, eficiencia y entropía.",
      lessons: [
        {
          id: 'engines',
          title: "Máquinas térmicas",
          summary: "La primera ley y el límite de Carnot",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "La primera ley",
              body: r`Se conserva la energía, incluida la calefacción. Para un gas:
$$\Delta U = Q - W$$
El cambio de energía interna es igual al calor añadido menos el trabajo que realiza el gas en su entorno.

Una **máquina térmica** (el motor de un automóvil o la turbina de vapor de una central eléctrica) toma calor $Q_h$ de una fuente caliente, convierte parte de él en trabajo $W$ y vierte el resto, $Q_c$, en un sumidero frío:
$$W = Q_h - Q_c, \qquad \text{rendimiento} = \frac{W}{Q_h}$$`,
            },
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Eficiencia del motor",
              prompt: "Un motor absorbe 1000 J de calor y realiza 250 J de trabajo en cada ciclo. ¿Cuál es su eficiencia, en porcentaje?",
              unit: '%',
              answer: 25,
              wrong: [{ v: 75, why: "Esa es la fracción que se desperdicia en forma de calor. La eficiencia es trabajo útil ÷ calor." }],
              explain: r`$\frac{250}{1000} = 25\%$. Los 750 J restantes van al entorno frío como calor residual. Esto es típico del motor de un coche de gasolina.`,
            },
            {
              type: 'mcq',
              title: "¿Puede ser perfecto?",
              prompt: "¿Podría un ingeniero inteligente construir un motor térmico que convierta el 100% de su calor en trabajo?",
              choices: [
                { t: "No: siempre hay que verter algo de calor en un lugar más frío.", ok: true },
                { t: "Sí, con piezas perfectas y sin roces.", why: "Incluso un motor perfecto y sin fricción debe rechazar algo de calor. Es una ley de la naturaleza, no un problema de ingeniería." },
              ],
              explain: r`La **segunda ley de la termodinámica** lo prohíbe. Un motor necesita que el calor fluya de lo caliente a lo frío a través de él, y parte de ese calor debe terminar en el disipador frío. La mejor eficiencia posible depende únicamente de las dos temperaturas.`,
            },
            {
              type: 'explain',
              title: "El límite de Carnot",
              body: r`En 1824, Sadi Carnot demostró que ningún motor que funcione entre una temperatura caliente $T_h$ y una temperatura fría $T_c$ (en kelvin) puede superar
$$\eta_\text{máx} = 1 - \frac{T_c}{T_h}$$
Para hacer que los motores sean más eficientes, hágalos funcionar a mayor temperatura o descargue el calor en un lugar más frío.`,
            },
            { /*anim:thermo*/
              type: 'explain',
              kicker: "Explora",
              title: "Ejecución de un ciclo de Carnot",
              body: r`Un gas en un cilindro corre entre un depósito {coral:caliente a 500 K} y uno {blue:frío a 300 K}. Observa el pistón y el ciclo trazado en un diagrama de presión-volumen.`,
              widget: {
                kind: 'graph', xmin: -0.6, xmax: 9.4, ymin: -60, ymax: 560, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 0.5, max: 4.6, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const g = 5 / 3, Th = 500, Tc = 300, r = (Th / Tc) ** (1 / (g - 1)), VA = 1, VB = 2, VC = VB * r, VD = VA * r;
                  const P = (V, T) => T / V, els = [];
                  // state at fraction u of stage k
                  const st = (k, u) => {
                    if (k === 0) { const V = VA * (VB / VA) ** u; return [V, P(V, Th), Th]; }
                    if (k === 1) { const V = VB * (VC / VB) ** u, T = Th * (VB / V) ** (g - 1); return [V, P(V, T), T]; }
                    if (k === 2) { const V = VC * (VD / VC) ** u; return [V, P(V, Tc), Tc]; }
                    const V = VD * (VA / VD) ** u, T = Tc * (VD / V) ** (g - 1); return [V, P(V, T), T];
                  };
                  const k = Math.min(3, Math.floor(p.t)), u = Math.min(1, p.t - k), [V, Pr, T] = st(k, u);
                  const X = (v) => plot.X(0.2 + v * 1.0), Y = (pp) => plot.Y(pp);
                  els.push(s('line', { x1: X(0), x2: X(4.6), y1: Y(0), y2: Y(0), stroke: 'var(--axis)', 'stroke-width': 1.4 }), s('line', { x1: X(0), x2: X(0), y1: Y(0), y2: Y(540), stroke: 'var(--axis)', 'stroke-width': 1.4 }));
                  els.push(s('text', { x: X(4.6), y: Y(0) + 18, 'text-anchor': 'end', class: 'axis-label', text: "volumen" }), s('text', { x: X(0) + 6, y: Y(530), class: 'axis-label', text: "presión" }));
                  // the whole cycle faintly, the part done so far boldly, and the enclosed work once it closes
                  const path = (k0, k1, uEnd) => { const pts = []; for (let kk = k0; kk <= k1; kk++) for (let i = 0; i <= 30; i++) { const uu = (i / 30) * (kk === k1 ? uEnd : 1); const [v, pr] = st(kk, uu); pts.push(`${X(v).toFixed(1)} ${Y(pr).toFixed(1)}`); } return 'M' + pts.join('L'); };
                  if (p.t >= 4) els.push(s('path', { d: path(0, 3, 1) + 'Z', class: 'fl-violet', opacity: 0.25 }));
                  els.push(s('path', { d: path(0, 3, 1), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2 }));
                  els.push(s('path', { d: path(0, k, u), fill: 'none', stroke: k % 2 ? 'var(--ink)' : k === 0 ? 'var(--coral)' : 'var(--blue)', 'stroke-width': 3.5 }));
                  els.push(s('circle', { cx: X(V), cy: Y(Pr), r: 6, class: 'fl-ink' }));
                  // the cylinder, drawn on the right: piston position ∝ volume
                  const cx = plot.X(6.4), cw = plot.X(8.6) - cx, top = plot.Y(520), bot = plot.Y(40), py = bot - (bot - top) * (V / 4.6);
                  els.push(s('rect', { x: cx, y: py, width: cw, height: bot - py, class: T > 400 ? 'fl-coral' : T < 400 ? 'fl-blue' : 'fl-violet', opacity: 0.2 + 0.4 * ((T - Tc) / (Th - Tc)) }));
                  if (k === 0 || k === 2) els.push(s('rect', { x: cx - 6, y: bot, width: cw + 12, height: 14, rx: 3, class: k === 0 ? 'fl-coral' : 'fl-blue' }));
                  els.push(s('path', { d: `M${cx} ${top}V${bot}H${cx + cw}V${top}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }));
                  els.push(s('rect', { x: cx + 2, y: py - 10, width: cw - 4, height: 10, class: 'fl-ink' }), s('line', { x1: cx + cw / 2, x2: cx + cw / 2, y1: py - 10, y2: top - 20, stroke: 'var(--ink)', 'stroke-width': 4 }));
                  return els;
                },
                readout: (p) => { const k = Math.min(3, Math.floor(p.t)); return ["1. Al tocar el depósito caliente, el gas se expande a 500 K, absorbiendo calor y empujando el pistón hacia afuera.", "2. Aislado, sigue expandiéndose y enfriándose de 500 K a 300 K mientras funciona.", "3. Al tocar el depósito frío, se aprieta a 300 K, desprendiendo calor.", "4. Aislado, se vuelve a comprimir hasta 500 K, listo para empezar de nuevo."][k] + (p.t >= 4 ? " El área sombreada es el trabajo neto realizado." : ''); },
              },
              after: r`Los golpes de expansión ocurren a una presión más alta que los golpes de compresión, por lo que el gas realiza más trabajo para expulsarlo del necesario para empujarlo hacia adentro: la diferencia es el área sombreada. El calor entra a 500 K y parte debe salir a 300 K, y el límite de Carnot dice que como máximo $1 - \frac{300}{500} = 40\%$ del calor absorbido puede convertirse en trabajo. Ningún motor real funciona mejor que este ciclo idealizado.`,
            },
            {
              type: 'numeric',
              title: "Central eléctrica",
              prompt: "Una turbina de vapor funciona entre 600 K y 300 K. ¿Cuál es su máxima eficiencia posible, en porcentaje?",
              unit: '%',
              answer: 50,
              wrong: [{ v: 200, why: r`$1 - \frac{T_c}{T_h} = 1 - \frac{300}{600}$, que es menos del 100%.` }],
              explain: r`$1 - \frac{300}{600} = 0.5 = 50\%$. Las centrales eléctricas reales alcanzan entre el 35% y el 45%, por debajo del límite de Carnot debido a la fricción y otras pérdidas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Donde va el calor",
              body: r`Una máquina perfecta (Carnot) toma 100 J de calor de una fuente caliente y vierte el calor residual en un entorno a 300 K. Eleve la temperatura de la fuente y observe cómo los 100 J se dividen entre trabajo útil y desperdicio.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 110, grid: false, axes: false, maxWidth: 420, height: 280,
                params: { Th: { min: 320, max: 1500, step: 10, value: 600, label: "fuente caliente", color: 'coral', format: (v) => `${v} K` } },
                extra: ({ plot, p, s }) => { const w = 100 * (1 - 300 / p.Th), bar = (x, y0, y1, cls, t) => [s('rect', { x: plot.X(x), y: plot.Y(y1), width: plot.X(2.4) - plot.X(0), height: plot.Y(y0) - plot.Y(y1), class: cls }), s('text', { x: plot.X(x + 1.2), y: plot.Y((y0 + y1) / 2) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--card)', text: y1 - y0 > 7 ? t : '' })]; return [...bar(1.5, 0, 100, 'fl-coral', "Calor en 100 J."), ...bar(6, 0, 100 - w, 'fl-blue', `residuos ${(100 - w).toFixed(0)} J`), ...bar(6, 100 - w, 100, 'fl-teal', `trabajo ${w.toFixed(0)} J`)]; },
                readout: (p) => `eficiencia máxima 1 − 300/${p.Th} = **${(100 * (1 - 300 / p.Th)).toFixed(1)}%**`,
              },
              after: r`Incluso un motor perfecto debe desechar el calor; sólo la fracción $1 - T_c/T_h$ puede convertirse en trabajo. Duplicar la temperatura de la fuente de 600 K a 1200 K aumenta el límite del 50% al 75%. Los motores reales alcanzan quizás dos tercios del límite de Carnot, razón por la cual las centrales eléctricas funcionan tan caliente como lo permiten sus materiales.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Más caliente es mejor",
              prompt: "Para alcanzar una eficiencia máxima del 60% mientras se rechaza calor a 300 K, ¿qué tan caliente debe estar la fuente?",
              unit: 'K',
              answer: 750,
              wrong: [{ v: 500, why: r`$1 - \frac{300}{T_h} = 0.6$, entonces $\frac{300}{T_h} = 0.4$.` }, { v: 480, why: r`Resuelve $T_h = \frac{300}{0.4}$.` }],
              explain: r`$\frac{T_c}{T_h} = 0.4$, entonces $T_h = \frac{300}{0.4} = 750$ K (aproximadamente 477 °C). Es por eso que las turbinas modernas funcionan tan calientes como sus materiales pueden soportar.`,
            },
          ],
          recap: [
            r`Primera ley: $\Delta U = Q - W$. Se conserva la energía, incluido el calor.`,
            r`Eficiencia del motor = $W/Q_h$. Nunca podrá llegar al 100%.`,
            r`Límite de Carnot: $\eta_\text{máx} = 1 - T_c/T_h$, con temperaturas en kelvin.`,
          ],
        },
        {
          id: 'entropy',
          title: "Entropía",
          summary: "Por qué el tiempo tiene una dirección",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Vídeo al revés",
              prompt: "Ves un vídeo de una gota de tinta que se esparce por el agua, reproducido al revés. ¿Cómo puedes saber que está al revés?",
              choices: [
                { t: "La tinta esparcida se vuelve a juntar formando una gota, lo que nunca ocurre por sí solo.", ok: true },
                { t: "no puedes decir", why: "¡Tú puedes! La desmezcla espontánea nunca ocurre en la naturaleza." },
                { t: "La tinta cambia de color.", why: "El color sigue siendo el mismo. Lo que lo delata es la tinta que se acumula nuevamente." },
              ],
              explain: r`La mezcla ocurre por sí sola, mientras que la separación espontánea completa de una mezcla macroscópica es extremadamente improbable. Las leyes del movimiento de moléculas individuales funcionan igualmente bien hacia atrás en el tiempo, entonces, ¿por qué la mezcla tiene una dirección? La respuesta es **entropía**, que en realidad se trata de contar.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Contar los arreglos",
              body: r`Lanza 10 monedas. Algunos resultados ("cuántas caras") pueden ocurrir de muchas más maneras que otros. Ejecútelo muchas veces.`,
              widget: {
                kind: 'sampler', outcomes: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
                probs: [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1].map((k) => k / 1024),
                trial: () => { let h = 0; for (let i = 0; i < 10; i++) if (Math.random() < 0.5) h++; return h; },
                batches: [1, 10, 100, 1000], oneLabel: "Voltear 10", color: 'violet', ymax: 0.3,
              },
              after: r`Las "5 cabezas" pueden ocurrir de 252 maneras. "Todas las caras" en solo 1. Con moléculas $10^{23}$ en lugar de 10 monedas, los estados mezclados uniformemente superan en número a los especiales y ordenados por un margen inimaginable.`,
            },
            {
              type: 'explain',
              title: "La segunda ley",
              body: r`La **entropía** mide cuántas disposiciones microscópicas coinciden con lo que vemos (es aproximadamente el logaritmo de ese número).

::: key
**Segunda ley de la termodinámica:** la entropía total de un sistema aislado nunca disminuye.
:::

Las cosas no avanzan hacia una alta entropía debido a una fuerza misteriosa. Los estados de alta entropía son simplemente abrumadoramente más numerosos, por lo que es casi seguro que los movimientos aleatorios conduzcan allí. La tinta se esparce, el calor fluye del calor al frío y los huevos se rompen pero no se rompen.`,
            },
            {
              type: 'mcq',
              title: "Flujo de calor",
              prompt: "¿Por qué el calor fluye de un objeto caliente a uno frío y nunca al revés?",
              choices: [
                { t: "Compartir la energía de manera más equitativa crea muchos más arreglos posibles: la entropía total aumenta", ok: true },
                { t: "Los objetos calientes tienen más calor para dar.", why: "Un baño grande y tibio puede contener más energía térmica que un carbón pequeño y muy caliente, pero el calor aún fluye del carbón al baño." },
                { t: "Es solo una convención", why: "Es una ley física real, la segunda ley de la termodinámica." },
              ],
              explain: r`Mover energía del calor al frío aumenta la entropía del objeto frío más de lo que disminuye la del caliente, por lo que el total aumenta. Lo contrario reduciría la entropía total, lo cual es tan improbable que nunca sucede.`,
            },
            {
              type: 'numeric',
              title: "Arreglos de conteo",
              prompt: r`Se lanzan cuatro monedas. ¿De cuántas maneras diferentes exactamente dos de ellos pueden aterrizar?`,
              answer: 6,
              explain: r`$\binom42 = 6$: HHTT, HTHT, HTTH, THHT, THTH, TTHH. El resultado de "media cabeza" tiene la mayor cantidad de acuerdos, por lo que es más probable. Con 100 monedas, los resultados cercanos a 50 caras superan ampliamente al resto: eso es la entropía en acción.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Refrigeradores",
              prompt: "Un frigorífico traslada el calor desde su interior frío a la cocina más cálida. ¿No viola eso la segunda ley?",
              choices: [
                { t: "No: consume trabajo (electricidad), y el calor vertido en la cocina aumenta la entropía más de la que pierde el interior.", ok: true },
                { t: "Sí: los frigoríficos son una rara excepción", why: "No hay excepciones. La segunda ley se aplica a todo el sistema: frigorífico, cocina y central eléctrica." },
                { t: "No, porque los frigoríficos realmente no mueven el calor.", why: "Realmente bombean calor desde el interior. Por eso la parte trasera del frigorífico está caliente." },
              ],
              explain: r`La entropía puede disminuir localmente (dentro del refrigerador) si aumenta más en otro lugar. El motor del frigorífico funciona y arroja aún más calor por la parte trasera, por lo que la entropía total sigue aumentando. Los seres vivos hacen lo mismo: construyen orden dentro de sí mismos aumentando la entropía a su alrededor.`,
            },
          ],
          recap: [
            "La entropía cuenta el número de disposiciones microscópicas detrás de un estado a gran escala.",
            "Segunda ley: la entropía total de un sistema aislado nunca disminuye.",
            "Explica la mezcla, la dirección del flujo de calor y la flecha del tiempo.",
          ],
        },
      ],
    },
    {
      title: "Termodinámica en acción",
      summary: "Bombas de calor y compresión.",
      lessons: [
        {
          id: 'heatpumps',
          title: "Bombas de calor y refrigeradores",
          summary: "Moviendo el calor cuesta arriba",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Motores al revés",
              body: r`El calor fluye naturalmente del calor al frío. Un **refrigerador** o **bomba de calor** utiliza el trabajo $W$ para mover el calor en sentido contrario: de un lugar frío (dentro del refrigerador o aire exterior) a uno cálido (su cocina o los radiadores de su casa).

El rendimiento de una bomba de calor es su **coeficiente de rendimiento**: calor entregado por unidad de trabajo, $\text{COP} = \frac{Q_h}{W}$. El mejor valor posible (Carnot), con temperaturas en kelvin, es
$$\text{COP}_{\max} = \frac{T_h}{T_h - T_c}$$`,
            },
            {
              type: 'numeric',
              title: "Más calor que electricidad",
              prompt: r`Una bomba de calor con un COP de 3 utiliza 2 kW de electricidad. ¿Cuánto calor entrega a la casa?`,
              unit: 'kW',
              answer: 6,
              wrong: [{ v: 0.67, tol: 0.01, why: "COP = calor ÷ trabajo, entonces calor = COP × trabajo." }, { v: 2, why: "Una bomba de calor genera más calor que la electricidad que utiliza." }],
              explain: r`$3 \times 2 = 6$ kilovatios. Los 4 kW adicionales no son energía gratuita: es calor extraído del aire exterior, incluso en un día frío. Por el contrario, un calentador eléctrico convierte 2 kW de electricidad en sólo 2 kW de calor.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Qué tan frío puede hacer?",
              prompt: r`Una bomba de calor calienta agua a 35 °C para calefacción por suelo radiante y alcanza la mitad del COP de Carnot. Encuentra la temperatura exterior **más baja** (hasta 0,5 °C) en la que su COP sigue siendo al menos 3.`,
              widget: {
                kind: 'graph', xmin: -25, xmax: 15, ymin: 0, ymax: 10, grid: 5, gridY: 1, height: 260, axes: { xlabel: "temperatura exterior (°C)", ylabel: 'COP', xAt: -25 },
                params: { tc: { min: -25, max: 15, step: 0.5, value: 5, slider: false } },
                curves: [{ f: (x) => realCOP(x), color: 'violet', width: 3 }, { f: () => 3, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.tc, y: (p) => realCOP(p.tc), drag: { x: 'tc' }, color: 'teal' }],
                readout: (p) => r`exterior ${fix(p.tc, 1)} °C: COP $= 0.5 \times \frac{308}{${(35 - p.tc).toFixed(1)}} = ${realCOP(p.tc).toFixed(2)}$`,
                goal: (p) => realCOP(p.tc) >= 3 && realCOP(p.tc - 0.5) < 3,
                hint: r`Necesitas grados $T_h - T_c = \frac{0.5 \times 308}{3} \approx 51$.`,
                solution: { tc: -16 },
              },
              explain: r`Hasta aproximadamente $-16$ °C el COP se mantiene en 3 o más. Las bombas de calor funcionan mejor con un pequeño aumento de temperatura, razón por la cual combinan bien con radiadores grandes, cálidos en lugar de calefacción por suelo radiante, y por qué las bombas de fuente terrestre (que aprovechan el suelo a una temperatura constante de 10 °C) superan a las de fuente de aire en pleno invierno.`,
            },
            {
              type: 'mcq',
              title: "Abriendo la nevera",
              prompt: r`En un día caluroso, ¿podrías enfriar tu cocina dejando la puerta del frigorífico abierta?`,
              choices: [
                { t: "No: el frigorífico devuelve el calor que elimina, más el trabajo de su motor, a la cocina, por lo que la habitación se calienta", ok: true },
                { t: "Sí: sale aire frío", why: "Sale aire frío, pero las bobinas de la parte trasera liberan aún más calor en la misma habitación." },
                { t: "Sólo si es una nevera grande", why: "El tamaño no importa: todo el calor extraído más el trabajo acaba en la habitación." },
              ],
              explain: r`Un frigorífico es una bomba de calor con ambos lados en tu cocina. Libera $Q_h = Q_c + W$ en la parte trasera, más de lo que absorbe en el interior. Un aire acondicionado funciona sólo porque su lado caliente está al aire libre.`,
            },
            {
              type: 'numeric',
              title: "Un año de calefacción",
              prompt: r`Una casa necesita 10.000 kWh de calor al año. Una bomba de calor entrega 3 kWh de calor por cada 1 kWh de electricidad (un COP de 3). ¿Cuánta electricidad consume al año, en kWh? (Número entero más cercano).`,
              unit: 'kWh',
              answer: 10000 / 3,
              tol: 1,
              explain: r`$\frac{10{,}000}{3} \approx 3{,}333$ kWh. Un calentador resistivo utilizaría los 10.000 kWh completos. La bomba de calor no genera energía; mueve el calor del aire frío exterior.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La nevera de Carnot",
              prompt: r`Un congelador mantiene su interior a −18 °C en una cocina a 22 °C. Para un frigorífico, la cantidad útil es el calor extraído por trabajo, con el límite de Carnot $\frac{T_c}{T_h - T_c}$. ¿Cuál es ese límite? (1 decimal).`,
              answer: 255.15 / 40,
              tol: 0.06,
              wrong: [{ v: 295.15 / 40, tol: 0.06, why: "Para un frigorífico, utilice la temperatura fría en la parte superior: Tc/(Th − Tc)." }, { v: 18 / 40, tol: 0.05, why: "Utiliza kelvin: −18 °C = 255,15 K." }],
              explain: r`$\frac{255.15}{295.15 - 255.15} = \frac{255.15}{40} \approx 6.4$: idealmente, cada julio de electricidad podría eliminar 6,4 J de calor. Los congeladores reales gestionan aproximadamente la mitad de esto.`,
            },
          ],
          recap: [
            r`Las bombas de calor utilizan trabajo para trasladar el calor del frío al calor; Policía $= Q_h/W$.`,
            r`Límites de Carnot: calefacción $\frac{T_h}{T_h - T_c}$, refrigeración $\frac{T_c}{T_h - T_c}$.`,
            "Pequeños aumentos de temperatura dan COP altos.",
          ],
        },
        {
          id: 'adiabatic',
          title: "Compresión adiabática de un gas",
          summary: "Calentamiento y enfriamiento adiabático.",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "No hay tiempo para que escape el calor",
              body: r`Al exprimir un gas rápidamente, el trabajo que realiza se transfiere a sus moléculas, elevando su temperatura antes de que el calor pueda escaparse. Este proceso es **adiabático**. Para el aire ($\gamma = 1.4$), comprimirlo a una fracción $\frac1r$ del volumen aumenta la temperatura en un factor
$$\frac{T_2}{T_1} = r^{\gamma - 1} = r^{0.4}$$
Deje que el gas se expanda rápidamente y se enfríe de la misma forma.`,
            },
            {
              type: 'mcq',
              title: "Una bomba de bicicleta caliente",
              prompt: r`¿Por qué una bomba de bicicleta se calienta cerca de su boquilla cuando bombeas con fuerza?`,
              choices: [
                { t: "Al comprimir el aire se calienta rápidamente y el aire caliente calienta la bomba.", ok: true },
                { t: "Fricción del pistón únicamente", why: "La fricción añade un poco, pero el efecto principal es comprimir el aire." },
                { t: "El neumático está caliente.", why: "El calentamiento se produce en la bomba a medida que se comprime el aire." },
              ],
              explain: r`El extremo de la bomba, donde el aire está más comprimido, se calienta más. Es la misma física que hace que el aire que desciende de una montaña se caliente y el aire que asciende se enfríe, formando nubes.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encendido diésel",
              prompt: r`Un motor diésel no tiene bujía: comprime el aire hasta que está lo suficientemente caliente como para encender el combustible rociado. Comenzando en 300 K, encuentre la relación de compresión que calienta el aire a **800 K**.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 25, ymin: 250, ymax: 1200, grid: 2, gridY: 100, height: 260, padL: 52, axes: { xlabel: "relación de compresión", ylabel: "temperatura del aire (K)", xAt: 1, yAt: 250 },
                params: { r: { min: 1, max: 25, step: 0.1, value: 5, slider: false } },
                curves: [{ f: (x) => adiabaticT(x), color: 'coral', width: 3 }, { f: () => 800, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.r, y: (p) => adiabaticT(p.r), drag: { x: 'r' }, color: 'violet' }],
                readout: (p) => r`relación ${p.r.toFixed(1)} : 1: $T = 300 \times ${p.r.toFixed(1)}^{0.4} = ${adiabaticT(p.r).toFixed(0)}$ K ($${(adiabaticT(p.r) - 273).toFixed(0)}$ °C)`,
                goal: (p) => Math.abs(adiabaticT(p.r) - 800) < 3,
                hint: r`Resuelve $r^{0.4} = \frac{800}{300}$: $r = \left(\frac83\right)^{2.5}$.`,
                solution: { r: 11.6 },
              },
              explain: r`$r = \left(\frac{8}{3}\right)^{2.5} \approx 11.6$. Los motores diésel reales utilizan relaciones de 15 a 20, alcanzando entre 900 y 1000 K para encenderse de manera confiable incluso en climas fríos. Los motores de gasolina utilizan relaciones más bajas (alrededor de 10) precisamente para evitar un encendido demasiado pronto ("knocking").`,
            },
            {
              type: 'numeric',
              title: "Un pistón de fuego",
              prompt: r`Un pistón de fuego (una antigua herramienta para encender fuego del sudeste asiático) comprime el aire en una proporción de aproximadamente 25 en una fracción de segundo. A partir de 300 K ¿qué temperatura alcanza el aire? (10 K más cercano.)`,
              unit: 'K',
              answer: Math.round(adiabaticT(25) / 10) * 10,
              tol: 10,
              wrong: [{ v: 7500, why: r`Eleve la relación a la potencia 0,4, no a 1: $25^{0.4}$.` }],
              explain: r`$300 \times 25^{0.4} \approx 1090$ K, más de 800 °C: suficiente para encender un trozo de yesca en el pistón. Según se informa, Rudolf Diesel se inspiró en estos dispositivos.`,
            },
            {
              type: 'numeric',
              title: "La mitad del volumen",
              prompt: r`El aire ($\gamma = 1.4$) se comprime rápidamente (adiabáticamente) hasta la mitad de su volumen, por lo que $PV^\gamma$ permanece constante. ¿En qué factor aumenta su presión? (2 decimales.)`,
              answer: Math.pow(2, 1.4),
              tol: 0.01,
              explain: r`$2^{1.4} \approx 2.64$, más que el factor 2 para una compresión lenta (isotérmica), porque el gas también se calienta. Los motores diésel comprimen el aire unas 20 veces y lo calientan por encima de los 500 °C.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Nube en una botella",
              prompt: r`Bombea aire en una botella con un poco de agua dentro y luego descorcha. Al instante se forma una nube en el interior. ¿Por qué?`,
              choices: [
                { t: "El aire se expande repentinamente y se enfría adiabáticamente, por debajo de su punto de rocío, por lo que el vapor de agua se condensa en gotas.", ok: true },
                { t: "El corcho añade polvo.", why: "El polvo ayuda a que se formen gotas, pero la clave es el enfriamiento repentino." },
                { t: "El aire se vuelve más caliente y humeante.", why: "El aire en expansión enfría, no calienta." },
              ],
              explain: r`La expansión repentina actúa sobre el entorno, drenando energía del aire, que se enfría muchos grados en un instante. El aire ascendente en la atmósfera se enfría de la misma manera, que es como se forman la mayoría de las nubes.`,
            },
          ],
          recap: [
            r`La compresión rápida (adiabática) calienta un gas: $T_2/T_1 = r^{\gamma - 1}$.`,
            "Los motores diésel y los pistones de fuego encienden el combustible únicamente por compresión.",
            "La rápida expansión enfría los gases y forma nubes.",
          ],
        },
      ],
    },
  ],
};
