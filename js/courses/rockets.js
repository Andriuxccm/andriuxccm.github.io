import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f1 = (v) => fix(v, 1);
const f2 = (v) => fix(v, 2);

// gravity assist: planet velocity U = (13, 0) km/s, probe arrives with (5, 8) km/s
const assist = (deg) => {
  const rx = 5 - 13, ry = 8, c = Math.cos((deg * Math.PI) / 180), sn = Math.sin((deg * Math.PI) / 180);
  return [13 + rx * c - ry * sn, rx * sn + ry * c];
};
// mass ratio needed for Δv = 4 km/s at exhaust speed ve (km/s)
const massRatio = (ve) => Math.exp(4 / ve);

// a flyby in the planet's frame (GM = 1): arriving straight up, passing behind (to the left of) the planet.
// In the Sun's frame the planet moves right at speed 1, so we just add (t, 0).
let FLYBY = null;
const flybyRun = () => {
  if (FLYBY) return FLYBY;
  let x = -1, y = -4.5, vx = 0, vy = 1;
  // start a little way out, with the speed raised to match energy (v² − 2/r = 1)
  const r0 = Math.hypot(x, y); vy = Math.sqrt(1 + 2 / r0);
  const dt = 0.005, out = [];
  const acc = (px, py) => { const r3 = Math.hypot(px, py) ** 3; return [-px / r3, -py / r3]; };
  for (let k = 0; k < 4000; k++) {
    if (k % 4 === 0) out.push({ t: k * dt, x, y, vx, vy });
    const [ax, ay] = acc(x, y);
    vx += 0.5 * dt * ax; vy += 0.5 * dt * ay; x += dt * vx; y += dt * vy;
    const [bx, by] = acc(x, y);
    vx += 0.5 * dt * bx; vy += 0.5 * dt * by;
    if (k > 10 && Math.hypot(x, y) > r0) break; // stop as far out as it started, so the two speeds compare fairly
  }
  return (FLYBY = out);
};

