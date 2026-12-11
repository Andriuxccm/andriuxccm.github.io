import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);
// 100 MW sent through lines with 10 Ω total resistance
const P = 100e6, RL = 10;
const lossPct = (kV) => (((P / (kV * 1000)) ** 2 * RL) / P) * 100;

// a day's demand (GW) and solar output for a given installed capacity, by hour
const demandGW = (h) => 30 + 8 * Math.exp(-(((h - 19) / 2.5) ** 2)) + 5 * Math.exp(-(((h - 8) / 2) ** 2)) - 6 * Math.exp(-(((h - 3.5) / 3) ** 2));
const solarGW = (h, cap) => (h > 6 && h < 20 ? cap * Math.sin((Math.PI * (h - 6)) / 14) : 0);
const steepestRamp = (cap) => { let m = 0; for (let i = 0; i < 210; i++) { const h = i / 10; m = Math.max(m, (demandGW(h + 3) - solarGW(h + 3, cap) - (demandGW(h) - solarGW(h, cap))) / 3); } return m; };
// frequency after losing 10% of supply: inertia H (s), response ramp time T (s), 4% droop
const freqRun = (H, T) => { let df = 0; const out = [[0, 50]]; for (let i = 1; i <= 6000; i++) { const t = i * 0.005, resp = Math.min(1, t / T) * (-df / (50 * 0.04)); df += (0.005 * 50 * (resp - 0.1)) / (2 * H); if (i % 20 === 0) out.push([t, 50 + df]); } return out; };
const nadir = (H, T) => Math.min(...freqRun(H, T).map((q) => q[1]));
// three-phase: neutral current for phase amplitudes 1, b, c
const neutral = (b, c) => Math.hypot(1 + b * Math.cos((2 * Math.PI) / 3) + c * Math.cos((4 * Math.PI) / 3), b * Math.sin((2 * Math.PI) / 3) + c * Math.sin((4 * Math.PI) / 3));

