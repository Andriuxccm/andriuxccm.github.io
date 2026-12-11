import { sig, fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const MU_AIR = 1.8e-5;
const vStokes = (rm) => (2 * (1000 - 1.2) * 9.8 * rm * rm) / (9 * MU_AIR); // water droplet in air
const fmtTime = (s) => (s < 120 ? `${s.toFixed(0)} segundos` : s < 7200 ? `${(s / 60).toFixed(0)} minutos` : s < 172800 ? `${(s / 3600).toFixed(1)} horas` : `${(s / 86400).toFixed(0)} días`);

const pipeRe = (v) => (1000 * v * 0.02) / 0.001; // water in a 2 cm pipe
const ketchupMu = (g) => 20 * g ** (0.3 - 1); // power-law fluid, K = 20 Pa·sⁿ, n = 0.3
const shearForce = (v) => (0.08 * 0.5 * v) / 0.001; // oil 0.08 Pa·s, plate 0.5 m², gap 1 mm

// a blob of dye in thick syrup between two cylinders (seen from above); the inner one turns, the outer one stays still
const COUETTE_DYE = (() => {
  let a = 99;
  const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647, pts = [];
  while (pts.length < 220) { const x = 2 * rnd() - 1, y = 2 * rnd() - 1; if (x * x + y * y < 1) pts.push([0.66 + 0.12 * x, 0.12 * y]); }
  return pts.map(([x, y]) => [Math.hypot(x, y), Math.atan2(y, x)]);
})();

export default {
  id: 'viscous',
  subject: 'physics',
  title: "Flujo viscoso",
  level: "Avanzado",
  cover: 'viscous',
  tagline: "Miel, vasos sanguíneos, bacterias y nubes: la física de los fluidos pegajosos.",
  description: r`La viscosidad es la fricción interna de un fluido. Descubra por qué el estrechamiento de una arteria reduce drásticamente el flujo sanguíneo, cómo un número (el número de Reynolds) predice si el flujo es suave o turbulento, por qué las bacterias viven en un mundo sin impulso, por qué las gotas de las nubes flotan en lugar de caer, por qué el ketchup no se derrama hasta que se agita y cómo los motores flotan sobre películas de aceite.`,
  prereq: "Fluidos",
  chapters: [
    {
      title: "Fluidos pegajosos",
      summary: "Viscosidad y flujo en tuberías.",
      lessons: [
        {
          id: 'viscosity',
          title: "¿Qué es la viscosidad?",
          summary: "Fricción interna",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Capas deslizándose entre capas",
              body: r`Vierta miel y agua uno al lado del otro: la miel rezuma. Imagina un fluido como capas delgadas que se deslizan unas sobre otras. **Viscosidad** $\mu$ mide cuánta fuerza se necesita para mantener las capas deslizándose: la tensión necesaria es proporcional a la rapidez con la que cambia la velocidad de una capa a otra.

| fluido | Viscosidad (Pa·s) |
|---|---|
| aire | 0.000018 |
| agua | 0.001 |
| aceite de oliva | aproximadamente 0,08 |
| miel | alrededor de 2 a 10 |

La miel es miles de veces más viscosa que el agua.`,
            },
            {
              type: 'mcq',
              title: "Almíbar tibio",
              prompt: r`¿Por qué el almíbar tibio se vierte mucho más rápido que el almíbar frío?`,
              choices: [
                { t: "Sus moléculas se mueven con más energía y se deslizan entre sí más fácilmente, por lo que su viscosidad disminuye.", ok: true },
                { t: "El almíbar tibio es más denso.", why: "La densidad apenas cambia. El gran cambio está en la viscosidad." },
                { t: "La gravedad es más fuerte en las cosas calientes.", why: "La gravedad no depende de la temperatura. La fricción interna del almíbar disminuye." },
              ],
              explain: r`En el caso de los líquidos, la viscosidad cae drásticamente con la temperatura (es por eso que el aceite de motor está clasificado para arranques en frío). Curiosamente, los gases hacen lo contrario: los gases más calientes son **más** viscosos, porque las moléculas más rápidas transportan el impulso entre capas de manera más efectiva.`,
            },
            {
              type: 'numeric',
              title: "Miel versus agua",
              prompt: r`Tomando la viscosidad de la miel como 5 Pa·s y la del agua como 0.001 Pa·s, ¿cuántas veces más viscosa es la miel?`,
              unit: '×',
              answer: 5000,
              relTol: 0.01,
              wrong: [{ v: 500, why: '5 ÷ 0.001 = 5,000.' }],
              explain: r`$\frac{5}{0.001} = 5{,}000$. Los líquidos abarcan una gama enorme: la brea (alquitrán) es aproximadamente 100 mil millones de veces más viscosa que el agua, hasta el punto de que en un famoso experimento en Queensland sólo se han visto caer nueve gotas desde 1927.`,
            },
            {
              type: 'numeric',
              title: "Esquilando miel",
              widget: {
                kind: 'figure', h: 230, label: "Miel en un espacio de 1 mm: la placa inferior está fija, la placa superior se desliza a 0,1 m/s y la miel se acelera constantemente de abajo hacia arriba", maxWidth: 520,
                draw: () => {
                  const T = 60, B = 190, x0 = 120, x1 = 470;
                  return [Dw.box(x0, T, x1 - x0, B - T, 'amber', { rx: 0, soft: true }), Dw.box(x0 - 20, T - 18, x1 - x0 + 40, 18, 'ink-2', { rx: 3 }), ...Dw.ground(x0 - 20, x1 + 20, B),
                    Dw.pointer(x1 + 26, T - 9, x1 + 96, T - 9, 'coral', 4), Dw.label(x1 + 60, T - 24, '0.1 m/s', { size: 14, color: 'coral' }),
                    ...[0.2, 0.4, 0.6, 0.8].map((f) => { const y = B - f * (B - T); return Dw.pointer(200, y, 200 + 150 * f + 2, y, 'blue', 2.5); }),
                    Dw.label(290, 230 - 8, "placa fija: velocidad 0", { size: 13, color: 'ink-2' }), Dw.label(300, T - 26, "placa deslizante", { size: 13, color: 'ink-2' }),
                    Dw.seg([95, T], [95, B], { color: 'ink', width: 1.5 }), Dw.seg([88, T], [102, T], { width: 1.5 }), Dw.seg([88, B], [102, B], { width: 1.5 }),
                    Dw.label(82, (T + B) / 2, 'h = 1 mm', { size: 14, anchor: 'end' }), Dw.label(420, 140, "miel", { size: 15, weight: 700 }), Dw.label(420, 162, "µ = 10 Pa·s", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`La miel (viscosidad de unos 10 Pa·s) llena un espacio de 1 mm entre dos placas; la placa superior se desliza a 0,1 m/s. El esfuerzo cortante es $\tau = \mu \frac{v}{h}$. ¿Qué es, en pascales?`,
              hint: r`Pon los números en $\tau = \mu \frac{v}{h}$, con el espacio en metros: $h = 1$ mm $= 0.001$ m.`,
              unit: 'Pa',
              answer: 10 * 0.1 / 1e-3,
              tol: 1,
              wrong: [{ v: 1, why: r`Convierta el espacio a metros: 1 mm = 0,001 m.` }],
              explain: r`$10 \times \frac{0.1}{0.001} = 1{,}000$ Pa: empujar una placa de 10 cm × 10 cm necesitaría 10 N. El agua, 10.000 veces menos viscosa, necesitaría sólo un milinewton.`,
            },
            {
              type: 'interactive',
              title: "Deslizándose sobre la miel",
              body: r`Una placa de 0,01 m² se desliza a 0,1 m/s sobre una capa de miel ($\eta \approx 10$ Pa·s) sobre un suelo fijo. La rapidez del fluido aumenta constantemente desde 0 en el piso hasta 0.1 m/s en la placa y la resistencia es $F = \frac{\eta A v}{d}$. Encuentra la profundidad de la miel que hace que el arrastre sea exactamente **1 N**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -2, ymax: 32, grid: false, axes: false, maxWidth: 420, height: 300,
                params: { d: { min: 2, max: 30, step: 0.5, value: 4, label: "profundidad de miel", color: 'amber', format: (v) => `${v.toFixed(1)} mm` } },
                extra: ({ plot, p, s, arrow }) => { const out = [s('rect', { x: plot.X(1), y: plot.Y(p.d), width: plot.X(9) - plot.X(1), height: plot.Y(0) - plot.Y(p.d), class: 'fl-amber-soft' }), s('rect', { x: plot.X(0.5), y: plot.Y(0), width: plot.X(9.5) - plot.X(0.5), height: plot.Y(-1.5) - plot.Y(0), class: 'fl-ink' }), s('rect', { x: plot.X(1), y: plot.Y(p.d + 1.5), width: plot.X(9) - plot.X(1), height: plot.Y(p.d) - plot.Y(p.d + 1.5), class: 'fl-blue' })]; const n = Math.max(2, Math.min(7, Math.round(p.d / 3))); for (let i = 1; i <= n; i++) { const y = (p.d * i) / (n + 1); out.push(arrow(plot.X(3), plot.Y(y), plot.X(3 + (5 * y) / p.d), plot.Y(y), { color: 'var(--coral)', width: 2.5 })); } return out; },
                readout: (p) => `fuerza de arrastre **${(10 / p.d).toFixed(2)} N** · cambios de velocidad en ${(100 / p.d).toFixed(1)} mm/s por mm de profundidad`,
                goal: (p) => p.d === 10,
                hint: "d = ηAv / F = 10 × 0,01 × 0,1 / 1 metros.",
                solution: { d: 10 },
              },
              explain: r`$d = \frac{10 \times 0.01 \times 0.1}{1} = 0.01$ m: **10 mm**. Una capa más delgada significa un cambio de velocidad más pronunciado a través de ella y, por lo tanto, más resistencia. Esta es la razón por la que una fina película de aceite entre las piezas del motor debe ser lo suficientemente espesa: si es demasiado fina, las fuerzas de corte (y el desgaste) se dispararán.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Gases y calor",
              prompt: r`Un gas se vuelve más viscoso a medida que se calienta, mientras que un líquido se vuelve más líquido. ¿Qué explicación se ajusta a los gases?`,
              choices: [
                { t: "Las moléculas más rápidas viajan entre capas con más frecuencia, transmitiendo impulso y acoplando las capas con más fuerza.", ok: true },
                { t: "Las moléculas de gas se pegan más cuando están calientes", why: "Las moléculas de gas apenas interactúan; su viscosidad proviene del impulso transmitido entre capas." },
                { t: "Los gases calientes son más densos.", why: "A presión constante, los gases calientes son menos densos." },
              ],
              explain: r`En un líquido, las moléculas deben pasar a través de sus vecinas, lo que el calor facilita. En un gas, las moléculas vuelan libremente entre capas, llevando consigo impulso, y el calor las hace volar más rápido. James Clerk Maxwell predijo que la viscosidad del gas no depende de la presión y lo confirmó experimentalmente en 1866.`,
            },
          ],
          recap: [
            "La viscosidad mide la resistencia de un fluido a las capas que se deslizan unas sobre otras.",
            "La miel es miles de veces más viscosa que el agua; aire mucho menos.",
            "Los líquidos se vuelven más líquidos cuando se calientan; Los gases se vuelven más viscosos.",
          ],
        },
        {
          id: 'pipes',
          title: "Flujo en tuberías",
          summary: "La ley de la cuarta potencia",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un perfil parabólico",
              body: r`El fluido que toca la pared de una tubería no se mueve (la condición de **antideslizamiento**) y el flujo es más rápido en el centro. Para un flujo suave y lento, la velocidad a través de la tubería forma una **parábola**. Cambia el radio de la tubería, manteniendo la presión de empuje igual.`,
              widget: {
                kind: 'graph', xmin: -1.2, xmax: 1.2, ymin: -0.3, ymax: 1.25, grid: false, axes: false, height: 280,
                params: { R: { min: 0.4, max: 1, step: 0.1, value: 1, label: "radio de la tubería", color: 'teal', format: (v) => `${(v * 100).toFixed(0)}%` } },
                extra: ({ plot, p, s, arrow }) => {
                  const els = [];
                  const vmax = (rr) => p.R * p.R - rr * rr; // ∝ (R² − r²)
                  for (const sgn of [-1, 1]) els.push(s('line', { x1: plot.X(sgn * p.R), x2: plot.X(sgn * p.R), y1: plot.Y(-0.25), y2: plot.Y(1.2), stroke: 'var(--ink)', 'stroke-width': 4 }));
                  let d = '';
                  for (let i = 0; i <= 50; i++) {
                    const x = -p.R + (2 * p.R * i) / 50;
                    d += `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(vmax(x)).toFixed(1)}`;
                  }
                  els.push(s('path', { d: d + ` L${plot.X(p.R)} ${plot.Y(0)} L${plot.X(-p.R)} ${plot.Y(0)} Z`, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3 }));
                  for (let i = 1; i < 8; i++) {
                    const x = -p.R + (2 * p.R * i) / 8, v = vmax(x);
                    if (v > 0.03) els.push(arrow(plot.X(x), plot.Y(0), plot.X(x), plot.Y(v), { color: 'var(--blue)', width: 2.5, head: 8 }));
                  }
                  els.push(s('text', { x: plot.X(0), y: plot.Y(-0.18), class: 'tick', 'text-anchor': 'middle', text: "perfil de velocidad a través de la tubería" }));
                  return els;
                },
                readout: (p) => r`caudal $\propto R^4 = ${(p.R ** 4 * 100).toFixed(1)}\%$ de la tubería de ancho completo`,
              },
              after: r`Reducir a la mitad el radio corta el flujo a $\frac{1}{16}$. Esta es la **ley de Poiseuille** (Jean Poiseuille, un médico que estudia el flujo sanguíneo, década de 1840):
$$Q = \frac{\pi R^4\, \Delta P}{8 \mu L}$$
Un factor $R^2$ proviene del área y otro $R^2$ de la velocidad central, que también crece con el ancho de la tubería.`,
            },
            {
              type: 'numeric',
              title: "Una arteria estrecha",
              prompt: r`Los depósitos de grasa estrechan una arteria hasta el 80% de su radio original. Si la presión arterial permanece igual, ¿qué porcentaje del flujo original pasa? (Porcentaje entero más cercano).`,
              hint: r`Ley de Poiseuille: el flujo va como el radio elevado a la cuarta potencia (reducir a la mitad el radio da $\frac{1}{16}$). Entonces el flujo es $0.8^4$ del original.`,
              unit: '%',
              answer: 41,
              tol: 0.6,
              wrong: [{ v: 80, why: r`El flujo depende de $R^4$, no de $R$: $0.8^4$.` }, { v: 64, why: r`Ese es $0.8^2$, el cambio de área. La ley de Poiseuille tiene $R^4$.` }],
              explain: r`$0.8^4 \approx 0.41$, por lo que solo alrededor del **41%** del flujo. Para restaurarlo, el corazón necesitaría empujar aproximadamente 2,4 veces la diferencia de presión, una de las razones por las que el estrechamiento de las arterias es tan grave.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Duplicar el flujo",
              prompt: r`Una manguera de jardín de 12 mm suministra muy poca agua. Con la misma presión y longitud, encuentre el diámetro de manguera **más pequeño** (hasta 0,1 mm) que proporcione al menos **el doble** de flujo.`,
              widget: {
                kind: 'graph', xmin: 10, xmax: 20, ymin: 0, ymax: 8, grid: 1, gridY: 1, height: 250, axes: { xlabel: "diámetro de la manguera (mm)", ylabel: "flujo (× la manguera de 12 mm)", xAt: 10 },
                params: { d: { min: 10, max: 20, step: 0.1, value: 13, slider: false } },
                curves: [{ f: (x) => (x / 12) ** 4, color: 'blue', width: 3 }, { f: () => 2, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.d, y: (p) => (p.d / 12) ** 4, drag: { x: 'd' }, color: 'violet' }],
                readout: (p) => r`${p.d.toFixed(1)} mm: caudal $\left(\frac{${p.d.toFixed(1)}}{12}\right)^4 = ${((p.d / 12) ** 4).toFixed(2)}\times$`,
                goal: (p) => (p.d / 12) ** 4 >= 2 && ((p.d - 0.1) / 12) ** 4 < 2,
                hint: r`Necesitas $\left(\frac{d}{12}\right)^4 = 2$, entonces $d = 12 \times 2^{1/4}$.`,
                solution: { d: 14.3 },
              },
              explain: r`$12 \times 2^{1/4} \approx 14.3$ mm: sólo un 19% más ancho duplica el flujo. La ley $R^4$ funciona en ambos sentidos: pequeños cambios de diámetro tienen efectos enormes.`,
            },
            {
              type: 'numeric',
              title: "El más rápido en el medio",
              prompt: r`En un flujo constante a través de una tubería, el perfil de velocidad es una parábola y la velocidad en el centro es exactamente **el doble** del promedio. Si el agua fluye a una velocidad promedio de 0,5 m/s, ¿a qué velocidad viaja en el centro?`,
              unit: 'm/s',
              answer: 1,
              tol: 0.01,
              explain: r`$2 \times 0.5 = 1$ m/s, mientras que el agua que toca la pared no se mueve en absoluto. Los médicos utilizan esto al interpretar las mediciones del flujo sanguíneo, que pueden informar la velocidad máxima o promedio.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánta agua?",
              prompt: r`Por un tubo de 2 cm de diámetro fluye agua a una velocidad media de 0,5 m/s. El caudal es la velocidad promedio multiplicada por el área de la sección transversal. ¿Cuántos litros fluyen por segundo? (2 decimales.)`,
              hint: r`El radio es 1 cm $= 0.01$ m, por lo que el área es $\pi \times 0.01^2$ m². Velocidad × área da m³ por segundo y 1 m³ $= 1000$ litros.`,
              unit: 'L/s',
              answer: Math.PI * 0.01 ** 2 * 0.5 * 1000,
              tol: 0.005,
              wrong: [{ v: Math.PI * 0.02 ** 2 * 0.5 * 1000, tol: 0.01, why: "Utiliza el radio (1 cm), no el diámetro, en el área πr²." }],
              explain: r`Área $= \pi \times 0.01^2 \approx 3.14 \times 10^{-4}$ m², por lo que el caudal es $3.14 \times 10^{-4} \times 0.5 \approx 1.57 \times 10^{-4}$ m³/s $\approx$ **0,16 L/s**: aproximadamente un cubo cada minuto. Utilice la velocidad media, no la velocidad de la línea central, que es el doble.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Empujando más fuerte",
              prompt: r`Si el radio de una tubería se reduce a la mitad, ¿en qué factor debe aumentar la diferencia de presión para mantener el mismo flujo?`,
              unit: '×',
              answer: 16,
              wrong: [{ v: 4, why: r`Flujo $\propto R^4 \Delta P$: reducir a la mitad $R$ corta el flujo en 16, por lo que la presión debe aumentar 16 veces.` }],
              explain: r`$Q \propto R^4\,\Delta P$, por lo que $\Delta P$ debe aumentar en $2^4 = 16$. Su cuerpo ajusta el flujo sanguíneo a los órganos mediante pequeños cambios en el radio de las arterias pequeñas.`,
            },
          ],
          recap: [
            "El fluido en la pared está estacionario; El flujo suave de la tubería tiene un perfil de velocidad parabólico.",
            r`Poiseuille: flujo $\propto R^4$.`,
            "Los pequeños estrechamientos provocan grandes caídas en el flujo.",
          ],
        },
      ],
    },
    {
      title: "¿Suave o turbulento?",
      summary: "El número de Reynolds y los pequeños nadadores.",
      lessons: [
        {
          id: 'reynolds',
          title: "El número de Reynolds",
          summary: "Inercia versus viscosidad",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Un número para gobernarlos",
              body: r`En 1883, Osborne Reynolds inyectó un fino chorro de tinte en agua que fluía a través de un tubo de vidrio. A bajas velocidades, el tinte se mantuvo en una línea ordenada (flujo **laminar**). Por encima de cierta velocidad, de repente estalla en remolinos (flujo **turbulento**).

Descubrió que lo que importa es una combinación única, ahora llamada **número de Reynolds**:
$$Re = \frac{\rho\, v\, L}{\mu}$$
donde $\rho$ es la densidad, $v$ la velocidad, $L$ un tamaño típico y $\mu$ la viscosidad. Compara la tendencia del fluido a seguir moviéndose (inercia) con la amortiguación viscosa. En una tubería, el flujo es laminar por debajo de aproximadamente $Re \approx 2000$ y se vuelve turbulento por encima de unos pocos miles.`,
            },
            {
              type: 'numeric',
              title: "Un nadador",
              prompt: r`Una persona (de unos 2 m de tamaño) nada a 1 m/s en el agua ($\rho = 1000$ kg/m³, $\mu = 0.001$ Pa·s). ¿Qué es el número de Reynolds? Dáselo en millones.`,
              unit: "millones",
              answer: 2,
              tol: 0.02,
              wrong: [{ v: 2000, why: r`$Re = \frac{1000 \times 1 \times 2}{0.001} = 2{,}000{,}000$, que son 2 millones.` }],
              explain: r`$Re = \frac{1000 \times 1 \times 2}{0.001} = 2 \times 10^6$. La inercia domina por completo: deja de patear y te deslizas durante aproximadamente un metro.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Donde comienza la turbulencia",
              prompt: r`Por un tubo de 2 cm circula agua. Encuentra la velocidad a la que el número de Reynolds alcanza **2000**, donde el flujo laminar comienza a dar paso a la turbulencia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.3, ymin: 0, ymax: 6000, grid: 0.05, gridY: 1000, height: 250, padL: 52, axes: { xlabel: "velocidad (m/s)", ylabel: "número de reynolds", xfmt: (v) => v.toFixed(2) },
                params: { v: { min: 0.01, max: 0.3, step: 0.005, value: 0.25, slider: false } },
                curves: [{ f: (x) => pipeRe(x), color: 'violet', width: 3 }, { f: () => 2000, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.v, y: (p) => pipeRe(p.v), drag: { x: 'v' }, color: 'teal' }],
                readout: (p) => r`$v = ${p.v.toFixed(3)}$ m/s: $Re = ${Math.round(pipeRe(p.v))}$ ${pipeRe(p.v) < 2000 ? '(laminar)' : pipeRe(p.v) > 4000 ? "(turbulento)" : "(transición)"}`,
                goal: (p) => Math.abs(pipeRe(p.v) - 2000) < 1,
                hint: r`Resuelve $\frac{1000 \times v \times 0.02}{0.001} = 2000$.`,
                solution: { v: 0.1 },
              },
              explain: r`Sólo **0,1 m/s**, un suave chorrito. La mayor parte del flujo de agua en los hogares es turbulento. Abra muy levemente un grifo y el chorro será claro y vidrioso (laminar); ábrelo más y se vuelve irregular (turbulento).`,
            },
            {
              type: 'mcq',
              title: "Pelotas de golf con hoyuelos",
              prompt: r`Una pelota de golf con hoyuelos vuela aproximadamente el doble de distancia que una lisa. ¿Cómo ayudan los hoyuelos?`,
              choices: [
                { t: "Hacen que la delgada capa de aire al lado de la bola sea turbulenta, lo que se adhiere por más tiempo y deja una estela más pequeña, reduciendo la resistencia.", ok: true },
                { t: "Hacen la pelota más ligera", why: "La diferencia de masa es insignificante; el efecto es aerodinámico." },
                { t: "Hacen que el aire fluya más suavemente por todas partes.", why: "Todo lo contrario: provocan deliberadamente turbulencias en la capa límite." },
              ],
              explain: r`Una capa límite turbulenta tiene más energía y permanece unida más alrededor de la parte posterior de la pelota, reduciendo la estela de baja presión. Esta "crisis de resistencia" puede reducir la resistencia aproximadamente a la mitad a velocidades de pelota de golf.`,
            },
            {
              type: 'numeric',
              title: "Agua en una tubería",
              prompt: r`Por un tubo de 2 cm de diámetro fluye agua ($\rho = 1000$ kg/m³, $\mu = 0.001$ Pa·s) a 1 m/s. ¿Cuál es el número de Reynolds $\frac{\rho v d}{\mu}$?`,
              answer: 20000,
              explain: r`$\frac{1000 \times 1 \times 0.02}{0.001} = 20{,}000$, muy por encima de aproximadamente 2000, por lo que el flujo de plomería doméstica suele ser turbulento.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una bacteria",
              prompt: r`Una bacteria de 2 micrómetros de largo ($2 \times 10^{-6}$ m) nada a 30 micrómetros por segundo ($3 \times 10^{-5}$ m/s) en el agua. ¿Cuál es su número de Reynolds? Dáselo en unidades de $10^{-5}$.`,
              unit: r`$\times 10^{-5}$`,
              answer: 6,
              tol: 0.05,
              wrong: [{ v: 60, why: r`$1000 \times 3 \times 10^{-5} \times 2 \times 10^{-6} / 10^{-3} = 6 \times 10^{-5}$.` }],
              explain: r`$Re = \frac{1000 \times 3 \times 10^{-5} \times 2 \times 10^{-6}}{10^{-3}} = 6 \times 10^{-5}$: unas 30 mil millones de veces más pequeño que el del nadador. Para la bacteria, el agua es como alquitrán espeso.`,
            },
          ],
          recap: [
            r`El número de Reynolds $Re = \rho v L / \mu$ compara la inercia con la viscosidad.`,
            "Low Re: flujo laminar suave. Alta Re: turbulencia.",
            "Los nadadores viven en Re ~ 10⁶; bacterias en Re ~ 10⁻⁵.",
          ],
        },
        {
          id: 'lowre',
          title: "Vida con un número de Reynolds bajo",
          summary: "Un mundo sin costa",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Sin impulso",
              body: r`En una famosa conferencia de 1976, el físico Edward Purcell describió la vida de una bacteria. En $Re \approx 10^{-5}$, la inercia es irrelevante: si una bacteria deja de nadar, recorre una distancia menor que el ancho de un átomo, en unos pocos microsegundos. El movimiento se detiene en el instante en que se detiene el empuje.

En este mundo, los flujos también son **reversibles**: ejecuta el movimiento hacia atrás y todo vuelve sobre su camino. Agrega el tinte al almíbar lentamente, luego remuévelo y la gota de tinte se vuelve a ensamblar.`,
            },
            { /*anim:viscous*/
              type: 'explain',
              kicker: "Explora",
              title: "Desmezclar",
              body: r`Una famosa demostración de G. I. Taylor. El almíbar espeso llena el espacio entre dos cilindros, visto desde arriba, con una gota de {coral:dye} dentro. El cilindro interior gira cuatro veces, untando el tinte en una fina espiral. Luego retrocede cuatro veces.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.1, xmax: 1.1, ymin: -1.1, ymax: 1.1, grid: false, axes: false, maxWidth: 400,
                animate: { param: 't', speed: 1, max: 11, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const r1 = 0.35, r2 = 1, turns = 4, sm = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
                  const Th = 2 * Math.PI * turns * (sm(p.t / 4) - sm((p.t - 5.5) / 4)), els = [];
                  // the syrup turns most near the inner cylinder: angle ∝ 1/r² − 1/r2² (steady flow between cylinders)
                  const share = (r) => (1 / (r * r) - 1 / (r2 * r2)) / (1 / (r1 * r1) - 1 / (r2 * r2));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(r2) - plot.X(0), class: 'fl-amber-soft', stroke: 'var(--ink)', 'stroke-width': 3 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(r1) - plot.X(0), class: 'fl-surface', stroke: 'var(--ink)', 'stroke-width': 3 }));
                  els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(r1 * Math.cos(Th)), y2: plot.Y(r1 * Math.sin(Th)), stroke: 'var(--ink)', 'stroke-width': 3 }));
                  let d = '';
                  for (const [r, a] of COUETTE_DYE) { const b = a + share(r) * Th; d += `M${plot.X(r * Math.cos(b)).toFixed(1)} ${plot.Y(r * Math.sin(b)).toFixed(1)}h0.1`; }
                  els.push(s('path', { d, stroke: 'var(--coral)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
                  return els;
                },
                readout: (p) => { const sm = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u)), n = 4 * (sm(p.t / 4) - sm((p.t - 5.5) / 4)); return `cilindro interior: ${fix(n, 2)} gira desde el principio${p.t > 9.5 ? " · ¡la gota ha vuelto!" : ''}`; },
              },
              after: r`El tinte parece irremediablemente mezclado, pero al retroceder, la mancha vuelve a unirse. En el almíbar espeso, la inercia es insignificante (el número de Reynolds es minúsculo): cada trozo de fluido se mueve sólo cuando es empujado, exactamente en proporción a lo lejos que gira el cilindro, por lo que al invertir el movimiento se vuelve sobre cada camino. (Un experimento real resulta ligeramente borroso por la lenta difusión del tinte). Esta es la razón por la que una vieira no puede nadar abriendo y cerrando su concha: con un número de Reynolds bajo, cualquier movimiento de ida y vuelta simplemente se deshace.`,
            },
            {
              type: 'mcq',
              title: "El teorema de la vieira",
              prompt: r`Una vieira nada abriendo su concha lentamente y cerrándola rápidamente. Purcell demostró que una vieira microscópica, con un número de Reynolds bajo, no podía llegar a ninguna parte de esta manera. ¿Por qué?`,
              choices: [
                { t: "En Re baja sólo importa la forma del movimiento, no su velocidad: el cierre deshace exactamente lo que hizo la apertura.", ok: true },
                { t: "Las vieiras microscópicas son demasiado débiles", why: "La fuerza no es el problema. Cualquier movimiento de ida y vuelta simplemente vuelve sobre su camino en Re bajo, por mucho que presiones." },
                { t: "El agua es demasiado fina para las criaturas pequeñas.", why: "Es todo lo contrario: para un microbio, el agua es extremadamente viscosa. Eso es lo que hace inútil el movimiento recíproco." },
              ],
              explain: r`Sin inercia, moverse lenta o rápidamente no hace ninguna diferencia: un movimiento recíproco (uno que simplemente se invierte) da como resultado un progreso neto cero. Entonces los microbios usan movimientos **no recíprocos**. Bacterias como *E. coli* hacen girar flagelos en forma de sacacorchos con diminutos motores giratorios, y muchos organismos unicelulares baten cilios flexibles parecidos a pelos con movimientos asimétricos.`,
            },
            {
              type: 'numeric',
              title: "Nadando en miel",
              prompt: r`Imaginemos nadar a través de miel ($\mu = 10$ Pa·s, $\rho = 1400$ kg/m³) a 0,1 m/s, con un tamaño de 2 m. ¿Cuál es tu número de Reynolds? (Número entero más cercano).`,
              answer: 28,
              tol: 0.6,
              wrong: [{ v: 2800000, why: "Utiliza la viscosidad de la miel, 10 Pa·s, no la del agua." }],
              explain: r`$Re = \frac{1400 \times 0.1 \times 2}{10} = 28$, todavía muy por encima del $10^{-5}$ de una bacteria. Para sentir lo que siente una bacteria, habría que nadar a través de algo como concreto, moviéndose centímetros por semana.`,
            },
            {
              type: 'numeric',
              title: "El número de Reynolds de un espermatozoide",
              prompt: r`Un espermatozoide humano, de unos 50 µm de largo, nada a unos 50 µm/s en agua (densidad 1.000 kg/m³, viscosidad $10^{-3}$ Pa·s). ¿Cuál es su número de Reynolds $Re = \frac{\rho v L}{\mu}$? (Dé un decimal como 2,5e-3.)`,
              answer: 1000 * 5e-5 * 5e-5 / 1e-3,
              relTol: 0.05,
              explain: r`$Re = \frac{1000 \times 5 \times 10^{-5} \times 5 \times 10^{-5}}{10^{-3}} = 2.5 \times 10^{-3}$: más grande que el de una bacteria, pero aún muy por debajo de 1. La inercia es insignificante, por lo que la célula debe seguir batiendo su cola en una onda no recíproca similar a un látigo para lograr algún progreso. Para nosotros, nadar en $Re \approx 10^6$, navegar por inercia es fácil.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "De las bacterias a las ballenas",
              body: r`El número de Reynolds $Re = \frac{\rho v L}{\eta}$ compara la inercia con la viscosidad. Elige un nadador en el agua y observa dónde aterriza en esta escala logarítmica.`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 9.5, ymin: 0, ymax: 3, grid: false, height: 220, axes: { xlabel: "Número de Reynolds (potencia de 10)", xticks: 2, yticks: 10 },
                params: { k: { min: 0, max: 5, step: 1, value: 0, label: "nadador", color: 'violet', format: (v) => ["bacteria", "espermatozoide", "pulga de agua", "pez dorado", "nadador humano", "ballena azul"][v] } },
                extra: ({ plot, p, s }) => { const C = [["bacteria", 2e-6, 3e-5], ["esperma", 5e-5, 1e-4], ["pulga de agua", 1e-3, 1e-2], ["pez dorado", 0.05, 0.2], ["nadador", 1.8, 1.5], ["ballena", 25, 8]], out = [s('rect', { x: plot.X(-6), y: plot.Y(3), width: plot.X(0) - plot.X(-6), height: plot.Y(0) - plot.Y(3), class: 'fl-teal-soft', opacity: 0.6 }), s('rect', { x: plot.X(3), y: plot.Y(3), width: plot.X(9.5) - plot.X(3), height: plot.Y(0) - plot.Y(3), class: 'fl-coral-soft', opacity: 0.6 }), s('text', { x: plot.X(-3), y: plot.Y(2.6), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--teal)', text: "reglas de viscosidad" }), s('text', { x: plot.X(6.2), y: plot.Y(2.6), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--coral)', text: "reglas de inercia" })]; C.forEach(([n, L, v], i) => { const x = Math.log10((1000 * v * L) / 1e-3); out.push(s('circle', { cx: plot.X(x), cy: plot.Y(1.2), r: i === p.k ? 10 : 6, class: i === p.k ? 'fl-violet' : 'fl-muted' }), s('text', { x: plot.X(x), y: plot.Y(i % 2 ? 0.55 : 1.85), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: n })); }); return out; },
                readout: (p) => { const C = [[2e-6, 3e-5], [5e-5, 1e-4], [1e-3, 1e-2], [0.05, 0.2], [1.8, 1.5], [25, 8]][p.k], Re = (1000 * C[1] * C[0]) / 1e-3; return `longitud ${C[0] < 1e-3 ? sig(C[0] * 1e6, 2) + ' µm' : C[0] < 1 ? sig(C[0] * 100, 2) + ' cm' : sig(C[0], 2) + ' m'} · velocidad ${C[1] < 0.01 ? sig(C[1] * 1e6, 2) + ' µm/s' : sig(C[1], 2) + ' m/s'} · **Re ≈ ${Re.toExponential(0)}**`; },
              },
              after: r`La escala abarca 13 potencias de diez. Una bacteria vive en $Re \approx 10^{-4}$: si dejara de nadar, se deslizaría menos que el ancho de un átomo. Una ballena, en $Re \approx 10^{8}$, se desliza a lo largo de muchas longitudes de cuerpo. La misma agua, una física completamente diferente, determinada únicamente por el tamaño y la velocidad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un motor giratorio",
              prompt: r`*E. coli* nada con flagelos en forma de sacacorchos que giran mediante un motor giratorio. ¿Por qué un sacacorchos giratorio funciona con un número de Reynolds bajo mientras que el aleteo no funciona?`,
              choices: [
                { t: "La rotación nunca se invierte, por lo que no se deshace; Una hélice que se mueve a través de un fluido viscoso empuja más a lo largo de su eje en una dirección.", ok: true },
                { t: "Gira lo suficientemente rápido como para crear impulso.", why: "A baja Re, la velocidad no ayuda; lo que importa es que la moción no sea recíproca." },
                { t: "El sacacorchos agarra el agua como un tornillo de madera.", why: "La analogía es tentadora, pero la verdadera razón es que una hélice tiene una resistencia diferente a lo largo y ancho de su longitud." },
              ],
              explain: r`Una varilla delgada arrastra aproximadamente el doble moviéndose hacia los lados que moviéndose longitudinalmente. Una hélice giratoria utiliza esto para empujar el fluido hacia atrás de manera constante. El motor flagelar bacteriano, un verdadero motor rotatorio hecho de proteínas, puede girar a más de 100 revoluciones por segundo.`,
            },
          ],
          recap: [
            "Con un número de Reynolds bajo, no hay marcha libre: el movimiento se detiene tan pronto como lo hace la fuerza.",
            "Los flujos de baja Re son reversibles, por lo que los movimientos de ida y vuelta no producen movimiento neto.",
            "Los microbios nadan con movimientos giratorios o asimétricos.",
          ],
        },
        {
          id: 'stokes',
          title: "Ley de Stokes y acuerdos",
          summary: "¿Por qué flotan las nubes?",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "Arrastra una pequeña esfera",
              body: r`Con un número de Reynolds bajo, la resistencia es proporcional a la velocidad, no la velocidad al cuadrado. George Stokes descubrió (1851) que una esfera de radio $r$ que se mueve con velocidad $v$ a través de un fluido se siente
$$F = 6\pi \mu r v$$
Al igualar esto al peso de la esfera (menos la flotabilidad) se obtiene su velocidad terminal:
$$v = \frac{2}{9}\,\frac{\Delta\rho\, g\, r^2}{\mu}$$
Las cosas pequeñas caen **muy** lentamente, porque la velocidad aumenta como $r^2$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Gotas que caen",
              body: r`¿A qué velocidad cae una gota de agua a través del aire en calma? Cambia su radio.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 0.32, grid: 10, gridY: 0.1, height: 260, padL: 52,
                axes: { xlabel: "radio (μm)", ylabel: "velocidad (m/s)" },
                params: { r: { min: 1, max: 50, step: 1, value: 10, label: "radio de la gota", color: 'blue', format: (v) => `${v} μm` } },
                curves: [{ f: (x) => vStokes(x * 1e-6), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.r, y: (p) => vStokes(p.r * 1e-6), color: 'blue' }],
                readout: (p) => {
                  const v = vStokes(p.r * 1e-6);
                  return `cae en **${v < 0.01 ? (v * 1000).toFixed(2) + ' mm/s' : (v * 100).toFixed(1) + ' cm/s'}**, tardando ${fmtTime(1000 / v)} en caer 1 km`;
                },
              },
              after: r`Una gota de nube típica (con un radio de alrededor de 10 μm) cae a aproximadamente 1 cm/s, por lo que la más mínima corriente ascendente la mantiene en el aire: por eso las nubes flotan. Las gotas de lluvia (con un radio de alrededor de 1 mm) deben crecer alrededor de un millón de veces en volumen al fusionarse. (Para gotas mucho mayores que aproximadamente 50 μm, el número de Reynolds excede 1 y la ley de Stokes deja de ser precisa).`,
            },
            {
              type: 'numeric',
              title: "El doble de tamaño",
              prompt: r`¿En qué factor aumenta la velocidad terminal de Stokes si el radio de una gota se duplica?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 2, why: r`La velocidad del terminal es $r^2$.` }, { v: 8, why: r`El peso va como $r^3$, pero la resistencia también crece como $r$, por lo que la velocidad va como $r^3 / r = r^2$.` }],
              explain: r`Peso $\propto r^3$, arrastre $\propto r v$, entonces $v \propto r^2$: duplicar el radio cuadriplica la velocidad. En 1909, Robert Millikan utilizó la ley de Stokes para encontrar el tamaño de pequeñas gotas de aceite cargadas a partir de su velocidad de caída, y a partir de ahí midió la carga de un solo electrón.`,
            },
            {
              type: 'numeric',
              title: "Niebla",
              prompt: r`Una gota de 10 μm cae a aproximadamente 1,2 cm/s. Las gotas de niebla tienen radios de aproximadamente 5 μm, por lo que, según la ley de Stokes, caen a un cuarto de esa velocidad. ¿Cuánto tiempo tardarían en asentarse a través de 100 m de aire en calma, en horas? (1 decimal).`,
              hint: "Un cuarto de 1,2 cm/s es 0,3 cm/s = 0,003 m/s. Tiempo = distancia ÷ velocidad da segundos; dividir por 3600 por horas.",
              unit: "horas",
              answer: 100 / 0.003 / 3600, // from the 1.2 cm/s stated in the question
              tol: 0.1,
              wrong: [{ v: 100 / 0.012 / 3600, tol: 0.1, why: "Utiliza la velocidad de 5 µm: una cuarta parte de la velocidad de 10 µm." }],
              explain: r`Un cuarto de 1,2 cm/s es 0,3 cm/s $= 0.003$ m/s, por lo que 100 m tardan aproximadamente $33{,}000$ s, aproximadamente 9,3 horas: la niebla persiste hasta que el Sol la evapora o el viento se la lleva.`,
            },
            {
              type: 'numeric',
              title: "Una mota de polvo",
              prompt: r`Un grano de polvo mineral de radio 1 µm (densidad 2.500 kg/m³) cae a través del aire a la velocidad de Stokes $v = \frac{2r^2\rho g}{9\mu}$, con $\mu = 1.8 \times 10^{-5}$ Pa·s. ¿Qué tan rápido es eso, en mm/s? (2 decimales.)`,
              unit: 'mm/s',
              answer: 2 * Math.pow(1e-6, 2) * 2500 * 9.8 / (9 * 1.8e-5) * 1000,
              tol: 0.01,
              wrong: [{ v: 2 * 1e-6 * 2500 * 9.8 / (9 * 1.8e-5) * 1000, relTol: 0.05, why: r`Cuadrar el radio: $r^2 = 10^{-12}$ m².` }],
              explain: r`Aproximadamente 0,30 mm/s: alrededor de un metro por hora. Un polvo tan fino puede permanecer en el aire durante días y transportarse con el viento a través de los océanos: el polvo del Sahara llega regularmente al Amazonas y al Caribe.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ceniza volcánica",
              prompt: r`Después de la erupción del Eyjafjallajökull en Islandia en 2010, las finas cenizas hicieron que los vuelos europeos quedaran en tierra durante días. ¿Por qué la ceniza permaneció tanto tiempo arriba?`,
              choices: [
                { t: "Las partículas más finas son diminutas y su velocidad de sedimentación de Stokes (∝ r²) es tan pequeña que los vientos las mantuvieron en el aire durante días.", ok: true },
                { t: "La ceniza es más ligera que el aire.", why: "La ceniza es roca, mucho más densa que el aire; se mantiene arriba porque cae muy lentamente." },
                { t: "La ceniza estaba caliente y seguía subiendo.", why: "Se enfrió rápidamente; Las partículas diminutas simplemente se depositan muy lentamente." },
              ],
              explain: r`Las partículas de ceniza de unos pocos micrómetros de diámetro se depositan a milímetros por segundo, por lo que pueden viajar miles de kilómetros. Los motores a reacción derriten la ceniza vítrea, lo que puede detenerlos, por lo que el espacio aéreo se cerró hasta que disminuyeran las concentraciones.`,
            },
          ],
          recap: [
            r`Ley de Stokes: arrastre $= 6\pi\mu r v$ con un número de Reynolds bajo.`,
            r`Velocidad terminal $\propto r^2$, por lo que las gotas diminutas caen extremadamente lentamente.`,
            "Las gotas de las nubes flotan porque caen a sólo 1 cm/s aproximadamente.",
          ],
        },
      ],
    },
    {
      title: "Los fluidos se comportan de manera extraña",
      summary: "Fluidos no newtonianos y lubricación.",
      lessons: [
        {
          id: 'strange',
          title: "Fluidos extraños",
          summary: "Ketchup, natillas y sangre",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Viscosidad que cambia",
              body: r`Para el agua y la miel, la viscosidad es una propiedad fija a una temperatura determinada: son **newtonianas**. Muchos líquidos cotidianos no lo son. Su viscosidad depende de qué tan rápido se cortan (se agitan, se exprimen o se agitan):
- Los líquidos **diluyentes** (ketchup, pintura, sangre) se vuelven más líquidos cuando se revuelven;
- Los fluidos **que espesan** (harina de maíz en agua, "oobleck") se vuelven más rígidos cuando se golpean.

Un modelo simple es una ley de potencia: viscosidad efectiva $\mu = K\dot\gamma^{\,n-1}$, donde $\dot\gamma$ es la velocidad de corte. $n < 1$ significa adelgazamiento por corte, $n > 1$ espesamiento por corte.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Agitar la botella",
              prompt: r`El ketchup se comporta aproximadamente como un fluido de ley potencial con $K = 20$ Pa·sⁿ y $n = 0.3$. Encuentra la velocidad de corte a la que su viscosidad efectiva cae a **1 Pa·s**, lo suficientemente líquida para verter.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 150, ymin: 0, ymax: 10, grid: 25, gridY: 2, height: 250, axes: { xlabel: "tasa de corte (por segundo)", ylabel: "viscosidad (Pa·s)" },
                params: { g: { min: 1, max: 150, step: 1, value: 10, slider: false } },
                curves: [{ f: (x) => (x > 0.5 ? ketchupMu(x) : NaN), color: 'coral', width: 3 }, { f: () => 1, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.g, y: (p) => Math.min(10, ketchupMu(p.g)), drag: { x: 'g' }, color: 'violet' }],
                readout: (p) => r`velocidad de corte ${p.g} s⁻¹: viscosidad $${ketchupMu(p.g).toFixed(2)}$ Pa·s`,
                goal: (p) => ketchupMu(p.g) <= 1 && ketchupMu(p.g - 1) > 1,
                hint: r`Resuelve $20\,\dot\gamma^{-0.7} = 1$.`,
                solution: { g: 73 },
              },
              explain: r`$\dot\gamma = 20^{1/0.7} \approx 72$ por segundo, por lo que el primer número entero por debajo de 1 Pa·s es 73. En reposo, el ketchup es miles de veces más espeso, por lo que permanece obstinadamente en la botella hasta que lo agitas o lo golpeas. La pintura está diseñada de la misma manera: líquida en el pincel, espesa en la pared para que no gotee.`,
            },
            {
              type: 'mcq',
              title: "Corriendo sobre natillas",
              prompt: r`Las personas pueden correr sobre un charco de harina de maíz y agua, pero hundirse si se quedan quietas. ¿Por qué?`,
              choices: [
                { t: "Se espesa por cizallamiento: los impactos rápidos atascan las partículas para que se comporte como un sólido, pero una presión lenta las permite separarse", ok: true },
                { t: "Los corredores son más ligeros.", why: "Su peso es el mismo; la velocidad del impacto cambia la forma en que responde el fluido." },
                { t: "El agua se evapora bajo sus pies.", why: "No hay tiempo para la evaporación; las partículas se atascan." },
              ],
              explain: r`Los granos de harina de maíz en agua se deslizan entre sí fácilmente cuando se mueven suavemente, pero un empujón repentino los obliga a entrar en contacto, atascándose como una multitud. Los investigadores están desarrollando chalecos antibalas que utilizan fluidos espesantes para endurecerse en caso de impacto.`,
            },
            {
              type: 'numeric',
              title: "Sangre en flujo rápido y lento.",
              prompt: r`La sangre se adelgaza. Supongamos que su viscosidad efectiva es de 0,006 Pa·s en una vena lenta y de 0,0035 Pa·s en una arteria rápida. ¿Cuántas veces más líquido hay en la arteria? (2 decimales.)`,
              unit: '×',
              answer: 0.006 / 0.0035,
              tol: 0.01,
              wrong: [{ v: 0.0035 / 0.006, tol: 0.01, why: "Runnier significa menor viscosidad: divida el valor de la vena por el valor de la arteria." }],
              explain: r`$\frac{0.006}{0.0035} \approx 1.71$. Los glóbulos rojos se acumulan como monedas a velocidades de flujo bajas y se rompen a velocidades altas, lo que reduce la viscosidad donde la sangre se mueve rápidamente.`,
            },
            {
              type: 'mcq',
              title: "Escapando de arenas movedizas",
              prompt: r`Las arenas movedizas se adelgazan cuando se las molesta, pero se aprietan más alrededor de cualquier cosa que se extraiga rápidamente. ¿Cuál es la mejor manera de escapar?`,
              choices: [
                { t: r`Muévase lenta y suavemente, separando su peso, para permitir que el agua fluya alrededor de sus piernas.`, ok: true },
                { t: r`Thrash a punto de liberarse`, why: r`El movimiento violento licua la arena a tu alrededor, de modo que te hundes más y luego se amontona a tu alrededor.` },
                { t: r`Saca una pierna lo más rápido que puedas.`, why: r`Para tirar rápidamente se necesita una fuerza enorme: la arena se comporta casi como un sólido.` },
              ],
              explain: r`Los investigadores estiman que para sacar rápidamente un pie atrapado se necesitaría una fuerza como levantar un automóvil. El movimiento lento permite que el agua se filtre en el espacio y afloje el agarre. (Tampoco puedes hundirte por completo: el cuerpo humano flota en densas arenas movedizas).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Masilla tonta",
              prompt: r`Silly Putty rebota como goma cuando se lanza, pero fluye lentamente hacia un charco si se deja sobre una mesa. ¿Qué propiedad es esta?`,
              choices: [
                { t: "Viscoelasticidad: actúa elástico en tiempos cortos y viscoso en tiempos largos.", ok: true },
                { t: "adelgazamiento por cizallamiento", why: "El adelgazamiento por cizallamiento tiene que ver con la velocidad de agitación; Se trata de escala de tiempo: rebote versus flujo lento." },
                { t: "es un solido perfecto", why: "Los sólidos perfectos no fluyen hacia los charcos." },
              ],
              explain: r`Las largas cadenas de polímero no tienen tiempo de desenredarse durante un rebote rápido, por lo que retroceden. Al cabo de unos minutos, se deslizan uno sobre el otro y la masilla fluye. Los glaciares y el manto terrestre se comportan de manera similar en escalas de tiempo suficientemente largas.`,
            },
          ],
          recap: [
            "Los fluidos no newtonianos cambian su viscosidad con la velocidad de corte.",
            "Los líquidos diluyentes (ketchup, sangre) fluyen más fácilmente cuando se agitan; los que se espesan por cizallamiento (oobleck) se endurecen con el impacto.",
            "Los materiales viscoelásticos son elásticos rápidamente y viscosos lentamente.",
          ],
        },
        {
          id: 'lubrication',
          title: "Lubricación",
          summary: "Flotando sobre una película de aceite.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Cortar una capa delgada",
              body: r`Deslizar una placa de área $A$ a velocidad $v$ sobre una capa de aceite de espesor $h$. El aceite se adhiere a ambas superficies, por lo que se corta y la fuerza necesaria es
$$F = \mu A\,\frac{v}{h}$$
Esa es la definición de viscosidad en acción. Una fina película de aceite reemplaza la fricción raspadora de metal contra metal con un suave corte viscoso.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Desliza la placa",
              prompt: r`Una placa de 0,5 m² se desliza sobre una capa de aceite de 1 mm ($\mu = 0.08$ Pa·s). Encuentra la velocidad a la que se necesitan exactamente **2 N** para mantenerlo en movimiento.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.2, ymin: 0, ymax: 8, grid: 0.02, gridY: 1, height: 250, axes: { xlabel: "velocidad del plato (m/s)", ylabel: "fuerza necesaria (N)", xfmt: (v) => v.toFixed(2) },
                params: { v: { min: 0.005, max: 0.2, step: 0.005, value: 0.15, slider: false } },
                curves: [{ f: (x) => shearForce(x), color: 'amber', width: 3 }, { f: () => 2, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.v, y: (p) => shearForce(p.v), drag: { x: 'v' }, color: 'violet' }],
                readout: (p) => r`$v = ${p.v.toFixed(3)}$ m/s: $F = 0.08 \times 0.5 \times \frac{${p.v.toFixed(3)}}{0.001} = ${shearForce(p.v).toFixed(2)}$ N`,
                goal: (p) => Math.abs(shearForce(p.v) - 2) < 0.01,
                hint: r`Resuelve $40v = 2$.`,
                solution: { v: 0.05 },
              },
              explain: r`$F = 40v$, entonces $v = 0.05$ m/s. A diferencia de la fricción seca, la resistencia viscosa crece con la velocidad y es cero cuando nada se mueve: es por eso que los rodamientos y las juntas dependen de películas delgadas de fluido.`,
            },
            {
              type: 'numeric',
              title: "Película más delgada",
              prompt: r`Si la película de aceite se aprieta desde 1 mm hasta 0,25 mm de espesor (misma velocidad), ¿en qué factor cambia la fuerza de arrastre?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 0.25, why: r`Force $\propto \frac{1}{h}$: una película más delgada significa más fuerza.` }],
              explain: r`$F \propto \frac{1}{h}$, por lo que un cuarto del espesor significa 4 veces la fuerza. Los aceites de motor están clasificados para ser lo suficientemente finos como para fluir cuando están fríos, pero lo suficientemente espesos para mantener las superficies separadas cuando están calientes.`,
            },
            {
              type: 'mcq',
              title: "Cojinetes autobombantes",
              prompt: r`En el motor de un automóvil, un eje giratorio descansa sobre una fina película de aceite dentro de un cojinete un poco más grande. ¿Qué mantiene el eje alejado del metal?`,
              choices: [
                { t: "El eje giratorio arrastra aceite hacia el espacio cada vez más estrecho, lo que genera presión que hace flotar el eje.", ok: true },
                { t: "Imanes en el rodamiento.", why: "Los cojinetes de motor normales son puramente hidrodinámicos: el aceite hace el trabajo." },
                { t: "La tensión superficial del aceite.", why: "La tensión superficial es demasiado débil; la acumulación de presión viscosa soporta la carga." },
              ],
              explain: r`Osborne Reynolds explicó esta "lubricación hidrodinámica" en 1886. A medida que el eje gira, la resistencia viscosa empuja el aceite hacia un espacio en forma de cuña, donde la presión aumenta lo suficiente como para transportar toneladas de carga en una película más delgada que un cabello. Los rodamientos se desgastan principalmente durante el arranque, antes de que se forme la película.`,
            },
            {
              type: 'numeric',
              title: "Corriendo más rápido",
              prompt: r`La potencia perdida en una película lubricante es $P = \frac{\mu A v^2}{h}$. Si un eje gira el doble de rápido, ¿en qué factor aumenta la potencia perdida por el aceite?`,
              answer: 4,
              explain: r`$2^2 = 4$. El calentamiento por fricción aumenta rápidamente con la velocidad, razón por la cual los motores de alta velocidad necesitan refrigeración por aceite.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Poder perdido",
              prompt: r`La fuerza viscosa sobre una superficie deslizante es de 2 N a 0,05 m/s. ¿Cuánta energía se convierte en calor en el aceite?`,
              hint: "El poder es fuerza × velocidad.",
              unit: 'W',
              answer: 0.1,
              tol: 0.001,
              wrong: [{ v: 40, why: "Potencia = fuerza × velocidad, no fuerza ÷ velocidad." }],
              explain: r`$P = Fv = 2 \times 0.05 = 0.1$ W. Las superficies lubricadas aún pierden algo de energía en forma de calor, razón por la cual los motores necesitan enfriadores de aceite y por qué la viscosidad correcta es importante: demasiado espesa desperdicia energía, demasiado delgada deja que el metal entre en contacto.`,
            },
          ],
          recap: [
            r`Fuerza de corte viscosa $F = \mu A v / h$.`,
            "Las películas delgadas aumentan la fuerza; la lubricación reemplaza el raspado con el corte.",
            "Los ejes giratorios flotan sobre cuñas de aceite autopresurizadas.",
          ],
        },
      ],
    },
  ],
};