export default {
  id: 'rockets',
  subject: 'physics',
  title: "Cohetes y vuelos espaciales",
  level: "Intermedio",
  cover: 'rockets',
  tagline: "La ecuación del cohete, la separación de etapas, maniobras orbitales, asistencias gravitacionales, motores y reentrada.",
  description: r`¿Por qué los cohetes son principalmente combustible? ¿Por qué vienen en etapas? ¿Por qué reduce la velocidad para alcanzar una estación espacial? Conozca la ecuación del cohete, las extrañas reglas de la conducción orbital, cómo las naves espaciales roban velocidad a los planetas, por qué los motores de iones son pacientes y cómo las cápsulas sobreviven al volver a casa.`,
  prereq: "Gravedad y órbitas",
  chapters: [
    {
      title: "Subir allí",
      summary: "Empuje y ecuación del cohete.",
      lessons: [
        {
          id: 'thrust',
          title: "Cómo empujan los cohetes",
          summary: "Momento, no aire",
          icon: 'flame',
          steps: [
            {
              type: 'mcq',
              kicker: "Haz una predicción",
              title: "Empujando nada",
              prompt: r`En el vacío del espacio no hay aire contra el cual empujar. ¿Cómo acelera un cohete?`,
              choices: [
                { t: "Lanza el escape hacia atrás; Por conservación del impulso, el cohete avanza.", ok: true },
                { t: "No puede: los cohetes sólo funcionan en el aire", why: "Los cohetes funcionan mejor en el vacío. No necesitan nada contra lo que luchar." },
                { t: "El escape empuja contra la plataforma de lanzamiento.", why: "La plataforma desaparece hace mucho tiempo una vez que el cohete está en el espacio y sigue acelerando." },
              ],
              explain: r`Un cohete es como una persona sobre hielo sin fricción que lanza bolas pesadas hacia atrás: cada lanzamiento las empuja hacia adelante. El impulso total del cohete más el escape permanece cero (si comenzó en reposo), por lo que cuando el escape retrocede, el cohete avanza. No se requiere aire.`,
            },
            {
              type: 'explain',
              title: "Empuje",
              body: r`Si un cohete expulsa masa a una velocidad $\dot m$ (kg por segundo) con una velocidad de escape $v_e$ relativa al cohete, el empuje que recibe es
$$F = \dot m\, v_e$$
Eso es simplemente "impulso desperdiciado por segundo". Entonces los cohetes quieren un escape ** rápido **. Los cohetes químicos alcanzan entre $v_e \approx 3$ y $4.5$ km/s, y los motores de iones alcanzan entre 20 y 50 km/s, pero sólo con un flujo de masa minúsculo.`,
            },
            {
              type: 'numeric',
              title: "Un gran motor",
              prompt: r`Un motor quema 2500 kg de propulsor por segundo con una velocidad de escape de 3000 m/s. ¿Cuál es su empuje, en meganewtons (MN)?`,
              unit: 'MN',
              answer: 7.5,
              wrong: [{ v: 7500000, why: "Eso está en newtons. 1 MN = 1.000.000 N." }, { v: 0.83, tol: 0.01, why: r`Multiplica, no dividas: $F = \dot m\, v_e$.` }],
              explain: r`$F = 2500 \times 3000 = 7.5 \times 10^6$ N $= 7.5$ MN, sobre el empuje de uno de los gigantescos motores F-1 que impulsaban la primera etapa del Saturn V (tenía cinco).`,
            },
            {
              type: 'numeric',
              title: "Empuje-peso",
              prompt: r`El Saturn V produjo alrededor de 35 MN de empuje en el despegue y pesó alrededor de 2.900 toneladas. ¿Cuál era su relación empuje-peso? ($g = 9.8$ m/s²; 2 decimales.)`,
              answer: 35e6 / (2.9e6 * 9.8),
              tol: 0.01,
              wrong: [{ v: 12.1, tol: 0.2, why: r`Convierta toneladas a kg y multiplique por $g$ para obtener el peso en newtons.` }],
              explain: r`$\frac{3.5 \times 10^7}{2.9 \times 10^6 \times 9.8} \approx 1.23$. Al principio, sólo el 23% del empuje aceleró el cohete, por lo que se elevó dolorosamente lentamente, pero a medida que se quemó el combustible, la proporción aumentó abruptamente.`,
            },
            {
              type: 'interactive',
              title: "Suficiente para escalar",
              body: r`Los motores de un cohete de 300 t arrojan gases de escape a 3000 m/s, por lo que el empuje es $F = \dot m\, v_e$, donde $\dot m$ es la masa de propulsor quemado cada segundo. Encuentra la velocidad de combustión que proporciona una aceleración de despegue de **medio g** (fuerza neta hacia arriba $= 0.5\,mg$).`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 3, ymin: -4, ymax: 6, grid: false, axes: false, maxWidth: 300, height: 320,
                params: { md: { min: 500, max: 2500, step: 10, value: 800, label: "tasa de quemado", color: 'coral', format: (v) => `${v.toLocaleString('es-ES')} kg/s` } },
                extra: ({ plot, p, s, arrow }) => { const T = p.md * 3000, Wt = 300000 * 9.8, k = 3 / Wt; return [s('path', { d: `M${plot.X(-0.5)} ${plot.Y(-1)} L${plot.X(-0.5)} ${plot.Y(3)} L${plot.X(0)} ${plot.Y(4.2)} L${plot.X(0.5)} ${plot.Y(3)} L${plot.X(0.5)} ${plot.Y(-1)} Z`, class: 'fl-card', stroke: 'var(--ink-2)', 'stroke-width': 2 }), s('path', { d: `M${plot.X(-0.4)} ${plot.Y(-1)} L${plot.X(0)} ${plot.Y(-1 - Math.min(3, T * k * 0.7))} L${plot.X(0.4)} ${plot.Y(-1)} Z`, class: 'fl-amber' }), arrow(plot.X(1.3), plot.Y(1), plot.X(1.3), plot.Y(1 + Math.min(4.8, T * k)), { color: 'var(--teal)', width: 4 }), arrow(plot.X(-1.3), plot.Y(1), plot.X(-1.3), plot.Y(1 - Wt * k), { color: 'var(--coral)', width: 4 })]; },
                readout: (p) => { const T = p.md * 3000, a = (T - 300000 * 9.8) / 300000; return `empuje (verde azulado) **${(T / 1e6).toFixed(2)} MN** · peso (coral) 2.94 MN · ${a > 0 ? `aceleración **${a.toFixed(2)} m/s² = ${(a / 9.8).toFixed(2)} g**` : "no es suficiente para despegar"}`; },
                goal: (p) => Math.abs((p.md * 3000 - 300000 * 9.8) / 300000 / 9.8 - 0.5) < 0.005,
                hint: "El empuje debe ser 1,5 veces el peso: 1,5 × 300.000 × 9,8 N.",
                solution: { md: 1470 },
              },
              explain: r`Empuje $= 1.5 \times 2.94$ MN $= 4.41$ MN, por lo que $\dot m = 4.41 \times 10^6 / 3000 = 1{,}470$ kg/s: más de una tonelada de propulsor cada segundo. A medida que el propulsor se quema, el cohete se vuelve más ligero, por lo que el mismo empuje proporciona una aceleración cada vez mayor.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Despegue",
              prompt: r`Un cohete de 500 toneladas tiene motores que producen 7,5 MN de empuje. ¿Cuál es su aceleración justo después del despegue? (Peso = $mg$ con $g = 9.8$ m/s²; 1 decimal.)`,
              unit: 'm/s²',
              answer: (7.5e6 - 5e5 * 9.8) / 5e5,
              tol: 0.06,
              wrong: [{ v: 15, why: "Resta primero el peso: los motores también deben sostener el cohete en alto." }],
              explain: r`Fuerza neta $= 7.5 \times 10^6 - 5 \times 10^5 \times 9.8 = 2.6 \times 10^6$ N, entonces $a = 5.2$ m/s². Los lanzamientos comienzan lentamente, luego aceleran cada vez más a medida que el combustible se quema y el cohete se vuelve más liviano.`,
            },
          ],
          recap: [
            "Los cohetes empujan lanzando masa hacia atrás: conservación del impulso.",
            r`Empuje $F = \dot m\, v_e$.`,
            "Un escape más rápido significa más empuje por kilogramo de propulsor.",
          ],
        },
        {
          id: 'rocket-equation',
          title: "La ecuación del cohete",
          summary: "La tiranía del logaritmo",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "La ecuación de Tsiolkovsky",
              body: r`A medida que un cohete quema combustible se vuelve más ligero, por lo que cada kilogramo de combustible proporciona más velocidad que el anterior. La suma de los pequeños empujones (una integral) da la **ecuación del cohete**, encontrada por Konstantin Tsiolkovsky en 1903:
$$\Delta v = v_e \ln\frac{m_0}{m_f}$$
- $\Delta v$: el cambio de velocidad que puede alcanzar el cohete;
- $m_0$: masa inicial (con combustible); $m_f$: masa final (combustible consumido);
- $m_0/m_f$: la **relación de masa**.

Debido al logaritmo, una mayor velocidad requiere **exponencialmente** más combustible.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Alcanzando la órbita",
              prompt: r`Llegar a la órbita terrestre baja requiere alrededor de $\Delta v = 9.4$ km/s (7,8 km/s de velocidad orbital, más pérdidas por gravedad y aire). Con motores de hidrógeno y oxígeno ($v_e = 4.4$ km/s), encuentre la relación de masa **más pequeña** (al 0,5 más cercano) que llega allí.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 20, ymin: 0, ymax: 14, grid: 2, gridY: 2, height: 320, axes: { xlabel: "relación de masa", ylabel: 'Δv (km/s)' },
                params: { R: { min: 1.5, max: 20, step: 0.5, value: 4, label: "relación de masa", color: 'blue', format: (v) => f1(v) } },
                curves: [{ f: (x) => 4.4 * Math.log(x), color: 'blue' }, { f: () => 9.4, color: 'coral', dash: true }],
                points: [{ x: (p) => p.R, y: (p) => 4.4 * Math.log(p.R), color: 'blue' }],
                readout: (p) => {
                  const dv = 4.4 * Math.log(p.R);
                  return r`$\Delta v = 4.4 \ln(${f1(p.R)}) = ${f2(dv)}$ km/s ${dv >= 9.4 ? "✓ órbita!" : ''} $\;$ (el combustible es ${Math.round((1 - 1 / p.R) * 100)}% de la masa inicial)`;
                },
                goal: (p) => 4.4 * Math.log(p.R) >= 9.4 && 4.4 * Math.log(p.R - 0.5) < 9.4,
                hint: r`Resuelva $\ln R = 9.4 / 4.4$, entonces $R = e^{2.14}$.`,
                solution: { R: 8.5 },
              },
              explain: r`$R = e^{9.4/4.4} = e^{2.14} \approx 8.5$. Entonces, alrededor del **88%** de la masa inicial del cohete debe ser propulsor, dejando solo el 12% para tanques, motores, estructura **y** carga útil. Los cohetes son básicamente tanques de combustible voladores.`,
            },
            {
              type: 'numeric',
              title: "Queroseno",
              prompt: r`Con motores de queroseno ($v_e \approx 3.0$ km/s), ¿qué relación de masas se necesita para los mismos 9,4 km/s? (Número entero más cercano).`,
              answer: Math.exp(9.4 / 3),
              tol: 1,
              wrong: [{ v: 3.1, tol: 0.1, why: r`Ese es $9.4 / 3$, el logaritmo de la relación de masas. Ahora lleva $e$ a esa potencia.` }, { v: 8.5, tol: 0.5, why: "Eso es para motores de hidrógeno. Un escape más lento necesita una proporción mucho mayor." }],
              explain: r`$R = e^{9.4/3.0} = e^{3.13} \approx 23$: aproximadamente **96%** de combustible. Una modesta caída en la velocidad del escape hace que el trabajo sea mucho más difícil. Esa es la "tiranía de la ecuación del cohete", y es la razón por la que ningún cohete alcanza la órbita de una sola pieza con la química y los materiales actuales.`,
            },
            {
              type: 'numeric',
              title: "Motores de metano",
              prompt: r`Los motores modernos de metano-oxígeno alcanzan una velocidad de escape de aproximadamente 3,7 km/s. ¿Qué relación de masa $m_0/m_f = e^{\Delta v / v_e}$ necesitaría una sola etapa para los mismos 9,4 km/s? (Número entero más cercano).`,
              answer: Math.exp(9.4 / 3.7),
              tol: 0.6,
              wrong: [{ v: 9.4 / 3.7, tol: 0.02, why: r`Ese es el exponente. Lleva el $e$ a ese poder.` }],
              explain: r`$e^{9.4/3.7} = e^{2.54} \approx 13$: alrededor del 92% de propulsor, entre queroseno (23) e hidrógeno (8,5). El metano es más denso que el hidrógeno y se quema de manera más limpia que el queroseno, que es adecuado para cohetes reutilizables.`,
            },
            {
              type: 'numeric',
              title: "Combustible de hidrógeno",
              prompt: r`Los motores de hidrógeno y oxígeno tienen una velocidad de escape de aproximadamente 4,4 km/s. ¿Qué $\Delta v$ da una relación de masas de 8, en km/s? (2 decimales.)`,
              unit: 'km/s',
              answer: 4.4 * Math.log(8),
              tol: 0.02,
              explain: r`$4.4 \ln 8 \approx 9.15$ km/s, casi suficiente para una órbita con una sola etapa. Pero el hidrógeno líquido es muy voluminoso, por lo que los tanques son pesados, lo que afecta la relación de masa.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué queda para la carga?",
              prompt: r`Un cohete de hidrógeno de una sola etapa necesita una relación de masa de 8,5 para alcanzar la órbita, por lo que su masa final es $\frac{1}{8.5}$ de su masa inicial. Si los tanques vacíos, los motores y la estructura por sí solos constituyen el 10% de la masa inicial, ¿qué porcentaje queda para la carga útil? (1 decimal).`,
              unit: '%',
              answer: 100 / 8.5 - 10,
              tol: 0.06,
              wrong: [{ v: 100 / 8.5, tol: 0.06, why: r`Esa es toda la masa final, $\frac{1}{8.5} \approx 11.8\%$. Los tanques, motores y estructura se llevan el 10% del mismo.` }],
              explain: r`La masa final es $\frac{100\%}{8.5} \approx 11.8\%$ del inicio; Quite el 10% para el cohete en sí y solo alrededor del **1,8%** es carga útil. Un poco de estructura extra no dejaría nada en absoluto. Es por eso que los cohetes reales usan **etapas**, dejando caer tanques y motores vacíos en el camino hacia arriba para que el resto no tenga que seguir empujándolos.`,
            },
          ],
          recap: [
            r`Ecuación del cohete: $\Delta v = v_e \ln(m_0/m_f)$.`,
            "La órbita necesita unos 9,4 km/s, por lo que los cohetes son principalmente propulsores.",
            "Una velocidad de escape más baja significa una relación de masa exponencialmente mayor.",
          ],
        },
        {
          id: 'staging',
          title: "Separación de etapas",
          summary: "¿Por qué se separan las etapas de un cohete?",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Tirar el peso muerto",
              body: r`Una vez que el tanque de combustible está vacío, es simplemente peso muerto que los motores deben seguir acelerando. En un cohete de varias etapas, la etapa que agota su combustible se separa. La siguiente puede continuar sin acelerar el depósito vacío ni los motores de la etapa anterior.

Las ganancias de velocidad de cada etapa **se suman**:
$$\Delta v_{\text{total}} = v_e \ln R_1 + v_e \ln R_2 + \dots$$`,
            },
            {
              type: 'numeric',
              title: "Dos etapas",
              prompt: r`Cada etapa de un cohete de dos etapas tiene una relación de masas de 4, con $v_e = 3.5$ km/s. ¿Cuál es el $\Delta v$ total? (1 decimal).`,
              unit: 'km/s',
              answer: 2 * 3.5 * Math.log(4),
              tol: 0.06,
              wrong: [{ v: 4.85, tol: 0.06, why: "Esa es una etapa. Los valores Δv de las etapas se suman." }, { v: 7.3, tol: 0.06, why: r`Comprueba el logaritmo: $\ln 4 \approx 1.386$, por lo que cada etapa da $3.5 \times 1.386 \approx 4.85$ km/s.` }],
              explain: r`Cada etapa da $3.5 \ln 4 \approx 4.85$ km/s, por lo que juntas dan $\approx 9.7$ km/s: suficiente para la órbita. Una sola etapa necesitaría una relación de masa de $4 \times 4 = 16$ para igualar, lo cual es mucho más difícil de construir, porque los tanques y motores por sí solos pesan demasiado.`,
            },
            {
              type: 'numeric',
              title: "Tres etapas",
              prompt: r`Un cohete de tres etapas tiene una relación de masas de 3 en cada etapa y $v_e = 3.5$ km/s. ¿Cuál es su $\Delta v$ total? (1 decimal).`,
              unit: 'km/s',
              answer: 3 * 3.5 * Math.log(3),
              tol: 0.06,
              wrong: [{ v: 3.5 * Math.log(3), tol: 0.06, why: "Esa es una etapa; suma los tres." }],
              explain: r`$3 \times 3.5 \ln 3 \approx 11.5$ km/s. Una sola etapa necesitaría una relación de masa de $3^3 = 27$ para igualar.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no diez etapas?",
              prompt: r`Si dos etapas vencen a una y tres vencen a dos, ¿por qué los cohetes no usan diez etapas?`,
              choices: [
                { t: r`Cada etapa agrega motores, estructura y complejidad, y las ganancias se reducen con cada etapa adicional.`, ok: true },
                { t: r`La ecuación del cohete lo prohíbe.`, why: r`En realidad, la ecuación favorece más etapas; los costos prácticos son los que lo detienen.` },
                { t: r`No hay espacio para más motores`, why: r`El espacio no es el problema. Se acumulan motores, tanques, sistemas de separación y puntos de falla adicionales.` },
              ],
              explain: r`La primera etapa adicional ayuda enormemente, la siguiente menos, y así sucesivamente, mientras que cada etapa trae motores pesados, hardware de separación y más posibilidades de fallar. Dos o tres etapas es el punto óptimo habitual; Los cohetes reutilizables empujan a los diseñadores hacia menos escenarios y más grandes.`,
            },
            {
              type: 'interactive',
              title: "La tiranía de la ecuación del cohete",
              body: r`El cambio de velocidad total de un cohete es $\Delta v = v_e \ln\frac{m_0}{m_f}$, donde $m_0/m_f$ es la relación entre la masa llena y vacía. Alcanzar la órbita baja requiere aproximadamente **9,4 km/s** (incluidas las pérdidas por gravedad y resistencia). Con $v_e = 3.5$ km/s, encuentre la relación de masas que necesitaría una sola etapa.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 25, ymin: 0, ymax: 12, grid: false, height: 260, axes: { xlabel: "relación de masa (lleno ÷ vacío)", ylabel: 'Δv (km/s)', xticks: 4, yticks: 2, xAt: 1, yAt: 0 },
                params: { R: { min: 1, max: 25, step: 0.1, value: 5, label: "relación de masa", color: 'coral', format: (v) => v.toFixed(1) } },
                curves: [{ f: (x) => 3.5 * Math.log(x), color: 'violet', width: 3 }, { f: () => 9.4, color: 'teal', dash: true }],
                points: [{ x: (p) => p.R, y: (p) => 3.5 * Math.log(p.R), color: 'coral' }],
                readout: (p) => `Δv = **${(3.5 * Math.log(p.R)).toFixed(2)} km/s** · el propulsor es **${(100 * (1 - 1 / p.R)).toFixed(1)}%** de la masa de lanzamiento`,
                goal: (p) => Math.abs(3.5 * Math.log(p.R) - 9.4) < 0.05,
                hint: 'm₀/m_f = e^(9.4/3.5).',
                solution: { R: 14.7 },
              },
              explain: r`$e^{9.4/3.5} \approx 14.7$: **93%** del cohete debe ser propulsor, dejando un 7% para tanques, motores, estructura **y** carga útil. El logaritmo significa que cada km/s adicional multiplica la relación de masa, razón por la cual los cohetes reales dejan caer etapas vacías en su camino hacia arriba.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Saturno V",
              prompt: r`El Saturno V pesaba unas 2.900 toneladas en el momento de su lanzamiento y podía poner unas 140 toneladas en la órbita terrestre baja. ¿Qué fracción de su masa de lanzamiento alcanzó la órbita?`,
              cols: 2,
              choices: [
                { t: "Alrededor del 5%", ok: true },
                { t: "Alrededor del 50%", why: r`$140 / 2900 \approx 0.048$.` },
                { t: "Alrededor del 0,5%", why: r`$140 / 2900 \approx 0.048$, casi el 5%.` },
                { t: "Alrededor del 20%", why: r`$140 / 2900$ es menos de una décima parte.` },
              ],
              explain: r`$140 / 2900 \approx 5\%$. Incluso con tres etapas, alrededor del 95% de la masa de lanzamiento era propulsor y hardware desechado. Los propulsores reutilizables, que vuelan de regreso y aterrizan, atacan el problema de los costos recuperando el costoso hardware en lugar de desecharlo.`,
            },
          ],
          recap: [
            "Separar una etapa agotada reduce la masa que las etapas siguientes deben acelerar.",
            r`Los valores de la etapa $\Delta v$ suman: $\Delta v = \sum v_e \ln R_i$.`,
            "Sólo un pequeño porcentaje de la masa de lanzamiento de un cohete llega a la órbita.",
          ],
        },
      ],
    },
    {
      title: "Moviéndose allí arriba",
      summary: "Lecciones de conducción orbital.",
      lessons: [
        {
          id: 'orbital',
          title: "Maniobras orbitales",
          summary: "Reducir la velocidad para acelerar",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Más rápido cuando está más bajo",
              body: r`Para una órbita circular, la gravedad proporciona la fuerza centrípeta: $\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}$, por lo que
$$v = \sqrt{\frac{GM}{r}}$$
**Las órbitas más bajas son más rápidas.** La Estación Espacial Internacional, a unos 400 km de altura, gira alrededor de la Tierra cada 92 minutos. La Luna, a 384.000 km de distancia, tarda unos 27 días.`,
            },
            {
              type: 'mcq',
              title: "Cogiendo la estacion",
              prompt: r`Su cápsula está en la misma órbita circular que la estación espacial, pero 50 km **detrás** de ella. Para ponerse al día, ¿qué debe hacer primero?`,
              choices: [
                { t: "Encienda su motor hacia atrás (reduzca la velocidad) y caiga a una órbita más baja y más rápida.", ok: true },
                { t: "Dispara hacia adelante para acelerar", why: "Acelerar eleva tu órbita, donde te mueves más lentamente, por lo que te quedas aún más atrás." },
                { t: "Apunta a la estación y dispara directamente hacia ella.", why: "Eso te colocaría en una nueva órbita que se aleja. En órbita, no puedes simplemente apuntar y seguir." },
              ],
              explain: r`Al frenar, entras en una órbita ligeramente **más baja**, que es **más rápida**, por lo que ganas en la estación. Luego avanzas hacia adelante para volver a levantarte y igualarlo. En órbita, "reducir la velocidad para acelerar" realmente funciona. Los primeros astronautas de Géminis descubrieron esto de la manera más difícil.`,
            },
            {
              type: 'explain',
              title: "Transferencias de Hohmann",
              body: r`Para pasar de una órbita baja a una superior, la ruta de dos encendidos más eficiente en cuanto a combustible es la **transferencia Hohmann** (1925): un encendido hacia adelante para estirar la órbita hasta formar una elipse que apenas toca la órbita superior, luego un segundo encendido en la parte superior para circular. Las misiones a Marte utilizan la misma idea entre las órbitas de la Tierra y Marte, razón por la cual las ventanas de lanzamiento ocurren solo cada 26 meses, cuando los planetas se alinean.`,
            },
            { /*anim:rockets*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos quemaduras a una órbita más alta",
              body: r`Una transferencia de Hohmann de una órbita circular a una dos veces más ancha. Esté atento a las dos quemaduras del motor {amber:}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.25, xmax: 2.25, ymin: -2.25, ymax: 2.25, grid: false, axes: false, maxWidth: 420,
                animate: { param: 't', speed: 1.2, max: 20, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const r1 = 1, r2 = 2, a = 1.5, e = 1 / 3, tb = 2, half = Math.PI * a ** 1.5, t = p.t, els = [];
                  let pos, phase;
                  if (t < tb) { pos = [Math.cos(t), Math.sin(t)]; phase = 0; }
                  else if (t < tb + half) {
                    const M = (Math.PI * (t - tb)) / half;
                    let E = M;
                    for (let i = 0; i < 25; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
                    const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)), r = a * (1 - e * Math.cos(E));
                    pos = [r * Math.cos(tb + nu), r * Math.sin(tb + nu)]; phase = 1;
                  } else { const th = tb + Math.PI + (t - tb - half) * r2 ** -1.5; pos = [r2 * Math.cos(th), r2 * Math.sin(th)]; phase = 2; }
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(0.35) - plot.X(0), class: 'fl-teal', opacity: 0.8 }));
                  for (const r of [r1, r2]) els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(r) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2 }));
                  // the transfer ellipse: perigee at the first burn, apogee opposite
                  const pts = [];
                  for (let i = 0; i <= 100; i++) { const nu = (Math.PI * i) / 100, r = (a * (1 - e * e)) / (1 + e * Math.cos(nu)); pts.push([plot.X(r * Math.cos(tb + nu)), plot.Y(r * Math.sin(tb + nu))]); }
                  els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  const burn1 = t >= tb && t < tb + 0.35, burn2 = t >= tb + half && t < tb + half + 0.35;
                  if (burn1 || burn2) els.push(s('circle', { cx: plot.X(pos[0]), cy: plot.Y(pos[1]), r: 18, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 4 }));
                  els.push(s('circle', { cx: plot.X(pos[0]), cy: plot.Y(pos[1]), r: 7, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => { const half = Math.PI * 1.5 ** 1.5; return p.t < 2 ? "órbita circular baja, velocidad 1,00" : p.t < 2 + half ? "quemado 1: acelera en 0,15 → una elipse larga que sube hasta la órbita más alta" : "quema 2 en la parte superior: acelera 0,13 para permanecer en el círculo alto (velocidad final 0,71)"; },
              },
              after: r`La primera combustión acelera la nave, estirando su órbita hasta formar una elipse cuyo extremo más alejado apenas toca la órbita objetivo. Media órbita después llega allí, pero demasiado lento para quedarse, por lo que una segunda combustión completa la órbita. El resultado extraño: la nave termina **más lenta** de lo que comenzó (0,71 en lugar de 1, en unidades de velocidad de la órbita baja) a pesar de que ambas velocidades la aceleraron, porque alejarse del planeta cuesta velocidad. Walter Hohmann descubrió esto en 1925, y sigue siendo la forma más barata de dos combustión entre órbitas circulares.`,
            },
            {
              type: 'numeric',
              title: "Alrededor en 90 minutos",
              prompt: r`La ISS orbita a unos 400 km de altura, por lo que su radio orbital es $r = 6{,}771$ km. Usando $T = 2\pi\sqrt{r^3 / GM}$ con $GM = 3.986 \times 10^{14}$ m³/s², ¿cuál es su período en minutos? (Minuto más cercano).`,
              unit: "mín.",
              answer: 2 * Math.PI * Math.sqrt((6771e3) ** 3 / 3.986e14) / 60,
              tol: 0.6,
              wrong: [{ v: 5545, tol: 10, why: r`Eso es en segundos. Dividir por 60.` }],
              explain: r`Minutos $T \approx 5{,}545$ y $\approx 92$. Los astronautas ven 16 amaneceres y atardeceres cada día.`,
            },
            {
              type: 'interactive',
              title: "Una órbita geoestacionaria",
              body: r`Una órbita circular a la altura $h$ tiene un período $T = 2\pi\sqrt{\frac{(R+h)^3}{GM}}$. Un satélite que orbita una vez por **día sidéreo** (23 h 56 min) permanece sobre el mismo punto del ecuador. Encuentra esa altura.`,
              widget: {
                kind: 'graph', equal: true, xmin: -50000, xmax: 50000, ymin: -50000, ymax: 50000, grid: false, axes: false, maxWidth: 340,
                params: { h: { min: 200, max: 45000, step: 10, value: 10000, label: "altura", color: 'violet', format: (v) => `${v.toLocaleString('es-ES')} km` } },
                extra: ({ plot, p, s }) => { const r = 6371 + p.h; return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(6371) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(r) - plot.X(0), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }), s('circle', { cx: plot.X(r), cy: plot.Y(0), r: 7, class: 'fl-coral' })]; },
                readout: (p) => { const r = (6371 + p.h) * 1000, T = 2 * Math.PI * Math.sqrt(r ** 3 / 3.986e14); return `periodo **${(T / 3600).toFixed(2)} h** · velocidad ${(Math.sqrt(3.986e14 / r) / 1000).toFixed(2)} km/s`; },
                goal: (p) => { const r = (6371 + p.h) * 1000, T = 2 * Math.PI * Math.sqrt(r ** 3 / 3.986e14); return Math.abs(T / 3600 - 23.934) < 0.02; },
                hint: "Resuelva para R + h = (GM T² / 4π²)^(1/3), con T = 86,164 s, luego reste 6,371 km.",
                solution: { h: 35790 },
              },
              explain: r`A unos **35.800 km** de altura, casi seis radios de la Tierra, moviéndose a 3,07 km/s. Desde el suelo, un satélite de este tipo parece colgar inmóvil, por lo que una antena parabólica puede permanecer apuntando hacia él: allí viven los satélites meteorológicos y de televisión. Las órbitas más bajas son más rápidas: la ISS da la vuelta a la Tierra en 92 minutos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Velocidad orbital",
              prompt: r`Usando $v = \sqrt{GM/r}$ con $GM = 3.99 \times 10^{14}$ m³/s² para la Tierra y $r = 6{,}780$ km (la distancia de la ISS al centro de la Tierra), encuentre la velocidad orbital de la ISS en km/s. (1 decimal).`,
              unit: 'km/s',
              answer: Math.sqrt(3.99e14 / 6.78e6) / 1000,
              tol: 0.06,
              wrong: [{ v: 242, tol: 3, why: r`Convertir $r$ a metros: 6.780 km $= 6.78 \times 10^6$ m.` }, { v: 58.8, tol: 1, why: r`Saca la raíz cuadrada: eso es $GM/r$ en unidades de $10^6$ m²/s².` }],
              explain: r`$v = \sqrt{\dfrac{3.99 \times 10^{14}}{6.78 \times 10^{6}}} = \sqrt{5.88 \times 10^7} \approx 7{,}670$ m/s $\approx 7.7$ km/s: unos 27.600 km/h, cruzando el Atlántico en aproximadamente 12 minutos.`,
            },
          ],
          recap: [
            r`Velocidad de órbita circular $v = \sqrt{GM/r}$: las órbitas más bajas son más rápidas.`,
            "Para atrapar algo más adelante en su órbita, primero reduzca la velocidad.",
            "Las transferencias de Hohmann utilizan dos quemaduras para moverse entre órbitas de manera eficiente.",
          ],
        },
        {
          id: 'gravity-assist',
          title: "Asistencias de gravedad",
          summary: "Robando velocidad a los planetas.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "La honda",
              body: r`Una nave espacial que pasa cerca de un planeta gira a su alrededor. **En el marco del planeta**, la nave sale con la misma velocidad con la que llegó: la gravedad simplemente desvía su trayectoria. Pero el planeta se mueve alrededor del Sol. Si la nave gira **detrás** del planeta, sale llevando parte del movimiento del planeta, ganando velocidad en el marco del Sol.