export default {
  id: 'grid',
  subject: 'physics',
  title: "La red eléctrica",
  level: "Intermedio",
  cover: 'grid',
  tagline: "Líneas de alta tensión, CA, energía trifásica, equilibrar oferta y demanda y mantenerse seguros.",
  description: r`Pulsa un interruptor y la electricidad generada a cientos de kilómetros de distancia llega instantáneamente. Descubra por qué las líneas eléctricas funcionan a cientos de miles de voltios, qué significa realmente "230 voltios CA", cómo los operadores de la red mantienen el suministro y la demanda equilibrados cada segundo, cómo lo protegen los fusibles y los interruptores de seguridad, por qué hay tres cables en cada torre y qué sucede en los segundos después de que se dispara una central eléctrica.`,
  prereq: "Electricidad y circuitos",
  chapters: [
    {
      title: "Obteniendo poder para usted",
      summary: "Transmisión y aire acondicionado.",
      lessons: [
        {
          id: 'transmission',
          title: "¿Por qué alto voltaje?",
          summary: "Las pérdidas van como la corriente al cuadrado.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Calentar los cables",
              body: r`Una central eléctrica envía energía $P = VI$ a través de largos cables. Los cables tienen cierta resistencia $R$ y desperdician energía en forma de calor:
$$P_{\text{pérdida}} = I^2 R$$
Para una potencia fija $P$, aumentar el voltaje $V$ reduce la corriente $I = P/V$ y las pérdidas caen con el **cuadrado** de la corriente.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige el voltaje",
              prompt: r`Una central eléctrica envía 100 MW a través de líneas con una resistencia total de 10 Ω. Encuentra el voltaje de transmisión **más bajo** (en pasos de 50 kV) que mantenga las pérdidas por debajo del **1%**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 520, ymin: 0, ymax: 20, grid: 50, gridY: 4, height: 300, axes: { xlabel: "tensión (kV)", ylabel: "pérdidas (%)" },
                params: { V: { min: 50, max: 500, step: 50, value: 100, label: "voltaje", color: 'blue', format: (v) => `${v} kV` } },
                curves: [{ f: (x) => (x >= 20 ? lossPct(x) : NaN), color: 'coral', width: 3 }, { f: () => 1, color: 'teal', dash: true }],
                points: [{ x: (p) => p.V, y: (p) => Math.min(20, lossPct(p.V)), color: 'blue' }],
                readout: (p) => r`corriente $I = P/V = ${Math.round(P / (p.V * 1000))}$ A $\;\Rightarrow\;$ pérdidas $I^2R = ${f2(lossPct(p.V))}\%$ de la potencia`,
                goal: (p) => lossPct(p.V) < 1 && lossPct(p.V - 50) >= 1,
                hint: r`Necesita $I^2 \times 10 < 10^6$ W, por lo que $I$ debe estar por debajo de aproximadamente 316 A.`,
                solution: { V: 350 },
              },
              explain: r`A 300 kV la corriente es de 333 A y las pérdidas son del 1,1%. A **350 kV** la corriente es de 286 A y las pérdidas bajan al 0,8%. Es por eso que las líneas de larga distancia funcionan a cientos de kilovoltios, mientras que los hogares usan 120-240 V, mucho más seguros, con transformadores que convierten entre ellos.`,
            },
            {
              type: 'numeric',
              title: "Calor en los cables",
              prompt: r`Una corriente de 1000 A fluye a través de cables de transmisión con una resistencia total de 5 Ω. ¿Cuánta energía se pierde en forma de calor, en megavatios?`,
              hint: r`$P_\text{pérdida} = I^2 R$. Luego divida por un millón para obtener megavatios.`,
              unit: 'MW',
              answer: 5,
              wrong: [{ v: 0.005, tol: 0.0001, why: r`$I^2R = 1000^2 \times 5 = 5{,}000{,}000$ W, que es de 5 MW.` }, { v: 5000, why: "Eso es IR, en voltios. La potencia perdida es I²R." }],
              explain: r`$I^2R = 10^6 \times 5 = 5 \times 10^6$ W $= 5$ MW, suficiente para alimentar unos miles de hogares, simplemente calentando los cables.`,
            },
            {
              type: 'mcq',
              title: "Bajo el mar",
              prompt: r`Los cables submarinos muy largos, como los que unen Gran Bretaña con Noruega, utilizan alto voltaje **CC** en lugar de CA. ¿Por qué?`,
              choices: [
                { t: "Un cable largo actúa como un enorme condensador; Con CA, gran parte de la corriente se desperdicia al cargarla y descargarla en cada ciclo.", ok: true },
                { t: "El agua de mar aleja el aire acondicionado.", why: "Los cables están bien aislados. El problema es la propia capacitancia del cable, que la CA debe cargar 100 veces por segundo." },
                { t: "DC es más seguro para los peces", why: "La razón es la eficiencia eléctrica: evitar la corriente de carga del cable." },
              ],
              explain: r`Un cable aislado rodeado de agua de mar es un condensador largo. AC tendría que cargarlo arriba y abajo 100 o 120 veces por segundo, consumiendo la mayor parte de la capacidad del cable para tramos largos. HVDC evita esto, a costa de costosas estaciones convertidoras en cada extremo. La electrónica de potencia moderna lo convierte ahora en el estándar para enlaces a más de unas pocas docenas de kilómetros bajo el agua.`,
            },
            {
              type: 'numeric',
              title: "Pérdidas a 10 kV",
              prompt: r`Para enviar 1 MW a 10 kV se necesita una corriente de 100 A. Si la línea tiene una resistencia de 5 Ω, ¿cuánta potencia se pierde en forma de calor ($I^2R$), en kilovatios?`,
              unit: 'kW',
              answer: 50,
              explain: r`$100^2 \times 5 = 50{,}000$ W $= 50$ kW: 5% de la potencia. A 100 kV la corriente sería de 10 A y la pérdida de sólo 0,5 kW.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Diez veces el voltaje",
              prompt: r`Si el voltaje de transmisión aumenta en un factor de 10 (misma potencia, mismos cables), ¿en qué factor cambian las pérdidas?`,
              unit: '×',
              answer: 0.01,
              tol: 0.0001,
              wrong: [{ v: 0.1, why: r`La corriente cae en 10, pero las pérdidas van como $I^2$: un factor de $\frac{1}{100}$.` }, { v: 100, why: "Un voltaje más alto significa una corriente más baja y, por lo tanto, pérdidas más bajas, no más." }],
              explain: r`La corriente cae en un factor de 10, por lo que $I^2R$ cae en $10^2 = 100$: las pérdidas se convierten en **1/100**. Esta es la razón por la que los sistemas de CC de bajo voltaje de Edison perdieron la "guerra de las corrientes" en la década de 1890: los voltajes de CA podían aumentarse fácilmente con transformadores.`,
            },
          ],
          recap: [
            r`Pérdidas de transmisión $= I^2R$.`,
            r`Para potencia fija, un voltaje más alto significa una corriente más baja: 10 veces el voltaje da 1/100 de las pérdidas.`,
            "Los transformadores hacen posible la transmisión de alto voltaje.",
          ],
        },
        {
          id: 'ac',
          title: "Corriente alterna",
          summary: "¿Qué significa “230 voltios”?",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una onda de voltaje",
              body: r`La red eléctrica es **CA**: el voltaje oscila de un lado a otro de forma sinusoidal, 50 veces por segundo en Europa y gran parte del mundo, y 60 veces en América del Norte. Su potencia calienta una tetera tan bien como lo haría la CC constante, en promedio.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.04, ymin: -380, ymax: 380, grid: 0.005, gridY: 100, height: 290, padL: 52, axes: { xlabel: "tiempo", ylabel: "voltios", yAt: -380, xfmt: (v) => `${Math.round(v * 1000)}ms` },
                params: { f: { min: 50, max: 60, step: 10, value: 50, label: "frecuencia", color: 'blue', format: (v) => `${v} Hz` } },
                curves: [
                  { f: () => 0, color: 'muted', width: 1.5 },
                  { f: (t, p) => 325 * Math.sin(2 * Math.PI * p.f * t), color: 'blue', width: 3 },
                  { f: () => 230, color: 'coral', dash: true },
                  { f: () => 325, color: 'ink', dash: true },
                ],
                readout: (p) => r`${p.f} ciclos por segundo: un ciclo cada $${f2(1000 / p.f)}$ ms. Pico (negro): 325 V. RMS (coral): 230 V.`,
              },
              after: r`Los "230 V" en la etiqueta son el voltaje **RMS** (media cuadrática): el voltaje de CC constante que entregaría la misma potencia promedio. Para una onda sinusoidal, el pico es $\sqrt2$ veces mayor.`,
            },
            {
              type: 'numeric',
              title: "Voltaje pico",
              prompt: r`En Norteamérica, la red eléctrica es de 120 V RMS. ¿Cuál es el voltaje máximo? (voltio más cercano)`,
              unit: 'V',
              answer: 120 * Math.SQRT2,
              tol: 1,
              wrong: [{ v: 85, why: r`Multiplica por $\sqrt2$, no divida: el pico es mayor que el valor RMS.` }, { v: 240, why: r`Es $\sqrt2 \approx 1.414$ veces el valor RMS, no 2 veces.` }],
              explain: r`$120 \times \sqrt2 \approx 170$ V. El voltaje oscila entre $+170$ V y $-170$ V, 60 veces por segundo, pero entrega la misma potencia promedio que 120 V CC.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto cuesta una taza de té?",
              prompt: r`Una tetera de 2 kW funciona durante 3 minutos. La electricidad cuesta 30 peniques por kilovatio-hora. ¿Cuánto cuesta hervirlo, en peniques?`,
              hint: "La energía en kWh es la potencia en kW × el tiempo en horas. 3 minutos son 3/60 = 0,05 horas.",
              unit: 'p',
              answer: 3,
              wrong: [{ v: 180, why: "3 minutos son 0,05 horas, no 3 horas." }, { v: 0.1, why: "Esa es la energía en kWh. Multiplica por 30p por kWh." }],
              explain: r`Energía $= 2 \text{ kW} \times 0.05 \text{ h} = 0.1$ kWh, con un coste de $0.1 \times 30 = 3$p. El kilovatio-hora, 3,6 millones de julios, es la unidad que figura en todas las facturas de electricidad.`,
            },
            {
              type: 'numeric',
              title: "Sesenta ciclos",
              prompt: r`La red eléctrica de América del Norte alterna a 60 Hz. ¿Cuánto dura un ciclo completo, en milisegundos? (1 decimal).`,
              unit: 'ms',
              answer: 1000 / 60,
              tol: 0.06,
              explain: r`$\frac{1}{60}$ s $\approx 16.7$ ms (los 50 Hz europeos dan 20 ms). La corriente invierte su dirección dos veces por ciclo: 120 veces por segundo, razón por la cual algunas luces baratas y monitores viejos parpadean a ese ritmo.`,
            },
            {
              type: 'numeric',
              title: "Usando el valor RMS",
              prompt: r`Un calentador con una resistencia de 23 Ω está conectado a una red eléctrica de 230 V (RMS). ¿Cuál es su potencia promedio, en vatios?`,
              hint: r`Utiliza el voltaje RMS directamente: potencia media $= \frac{V^2}{R}$.`,
              unit: 'W',
              answer: 2300,
              tol: 5,
              wrong: [{ v: 4600, tol: 10, why: r`Eso utiliza el voltaje máximo ($230\sqrt2$). El valor RMS se define de modo que $V_\text{RMS}^2/R$ proporcione directamente la potencia media.` }, { v: 10, tol: 0.1, why: r`Ese es el actual, $230/23$. La potencia es $V^2/R$ (o $VI$).` }],
              explain: r`$P = \frac{V_\text{RMS}^2}{R} = \frac{230^2}{23} = 2300$ W. Ese es el punto de los valores RMS: todas las fórmulas de CC funcionan sin cambios para potencia promedio. La potencia instantánea oscila entre 0 y 4600 W, 100 veces por segundo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué √2?",
              prompt: r`La potencia en una resistencia es $V^2/R$. Durante un ciclo, el promedio de $\sin^2$ es $\tfrac12$. ¿Qué implica eso?`,
              choices: [
                { t: r`Potencia media $= \dfrac{V_{\text{máximo}}^2}{2R}$, igual que una tensión CC de $V_{\text{máximo}}/\sqrt2$`, ok: true },
                { t: r`La potencia promedio es cero, porque el voltaje promedio es cero.`, why: r`El voltaje promedia cero, pero $V^2$ nunca es negativo, por lo que la potencia no lo es.` },
                { t: r`La potencia media es igual a $V_{\text{máximo}}^2/R$`, why: r`Esto sería cierto sólo si el voltaje se mantuviera en su punto máximo todo el tiempo.` },
              ],
              explain: r`$\overline{P} = \dfrac{V_{\text{máximo}}^2\,\overline{\sin^2}}{R} = \dfrac{V_{\text{máximo}}^2}{2R} = \dfrac{(V_{\text{máximo}}/\sqrt2)^2}{R}$. Entonces el voltaje efectivo (RMS) es $V_{\text{máximo}}/\sqrt2$.`,
            },
          ],
          recap: [
            "La red eléctrica es CA a 50 o 60 Hz.",
            r`Tensión RMS $= V_{\text{máximo}} / \sqrt2$: 230 V RMS picos a 325 V.`,
            "RMS proporciona la misma potencia promedio que un voltaje CC igual.",
          ],
        },
      ],
    },
    {
      title: "Ejecutando la red",
      summary: "Equilibrio y seguridad.",
      lessons: [
        {
          id: 'balance',
          title: "Acto de equilibrio",
          summary: "La oferta debe ser igual a la demanda.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Sin almacenamiento en los cables",
              body: r`La red casi no almacena energía, por lo que la generación debe igualar el consumo **cada segundo**. Los grandes generadores son máquinas giratorias pesadas que giran en sincronía con la frecuencia de la red. Si de repente la demanda supera la oferta, la energía extra se extrae de su movimiento giratorio: se ralentizan ligeramente y la frecuencia de la red cae un poco por debajo de 50 Hz (o 60 Hz).

Los operadores observan la frecuencia constantemente y ajustan la generación para mantenerla estable, generalmente dentro de una fracción de por ciento.`,
            },
            {
              type: 'mcq',
              title: "Calderas de entretiempo",
              prompt: r`En Gran Bretaña, los operadores de red se preparan para un repentino aumento de la demanda al final de los principales eventos televisados, como los partidos de la Copa del Mundo. ¿Por qué?`,
              choices: [
                { t: "Millones de personas encienden la tetera al mismo tiempo", ok: true },
                { t: "Los televisores consumen más energía al final de los programas", why: "El uso de energía del televisor no cambia mucho. Las teteras de los espectadores sí." },
                { t: "Se encienden las luces de la calle", why: "Las luces de las calles están sincronizadas con el nivel de iluminación, no con los horarios de televisión." },
              ],
              explain: r`Esta "reactivación de la televisión" puede añadir un aumento de la demanda de un gigavatio o más en cuestión de minutos, la producción de una gran central eléctrica. Los operadores programan con antelación la generación de respuesta más rápida, como la hidroeléctrica de bombeo.`,
            },
            {
              type: 'interactive',
              title: "La curva del pato",
              body: r`La curva negra es la demanda de electricidad de un día; la curva de ámbar es **net demanda**, lo que otras centrales deben suministrar una vez que los paneles solares han hecho su parte. Añadir la capacidad solar y observar la forma. Encuentra cuánto solar hace la rampa de la noche más empinada más que **-dos veces** tan empinada como es sin energía solar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 24, ymin: 0, ymax: 45, grid: false, height: 280, axes: { xlabel: "hora del día", ylabel: 'GW', xticks: 3, yticks: 10 },
                params: { cap: { min: 0, max: 30, step: 1, value: 5, label: "capacidad solar", color: 'amber', format: (v) => `${v} GW` } },
                curves: [{ f: (h) => demandGW(h), color: 'ink', width: 2, dash: true }, { f: (h, p) => demandGW(h) - solarGW(h, p.cap), color: 'amber', width: 3, n: 300 }],
                readout: (p) => `Aumento más pronunciado en 3 horas en la demanda neta: **${steepestRamp(p.cap).toFixed(1)} GW por hora** (${(steepestRamp(p.cap) / steepestRamp(0)).toFixed(2)} × el valor sin energía solar)`,
                goal: (p) => steepestRamp(p.cap) > 2 * steepestRamp(0),
                hint: "La energía solar cae a mitad del día; el pico vespertino, después del atardecer, permanece. Más sol significa una caída más profunda y una subida más pronunciada.",
                solution: { cap: 22 },
              },
              explain: r`Con mucha energía solar, la demanda neta cae al mediodía (el vientre del pato) y luego se dispara cuando el sol se pone justo cuando la gente llega a casa (el cuello del pato). Otros generadores deben funcionar muy rápidamente. El nombre proviene del operador de la red de California, cuyo gráfico de pronóstico parecía un pato. Las baterías que se cargan al mediodía y se descargan por la noche aplanan el pato.`,
            },
            {
              type: 'numeric',
              title: "Una batería de montaña",
              prompt: r`Una central hidroeléctrica de bombeo puede dejar caer un millón de metros cúbicos de agua (mil millones de kilogramos) a través de 300 m. ¿Cuánta energía es eso, en megavatios-hora? ($E = mgh$, $g = 9.8$ m/s², 1 MWh $= 3.6 \times 10^9$ J.)`,
              unit: 'MWh',
              answer: (1e9 * 9.8 * 300) / 3.6e9,
              relTol: 0.01,
              wrong: [{ v: 1e9 * 9.8 * 300, relTol: 0.01, why: "Eso está en julios. Divide por 3,6 × 10⁹ J por MWh." }],
              explain: r`$mgh = 10^9 \times 9.8 \times 300 \approx 2.9 \times 10^{12}$ J $\approx 820$ MWh, suficiente para suministrar unos 800 MW durante una hora. Dinorwig en Gales, construido dentro de una montaña, almacena alrededor de 9 GWh y puede alcanzar su máxima potencia en unos 16 segundos.`,
            },
            {
              type: 'numeric',
              title: "Una tonelada por un kilovatio-hora",
              prompt: r`¿A qué altura se debe elevar una tonelada (1000 kg) de agua para almacenar 1 kWh ($3.6 \times 10^6$ J)? ($g = 9.8$ m/s²; metro más cercano.)`,
              unit: 'm',
              answer: 3.6e6 / (1000 * 9.8),
              tol: 2,
              wrong: [{ v: 0.367, tol: 0.01, why: "Comprueba las unidades: 1 kWh son 3,6 millones de julios, no 3600." }],
              explain: r`$h = \frac{E}{mg} = \frac{3.6 \times 10^6}{9800} \approx 367$m. Una tonelada elevada por encima de la Torre Eiffel almacena lo que consume una tetera en media hora. La gravedad es un almacenamiento débil por kilogramo, razón por la cual la energía hidráulica de bombeo necesita montañas y lagos enteros, y por qué las baterías ganan en el caso del almacenamiento pequeño y portátil.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Almacenamiento de energía",
              prompt: r`La producción eólica y solar varía según el clima. ¿Cuál de estas es la mayor forma de almacenamiento de energía en red en todo el mundo (por energía almacenada) en la actualidad?`,
              choices: [
                { t: "Hidrobombeo: bombear agua cuesta arriba hacia un depósito y luego dejarla fluir de regreso a través de turbinas.", ok: true },
                { t: "Baterías de coche", why: "Las baterías de red están creciendo rápidamente, pero la energía hidráulica de bombeo aún almacena mucha más energía en total." },
                { t: "resortes comprimidos", why: "Los manantiales almacenan muy poca energía para una red." },
              ],
              explain: r`La energía hidráulica bombeada almacena energía como energía potencial gravitacional, $mgh$, y devuelve entre el 70% y el 80% de ella. Todavía representa la gran mayoría de la energía almacenada en la red mundial, aunque el almacenamiento en baterías está creciendo rápidamente.`,
            },
          ],
          recap: [
            "La oferta y la demanda deben equilibrarse cada segundo.",
            "La frecuencia de la red cae cuando la demanda supera la oferta.",
            "El almacenamiento, como el bombeo hidráulico y las baterías, suaviza los desajustes.",
          ],
        },
        {
          id: 'safety',
          title: "Seguridad Eléctrica",
          summary: "Fusibles, puesta a tierra y RCD",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "Es la corriente la que duele",
              body: r`El peligro de la electricidad proviene de **la corriente que atraviesa el cuerpo**. Se puede sentir alrededor de 1 mA, alrededor de 10 a 20 mA pueden hacer que los músculos se bloqueen y no se puedan soltar, y alrededor de 50 a 100 mA a través del pecho pueden detener el corazón. La piel seca tiene una resistencia bastante alta, pero la piel húmeda mucho menos, razón por la cual el agua y la electricidad son una mezcla tan peligrosa.`,
            },
            {
              type: 'numeric',
              title: "Manos mojadas",
              prompt: r`Con las manos mojadas, la resistencia a través del cuerpo de una persona puede ser de unos 1000 Ω. ¿Qué corriente fluiría si tocaran 230 V? (En mA.)`,
              unit: 'mA',
              answer: 230,
              wrong: [{ v: 0.23, why: r`$I = V/R = 230/1000 = 0.23$ A, que es de 230 mA.` }, { v: 230000, why: r`$I = V/R$: divide el voltaje por la resistencia.` }],
              explain: r`$I = \dfrac{230}{1000} = 0.23$ A $= 230$ mA: con bastante facilidad para ser fatal. Por eso los baños tienen reglas especiales de cableado y los enchufes se mantienen alejados del agua.`,
            },
            {
              type: 'numeric',
              title: "Elegir un fusible",
              prompt: r`Una tetera de 3 kW funciona con 230 V. ¿Qué corriente consume, en amperios? (1 decimal).`,
              unit: 'A',
              answer: 3000 / 230,
              tol: 0.06,
              wrong: [{ v: 0.077, tol: 0.002, why: r`$I = P/V = 3000/230$, no $V/P$.` }],
              explain: r`$I = \frac{3000}{230} \approx 13.0$ A, por lo que los enchufes británicos para hervidores llevan fusibles de 13 A, el tamaño estándar más grande. Si una falla hace que la corriente sea mucho mayor, el cable del fusible se funde y rompe el circuito antes de que el cable se sobrecaliente.`,
            },
            {
              type: 'mcq',
              title: "Pájaros en un alambre",
              prompt: r`Un pájaro puede posarse con seguridad en una línea eléctrica desnuda de alto voltaje. ¿Por qué no se sorprende?`,
              choices: [
                { t: "Ambos pies tienen el mismo voltaje, por lo que no hay diferencia de voltaje para impulsar la corriente a través de ellos.", ok: true },
                { t: "Las aves tienen una resistencia muy alta.", why: "Su resistencia no es especial. Lo que importa es que no hay diferencia de voltaje entre el pájaro." },
                { t: "La corriente es demasiado pequeña en las líneas eléctricas.", why: "Las líneas eléctricas transportan cientos de amperios. El pájaro simplemente no forma parte de ningún circuito." },
              ],
              explain: r`La corriente necesita una diferencia de voltaje. Ambos pies tocan el mismo cable, con el mismo voltaje, por lo que prácticamente no fluye corriente a través del pájaro. Si se toca el cable y al mismo tiempo se toca un poste, el suelo u otro cable, se produce una gran diferencia de voltaje: por eso a veces se electrocutan aves grandes con grandes envergaduras y por qué los trabajadores de línea utilizan equipos aislados.`,
            },
            {
              type: 'interactive',
              title: "¿Cuánta corriente fluye?",
              body: r`La resistencia de tu cuerpo depende principalmente de tu piel: quizás 100 kΩ cuando está seca pero alrededor de 1 kΩ cuando está mojada. A 230 V, $I = V/R$. Un dispositivo de corriente residual (RCD) corta la alimentación a **30 mA**. Encuentra la resistencia del cuerpo a la cual 230 V impulsan exactamente 30 mA.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 250, grid: false, height: 260, axes: { xlabel: "resistencia del cuerpo (kΩ)", ylabel: "corriente (mA)", xticks: 10, yticks: 50 },
                params: { R: { min: 1, max: 50, step: 0.05, value: 20, label: "resistencia", color: 'coral', format: (v) => `${v.toFixed(2)} kΩ` } },
                curves: [{ f: (x) => 230 / x, color: 'violet', width: 3, from: 0.9 }, { f: () => 30, color: 'teal', dash: true }, { f: () => 10, color: 'amber', dash: true }, { f: () => 100, color: 'coral', dash: true }],
                points: [{ x: (p) => p.R, y: (p) => 230 / p.R, color: 'coral' }],
                readout: (p) => { const I = 230 / p.R; return `corriente **${I.toFixed(1)} mA** · ${I < 1 ? "apenas lo sentí" : I < 10 ? "hormigueo doloroso" : I < 30 ? "Los músculos se bloquean: es posible que no pueda soltarse." : I < 100 ? "peligroso: el RCD debería dispararse" : "puede detener el corazón"}`; },
                goal: (p) => Math.abs(230 / p.R - 30) < 0.15,
                hint: 'R = 230 V ÷ 0.030 A.',
                solution: { R: 7.65 },
              },
              explain: r`$230 / 0.030 \approx 7{,}700$ Ω. La piel húmeda puede fácilmente ser inferior a eso, por lo que la corriente eléctrica a través de un cuerpo mojado puede ser mortal; es la corriente, no el voltaje, lo que duele. Un RCD compara la corriente que sale y regresa y corta la energía en aproximadamente 30 ms si faltan 30 mA.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El interruptor que salva vidas",
              prompt: r`Un **dispositivo de corriente residual** (RCD o GFCI en Norteamérica) compara la corriente que fluye a través del cable vivo con la corriente que regresa a través del cable neutro. Si difieren en aproximadamente 30 mA (5 mA para un GFCI), se corta la energía en una fracción de segundo. ¿Por qué eso detecta un shock?`,
              choices: [
                { t: "Una diferencia significa que algo de corriente se está escapando de otra manera, posiblemente a través de una persona hacia el suelo.", ok: true },
                { t: "Un choque siempre aumenta enormemente la corriente total.", why: "Una descarga peligrosa puede ser mucho menor que la corriente normal de un aparato. El desequilibrio es lo que lo delata." },
                { t: "Detecta el calor corporal de la persona.", why: "Los RCD son puramente eléctricos: comparan las dos corrientes." },
              ],
              explain: r`Normalmente, cada electrón que sale del cable vivo regresa al neutro. Si alguna corriente toma un camino diferente, a través de una persona hasta la tierra, las dos ya no coinciden. Un fusible sólo se funde a muchos amperios (protegiendo el cableado contra incendios), pero un RCD reacciona a unas pocas decenas de miliamperios, lo suficientemente rápido como para salvar vidas.`,
            },
          ],
          recap: [
            "La corriente que circula por el cuerpo es lo que causa daño: decenas de miliamperios pueden ser mortales.",
            "La piel mojada tiene una resistencia mucho menor, por lo que fluye más corriente.",
            "Los fusibles protegen el cableado; Los RCD detectan corrientes de fuga y protegen a las personas.",
          ],
        },
      ],
    },
    {
      title: "Dentro de la máquina",
      summary: "Alimentación trifásica y mantenimiento de la frecuencia constante.",
      lessons: [
        {
          id: 'threephase',
          title: "Energía Trifásica",
          summary: "Tres ondas que suman cero",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Tres cables",
              prompt: "Las torres de alta tensión suelen transportar cables en grupos de tres. ¿Por qué tres?",
              choices: [
                { t: "La red utiliza CA trifásica: tres ondas, con un tercio de ciclo de diferencia, que entregan energía fluida y eficiente", ok: true },
                { t: "Dos son de repuesto en caso de que uno se rompa.", why: "Los tres llevan energía todo el tiempo, cada uno con su propia fase." },
                { t: "Uno para cada uno de los tres pueblos.", why: "Los tres cables juntos alimentan las mismas cargas, cada uno con una onda desplazada en un tercio de ciclo." },
              ],
              explain: r`Los generadores tienen tres conjuntos de bobinas espaciadas $120°$, produciendo tres ondas de CA cada una un tercio de ciclo detrás de la última. Este sistema **trifásico**, desarrollado en las décadas de 1880 y 1890 por Nikola Tesla, Mikhail Dolivo-Dobrovolsky y otros, es utilizado por casi todas las redes del mundo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tres olas",
              body: r`Aquí están los voltajes trifásicos, aparte de $120°$. Mueve el marcador de tiempo y observa los valores y su suma.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.04, ymin: -380, ymax: 380, grid: false, height: 290, padL: 52, axes: { xlabel: "tiempo", ylabel: "voltios", xticks: 0.01, yticks: 100, yAt: -380, xfmt: (v) => `${Math.round(v * 1000)}ms` },
                params: { t: { min: 0, max: 0.04, step: 0.0005, value: 0.003, label: "tiempo", color: 'ink', format: (v) => `${(v * 1000).toFixed(1)} ms` } },
                curves: [{ f: () => 0, color: 'muted', width: 1.5 }, ...[0, 1, 2].map((k) => ({ f: (t) => 325 * Math.sin(2 * Math.PI * 50 * t - (2 * Math.PI * k) / 3), color: ['blue', 'coral', 'teal'][k], width: 2.5 }))],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.t), x2: plot.X(p.t), y1: plot.Y(-380), y2: plot.Y(380), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }), ...[0, 1, 2].map((k) => s('circle', { cx: plot.X(p.t), cy: plot.Y(325 * Math.sin(2 * Math.PI * 50 * p.t - (2 * Math.PI * k) / 3)), r: 5, class: ['fl-blue', 'fl-coral', 'fl-teal'][k] }))],
                readout: (p) => { const v = [0, 1, 2].map((k) => 325 * Math.sin(2 * Math.PI * 50 * p.t - (2 * Math.PI * k) / 3)); return `${v.map((x) => Math.round(x)).join(' + ')} = **${Math.round(v[0] + v[1] + v[2])} V**`; },
              },
              after: r`En cada instante los tres voltajes suman **cero**. Entonces, si tres cargas iguales comparten un cable de retorno común (el **neutro**), las corrientes se cancelan allí y el cable de retorno no transporta casi nada: tres circuitos por el precio de aproximadamente tres cables en lugar de seis.`,
            },
            {
              type: 'interactive',
              title: "Equilibrar las cargas",
              body: r`De las tres fases se alimentan tres viviendas. La corriente en la fase A se fija en 1 (en alguna unidad). Ajusta las corrientes consumidas en las fases B y C para que el cable **neutro** no transporte (casi) corriente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.5, ymax: 1.5, grid: false, axes: false, maxWidth: 360,
                params: {
                  b: { min: 0, max: 1.5, step: 0.05, value: 0.5, label: "corriente fase B", color: 'coral' },
                  c: { min: 0, max: 1.5, step: 0.05, value: 1.2, label: "corriente de fase C", color: 'teal' },
                },
                extra: ({ plot, p, arrow }) => {
                  const vec = [[1, 0], [p.b * Math.cos((2 * Math.PI) / 3), p.b * Math.sin((2 * Math.PI) / 3)], [p.c * Math.cos((4 * Math.PI) / 3), p.c * Math.sin((4 * Math.PI) / 3)]];
                  const sx = vec.reduce((a, v) => a + v[0], 0), sy = vec.reduce((a, v) => a + v[1], 0);
                  const els = vec.map(([x, y], k) => arrow(plot.X(0), plot.Y(0), plot.X(x), plot.Y(y), { color: `var(--${['blue', 'coral', 'teal'][k]})`, width: 4, head: 11 }));
                  if (Math.hypot(sx, sy) > 0.03) els.push(arrow(plot.X(0), plot.Y(0), plot.X(sx), plot.Y(sy), { color: 'var(--ink)', width: 3, head: 10 }));
                  return els;
                },
                readout: (p) => `Corriente de neutro (flecha negra): **${neutral(p.b, p.c).toFixed(2)}**`,
                goal: (p) => neutral(p.b, p.c) < 0.05,
                hint: "Las tres flechas apuntan a 120° de distancia. Se cancelan sólo si tienen la misma longitud.",
                solution: { b: 1, c: 1 },
              },
              explain: r`La corriente de cada fase es una flecha (un **fasor**) que apunta $120°$ desde las demás; el neutral lleva su suma. Las flechas iguales se cancelan por completo. Las compañías eléctricas distribuyen las casas de manera uniforme en las tres fases, de modo que el neutro permanece ligeramente cargado y una calle desequilibrada desperdicia energía calentando su cable neutro.`,
            },
            {
              type: 'numeric',
              title: "Entre dos fases",
              prompt: r`Cada fase es de 230 V (RMS) con respecto al neutro. El voltaje **entre** dos fases es $\sqrt3$ multiplicado por eso. ¿Cuál es, al voltio más cercano?`,
              unit: 'V',
              answer: 230 * Math.sqrt(3),
              tol: 1,
              wrong: [{ v: 460, why: r`Las fases están separadas $120°$, no opuestas, por lo que la diferencia es $\sqrt3$ multiplicada por una fase, no 2 veces.` }, { v: 230, why: "Dos fases diferentes tienen voltajes diferentes en cada instante, por lo que hay un voltaje entre ellas." }],
              explain: r`$230 \times \sqrt3 \approx 398$ V, la alimentación “trifásica de 400 V” utilizada por fábricas, cargadores rápidos de coches eléctricos y grandes motores. El $\sqrt3$ surge de la geometría de dos flechas $120°$ separadas: el espacio entre sus puntas es $\sqrt3$ veces su longitud.`,
            },
            {
              type: 'numeric',
              title: "Energía trifásica",
              prompt: r`Un taller consume 10 A (RMS) en cada una de las tres fases de 230 V, con cargas resistivas simples. ¿Qué potencia total utiliza, en kilovatios?`,
              hint: "Cada fase entrega V × I = 230 × 10 W. Hay tres fases.",
              unit: 'kW',
              answer: 6.9,
              tol: 0.01,
              wrong: [{ v: 2.3, tol: 0.01, why: "Esa es una fase. Hay tres." }, { v: 3.98, tol: 0.02, why: r`Cada fase entrega $230 \times 10$ W; suma los tres.` }],
              explain: r`$3 \times 230 \times 10 = 6900$ W $= 6.9$ kW. Mejor aún, con cargas equilibradas la potencia **total** es perfectamente estable de un instante a otro (la potencia monofásica pulsa al doble de la frecuencia de la red), lo que hace que los motores funcionen sin problemas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El campo giratorio",
              prompt: r`Tres bobinas dispuestas $120°$ separadas alrededor de un motor se alimentan por las tres fases. ¿Qué clase de campo magnético hacen en el medio?`,
              choices: [
                { t: "Un campo de fuerza constante que gira constantemente, arrastrando el rotor.", ok: true },
                { t: "Un campo que simplemente se mueve hacia adelante y hacia atrás", why: "Esa es una bobina única con CA monofásica. Tres fases, escalonadas en el tiempo y el espacio, se suman para formar un campo giratorio." },
                { t: "Sin campo: los tres cancelan", why: "Las corrientes suman cero en el neutro, pero las bobinas apuntan en direcciones diferentes, por lo que sus campos suman uno giratorio." },
              ],
              explain: r`El campo de cada bobina pulsa en su propia dirección, un tercio de ciclo después del anterior, y juntas forman un campo de fuerza constante que gira 50 veces por segundo. El **motor de inducción** de Tesla lo utiliza: el campo giratorio induce corrientes en el rotor que lo arrastran, sin escobillas ni contactos. La mayoría de los motores industriales y muchos coches eléctricos funcionan de esta manera.`,
            },
            { /*anim:grid*/
              type: 'explain',
              kicker: "Explora",
              title: "Tres bobinas, un campo giratorio",
              body: r`Tres bobinas se encuentran alrededor de un motor, separadas $120°$. El campo magnético de cada uno apunta a lo largo de su propio eje, creciendo, contrayéndose e invirtiéndose con su fase de la corriente: {coral:A}, {teal:B} y {violet:C}. La gruesa flecha negra es su **suma**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.1, xmax: 2.1, ymin: -2.1, ymax: 2.1, grid: false, axes: false, maxWidth: 380,
                animate: { param: 't', speed: 1.2, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const w = p.t, els = [], phases = [[Math.PI / 2, 0, 'coral'], [Math.PI / 2 + (2 * Math.PI) / 3, (2 * Math.PI) / 3, 'teal'], [Math.PI / 2 + (4 * Math.PI) / 3, (4 * Math.PI) / 3, 'violet']];
                  const arrow = (dx, dy, col, wd) => { const X1 = plot.X(dx), Y1 = plot.Y(dy), L = Math.hypot(X1 - plot.X(0), Y1 - plot.Y(0)); if (L < 2) return null; const a = Math.atan2(Y1 - plot.Y(0), X1 - plot.X(0)), h = Math.min(12, L / 2); return s('path', { d: `M${plot.X(0)} ${plot.Y(0)}L${X1} ${Y1}M${X1 - h * Math.cos(a - 0.45)} ${Y1 - h * Math.sin(a - 0.45)}L${X1} ${Y1}L${X1 - h * Math.cos(a + 0.45)} ${Y1 - h * Math.sin(a + 0.45)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': wd, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); };
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1.5) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }));
                  let sx = 0, sy = 0;
                  for (const [ax, ph, col] of phases) {
                    // the coil itself, as a block on its axis
                    const cx = 1.85 * Math.cos(ax), cy = 1.85 * Math.sin(ax);
                    els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: 9, class: `fl-${col}`, opacity: 0.8 }));
                    els.push(s('text', { x: plot.X(cx) + 13, y: plot.Y(cy) - 8, class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--${col})`, text: 'ABC'[Math.round(ph / ((2 * Math.PI) / 3))] }));
                    els.push(s('line', { x1: plot.X(-1.7 * Math.cos(ax)), y1: plot.Y(-1.7 * Math.sin(ax)), x2: plot.X(cx), y2: plot.Y(cy), stroke: `var(--${col})`, 'stroke-width': 1, opacity: 0.35 }));
                    const b = Math.cos(w - ph);
                    sx += b * Math.cos(ax); sy += b * Math.sin(ax);
                    const el = arrow(b * Math.cos(ax), b * Math.sin(ax), col, 3);
                    if (el) els.push(el);
                  }
                  els.push(arrow(sx, sy, 'ink', 5));
                  return els;
                },
                readout: (p) => { const w = p.t; let sx = 0, sy = 0; [[Math.PI / 2, 0], [Math.PI / 2 + (2 * Math.PI) / 3, (2 * Math.PI) / 3], [Math.PI / 2 + (4 * Math.PI) / 3, (4 * Math.PI) / 3]].forEach(([ax, ph]) => { const b = Math.cos(w - ph); sx += b * Math.cos(ax); sy += b * Math.sin(ax); }); const deg = ((Math.atan2(sy, sx) * 180) / Math.PI + 360) % 360; return `{coral:A} ${fix(Math.cos(w), 2)} · {teal:B} ${fix(Math.cos(w - (2 * Math.PI) / 3), 2)} · {violet:C} ${fix(Math.cos(w - (4 * Math.PI) / 3), 2)} · suma: longitud ${fix(Math.hypot(sx, sy), 2)}, apuntando a ${fix(deg, 0)}°`; },
              },
              after: r`Ninguno de los tres campos gira: cada uno simplemente oscila hacia adelante y hacia atrás a lo largo de su propia línea. Sin embargo, su suma mantiene una longitud constante, $\frac32$ del pico de una bobina, y recorre constantemente el círculo, una vez por ciclo de la red. Pon un imán en el medio y será arrastrado. Una simple jaula de metal también funciona, porque el campo giratorio induce corrientes en ella: ese es el **motor de inducción**, el diseño de Nikola Tesla de 1888, que todavía impulsa la mayor parte de la maquinaria del mundo sin escobillas ni interruptores.`,
            },
          ],
          recap: [
            "La CA trifásica utiliza tres ondas separadas por 120°, que suman cero en cada instante.",
            "Las cargas equilibradas dejan el neutro vacío; El voltaje línea a línea es √3 × 230 ≈ 400 V.",
            "Tres fases entregan energía constante y crean campos giratorios para motores de inducción.",
          ],
        },
        {
          id: 'frequency',
          title: "Manteniendo 50 Hz",
          summary: "Inercia, respuesta y apagones",
          icon: 'clock',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Una central eléctrica se dispara",
              prompt: "Una gran central eléctrica deja de funcionar repentinamente. En el primer segundo, antes de que nadie reaccione, ¿qué sucede con la frecuencia de la red?",
              choices: [
                { t: "Comienza a caer, mientras los generadores restantes disminuyen su velocidad.", ok: true },
                { t: "se levanta", why: "Entra menos energía, por lo que los generadores giratorios pierden energía y disminuyen su velocidad." },
                { t: "Nada, hasta que los operadores se den cuenta", why: "La física responde instantáneamente: la energía faltante se toma de la energía giratoria de los generadores, por lo que se desaceleran." },
              ],
              hint: "Todos los grandes generadores giran al ritmo de la frecuencia de la red. Si de repente la demanda supera la oferta, la energía faltante tiene que venir de algún lugar a la vez: de la energía de su giro. ¿Qué le sucede a algo que pierde energía de giro?",
              explain: r`Por un momento, la demanda supera la oferta y el déficit se obtiene de la energía cinética de cada generador giratorio de la red. Todos desaceleran juntos y la frecuencia cae. La velocidad con la que cae depende de cuánta masa giratoria haya: la **inercia** de la rejilla.`,
            },
            {
              type: 'explain',
              title: "Inercia y respuesta",
              body: r`Las turbinas pesadas que giran a 3.000 rpm almacenan enormes cantidades de energía cinética, lo que permite ganar tiempo. En cuestión de segundos, los controles automáticos de algunos generadores y baterías detectan la caída de la frecuencia y aumentan su salida (**respuesta de frecuencia**). La frecuencia deja de caer en su punto más bajo, el **nadir**, y luego se estabiliza ligeramente por debajo de 50 Hz hasta que los operadores introducen más generación.

Las redes deben mantener el nadir por encima de un límite de seguridad, normalmente alrededor de 49,5 Hz en Gran Bretaña; por debajo de aproximadamente 48,8 Hz, la **desconexión de carga** automática corta bloques de clientes para salvar al resto.`,
            },
            {
              type: 'interactive',
              title: "Detener la caída",
              body: r`Una décima parte del suministro de la red desaparece repentinamente. La **inercia** $H$ mide cuánta energía giratoria tiene la red; el **tiempo de respuesta** es el tiempo que tarda la copia de seguridad en activarse por completo. En una red futura con mucha energía eólica y solar (inercia $H$ de 3 s o menos), ¿qué tan rápida debe ser la respuesta para mantener la frecuencia por encima de **49,5 Hz**?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 48.8, ymax: 50.1, grid: false, height: 280, padL: 54, axes: { xlabel: "segundos después de la pérdida", ylabel: 'Hz', xticks: 5, yticks: 0.2, xAt: 0, yAt: 48.8, yfmt: (v) => v.toFixed(1) },
                params: {
                  H: { min: 2, max: 8, step: 1, value: 6, label: "inercia h", color: 'blue', format: (v) => `${v} s` },
                  T: { min: 0.5, max: 10, step: 0.5, value: 6, label: "tiempo de respuesta", color: 'coral', format: (v) => `${fix(v, 1)} s` },
                },
                curves: [{ f: () => 49.5, color: 'coral', dash: true }],
                extra: ({ plot, p, s }) => [s('path', { d: freqRun(p.H, p.T).map(([t, f], i) => `${i ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(Math.max(48.8, f)).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 })],
                readout: (p) => { const n = nadir(p.H, p.T); return `Frecuencia más baja: **${n.toFixed(2)} Hz** ${n >= 49.5 ? "✓ por encima del límite" : "✗ por debajo del límite"}`; },
                goal: (p) => p.H <= 3 && nadir(p.H, p.T) >= 49.5,
                hint: "Ajusta la inercia en 3 so menos y luego acorte el tiempo de respuesta.",
                solution: { H: 3, T: 2 },
              },
              explain: r`Con $H = 6$ s, una respuesta de 6 segundos simplemente falla; con $H = 3$ s la respuesta debe llegar en unos 2,5 s. Menos inercia significa que la frecuencia cae más rápido, por lo que el respaldo debe ser más rápido. Las baterías pueden responder en menos de un segundo, razón por la cual las redes con muchas energías renovables dependen cada vez más de ellas para la respuesta de frecuencia.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan rápido cae?",
              body: r`Inmediatamente después de una pérdida, la frecuencia cae a una tasa $\frac{df}{dt} = -\frac{f_0\,\Delta P}{2H}$, donde $f_0 = 50$ Hz, $\Delta P$ es la fracción perdida de suministro y $H$ es la inercia en segundos.`,
              prompt: r`Con $\Delta P = 0.05$ (5% de pérdida) y $H = 4$ s, ¿qué tan rápido comienza a caer la frecuencia, en Hz por segundo? (2 decimales.)`,
              unit: 'Hz/s',
              answer: (50 * 0.05) / (2 * 4),
              tol: 0.006,
              wrong: [{ v: (50 * 0.05) / 4, tol: 0.006, why: "No olvides el factor 2 en 2H." }, { v: 50 * 0.05 * 2 * 4, why: "Divide por 2H, no multiplique." }],
              explain: r`$\frac{50 \times 0.05}{8} \approx 0.31$ Hz por segundo, por lo que sin ninguna respuesta la frecuencia alcanzaría los 49,5 Hz en menos de 2 segundos. Los ingenieros de redes llaman a esto **tasa de cambio de frecuencia** (RoCoF), y los sistemas de protección lo vigilan de cerca.`,
            },
            {
              type: 'mcq',
              title: "¿A dónde se fue la inercia?",
              prompt: "¿Por qué las redes con mucha energía eólica y solar tienden a tener menos inercia?",
              choices: [
                { t: "Los paneles solares y la mayoría de las turbinas eólicas se conectan a través de inversores electrónicos, por lo que ninguna masa pesada que gira queda bloqueada en la frecuencia de la red.", ok: true },
                { t: "La energía renovable es más débil", why: "Un gigavatio es un gigavatio. La diferencia es cómo se conecta la alimentación." },
                { t: "Las turbinas eólicas giran hacia atrás", why: "Giran con normalidad, pero a través de inversores que desacoplan su rotación de la frecuencia de la red." },
              ],
              explain: r`Las plantas de carbón, gas y nucleares tienen enormes turbinas que giran al mismo ritmo que la red, que resisten automáticamente los cambios de frecuencia. Las fuentes basadas en inversores no lo hacen, a menos que estén programadas para ello. Los inversores y baterías modernos que "forman redes" pueden proporcionar **inercia sintética**, imitando una máquina de hilar en el software, y algunas redes agregan pesados ​​**condensadores sincrónicos**: generadores que giran solo para proporcionar inercia.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El apagón de agosto de 2019",
              prompt: r`El 9 de agosto de 2019, un rayo cayó sobre una línea eléctrica en el este de Inglaterra y provocó la pérdida de aproximadamente 1,9 GW de generación en Gran Bretaña. La frecuencia cayó a 48,8 Hz y alrededor de un millón de clientes fueron desconectados automáticamente durante hasta una hora. ¿Por qué desconectar a los clientes a propósito?`,
              choices: [
                { t: "Reducir rápidamente parte de la demanda permite que la oferta se recupere, evitando un colapso que dejaría sin luz a todo el país.", ok: true },
                { t: "Para proteger los electrodomésticos de esos clientes de la baja frecuencia.", why: "La desconexión tenía como objetivo salvar la red en su conjunto, reequilibrando la oferta y la demanda." },
                { t: "Fue un error de los operadores.", why: "Era el sistema de seguridad automático funcionando según lo diseñado, con el disparador de 48,8 Hz." },
              ],
              explain: r`Si la frecuencia sigue cayendo, más generadores se activan para protegerse, lo que hace que la frecuencia caiga aún más rápido: una cascada que conduce a un apagón total. La **desconexión de carga** automática a 48,8 Hz redujo aproximadamente el 5% de la demanda en segundos, deteniendo la caída. El evento dio lugar a nuevas reglas sobre cómo los generadores reaccionan ante las perturbaciones y sobre la rápida respuesta de frecuencia.`,
            },
          ],
          recap: [
            "Después de una pérdida de suministro, la frecuencia cae a un ritmo determinado por la inercia de la red.",
            "La rápida respuesta de frecuencia (generadores, baterías) detiene la caída; el punto más bajo es el nadir.",
            "Las redes de baja inercia necesitan una respuesta más rápida; El deslastre de carga es la última línea de defensa.",
          ],
        },
        {
          id: 'ev-charging',
          title: "Carga de coches eléctricos",
          summary: "Poder, energía y tiempo.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Llenándose de electrones",
              body: r`La batería de un automóvil eléctrico está clasificada en **kilovatios-hora** (energía) y los cargadores en **kilovatios** (potencia). El tiempo de carga es aproximadamente energía dividida por la potencia:
$$t \approx \frac{\text{energía necesaria (kWh)}}{\text{potencia del cargador (kW)}}.$$
Un cargador doméstico típico ofrece 7 kW; Los cargadores rápidos de autopista entregan entre 50 y 350 kW. (La carga real se ralentiza a medida que la batería se llena, por lo que los tiempos citados suelen oscilar entre el 10% y el 80%).`,
            },
            {
              type: 'numeric',
              title: "Durante la noche",
              prompt: r`¿Cuántas horas tarda un cargador doméstico de 7 kW en poner 60 kWh en un coche? (1 decimal).`,
              unit: 'h',
              answer: 60 / 7,
              tol: 0.06,
              explain: r`Horas $\frac{60}{7} \approx 8.6$: cómodamente durante la noche. Un enchufe estándar de 2,3 kW necesitaría unas 26 horas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un cargo por pausa para el café",
              prompt: r`Un conductor quiere agregar el 70 % de una batería de 60 kWh (42 kWh) durante una parada de **30 minutos**. Encuentra la potencia del cargador necesaria.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 360, ymin: 0, ymax: 4, grid: false, height: 260, axes: { xlabel: "potencia del cargador (kW)", ylabel: "horas para agregar 42 kWh", xticks: 50, yticks: 0.5 },
                params: { P: { min: 7, max: 350, step: 1, value: 50, label: "potencia del cargador", color: 'teal', format: (v) => `${v} kW` } },
                curves: [{ f: (x) => 42 / x, color: 'violet', width: 3, from: 10 }, { f: () => 0.5, color: 'coral', dash: true }],
                points: [{ x: (p) => p.P, y: (p) => Math.min(4, 42 / p.P), color: 'teal' }],
                readout: (p) => `${p.P} kW suma 42 kWh en **${((42 / p.P) * 60).toFixed(0)} minutos** · corriente a 400 V: ${((p.P * 1000) / 400).toFixed(0)} A`,
                goal: (p) => p.P === 84,
                hint: "42kWh ÷ 0,5h.",
                solution: { P: 84 },
              },
              explain: r`$\frac{42}{0.5} = 84$ kilovatios. A 400 V, es decir, 210 A, mucho más de lo que puede transportar cualquier cableado doméstico, por lo que los cargadores rápidos necesitan sus propias conexiones de red pesadas y cables gruesos, a menudo refrigerados por líquido.`,
            },
            {
              type: 'mcq',
              title: "Todos a las seis",
              prompt: r`Si un millón de conductores se conectan a cargadores de 7 kW cuando llegan a casa a las 6 de la tarde, ¿cuánta demanda adicional llega a la red a la vez?`,
              choices: [
                { t: "7 GW, más que varias grandes centrales eléctricas", ok: true },
                { t: "7 megavatios", why: '10⁶ × 7 kW = 7 × 10⁶ kW = 7 GW.' },
                { t: "No mucho: los coches se cargan lentamente", why: "Cada coche consume 7 kW. Un millón en conjunto son 7 GW." },
              ],
              explain: r`$10^6 \times 7$ kW $= 7$ GW, justo en el pico de la tarde. La "carga inteligente" distribuye la carga durante la noche, cuando la demanda (y los precios de la electricidad) son bajos, y los automóviles estacionados la mayor parte del día podrían incluso devolver energía a la red en las horas pico.`,
            },
            {
              type: 'numeric',
              title: "Costo de una carga completa",
              prompt: r`A 25 peniques por kWh, ¿cuánto cuesta (en libras) poner 60 kWh en un automóvil?`,
              unit: '£',
              answer: 15,
              tol: 0.01,
              explain: r`$60 \times 0.25 = £15$. Si eso da alrededor de 240 millas (4 millas por kWh), son aproximadamente 6 peniques por milla. Los cargadores rápidos suelen cobrar dos o tres veces más por kWh.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pérdidas en el cable",
              prompt: r`La energía de carga se pierde en forma de calor en el cable: $P_{\text{pérdida}} = I^2R$. A 7 kW y 230 V, la corriente es de aproximadamente 30 A. Si los mismos 7 kW se entregaran a 400 V, ¿en qué factor disminuirían las pérdidas del cable? (2 decimales.)`,
              hint: r`Encuentra la nueva corriente, $I = \frac{7000}{400}$ A. Las pérdidas van como $I^2$, así que eleve al cuadrado la relación entre la nueva corriente y la antigua.`,
              answer: (230 / 400) ** 2,
              tol: 0.01,
              explain: r`La corriente escala como $\frac1V$, por lo que las pérdidas escalan como $\frac{1}{V^2}$: $\left(\frac{230}{400}\right)^2 \approx 0.33$. Aproximadamente un tercio de las pérdidas. El mismo razonamiento explica por qué la red transmite energía a cientos de miles de voltios.`,
            },
          ],
          recap: [
            "Tiempo de carga ≈ energía (kWh) ÷ potencia (kW).",
            "La carga rápida necesita mucha potencia, por lo que hay corrientes elevadas y conexiones pesadas.",
            "Muchos coches que se cargan a la vez son importantes para la red: la carga inteligente distribuye la carga.",
          ],
        },
      ],
    },
  ],
};
