import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);

// floating block in a tank of fluid (density rf); block density rb
const tank = ({ rf = 1000, param = true, value = 600, goal, solution, hint } = {}) => ({
  kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: false, axes: false, height: 300,
  params: param ? { rho: { min: 100, max: 2000, step: 50, value, label: r`$\rho$`, color: 'coral', format: (v) => `${v} kg/m³` } } : {},
  extra: ({ plot, p, s }) => {
    const rb = param ? p.rho : value;
    const waterTop = 4.2, side = 2;
    const frac = Math.min(1, rb / rf);
    const sinks = rb > rf;
    const bottomY = sinks ? 0.3 : waterTop - side * frac;
    const els = [
      s('rect', { x: plot.X(1), y: plot.Y(waterTop), width: plot.X(9) - plot.X(1), height: plot.Y(0.3) - plot.Y(waterTop), class: 'fl-blue', opacity: 0.22 }),
      s('path', { d: `M${plot.X(1)} ${plot.Y(6.5)} V${plot.Y(0.3)} H${plot.X(9)} V${plot.Y(6.5)}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 4 }),
      s('rect', { x: plot.X(4), y: plot.Y(bottomY + side), width: plot.X(side) - plot.X(0), height: plot.Y(0) - plot.Y(side), rx: 6, class: 'fl-coral', opacity: 0.9 }),
    ];
    if (!sinks) els.push(s('line', { x1: plot.X(3.6), x2: plot.X(6.4), y1: plot.Y(waterTop), y2: plot.Y(waterTop), stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
    return els;
  },
  readout: (p) => {
    const rb = param ? p.rho : value;
    return rb > rf ? r`$\rho = ${rb}$: más denso que el fluido, por lo que **se hunde**` : r`flota con $\frac{${rb}}{${rf}} = ${Math.round((100 * rb) / rf)}\%$ de su volumen bajo el agua`;
  },
  goal, solution, hint,
});

// hydraulic jack: 200 N on a 2 cm piston; force on a large piston of diameter D cm
const jackForce = (D) => 200 * (D / 2) ** 2;
// tank on the ground with water 1 m deep; jet from a hole at height h
const jetRange = (h) => 2 * Math.sqrt(Math.max(0, (1 - h) * h));

export default {
  id: 'fluids',
  subject: 'physics',
  title: "Fluidos",
  level: "Intermedio",
  cover: 'fluids',
  tagline: "Presión, flotabilidad, flujo, hidráulica y chorros: por qué los barcos flotan y las mangueras rocían.",
  description: r`Explore la física de los líquidos y los gases: por qué cortan los cuchillos afilados, por qué se le revientan los oídos bajo el agua, por qué los barcos de acero flotan mientras los guijarros se hunden, por qué al apretar una manguera hace que el agua vaya más rápido, cómo un pequeño empujón levanta un automóvil y qué tan rápido se escapa el agua de un tanque.`,
  prereq: "Fuerzas y leyes de Newton",
  chapters: [
    {
      title: "Presión",
      summary: "Fuerza repartida sobre el área.",
      lessons: [
        {
          id: 'pressure',
          title: "Presión",
          summary: "Fuerza por área",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "Presión",
              body: r`$$P = \frac{F}{A}$$
La presión se mide en **pascales**: 1 Pa = 1 N/m². Es una cantidad pequeña, por lo que a menudo verás kilopascales (kPa).

Un cuchillo afilado concentra la fuerza en un borde diminuto, por lo que la presión es enorme. Un lecho de clavos distribuye su peso sobre cientos de puntos, por lo que ningún clavo presiona lo suficiente como para perforar la piel.`,
            },
            {
              type: 'mcq',
              title: "Raquetas de nieve",
              prompt: "¿Por qué las raquetas de nieve evitan que te hundas en la nieve profunda?",
              choices: [
                { t: "Distribuyen su peso sobre un área más grande, reduciendo la presión.", ok: true },
                { t: "Te hacen más ligero", why: "Tu peso no cambia. Lo que cambia es la superficie sobre la que se extiende." },
                { t: "son resbaladizos", why: "Lo resbaladizo no deja de hundirse. Distribuir la fuerza en un área más grande sí lo hace." },
              ],
              explain: r`La misma fuerza en un área más grande significa menos empuje sobre cada centímetro cuadrado de nieve. Ese empuje por área es **presión**.`,
            },
            {
              type: 'numeric',
              title: "Tacones altos",
              prompt: "Una persona de 60 kg se balancea sobre un tacón de aguja con un área de 1 cm² (0,0001 m²). ¿Qué presión ejerce sobre el suelo? Da la respuesta en kPa.",
              unit: 'kPa',
              answer: (60 * 9.8) / 0.0001 / 1000,
              tol: 1,
              wrong: [{ v: 600, tol: 5, why: r`Utiliza el peso en newtons: $mg = 588$ N, no 60.` }, { v: 0.0588, tol: 0.001, why: "Divide la fuerza por el área. No multipliques." }],
              explain: r`$P = \frac{588 \text{ N}}{0.0001 \text{ m}^2} = 5{,}880{,}000$ Pa $\approx 5880$ kPa. Eso es docenas de veces más de lo que presiona la pata de un elefante, y es la razón por la que los tacones pueden abollar los pisos de madera.`,
            },
            {
              type: 'numeric',
              title: "Diez metros abajo",
              prompt: r`¿Cuánta presión extra siente un buceador a 10 m bajo el mar? Utilice $p = \rho g h$ con $\rho = 1{,}000$ kg/m³ (agua dulce para simplificar) y $g = 9.8$ m/s². (En kPa.)`,
              unit: 'kPa',
              answer: 1000 * 9.8 * 10 / 1000,
              tol: 0.5,
              wrong: [{ v: 98000, tol: 10, why: r`Eso está en pascales. Divide por 1000 para kPa.` }],
              explain: r`$1000 \times 9.8 \times 10 = 98{,}000$ Pa $\approx 98$ kPa: casi exactamente una atmósfera extra por cada 10 m de agua. A 30 m, un buzo respira aire a una presión cuatro veces mayor que la de la superficie.`,
            },
            {
              type: 'interactive',
              title: "Mantenerse en la cima",
              body: r`Un andador de 80 kg pesa unos 784 N. La nieve blanda cede por encima de unos **5 kPa** (5000 N/m²). Encuentra el área de contacto **más pequeña** que los mantenga en la cima.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -3, ymax: 2, grid: false, axes: false, maxWidth: 440, height: 220,
                params: { A: { min: 200, max: 3000, step: 10, value: 400, label: "área de contacto", color: 'blue', format: (v) => `${v} cm²` } },
                extra: ({ plot, p, s }) => { const P = 784 / (p.A / 1e4), sink = Math.min(2.4, Math.max(0, (P - 5000) / 4000)), w = Math.min(8, 1 + (p.A / 3000) * 7); return [s('rect', { x: plot.X(0), y: plot.Y(0), width: plot.X(10) - plot.X(0), height: plot.Y(-3) - plot.Y(0), class: 'fl-blue-soft' }), s('rect', { x: plot.X(5 - w / 2), y: plot.Y(0.25 - sink), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(0.25), rx: 6, class: 'fl-ink' }), s('rect', { x: plot.X(4.6), y: plot.Y(1.9 - sink), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(1.65), rx: 6, class: 'fl-coral' })]; },
                readout: (p) => { const P = 784 / (p.A / 1e4); return `presión **${(P / 1000).toFixed(2)} kPa** · ${P > 5000.5 ? "se hunde" : "permanece en la cima"}`; },
                goal: (p) => p.A === 1570,
                hint: "A = F / p = 784 / 5000 m²; 1 m² = 10.000 cm².",
                solution: { A: 1570 },
              },
              explain: r`$784 / 5000 = 0.157$ m², unos **1.570 cm²**, aproximadamente un par de raquetas de nieve (la suela de una bota mide sólo unos 300 cm²). El mismo peso repartido sobre cinco veces el área produce una quinta parte de la presión.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El peso del aire",
              body: r`Al nivel del mar, la presión del aire es de aproximadamente 101 kPa = 101.000 N/m².`,
              prompt: "Esto significa que la atmósfera presiona cada metro cuadrado con un peso de aproximadamente…",
              choices: [
                { t: "10 toneladas", ok: true },
                { t: "10 kilogramos", why: r`$101{,}000 \text{ N} \div 9.8 \approx 10{,}300$ kilos. Son unas 10 toneladas.` },
                { t: "100 gramos", why: "La presión del aire es mucho mayor de lo que se siente." },
              ],
              explain: r`$\frac{101{,}000 \text{ N}}{9.8} \approx 10{,}000$ kg por metro cuadrado. No estamos aplastados porque el aire dentro de nuestro cuerpo empuja hacia afuera con la misma fuerza y ​​porque la presión actúa por igual en todas las direcciones.`,
            },
          ],
          recap: [
            r`Presión $P = F/A$, medida en pascales (N/m²).`,
            "Un área pequeña da alta presión (cuchillos). Una gran superficie da baja presión (raquetas de nieve).",
            "La presión del aire al nivel del mar es de unos 101 kPa: aproximadamente 10 toneladas por metro cuadrado.",
          ],
        },
        {
          id: 'depth',
          title: "Presión y profundidad",
          summary: 'P = ρgh',
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "La presión crece con la profundidad",
              body: r`Una columna de fluido de altura $h$ y densidad $\rho$ pesa $\rho g h$ por unidad de área, por lo que la presión a la profundidad $h$ es
$$P = P_\text{superficie} + \rho g h$$
Para el agua ($\rho = 1000$ kg/m³), cada 10 m de profundidad añade unos 98 kPa, aproximadamente **una atmósfera extra**.

La presión depende sólo de la profundidad, no de la forma o el ancho del recipiente. Por eso las represas son más gruesas en el fondo.`,
            },
            {
              type: 'mcq',
              title: "Orejas estallando",
              prompt: "Bucear hasta el fondo de una piscina profunda hace que te duelan los oídos. ¿Por qué?",
              choices: [
                { t: "El peso del agua sobre ti aumenta la presión.", ok: true },
                { t: "El agua está más fría en el fondo.", why: "La temperatura poco tiene que ver. La presión aumenta con la profundidad." },
                { t: "Hay menos oxígeno ahí abajo.", why: "Tus oídos responden a la presión, no al oxígeno." },
              ],
              explain: r`Cuanto más profundo profundizas, más agua se acumula encima de ti, presionando hacia abajo. Su tímpano siente la diferencia de presión entre el agua exterior y el aire dentro de su oído.`,
            },
            {
              type: 'numeric',
              title: "Inmersión profunda",
              prompt: "¿Cuál es la presión total a 30 m debajo de la superficie del mar? (Utilice ρ = 1000 kg/m³, g = 9,8 m/s² y 101 kPa en la superficie). Dé la respuesta en kPa.",
              unit: 'kPa',
              answer: 101 + (1000 * 9.8 * 30) / 1000,
              tol: 1,
              wrong: [{ v: 294, tol: 1, why: "Ésa es únicamente la contribución del agua. Añade la presión del aire en la superficie." }, { v: 101, why: "La presión aumenta con la profundidad." }],
              explain: r`$\rho g h = 1000 \times 9.8 \times 30 = 294{,}000$ Pa $= 294$ kPa. Agregar el aire de arriba da aproximadamente 395 kPa, casi 4 atmósferas.`,
            },
            {
              type: 'mcq',
              title: "Hidráulica",
              body: r`La presión aplicada a un fluido atrapado se transmite por igual a través de él (**principio de Pascal**). Un elevador hidráulico tiene un pistón pequeño (área 1) y un pistón grande (área 50).`,
              widget: {
                kind: 'figure', h: 250, label: "Un elevador hidráulico: un pistón pequeño de área 1 y un pistón grande de área 50", maxWidth: 480,
                draw: () => {
                  return [Dw.poly([[80, 70], [120, 70], [120, 180], [440, 180], [440, 90], [560, 90], [560, 210], [80, 210]], { fill: 'blue', stroke: 'ink', width: 2.5 }),
                    Dw.box(80, 60, 40, 14, 'ink-3', { rx: 2 }), Dw.box(440, 78, 120, 16, 'ink-3', { rx: 2 }),
                    Dw.pointer(100, 10, 100, 54, 'coral', 4), Dw.label(110, 30, "empujar 100N", { size: 14, anchor: 'start', color: 'coral' }), Dw.label(100, 236, "área 1", { size: 13 }),
                    Dw.pointer(500, 70, 500, 22, 'teal', 4), Dw.label(490, 40, "¿fuerza = ?", { size: 14, anchor: 'end', color: 'teal' }), Dw.label(500, 236, "área 50", { size: 13 }),
                    Dw.label(280, 202, "Aceite: la misma presión en todas partes.", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: "Empuje el pistón pequeño con 100 N. ¿Qué fuerza ejerce el pistón grande?",
              cols: 2,
              choices: [
                { t: '5000 N', ok: true },
                { t: '100 N', why: "La *presión* es la misma en todas partes. La fuerza crece con el área." },
                { t: '2 N', why: "El pistón más grande tiene más área, por lo que recibe más fuerza." },
              ],
              explain: r`Misma presión: $\frac{100}{1} = \frac{F}{50}$, entonces $F = 5000$ N. El problema: el pistón pequeño debe moverse 50 veces más, por lo que el trabajo de entrada es igual al trabajo de salida. Así es como los gatos y los frenos de los coches multiplican la fuerza.`,
            },
            {
              type: 'interactive',
              title: "Apretando un globo",
              body: r`Cada 10 m de agua de mar añade aproximadamente una atmósfera de presión. Un buzo baja un globo lleno de aire. Su volumen se reduce en proporción a $1/P$ (ley de Boyle). Encuentra la profundidad a la que se comprime hasta **un tercio** de su volumen superficial.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -42, ymax: 2, grid: false, axes: { ylabel: "profundidad (m)", yticks: 10, xticks: 20, yfmt: (v) => String(-v) }, maxWidth: 420, height: 320,
                params: { d: { min: 0, max: 40, step: 0.1, value: 5, label: "profundidad", color: 'blue', format: (v) => `${v.toFixed(1)} m` } },
                extra: ({ plot, p, s }) => { const P = 1 + (1025 * 9.8 * p.d) / 101325, r = 1.6 / Math.cbrt(P); return [s('rect', { x: plot.X(0), y: plot.Y(0), width: plot.X(10) - plot.X(0), height: plot.Y(-42) - plot.Y(0), class: 'fl-blue-soft' }), s('ellipse', { cx: plot.X(5), cy: plot.Y(-p.d), rx: (plot.X(r) - plot.X(0)), ry: (plot.X(r) - plot.X(0)) * 1.15, class: 'fl-coral', opacity: 0.85 }), s('ellipse', { cx: plot.X(5), cy: plot.Y(-p.d), rx: plot.X(1.6) - plot.X(0), ry: (plot.X(1.6) - plot.X(0)) * 1.15, fill: 'none', stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4' })]; },
                readout: (p) => { const P = 1 + (1025 * 9.8 * p.d) / 101325; return `presión **${P.toFixed(2)} atm** · globo a **${(100 / P).toFixed(1)}%** de su volumen superficial`; },
                goal: (p) => Math.abs(1 + (1025 * 9.8 * p.d) / 101325 - 3) < 0.01,
                hint: "Un tercio del volumen necesita tres veces la presión: dos atmósferas extra de agua.",
                solution: { d: 20.2 },
              },
              explain: r`A unos **20 m** abajo la presión es de 3 atmósferas (1 de aire más 2 de agua) y el globo tiene un tercio de su tamaño. Los primeros 10 m reducen su volumen a la mitad, pero pasar de 30 ma 40 m lo reduce sólo a una quinta parte: los mayores cambios ocurren cerca de la superficie, por lo que los buceadores deben ascender lentamente al final.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Jarrones de formas extrañas",
              prompt: "Tres recipientes de diferentes formas (ancho, estrecho y acampanado) se llenan con agua hasta la misma altura. ¿Dónde es mayor la presión en el fondo?",
              choices: [
                { t: "es igual en los tres", ok: true },
                { t: "En el más ancho, el que retiene más agua.", why: "La presión depende sólo de la profundidad. El agua sobrante en un recipiente ancho se retiene por sus paredes." },
                { t: "en el mas estrecho", why: "La presión es $\\rho g h$, la misma a la misma profundidad." },
              ],
              explain: r`Esta "paradoja hidrostática" sorprende a la gente. $P = \rho g h$ depende únicamente de la altura del fluido por encima de ese punto. Las paredes del recipiente soportan el exceso de agua hacia los lados.`,
            },
          ],
          recap: [
            r`$P = P_\text{superficie} + \rho g h$: cada 10 m de agua añade aproximadamente 1 atmósfera.`,
            "La presión depende de la profundidad, no de la forma del recipiente.",
            "El principio de Pascal permite que la hidráulica multiplique la fuerza (a cambio de distancia).",
          ],
        },
      ],
    },
    {
      title: "Flotabilidad y flujo",
      summary: "Fluidos flotantes, que se hunden y en movimiento.",
      lessons: [
        {
          id: 'archimedes',
          title: "Principio de Arquímedes",
          summary: "¿Por qué las cosas flotan?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Principio de Arquímedes",
              body: r`Un objeto en un fluido siente una **fuerza de flotación** hacia arriba igual al **peso del fluido que desplaza**:
$$F_b = \rho_\text{fluido}\, V_\text{desplazado}\, g$$
Esto proviene de la presión: la parte inferior de un objeto es más profunda que su parte superior, por lo que el fluido empuja hacia arriba con más fuerza que hacia abajo.

Un objeto flotante se hunde hasta que ha desplazado su propio peso de líquido. Entonces la fracción bajo el agua es igual a la relación de densidad:
$$\frac{V_\text{debajo}}{V} = \frac{\rho_\text{objeto}}{\rho_\text{fluido}}$$`,
              widget: tank({ value: 600 }),
            },
            {
              type: 'mcq',
              title: "Barcos de acero",
              prompt: "Un perno de acero se hunde en el agua, pero un barco de acero que pesa miles de toneladas flota. ¿Por qué?",
              choices: [
                { t: "La forma hueca del barco desplaza un enorme volumen de agua y el empuje del agua equilibra su peso.", ok: true },
                { t: "El acero para barcos es una aleación especial más ligera.", why: "Es acero ordinario. La forma es lo que importa." },
                { t: "Los motores siguen así", why: "Los barcos flotan incluso con los motores apagados." },
              ],
              explain: r`Lo que importa es la densidad **promedio** de todo el barco, incluido todo el aire dentro de su casco. Con la forma de un casco hueco, el acero aparta suficiente agua para soportar su peso.`,
            },
            {
              type: 'numeric',
              title: "Punta del iceberg",
              prompt: "El hielo tiene una densidad de 917 kg/m³ y el agua de mar 1025 kg/m³. ¿Qué porcentaje de un iceberg está bajo el agua?",
              unit: '%',
              answer: (100 * 917) / 1025,
              tol: 0.5,
              wrong: [{ v: 100 - (100 * 917) / 1025, tol: 0.5, why: "Esa es la parte sobre el agua. La pregunta se refiere a la parte siguiente." }],
              explain: r`$\frac{917}{1025} \approx 0.895$, por lo que alrededor del **89%** está oculto debajo de la superficie. Sólo se muestra la punta.`,
            },
            {
              type: 'interactive',
              title: "Mitad y mitad",
              body: r`Elige la densidad del bloque para que flote exactamente **la mitad** de su volumen bajo el agua (en agua dulce, 1000 kg/m³).`,
              widget: tank({ value: 300, goal: (p) => p.rho === 500, hint: "La fracción bajo el agua es igual a ρ_block ÷ ρ_water.", solution: { rho: 500 } }),
              explain: r`Medio bajo el agua significa $\frac{\rho}{1000} = \frac12$, por lo que $\rho = 500$ kg/m³, aproximadamente la densidad de la madera de pino.`,
            },
            {
              type: 'numeric',
              title: "Densidad flotante",
              prompt: r`Un bloque flota en agua con el 75% de su volumen sumergido. ¿Cuál es su densidad, en kg/m³?`,
              unit: 'kg/m³',
              answer: 750,
              wrong: [{ v: 250, why: "Esa es la fracción sobre el agua. La fracción sumergida coincide con la relación de densidad." }],
              explain: r`Un objeto flotante desplaza su propio peso de agua, por lo que la fracción sumergida es igual a la relación de densidad: $0.75 \times 1000 = 750$ kg/m³, aproximadamente la densidad del roble. Medir la profundidad a la que flota algo es una forma rápida de encontrar su densidad.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pesaje bajo el agua",
              prompt: "Una roca de 2 kg tiene un volumen de 0,0008 m³. Colgado de una báscula de resorte mientras está completamente bajo el agua, ¿qué lee la báscula? (g = 9,8)",
              unit: 'N',
              answer: 2 * 9.8 - 1000 * 0.0008 * 9.8,
              tol: 0.05,
              wrong: [{ v: 19.6, tol: 0.05, why: "Bajo el agua, la fuerza de flotación ayuda a sostener la roca." }, { v: 7.84, tol: 0.05, why: r`Esa es la fuerza de flotación, $1000 \times 0.0008 \times 9.8$. Réstalo del peso.` }],
              explain: r`Peso: $2 \times 9.8 = 19.6$ N. Fuerza de flotación: $1000 \times 0.0008 \times 9.8 = 7.84$ N. Lectura de la escala: $19.6 - 7.84 = 11.76$ N. La leyenda dice que Arquímedes usó este tipo de idea para comprobar si la corona de un rey era oro puro.`,
            },
          ],
          recap: [
            "Fuerza de flotación = peso del fluido desplazado.",
            "Los objetos flotantes se hunden hasta desplazar su propio peso. Fracción bajo el agua = ρ_objeto ÷ ρ_fluido.",
            "La densidad media decide flotar, razón por la cual flotan los barcos de acero hueco.",
          ],
        },
        {
          id: 'bernoulli',
          title: "Flujo y Bernoulli",
          summary: "Flujo más rápido, menor presión",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              title: "La ecuación de continuidad",
              body: r`Para un fluido incompresible que fluye a través de una tubería, el caudal volumétrico permanece constante:
$$A_1 v_1 = A_2 v_2$$
Reduce a la mitad el área y la velocidad se duplica. Los ríos se aceleran a través de gargantas estrechas, por la misma razón.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -2.5, ymax: 2.5, grid: false, axes: false, height: 220,
                animate: { param: 't', speed: 1, autoplay: true },
                params: { w: { min: 0.3, max: 1.6, step: 0.1, value: 0.6, label: "ancho estrecho", color: 'blue', format: (v) => v.toFixed(1) } },
                extra: ({ plot, p, s }) => {
                  const halfW = (x) => (x < 3.5 ? 1.6 : x > 6.5 ? 1.6 : x < 4.5 ? 1.6 + (p.w - 1.6) * (x - 3.5) : x > 5.5 ? p.w + (1.6 - p.w) * (x - 5.5) : p.w);
                  const top = [], bot = [];
                  for (let i = 0; i <= 100; i++) { const x = i / 10; top.push(`${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(halfW(x))}`); bot.push(`${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(-halfW(x))}`); }
                  const els = [s('path', { d: top.join(''), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }), s('path', { d: bot.join(''), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 })];
                  // tracer particles move at speed ∝ 1/width: build travel time τ(x), then invert it
                  const dx = 0.05, taus = [0];
                  for (let x = dx; x <= 10 + 1e-9; x += dx) taus.push(taus[taus.length - 1] + (halfW(x - dx / 2) / 1.6) * dx);
                  const total = taus[taus.length - 1];
                  const xAt = (tau) => {
                    let lo = 0, hi = taus.length - 1;
                    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (taus[mid] < tau) lo = mid; else hi = mid; }
                    return lo * dx;
                  };
                  for (let k = 0; k < 8; k++) {
                    const x = xAt((((p.t * 1.2 + (k * total) / 8) % total) + total) % total);
                    for (let j = -2; j <= 2; j++) els.push(s('circle', { cx: plot.X(x), cy: plot.Y((j / 2.6) * halfW(x)), r: 3.5, class: 'fl-blue', opacity: 0.8 }));
                  }
                  return els;
                },
                readout: (p) => r`relación de ancho $1.6 : ${p.w.toFixed(1)}$ $\Rightarrow$ el agua se mueve $${f2(1.6 / p.w)}\times$ más rápido en la sección estrecha`,
              },
            },
            {
              type: 'mcq',
              title: "Pulgar en la manguera",
              prompt: "¿Por qué cubrir parte de la abertura de una manguera de jardín con el pulgar hace que el agua rocíe más rápido?",
              choices: [
                { t: "El mismo volumen de agua por segundo debe pasar por una abertura más pequeña.", ok: true },
                { t: "Tu pulgar añade presión al agua.", why: "El grifo suministra el flujo. La brecha más estrecha obliga a acelerar el mismo flujo." },
                { t: "Calienta el agua", why: "La temperatura no cambia notablemente. Se trata del caudal." },
              ],
              explain: r`El agua no se comprime, por lo que el volumen que fluye por segundo es el mismo en todas partes a lo largo de la manguera. A través de un área más pequeña, debe moverse más rápido.`,
            },
            {
              type: 'explain',
              title: "El principio de Bernoulli",
              body: r`Cuando un fluido se acelera, su presión **desciende**. A lo largo de una línea de corriente, la energía se conserva:
$$P + \tfrac12 \rho v^2 + \rho g h = \text{constante}$$
Un flujo más rápido significa más energía cinética por volumen, por lo que hay menos "energía de presión".

Puedes ver esto con una cortina de baño que se hincha hacia adentro cuando la ducha corre, o dos hojas de papel que se mueven **juntas** cuando soplas entre ellas.`,
            },
            {
              type: 'mcq',
              title: "Golpe entre ellos",
              prompt: "Sostienes dos hojas de papel colgadas a unos centímetros de distancia y soplas con fuerza entre ellas. ¿Qué ocurre?",
              cols: 2,
              choices: [
                { t: "Se acercan el uno al otro", ok: true },
                { t: "ellos vuelan aparte", why: "El aire que se mueve rápidamente entre ellos tiene una presión *más baja*, por lo que el aire quieto del exterior los empuja entre sí." },
              ],
              explain: r`El aire rápido entre las sábanas tiene una presión más baja que el aire quieto del exterior, por lo que el aire exterior empuja las sábanas entre sí. Sorprende a casi todo el mundo la primera vez.`,
            },
            {
              type: 'numeric',
              title: "Una tubería más estrecha",
              prompt: r`El agua fluye desde una tubería hacia una sección con la mitad del radio. Por continuidad ($A_1v_1 = A_2v_2$), ¿cuántas veces más rápido fluye allí?`,
              answer: 4,
              explain: r`La mitad del radio significa un cuarto del área, por lo que la velocidad es 4 veces mayor. Según Bernoulli, la presión en la sección estrecha cae: así mide el caudal un medidor Venturi.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un mito popular",
              body: r`Una explicación común de cómo las alas se sustentan dice que el aire sobre la parte superior curva debe viajar más lejos, por lo que tiene que ir más rápido para encontrarse con el aire de abajo "al mismo tiempo" en el borde posterior.`,
              prompt: "¿Qué hay de malo en esto?",
              choices: [
                { t: "Nada obliga a las dos corrientes a encontrarse. De hecho, el aire de arriba llega mucho antes que el aire de abajo.", ok: true },
                { t: "Nada: es exactamente correcto", why: "Los experimentos en túneles de viento muestran que el aire superior llega mucho antes. La idea del \"tiempo de tránsito igual\" es un mito." },
                { t: "Las alas realmente no crean sustentación", why: "¡Ciertamente lo hacen! El problema es sólo con esta explicación en particular." },
              ],
              explain: r`La historia del "tiempo de tránsito igual" es un mito bien conocido. Un ala tiene forma y está inclinada para desviar el aire **hacia abajo**. Según la tercera ley de Newton, el aire empuja el ala hacia arriba. El aire en la parte superior realmente se acelera y disminuye la presión (Bernoulli), y eso es parte de la misma imagen, pero no por la necesidad de "encontrarse". Las alas planas e inclinadas, como las de los aviones de papel, también vuelan.`,
            },
          ],
          recap: [
            r`Continuidad: $A_1v_1 = A_2v_2$. Las tuberías más estrechas significan un flujo más rápido.`,
            r`Bernoulli: un flujo más rápido significa una presión más baja ($P + \tfrac12\rho v^2 + \rho g h$ es constante).`,
            "Las alas generan sustentación girando el aire hacia abajo. La historia del “tiempo de tránsito igual” es un mito.",
          ],
        },
      ],
    },
    {
      title: "Fluidos en el trabajo",
      summary: "Hidráulica y jets.",
      lessons: [
        {
          id: 'hydraulics',
          title: "Hidráulica",
          summary: "Multiplicando fuerza con líquido.",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Principio de pascal",
              body: r`Pulsa sobre un líquido en un recipiente cerrado y la presión adicional se propaga **por igual** a todas sus partes (Blaise Pascal, 1653). Conecte un pistón estrecho a uno ancho: la presión es la misma en ambos, pero la fuerza es presión × área, por lo que
$$\frac{F_2}{F_1} = \frac{A_2}{A_1}$$
Un pequeño empujón sobre un pistón pequeño se convierte en una fuerza enorme sobre uno grande.`,
            },
            {
              type: 'numeric',
              title: "Un ascensor de garaje",
              prompt: r`Un elevador hidráulico tiene un pistón pequeño de 10 cm² de área y un pistón grande de 2000 cm² de área. ¿Qué fuerza sobre el pistón pequeño levanta un automóvil de 12 000 N?`,
              unit: 'N',
              answer: 60,
              wrong: [{ v: 2400000, why: "Divide por la proporción de área (200), no multiplique." }],
              explain: r`Relación de área $\frac{2000}{10} = 200$, por lo que $\frac{12{,}000}{200} = 60$ N: el peso de una bolsa de compras de 6 kg.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dimensionar el gato",
              prompt: r`El pistón pequeño de un gato para automóvil tiene 2 cm de ancho y puede empujarlo con 200 N. Encuentra el diámetro de pistón grande **más pequeño** (de 0,1 cm) que puede levantar un automóvil de 1500 kg (peso 14 700 N).`,
              widget: {
                kind: 'graph', xmin: 2, xmax: 25, ymin: 0, ymax: 30000, grid: 2, gridY: 5000, height: 260, padL: 56, axes: { xlabel: "diámetro de pistón grande (cm)", ylabel: "fuerza de elevación (N)", xAt: 2 },
                params: { D: { min: 2, max: 25, step: 0.1, value: 10, slider: false } },
                curves: [{ f: (x) => jackForce(x), color: 'violet', width: 3 }, { f: () => 14700, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.D, y: (p) => Math.min(30000, jackForce(p.D)), drag: { x: 'D' }, color: 'teal' }],
                readout: (p) => r`diámetro ${p.D.toFixed(1)} cm: fuerza $200 \times \left(\frac{${p.D.toFixed(1)}}{2}\right)^2 = ${Math.round(jackForce(p.D)).toLocaleString('es-ES')}$ N`,
                goal: (p) => jackForce(p.D) >= 14700 && jackForce(p.D - 0.1) < 14700,
                hint: "La fuerza crece con el cuadrado de la relación de diámetros.",
                solution: { D: 17.2 },
              },
              explain: r`Necesita una relación de área de $\frac{14{,}700}{200} = 73.5$, por lo que una relación de diámetro de $\sqrt{73.5} \approx 8.6$: aproximadamente 17,2 cm. ¿El truco? La energía se conserva, por lo que el pistón grande se mueve 73,5 veces menos que el pequeño. Por eso hay que bombear muchas veces un gato para elevar un coche unos centímetros.`,
            },
            {
              type: 'numeric',
              title: "La captura",
              prompt: r`En el ascensor del garaje (relación de área 200), ¿qué distancia debe moverse en total el pistón pequeño para elevar el automóvil 10 cm?`,
              unit: 'm',
              answer: 20,
              wrong: [{ v: 0.0005, tol: 0.0001, why: "El pistón pequeño se mueve más lejos, no menos: 200 × 10 cm." }],
              explain: r`El volumen de líquido movido es el mismo en ambos extremos: $A_1 d_1 = A_2 d_2$, por lo tanto $d_1 = 200 \times 0.1 = 20$ m (realizado en muchos golpes cortos). Trabajando = trabajando: $60 \times 20 = 12{,}000 \times 0.1 = 1{,}200$ J.`,
            },
            {
              type: 'mcq',
              title: "Frenos de coche",
              prompt: r`¿Por qué es necesario purgar las burbujas de aire de las líneas de freno hidráulico de un automóvil?`,
              choices: [
                { t: "El aire se comprime, por lo que al presionar el pedal se aplastan las burbujas en lugar de empujar las pastillas de freno.", ok: true },
                { t: "El aire oxida el fluido.", why: "El problema es la compresibilidad, no la corrosión." },
                { t: "El aire es demasiado pesado.", why: "El aire es muy ligero; es blando, que es el problema." },
              ],
              explain: r`La hidráulica se basa en que los líquidos sean casi incompresibles. Una burbuja actúa como un resorte y el pedal se siente "esponjoso". Los mecánicos purgan las líneas para expulsar el aire.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una jeringa",
              prompt: r`Sus dedos presionan 20 N sobre el émbolo de una jeringa de 2 cm² de área. ¿Cuál es la presión extra en el líquido, en kilopascales?`,
              unit: 'kPa',
              answer: 100,
              wrong: [{ v: 10, why: "Convierta cm² a m²: 2 cm² = 2 × 10⁻⁴ m²." }, { v: 0.1, tol: 0.01, why: "P = F/A = 20/0,0002 Pa." }],
              explain: r`$\frac{20}{2 \times 10^{-4}} = 100{,}000$ Pa $= 100$ kPa: aproximadamente una atmósfera extra, con solo un empujón firme. Las agujas estrechas concentran la fuerza, por lo que las inyecciones entran fácilmente.`,
            },
          ],
          recap: [
            "Pascal: la presión aplicada a un líquido confinado se propaga por igual.",
            r`Relación de fuerza = relación de área: $F_2/F_1 = A_2/A_1$.`,
            "La energía se conserva: el pistón grande se mueve menos.",
          ],
        },
        {
          id: 'torricelli',
          title: "Chorros y drenaje",
          summary: "La ley de torricelli",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "Velocidad desde la altura",
              body: r`En 1643, Evangelista Torricelli descubrió que el agua que brota de un agujero a una profundidad $d$ debajo de la superficie sale a la velocidad de algo **que cae** desde esa altura:
$$v = \sqrt{2gd}$$
De la ecuación de Bernoulli, o conservación de energía, se deduce que cada partícula de agua que sale intercambia energía potencial por energía cinética.`,
            },
            {
              type: 'numeric',
              title: "Un barril con fugas",
              prompt: r`En un barril hay un agujero a 0,8 m por debajo de la superficie del agua. ¿Qué tan rápido sale el agua? (m/s, 1 decimal.)`,
              unit: 'm/s',
              answer: Math.sqrt(2 * 9.8 * 0.8),
              tol: 0.05,
              wrong: [{ v: 15.68, tol: 0.1, why: "Saca la raíz cuadrada de 2gd." }],
              explain: r`$\sqrt{2 \times 9.8 \times 0.8} \approx 4.0$ m/s, la misma velocidad que alcanza una piedra después de caer 0,8 m.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El jet más largo",
              prompt: r`Un tanque que se encuentra en el suelo contiene agua a 1 m de profundidad. ¿A qué altura deberías perforar un agujero para que el avión aterrice **lo más lejos** del tanque?`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 1.6, ymin: 0, ymax: 1.2, grid: 0.25, axes: false, maxWidth: 520,
                params: { h: { min: 0.05, max: 0.95, step: 0.05, value: 0.8, label: "altura del agujero", color: 'blue', format: (v) => `${v.toFixed(2)} m` } },
                extra: ({ plot, p, s }) => {
                  const y0 = p.h, v = Math.sqrt(2 * 9.8 * (1 - p.h)), pts = [];
                  for (let t = 0; t <= 2; t += 0.01) { const x = v * t, y = y0 - 4.9 * t * t; if (y < 0) break; pts.push(`${pts.length ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`); }
                  return [
                    s('line', { x1: plot.X(-1), x2: plot.X(1.6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 2 }),
                    s('rect', { x: plot.X(-0.7), y: plot.Y(1), width: plot.X(0) - plot.X(-0.7), height: plot.Y(0) - plot.Y(1), class: 'fl-blue-soft', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }),
                    s('circle', { cx: plot.X(jetRange(p.h)), cy: plot.Y(0), r: 5, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => `agujero ${p.h.toFixed(2)} m arriba: velocidad del chorro ${Math.sqrt(2 * 9.8 * (1 - p.h)).toFixed(2)} m/s, aterriza **${jetRange(p.h).toFixed(2)} m** de distancia`,
                goal: (p) => Math.abs(p.h - 0.5) < 1e-6,
                hint: "Los agujeros bajos dan chorros rápidos pero poco tiempo para caer; agujeros altos al revés.",
                solution: { h: 0.5 },
              },
              explain: r`**A mitad de descenso**, a 0,5 m. El rango es $2\sqrt{d\,h}$, donde $d$ es la profundidad debajo de la superficie (configurando la velocidad) y $h$ la altura sobre el suelo (configurando el tiempo de caída). Con $d + h = 1$ m, el producto es mayor cuando son iguales y el chorro aterriza a 1 m de distancia, hasta donde el agua es profunda. Los agujeros se encuentran a la misma distancia por encima y por debajo del nivel medio en el mismo lugar.`,
            },
            {
              type: 'mcq',
              title: "Desacelerando",
              prompt: r`Una botella de agua alta con un agujero cerca del fondo: ¿el alcance del chorro permanece igual mientras se vacía?`,
              choices: [
                { t: "No: el nivel del agua baja, por lo que la velocidad y el alcance disminuyen constantemente", ok: true },
                { t: "Sí: el tamaño del agujero no cambia", why: "La velocidad depende de la profundidad del agua sobre el agujero, que disminuye." },
                { t: "Se acelera a medida que la botella se vuelve más liviana.", why: "Sólo importa la profundidad sobre el agujero, no el peso total de la botella." },
              ],
              explain: r`A medida que cae $d$, cae $v = \sqrt{2gd}$, por lo que el drenaje se ralentiza. Por eso una bañera con drenaje tarda un poco en vaciar sus últimos centímetros y por eso los antiguos relojes de agua necesitaban vasijas con formas ingeniosas para marcar el tiempo de manera uniforme.`,
            },
            { /*anim:fluids*/
              type: 'explain',
              kicker: "Explora",
              title: "Observando el drenaje de un tanque",
              body: r`Un tanque sobre una base de 0,5 m comienza con agua a 1 m de profundidad y drena a través de un pequeño orificio en el fondo. Observen juntos el nivel del agua y el chorro.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.2, xmax: 3.3, ymin: -0.05, ymax: 1.75, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 12, max: 310, autoplay: true },
                extra: ({ plot, p, s }) => {
                  // the level falls so that √h drops steadily: √h = 1 − kt (the tank empties after 1/k = 290 s here)
                  const k = 1 / 290, h = Math.max(0, (1 - k * p.t) ** 2), base = 0.5, els = [], v = Math.sqrt(2 * 9.8 * h);
                  els.push(s('line', { x1: plot.X(-0.2), x2: plot.X(3.3), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 2 }));
                  els.push(s('rect', { x: plot.X(0.1), y: plot.Y(base), width: plot.X(0.5) - plot.X(0), height: plot.Y(0) - plot.Y(base), class: 'fl-muted', opacity: 0.4 }));
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(base + h), width: plot.X(0.7) - plot.X(0), height: plot.Y(base) - plot.Y(base + h), class: 'fl-blue', opacity: 0.55 }));
                  els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(base + 1.1)}V${plot.Y(base)}H${plot.X(0.7)}V${plot.Y(base + 1.1)}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }));
                  if (h > 0.001) {
                    // the jet: leaves sideways at v = √(2gh) from just above the base, falls 0.5 m
                    const pts = [];
                    for (let i = 0; i <= 40; i++) { const tt = (Math.sqrt((2 * (base + 0.03)) / 9.8) * i) / 40; pts.push([0.7 + v * tt, base + 0.03 - 4.9 * tt * tt]); }
                    els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  }
                  return els;
                },
                readout: (p) => { const k = 1 / 290, h = Math.max(0, (1 - k * Math.min(p.t, 290)) ** 2); return `después de ${fix(Math.min(p.t, 290), 0)} s: profundidad ${fix(100 * h, 0)} cm · velocidad del chorro ${fix(Math.sqrt(2 * 9.8 * h), 2)} m/s · aterriza a ${fix(2 * Math.sqrt(h * 0.53), 2)} m de distancia`; },
              },
              after: r`La velocidad del chorro es $\sqrt{2gh}$, por lo que a medida que el agua se vuelve menos profunda, el chorro se debilita, aterriza más cerca y el nivel cae cada vez más lentamente. A mitad del **tiempo**, ya han desaparecido tres cuartas partes del agua: la profundidad cae como $(1 - kt)^2$, una parábola en el tiempo. Es por eso que el último tramo de un baño de drenaje parece tardar una eternidad, y por eso los relojes de agua (clepsidras) usaban recipientes con formas especiales para hacer que el nivel descendiera de manera uniforme.`,
            },
            {
              type: 'numeric',
              title: "La mitad de la altura",
              prompt: r`El tiempo que tarda un tanque en drenarse a través de un pequeño orificio es proporcional a $\sqrt{h}$, donde $h$ es la profundidad inicial del agua. Si el tanque comienza a estar medio lleno, ¿en qué factor cambia el tiempo de drenaje? (3 decimales).`,
              answer: Math.sqrt(0.5),
              tol: 0.001,
              explain: r`$\sqrt{0.5} \approx 0.707$: la mitad del agua se drena en el 71% del tiempo, porque el último agua sale lentamente y con poca presión detrás.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Caudal",
              prompt: r`El agua sale de un agujero de 1 cm² en el fondo de un tanque donde el agua tiene 1,25 m de profundidad. ¿Cuántos litros salen por segundo? (Flujo = área × velocidad; 2 decimales).`,
              unit: 'L/s',
              answer: 1e-4 * Math.sqrt(2 * 9.8 * 1.25) * 1000,
              tol: 0.01,
              wrong: [{ v: 1e-4 * Math.sqrt(2 * 9.8 * 1.25), tol: 0.00001, why: "Eso está en m³/s; 1 m³ = 1.000 litros." }],
              explain: r`$v = \sqrt{2 \times 9.8 \times 1.25} \approx 4.95$ m/s, por lo que caudal $= 10^{-4} \times 4.95 \approx 4.95 \times 10^{-4}$ m³/s $\approx 0.49$ L/s. (Los agujeros reales dan un poco menos, porque el chorro se estrecha justo después de salir: la "vena contracta".)`,
            },
          ],
          recap: [
            r`Torricelli: velocidad de salida $v = \sqrt{2gd}$.`,
            "Los chorros disminuyen a medida que el tanque se drena, a medida que disminuye la profundidad.",
            "Caudal = área del agujero × velocidad.",
          ],
        },
        {
          id: 'siphons',
          title: "Sifones",
          summary: "El agua fluye cuesta arriba, por un tiempo.",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Por encima",
              body: r`Llene un tubo con agua, coloque un extremo en un tanque y el otro extremo hacia abajo, y el agua fluirá por el borde y saldrá: un **sifón**. Sigue fluyendo mientras la salida esté debajo de la superficie del agua en el tanque.

La ecuación de Bernoulli da la velocidad de salida: si la salida está a una altura $h$ por debajo de la superficie del tanque,
$$v = \sqrt{2gh},$$
tal como si el agua hubiera caído libremente a través de $h$.`,
            },
            {
              type: 'numeric',
              title: "Drenar una pecera",
              prompt: r`La salida de un sifón está a 0,8 m por debajo de la superficie del agua en un tanque. ¿Qué tan rápido sale el agua (ignorando la fricción)? (m/s, 2 decimales.)`,
              unit: 'm/s',
              answer: Math.sqrt(2 * 9.81 * 0.8),
              tol: 0.02,
              explain: r`$v = \sqrt{2 \times 9.81 \times 0.8} \approx 3.96$ m/s. La altura de la joroba intermedia no afecta la velocidad, siempre y cuando el sifón siga funcionando.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Qué tan alto puede subir?",
              prompt: r`La presión es más baja en la parte superior del sifón: $P_{\text{parte superior}} = P_{\text{cajero automático}} - \rho g\,(H + h)$, donde $H$ es la altura de la joroba sobre la superficie del tanque y la salida está $h = 2$ m por debajo (el término adicional paga por la velocidad del flujo). Si $P_{\text{parte superior}}$ cae a la presión de vapor del agua (2,3 kPa), el agua hierve formando burbujas y el flujo se interrumpe. Encuentra la joroba más alta que todavía funciona.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -3, ymax: 11, grid: false, axes: false, maxWidth: 360, height: 360,
                params: { H: { min: 0.5, max: 10, step: 0.01, value: 4, label: "altura de joroba H", color: 'blue', format: (v) => `${v.toFixed(2)} m` } },
                extra: ({ plot, p, s }) => { const Pt = 101.3 - 9.81 * (p.H + 2), ok = Pt > 2.3; return [s('rect', { x: plot.X(0.5), y: plot.Y(0), width: plot.X(3) - plot.X(0), height: plot.Y(-2.5) - plot.Y(0), class: 'fl-blue-soft', stroke: 'var(--blue)' }), s('path', { d: `M${plot.X(2.5)} ${plot.Y(-2)} L${plot.X(2.5)} ${plot.Y(p.H)} Q${plot.X(4.5)} ${plot.Y(p.H + 1)} ${plot.X(6.5)} ${plot.Y(p.H)} L${plot.X(6.5)} ${plot.Y(-2)}`, fill: 'none', stroke: ok ? 'var(--blue)' : 'var(--error)', 'stroke-width': 6, 'stroke-linecap': 'round' }), s('line', { x1: plot.X(0), x2: plot.X(10), y1: plot.Y(10.33), y2: plot.Y(10.33), stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4' }), s('text', { x: plot.X(9.8), y: plot.Y(10.6), 'text-anchor': 'end', class: 'lbl', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "10,3 m: un barómetro de agua" })]; },
                readout: (p) => { const Pt = 101.3 - 9.81 * (p.H + 2); return `presión en la parte superior **${Pt.toFixed(1)} kPa** · ${Pt > 2.3 ? "fluyendo" : "**el agua hierve y el sifón se rompe**"}`; },
                goal: (p) => Math.abs(p.H - 8.09) < 0.05,
                hint: r`Resuelva $101.3 - 9.81(H + 2) = 2.3$ (presiones en kPa).`,
                solution: { H: 8.09 },
              },
              explain: r`$H + 2 = \frac{99}{9.81} \approx 10.1$ m, entonces $H \approx 8.1$ m. Incluso sin flujo, un sifón nunca puede elevar agua a más de unos 10 m por encima del tanque, la altura de un barómetro de agua: la atmósfera empuja el agua hacia arriba, y solo puede empujar con cierta fuerza.`,
            },
            {
              type: 'mcq',
              title: "¿Qué lo empuja hacia arriba?",
              prompt: r`¿Qué empuja el agua hacia el lado ascendente de un sifón común y corriente?`,
              choices: [
                { t: "Presión atmosférica en la superficie del tanque, ayudada por la caída del agua que arrastra la columna", ok: true },
                { t: "Succión creada por el propio tubo.", why: "\"Succión\" es simplemente una presión más baja. El empuje proviene de la atmósfera en la superficie del agua abierta." },
                { t: "Acción capilar", why: "La capilaridad sólo eleva el agua milímetros en tubos estrechos; Los sifones funcionan con mangueras anchas." },
              ],
              explain: r`El lado descendente más largo pesa más que el lado ascendente, lo que reduce la presión en la parte superior y la presión del aire en el tanque empuja el agua hacia arriba para reemplazarla. En condiciones especiales (agua muy limpia y desgasificada), los sifones pueden funcionar ligeramente más allá del límite barométrico porque las moléculas de agua se adhieren entre sí, un tema de vivo debate entre los físicos.`,
            },
            {
              type: 'numeric',
              title: "Vaciar el tanque",
              prompt: r`El tubo de sifón tiene una sección de 1 cm² y el agua sale a 3,96 m/s. ¿Aproximadamente cuántos minutos se necesitan para drenar 100 litros (suponiendo que la velocidad se mantenga constante)? (1 decimal).`,
              unit: "mín.",
              answer: 100 / 0.396 / 60,
              tol: 0.1,
              explain: r`Caudal $= 10^{-4}\ \text{m}^2 \times 3.96\ \text{m/s} = 3.96 \times 10^{-4}$ m³/s $= 0.396$ L/s, por lo que 100 L tardan unos 250 s $\approx$ **4,2 minutos**. (En realidad, se ralentiza a medida que baja el nivel y $h$ se reduce).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un sifón de mercurio",
              prompt: r`Mercurio es 13,6 veces más denso que el agua, por lo que la atmósfera sólo puede contener una columna de 76 cm. Ignorando el flujo y la presión de vapor, ¿cuál es la joroba más alta (en cm) que podría tener un sifón de mercurio?`,
              unit: 'cm',
              answer: 76,
              tol: 0.5,
              explain: r`Mismo razonamiento que el barómetro: la presión atmosférica soporta como máximo 76 cm de mercurio, por lo que la joroba no puede superar los **76 cm** sobre la superficie. El agua, 13,6 veces más ligera, alcanza unos 10,3 m.`,
            },
          ],
          recap: [
            r`La velocidad de salida de un sifón es $\sqrt{2gh}$, determinada por la caída debajo de la superficie del tanque.`,
            "La presión atmosférica empuja el agua hacia la superficie.",
            "La joroba no puede exceder unos 10 m para el agua (el límite del barómetro).",
          ],
        },
      ],
    },
  ],
};