Es como una pelota de tenis que rebota en la parte delantera de un tren en movimiento: sale más rápido de lo que llegó.`,
            },
            { /*anim2:rockets*/
              type: 'explain',
              kicker: "Explora",
              title: "Un sobrevuelo, dos puntos de vista",
              body: r`El mismo sobrevuelo, visto dos veces. A la izquierda, desde el {amber:planet}: la nave gira y se marcha. A la derecha, desde el Sol, con el planeta moviéndose hacia la derecha. Las flechas son la velocidad de la nave.`,
              widget: {
                kind: 'graph', equal: true, xmin: -10.4, xmax: 15.4, ymin: -5, ymax: 5, grid: false, axes: false, maxWidth: 680,
                animate: { param: 't', speed: 1.4, max: 13, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const F = flybyRun(), n = Math.min(F.length - 1, Math.floor(p.t / 0.02)), f = F[n], els = [], R = (q) => plot.X(q) - plot.X(0);
                  const T = (x, y, text) => s('text', { x: plot.X(x), y: plot.Y(y), 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-2)', text });
                  const arrow = (x, y, dx, dy, col) => { const X0 = plot.X(x), Y0 = plot.Y(y), X1 = plot.X(x + dx), Y1 = plot.Y(y + dy), a = Math.atan2(Y1 - Y0, X1 - X0); return s('path', { d: `M${X0} ${Y0}L${X1} ${Y1}M${X1 - 9 * Math.cos(a - 0.45)} ${Y1 - 9 * Math.sin(a - 0.45)}L${X1} ${Y1}L${X1 - 9 * Math.cos(a + 0.45)} ${Y1 - 9 * Math.sin(a + 0.45)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); };
                  els.push(s('line', { x1: plot.X(-0.8), x2: plot.X(-0.8), y1: plot.Y(-5), y2: plot.Y(5), stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  els.push(T(-5.8, 4.4, "la vista del planeta"), T(7.3, 4.4, "la vista del sol"));
                  // left: planet frame, centred at (−6.4, 0)
                  const L0 = -6.4, path = (sx, shift) => F.slice(0, n + 1).filter((_, i) => i % 3 === 0 || i === n).map((q, i) => `${i ? 'L' : 'M'}${plot.X(sx + q.x + (shift ? q.t : 0)).toFixed(1)} ${plot.Y(q.y).toFixed(1)}`).join('');
                  els.push(s('circle', { cx: plot.X(L0), cy: plot.Y(0), r: R(0.3), class: 'fl-amber' }));
                  els.push(s('path', { d: path(L0, false), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2 }));
                  els.push(arrow(L0 + f.x, f.y, f.vx * 0.8, f.vy * 0.8, 'blue'));
                  // right: Sun frame, planet starts at x = 1.8 and moves right at speed 1
                  const R0 = 1.8;
                  els.push(s('circle', { cx: plot.X(R0 + f.t), cy: plot.Y(0), r: R(0.3), class: 'fl-amber' }));
                  els.push(s('path', { d: path(R0, true), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2 }));
                  els.push(arrow(R0 + f.x + f.t, f.y, (f.vx + 1) * 0.8, f.vy * 0.8, 'coral'));
                  return els;
                },
                readout: (p) => { const F = flybyRun(), f = F[Math.min(F.length - 1, Math.floor(p.t / 0.02))], v0 = F[0]; return `{blue:vista del planeta}: velocidad ${fix(Math.hypot(f.vx, f.vy), 2)} (llegó a ${fix(Math.hypot(v0.vx, v0.vy), 2)}) · {coral:Vista del sol}: velocidad ${fix(Math.hypot(f.vx + 1, f.vy), 2)} (llegó a ${fix(Math.hypot(v0.vx + 1, v0.vy), 2)})`; },
              },
              after: r`En el marco del planeta, el sobrevuelo es como un rebote perfectamente elástico: la nave sale exactamente tan rápido como llegó, sólo que girada (aquí unos 80°). Pero el planeta se está moviendo y la nave giró **detrás** de él y fue lanzada hacia adelante. Sumando nuevamente la velocidad del planeta, el Sol ve que la nave llega a aproximadamente 1,6 veces la velocidad del planeta y sale a aproximadamente **2,2** veces esa velocidad. La energía extra se toma prestada de la órbita del planeta, que se desacelera en una cantidad increíblemente pequeña.`,
            },
            {
              type: 'mcq',
              title: "¿De dónde viene la energía?",
              prompt: r`Una asistencia gravitacional agrega energía cinética a la nave espacial. ¿De dónde viene?`,
              choices: [
                { t: "Del movimiento orbital del planeta: el planeta se desacelera en una cantidad increíblemente pequeña", ok: true },
                { t: "Del combustible de la nave espacial.", why: "No se necesita combustible para la asistencia en sí: es un impulso gratuito de la gravedad." },
                { t: "En ninguna parte: la energía no se conserva en las asistencias por gravedad", why: "Se conserva la energía. El planeta paga el impulso." },
              ],
              explain: r`El impulso y la energía se conservan: el planeta pierde exactamente lo que gana la nave espacial. Pero Júpiter es aproximadamente $10^{24}$ veces más pesado que una sonda, por lo que su cambio de velocidad es absolutamente insignificante.`,
            },
            {
              type: 'numeric',
              title: "Rebote frontal",
              prompt: r`Una pelota se acerca a un tren de frente a 10 m/s mientras el tren se mueve hacia ella a 30 m/s. Después de un rebote perfecto, ¿a qué velocidad se mueve la pelota (en relación con el suelo)?`,
              unit: 'm/s',
              answer: 70,
              wrong: [{ v: 10, why: "Respecto al tren, llega a 40 m/s y sale a 40 m/s; sume los 30 m/s del tren." }, { v: 40, why: "Eso es relativo al tren. Añade la propia velocidad del tren." }],
              explain: r`En relación con el tren: entra a $10 + 30 = 40$ m/s, sale a 40 m/s. Respecto al suelo: $40 + 30 = 70$ m/s. La ganancia máxima es el doble de la velocidad del tren.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Planificar un sobrevuelo",
              prompt: r`Júpiter se mueve a 13 km/s (hacia la derecha). Una sonda llega con velocidad (5, 8) km/s. El sobrevuelo gira su velocidad **en relación con Júpiter** en un ángulo que elijas (establecido por cómo pasa por el planeta). Encuentra la desviación que proporciona la desviación **más rápida** desde el punto de vista del Sol.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 26, ymin: -10, ymax: 12, grid: 2, axes: false, maxWidth: 560,
                params: { del: { min: -180, max: 180, step: 5, value: 0, label: "deflexión", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s, arrow }) => {
                  const o = assist(p.del), v = (x0, y0, x1, y1, c, w = 4) => arrow(plot.X(x0), plot.Y(y0), plot.X(x1), plot.Y(y1), { color: `var(--${c})`, width: w, head: 13 });
                  return [
                    v(0, 0, 13, 0, 'amber'),
                    v(13, 0, 13 + (5 - 13) * Math.cos(p.del * Math.PI / 180) - 8 * Math.sin(p.del * Math.PI / 180), (5 - 13) * Math.sin(p.del * Math.PI / 180) + 8 * Math.cos(p.del * Math.PI / 180), 'teal', 3),
                    v(0, 0, o[0], o[1], 'violet', 5),
                    v(0, 0, 5, 8, 'ink-3', 2.5),
                    s('text', { x: plot.X(6.5), y: plot.Y(0) + 18, 'text-anchor': 'middle', class: 'lbl fl-amber', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "Júpiter 13" }),
                    s('text', { x: plot.X(5), y: plot.Y(8) - 8, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "llegando" }),
                  ];
                },
                readout: (p) => { const o = assist(p.del); return r`velocidad de salida $${Math.hypot(o[0], o[1]).toFixed(2)}$ km/s (llegó a $${Math.hypot(5, 8).toFixed(2)}$ km/s)`; },
                goal: (p) => Math.hypot(...assist(p.del)) > 24.3,
                hint: "La velocidad de salida es la velocidad de Júpiter más la velocidad relativa de rotación (verde azulado). Haz que apunten en la misma dirección.",
                solution: { del: -135 },
              },
              explain: r`Al girar la velocidad relativa en $-135°$, se alinea con el movimiento de Júpiter: $13 + 11.3 \approx 24.3$ km/s, en comparación con 9,4 km/s. La sonda ha robado energía orbital de Júpiter (que se ralentiza en una cantidad increíblemente pequeña). La Voyager 2 utilizó asistencias en Júpiter, Saturno y Urano para llegar a Neptuno en 12 años en lugar de 30.`,
            },
            {
              type: 'mcq',
              title: "Acelerar o desacelerar",
              prompt: r`Una nave espacial pasa cerca de un planeta. ¿Cuándo lo acelera el sobrevuelo (en relación con el Sol)?`,
              choices: [
                { t: r`Cuando pasa detrás del planeta, en relación con el movimiento del planeta alrededor del Sol.`, ok: true },
                { t: r`Siempre: la gravedad siempre acelera las cosas`, why: r`En relación con el planeta, la velocidad no cambia; En relación con el Sol, puede subir o bajar.` },
                { t: r`Cuando pasa frente al planeta.`, why: r`Pasar por delante ralentiza la nave espacial; Las misiones a Mercurio utilizan esto para frenar.` },
              ],
              explain: r`Al pasar detrás, la nave espacial es arrastrada en la dirección del movimiento del planeta y gana energía (el planeta pierde una pequeña cantidad). Pasar por delante hace lo contrario, que es como MESSENGER y BepiColombo pierden velocidad en su camino hacia Mercurio.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El gran recorrido",
              prompt: r`Las dos sondas Voyager se lanzaron en 1977. ¿Por qué fue especial ese año?`,
              choices: [
                { t: "Los planetas exteriores estaban alineados para que una sonda pudiera lanzarse de un planeta a otro.", ok: true },
                { t: "Fue el primer año en que los cohetes pudieron alcanzar los planetas exteriores.", why: "Las sondas anteriores (Pioneer 10 y 11) ya habían pasado por Júpiter." },
                { t: "La gravedad del Sol fue más débil ese año.", why: "La gravedad del Sol no cambia de un año a otro. Se trataba de alineación planetaria." },
              ],
              explain: r`Una rara alineación de Júpiter, Saturno, Urano y Neptuno, que se repite aproximadamente cada 175 años, permitió a la Voyager 2 utilizar cada planeta para lanzarlo al siguiente. Sigue siendo la única nave espacial que ha visitado Urano y Neptuno. Ambas Voyager se encuentran ahora en el espacio interestelar, viajando a entre 15 y 17 km/s.`,
            },
          ],
          recap: [
            "En el marco del planeta, la velocidad de sobrevuelo no cambia. En el marco del Sol, puede aumentar.",
            "El planeta pierde una cantidad inmensamente pequeña de energía orbital.",
            "Las asistencias gravitacionales enviaron a la Voyager 2 más allá de los cuatro planetas gigantes.",
          ],
        },
      ],
    },
    {
      title: "Motores y reingreso",
      summary: "Mejor escape y volver a casa.",
      lessons: [
        {
          id: 'engines',
          title: "Motores comparados",
          summary: "La velocidad de escape lo es todo.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Impulso específico",
              body: r`Los ingenieros clasifican los motores por su **impulso específico**, $I_{sp} = \frac{v_e}{g_0}$, medido en segundos ($g_0 = 9.81$ m/s²). Es la cantidad de segundos que un kilogramo de propulsor podría producir un empuje igual a su propio peso. Cuanto más alto, mejor:
- propulsores sólidos: unos 250 s;
- queroseno–oxígeno: unos 300 s;
- hidrógeno-oxígeno: unos 450 s;
- motores de iones: 3.000 s o más.`,
            },
            {
              type: 'numeric',
              title: "Calificación del hidrógeno",
              prompt: r`Un motor de hidrógeno-oxígeno tiene $v_e = 4.4$ km/s. ¿Cuál es su impulso específico, en segundos? (Número entero más cercano).`,
              unit: 's',
              answer: Math.round(4400 / 9.81),
              tol: 1,
              wrong: [{ v: 0.45, tol: 0.01, why: "Utilizar metros por segundo: 4.400 m/s ÷ 9,81." }],
              explain: r`$\frac{4400}{9.81} \approx 449$ s. El hidrógeno produce el escape químico más rápido porque sus moléculas son muy ligeras: a una temperatura determinada, las moléculas más ligeras se mueven más rápido.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Reducir a la mitad el combustible",
              prompt: r`Una nave espacial necesita $\Delta v = 4$ km/s (aproximadamente lo que se necesita para llegar desde la órbita terrestre baja a un camino que se dirige a Marte). Arrastra hasta la velocidad de escape en la que la relación de masa es solo **2**, por lo que la mitad de la masa inicial es propulsor.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 10, grid: 2, gridY: 1, height: 260, axes: { xlabel: "velocidad de escape (km/s)", ylabel: "relación de masa necesaria" },
                params: { ve: { min: 1, max: 20, step: 0.01, value: 3, slider: false } },
                curves: [{ f: (x) => (x > 0.3 ? massRatio(x) : NaN), color: 'violet', width: 3 }, { f: () => 2, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.ve, y: (p) => Math.min(10, massRatio(p.ve)), drag: { x: 've' }, color: 'teal' }],
                readout: (p) => r`$v_e = ${p.ve.toFixed(2)}$ km/s: relación de masas $e^{4/${p.ve.toFixed(2)}} = ${massRatio(p.ve).toFixed(2)}$, propulsor $${(100 * (1 - 1 / massRatio(p.ve))).toFixed(0)}\%$`,
                goal: (p) => Math.abs(massRatio(p.ve) - 2) < 0.01,
                hint: r`Resuelve $e^{4/v_e} = 2$: $v_e = \frac{4}{\ln 2}$.`,
                solution: { ve: 5.77 },
              },
              explain: r`$v_e = \frac{4}{\ln 2} \approx 5.8$ km/s, más rápido que cualquier cohete químico. A 3 km/s la relación de masa es 3,8 (74% de propulsor), mientras que un motor de iones a 30 km/s necesita sólo un 13% de propulsor.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no hay motores de iones en todas partes?",
              prompt: r`Los motores de iones tienen velocidades de escape 10 veces mayores que los cohetes químicos. ¿Por qué no pueden lanzar cohetes desde tierra?`,
              choices: [
                { t: "Su empuje es pequeño, una fracción de Newton, demasiado débil para levantar algo contra la gravedad.", ok: true },
                { t: "Sólo funcionan en la oscuridad.", why: "¡Muchos funcionan con energía solar! El problema es su minúsculo empuje." },
                { t: "Su escape es demasiado lento.", why: "Su escape es muy rápido; su flujo de masa es pequeño, por lo que el empuje es pequeño." },
              ],
              explain: r`Un motor de iones empuja con tanta fuerza como el peso de una hoja de papel. En el espacio, eso está bien si tienes paciencia: empujar durante meses genera enormes cambios de velocidad. El lanzamiento desde la Tierra necesita un empuje mayor que el peso del cohete, que sólo los cohetes químicos pueden proporcionar.`,
            },
            {
              type: 'numeric',
              title: "La paciencia paga",
              prompt: r`La sonda Dawn de la NASA (de unos 1.200 kg) utilizó un motor de iones con 0,09 N de empuje. Ignorando el pequeño cambio en masa, ¿cuánta velocidad ganaría con un año de empuje continuo ($3.15 \times 10^7$ s)? (km/s, 1 decimal.)`,
              unit: 'km/s',
              answer: (0.09 / 1200) * 3.15e7 / 1000,
              tol: 0.06,
              wrong: [{ v: (0.09 / 1200) * 3.15e7, relTol: 0.01, why: "Eso está en m/s. Convertir a km/s." }],
              explain: r`$a = \frac{0.09}{1200} = 7.5 \times 10^{-5}$ m/s², y más de un año $\Delta v \approx 2.4$ km/s. Durante su misión, Dawn ganó unos 11 km/s, más que el motor de cualquier otra nave espacial, visitando tanto Vesta como Ceres.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Caliente y ligero",
              prompt: r`En un cohete "nuclear térmico", un reactor calienta hidrógeno puro a unos 2.500 °C y lo expulsa, alcanzando $v_e \approx 9$ km/s. ¿Por qué utilizar hidrógeno solo en lugar de, digamos, vapor de agua calentado a la misma temperatura?`,
              choices: [
                { t: "A la misma temperatura, las moléculas más ligeras se mueven más rápido, por lo que el hidrógeno produce el escape más rápido", ok: true },
                { t: "El agua apagaría el reactor.", why: "La razón es la masa molecular: la velocidad es de 1/√m a una temperatura determinada." },
                { t: "El hidrógeno es más barato.", why: "El hidrógeno líquido es realmente complicado y costoso de almacenar. Su ventaja es la velocidad." },
              ],
              explain: r`Velocidad térmica $\propto \sqrt{T/m}$: H₂ (masa 2) es 3 veces más rápido que H₂O (masa 18) a la misma temperatura. Los cohetes nucleares térmicos se probaron en tierra en los años 1960 (NERVA) y se están estudiando nuevamente para misiones tripuladas a Marte.`,
            },
          ],
          recap: [
            r`Impulso específico $I_{sp} = v_e/g_0$: químico entre 300 y 450 s, motores de iones miles.`,
            "Un escape más rápido reduce drásticamente la relación de masa.",
            "Los motores de iones cambian el impulso por la eficiencia: pequeños impulsos durante meses.",
          ],
        },
        {
          id: 'reentry',
          title: "Regresando a casa",
          summary: "Reingreso y escudos térmicos",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "Deshacerse de la energía orbital",
              body: r`Una nave espacial que regresa en órbita baja se mueve a 7,8 km/s. Para aterrizar, debe perder casi toda esa energía cinética, y usar cohetes para reducir la velocidad necesitaría casi tanto combustible como para lanzarlo. En cambio, utiliza la atmósfera como freno, convirtiendo la energía cinética en calor.`,
            },
            {
              type: 'numeric',
              title: "Energía por kilogramo",
              prompt: r`¿Cuál es la energía cinética de cada kilogramo de nave espacial a 7,8 km/s? (MJ, número entero más cercano).`,
              unit: 'MJ/kg',
              answer: Math.round((0.5 * 7800 ** 2) / 1e6),
              tol: 1,
              wrong: [{ v: Math.round((7800 ** 2) / 1e6), tol: 1, why: r`No te olvides del $\frac12$.` }],
              explain: r`$\frac12 \times 7800^2 \approx 30$ MJ por kg: aproximadamente 7 veces la energía de un kilogramo de TNT. Todo ello debe disiparse en unos minutos.`,
            },
            {
              type: 'mcq',
              title: "No fricción",
              prompt: r`¿De dónde proviene realmente la mayor parte del calor durante el reingreso?`,
              choices: [
                { t: "El aire chocó y se comprimió en una onda de choque frente a la nave, calentándose a miles de grados.", ok: true },
                { t: "Fricción del aire rozando la superficie.", why: "La fricción contribuye un poco, pero domina la compresión del aire en la onda de choque." },
                { t: "los motores", why: "Los motores están apagados durante el reingreso." },
              ],
              explain: r`El aire no puede apartarse lo suficientemente rápido, por lo que se presiona violentamente delante de la nave, alcanzando temperaturas más altas que la superficie del Sol. El plasma brillante bloquea las señales de radio, provocando unos minutos de apagón en las comunicaciones.`,
            },
            {
              type: 'explain',
              title: "Contundente es mejor",
              body: r`En la década de 1950, Harvey Allen y Alfred Eggers hicieron un descubrimiento sorprendente: una nariz redondeada y **roma** sobrevive al reingreso mucho mejor que una afilada. La forma contundente empuja la onda de choque lejos de la superficie, por lo que la mayor parte del calor permanece en el aire y se aleja.

Luego, los escudos térmicos protegen contra lo que queda, a menudo mediante **ablación**: el material del escudo se carboniza y hierve, llevándose el calor consigo.`,
            },
            {
              type: 'numeric',
              title: "De regreso de la luna",
              prompt: r`Las cápsulas Apolo regresaron de la Luna a unos 11 km/s. ¿Cuántas veces más energía cinética por kilogramo es la que se obtiene al regresar de una órbita baja (7,8 km/s)? (1 decimal).`,
              unit: '×',
              answer: (11 / 7.8) ** 2,
              tol: 0.06,
              wrong: [{ v: 11 / 7.8, tol: 0.03, why: "La energía cinética se expresa como la velocidad al cuadrado." }],
              explain: r`$\left(\frac{11}{7.8}\right)^2 \approx 2.0$: el doble de energía a desprender. El escudo térmico ablativo de Apolo fue diseñado para temperaturas de alrededor de 2.700 °C en su superficie.`,
            },
            {
              type: 'interactive',
              title: "Más rápido que los explosivos",
              body: r`La energía cinética de un objeto por kilogramo es $\frac12 v^2$. TNT libera alrededor de 4,2 MJ por kilogramo. Encuentra la velocidad a la que un kilogramo de nave espacial transporta tanta energía como un **kilogramo de TNT**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 40, grid: false, height: 260, axes: { xlabel: "velocidad (km/s)", ylabel: "energía (MJ por kg)", xticks: 2, yticks: 10 },
                params: { v: { min: 0.5, max: 12, step: 0.01, value: 7.8, label: "velocidad", color: 'coral', format: (v) => `${v.toFixed(2)} km/s` } },
                curves: [{ f: (x) => 0.5 * x * x, color: 'violet', width: 3 }, { f: () => 4.2, color: 'amber', dash: true }],
                points: [{ x: (p) => p.v, y: (p) => 0.5 * p.v * p.v, color: 'coral' }],
                readout: (p) => `${(0.5 * p.v * p.v).toFixed(1)} MJ/kg · **${((0.5 * p.v * p.v) / 4.2).toFixed(2)}×** TNT · órbita (7,8 km/s) es ${((0.5 * 7.8 * 7.8) / 4.2).toFixed(1)}×`,
                goal: (p) => Math.abs(0.5 * p.v * p.v - 4.2) < 0.03,
                hint: 'v = √(2 × 4.2 × 10⁶) m/s.',
                solution: { v: 2.9 },
              },
              explain: r`Sólo **2,9 km/s**, menos del 40% de la velocidad orbital. Una nave espacial que regresa de su órbita transporta siete veces la energía de su propio peso en TNT, y desde la Luna (11 km/s) unas catorce veces. Todo esto debe convertirse en calor en el aire, razón por la cual los escudos térmicos son tan importantes.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El pasillo de entrada",
              prompt: r`Una cápsula debe entrar en la atmósfera dentro de un estrecho rango de ángulos, el "corredor de entrada". ¿Qué pasa fuera de él?`,
              choices: [
                { t: "Demasiado empinado: desaceleración mortal y calentamiento. Demasiado superficial: la cápsula salta de la atmósfera y regresa al espacio", ok: true },
                { t: "Nada: cualquier ángulo funciona con un buen escudo térmico.", why: "El ángulo controla tanto la fuerza del frenado como si la cápsula es capturada." },
                { t: "Demasiado poco profundo es lo más seguro", why: "Demasiado poco profundo y la cápsula puede rebotar en la atmósfera como una piedra en el agua." },
              ],
              explain: r`Para Apolo, el corredor tenía sólo unos 2° de ancho. Los navegantes apuntaban hacia él desde 380.000 kilómetros de distancia, como si golpearan el borde de una moneda al final de un campo de fútbol.`,
            },
          ],
          recap: [
            "La velocidad orbital significa unos 30 MJ de energía por kilogramo que se desprenden.",
            "La mayor parte del calentamiento de reentrada proviene del aire comprimido en la onda de choque.",
            "Las formas contundentes y los escudos ablativos protegen las naves espaciales; el ángulo de entrada debe ser el correcto.",
          ],
        },
      ],
    },
  ],
};
