import { fix } from '../lib/svg.js';

const r = String.raw;
const G = 9.8, RHO = 1.2;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f1 = (v) => fix(v, 1);
const f2 = (v) => fix(v, 2);

// lift coefficient of a typical cambered wing vs angle of attack (degrees), with stall past 15°
const CL = (a) => (a <= 15 ? 0.25 + 0.1 * a : 1.75 - 0.75 * (1 - Math.exp(-(a - 15) / 2.5)));

// airliner: weight 686,000 N, wing area 122.6 m², sea-level air: lift-off speed for lift coefficient c
const liftoff = (c) => Math.sqrt((2 * 686000) / (1.225 * 122.6 * c));
// ideal hover power (W) for a 2 kg drone with a single rotor of diameter d metres
const hoverPower = (d) => Math.sqrt((2 * 9.8) ** 3 / (2 * RHO * Math.PI * (d / 2) ** 2));

// a sailplane's sink rate (m/s) at airspeed v (m/s): parasitic drag grows like v³, induced drag like 1/v
const sink = (v) => 2.5e-5 * v ** 3 + 12 / v;

// an 80 kg skydiver: belly-down terminal speed 55 m/s; the canopy opens over 3 s from t = 20 s (terminal 5 m/s)
const SKY = (() => {
  const m = 80, g = 9.8, k1 = (m * g) / 55 ** 2, k2 = (m * g) / 5 ** 2, dt = 0.01, out = [];
  let v = 0;
  for (let i = 0; i <= 4000; i++) {
    const t = i * dt, f = Math.min(1, Math.max(0, (t - 20) / 3)), k = k1 + (k2 - k1) * f * f;
    out.push({ t, v, drag: k * v * v });
    v += (g - (k * v * v) / m) * dt;
  }
  return out;
})();

export default {
  id: 'flight',
  subject: 'physics',
  title: "El vuelo",
  level: "Intermedio",
  cover: 'flight',
  tagline: "Arrastra, velocidad terminal, sustentación, pérdida, planeo, aletas y flotación.",
  description: r`¿Por qué duplicar la velocidad cuadriplica la resistencia del aire? ¿Qué tan rápido cae un paracaidista? ¿Qué tamaño debe tener un ala para levantar un avión y qué sucede cuando se inclina demasiado? Utilice dos ecuaciones simples para arrastrar y levantar para comprender todo, desde las gotas de lluvia hasta los aviones de pasajeros, luego vea por qué los flaps permiten que los aviones aterricen y por qué los helicópteros necesitan rotores grandes.`,
  prereq: "Fluidos",
  chapters: [
    {
      title: "Resistencia del aire",
      summary: "Empujando por el aire.",
      lessons: [
        {
          id: 'drag',
          title: "Arrastrar",
          summary: "La ley v²",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "La ecuación de arrastre",
              body: r`Moverse a través del aire significa empujar el aire fuera del camino. A velocidades cotidianas, la fuerza de arrastre es
$$F_D = \tfrac12 \rho v^2 C_D A$$
- $\rho$: densidad del aire, aproximadamente 1,2 kg/m³ al nivel del mar;
- $v$: velocidad;
- $A$: zona frontal;
- $C_D$: el **coeficiente de resistencia**, determinado por la forma: alrededor de 1,0 para un ciclista erguido, 0,3 para un coche moderno, 0,05 para una lágrima.

La característica clave: la resistencia crece con el **cuadrado** de la velocidad.`,
            },
            {
              type: 'numeric',
              title: "Más rápido en la autopista",
              prompt: r`Un automóvil acelera de 60 km/h a 120 km/h. ¿En qué factor aumenta la resistencia del aire?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 2, why: r`El arrastre es como $v^2$, por lo que al duplicar la velocidad se obtiene $2^2$.` }, { v: 8, why: r`Ese es el factor de **potencia** ($v^3$). La fuerza de arrastre va como $v^2$.` }],
              explain: r`Arrastra $\propto v^2$, por lo que duplicar la velocidad le da a $2^2 = 4\times$ el arrastre.`,
            },
            {
              type: 'numeric',
              title: "Poder contra el arrastre",
              prompt: r`Potencia = fuerza × velocidad. Si la resistencia es $v^2$, la potencia necesaria para empujar el aire es $v^3$. Un ciclista circula a 30 km/h. ¿Aproximadamente cuántas veces más potencia, contra la resistencia del aire, se necesita para circular a 40 km/h? (2 decimales.)`,
              unit: '×',
              answer: (4 / 3) ** 3,
              tol: 0.01,
              wrong: [{ v: 1.33, tol: 0.01, why: r`La potencia se expresa como el **cubo** de la velocidad: $(4/3)^3$.` }, { v: 1.78, tol: 0.01, why: r`Esa es $(4/3)^2$, la fuerza de arrastre. Potencia es fuerza × velocidad: un factor más de $4/3$.` }],
              explain: r`$\left(\tfrac{40}{30}\right)^3 = \tfrac{64}{27} \approx 2.37$. Un tercio más rápido cuesta mucho más del doble de la potencia. Es por eso que los ciclistas de carreras se atulinan, usan trajes ajustados a la piel y cabalgan de cerca uno detrás de otros: **drafting** detrás de otro ciclista puede cortar el arrastre alrededor de un tercio.`,
            },
            {
              type: 'numeric',
              title: "Un auto a gran velocidad",
              prompt: r`Un coche tiene $C_D = 0.3$ y área frontal $A = 2.2$ m². ¿Cuál es la fuerza de arrastre a 30 m/s (108 km/h)? Utilice $\rho = 1.2$ kg/m³.`,
              unit: 'N',
              answer: 0.5 * 1.2 * 900 * 0.3 * 2.2,
              tol: 3,
              wrong: [{ v: 11.9, tol: 0.2, why: r`Cuadre la velocidad: $v^2 = 900$, no 30.` }, { v: 713, tol: 3, why: r`No te olvides del $\tfrac12$.` }],
              explain: r`$F_D = \tfrac12 \times 1.2 \times 30^2 \times 0.3 \times 2.2 \approx 356$ N. Para empujarlo a 30 m/s se necesitan $356 \times 30 \approx 10.7$ kW, la mayor parte de la potencia de crucero de un automóvil pequeño a velocidad de autopista.`,
            },
            {
              type: 'interactive',
              title: "Velocidad terminal",
              body: r`Un paracaidista que cae acelera hasta que la resistencia equilibra el peso: $mg = \frac12 \rho v^2 C_d A$. Para un paracaidista de 80 kg en el aire ($\rho = 1.2$ kg/m³), elija el área de arrastre $C_d A$ que proporciona una velocidad terminal de **200 km/h**.`,
              widget: {
                kind: 'graph', xmin: 0.1, xmax: 1, ymin: 0, ymax: 400, grid: false, height: 260, axes: { xlabel: "área de arrastre C_d A (m²)", ylabel: "velocidad terminal (km/h)", xticks: 0.1, yticks: 50, xAt: 0.1, yAt: 0 },
                params: { CA: { min: 0.1, max: 1, step: 0.001, value: 0.7, label: "área de arrastre", color: 'coral', format: (v) => `${v.toFixed(3)} m²` } },
                curves: [{ f: (x) => 3.6 * Math.sqrt((2 * 80 * 9.8) / (1.2 * x)), color: 'violet', width: 3 }, { f: () => 200, color: 'teal', dash: true }],
                points: [{ x: (p) => p.CA, y: (p) => 3.6 * Math.sqrt((2 * 80 * 9.8) / (1.2 * p.CA)), color: 'coral' }],
                readout: (p) => `velocidad terminal **${(3.6 * Math.sqrt((2 * 80 * 9.8) / (1.2 * p.CA))).toFixed(0)} km/h** · panza plana ≈ 0,7 m², cabeza abajo ≈ 0,2 m²`,
                goal: (p) => Math.abs(3.6 * Math.sqrt((2 * 80 * 9.8) / (1.2 * p.CA)) - 200) < 1,
                hint: "C_d A = 2 mg / (ρ v²), con v = 200/3,6 m/s.",
                solution: { CA: 0.423 },
              },
              explain: r`$C_d A = \frac{2 \times 80 \times 9.8}{1.2 \times 55.6^2} \approx 0.42$ m², entre la posición vientre plano y cabeza abajo. Como la resistencia aumenta con $v^2$, cuartear el área sólo duplica la velocidad terminal: los paracaidistas cabeza abajo alcanzan unos 300 km/h.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El doble de rápido",
              prompt: r`La resistencia del aire crece como $v^2$, por lo que la **potencia** necesaria para superarla crece como $v^3$. ¿Cuántas veces más potencia necesita un automóvil para avanzar por el aire a 120 km/h que a 60 km/h?`,
              unit: '×',
              answer: 8,
              wrong: [{ v: 4, why: r`La fuerza crece como $v^2$, pero el poder es fuerza × velocidad: $v^3$.` }, { v: 2, why: r`Duplicar la velocidad aumenta a más del doble la resistencia del aire.` }],
              explain: r`$2^3 = 8$ multiplica la potencia y duplica la velocidad. Es por eso que el uso de combustible aumenta tan marcadamente a velocidades de autopista, y por qué los récords de velocidad necesitan motores enormes para obtener pequeñas ganancias.`,
            },
          ],
          recap: [
            r`Arrastra $F_D = \tfrac12 \rho v^2 C_D A$: crece como $v^2$.`,
            r`La potencia necesaria contra la resistencia crece a medida que $v^3$.`,
            "Las formas aerodinámicas (bajo C_D) y las pequeñas áreas frontales reducen la resistencia.",
          ],
        },
        {
          id: 'terminal',
          title: "Velocidad terminal",
          summary: "Cayendo a una velocidad constante",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Cuando la resistencia te alcanza",
              body: r`Un objeto que cae se acelera, por lo que la resistencia aumenta, hasta que la resistencia es igual al peso. Entonces la fuerza neta es cero y la velocidad deja de aumentar: la **velocidad terminal**. Configuración de $\tfrac12 \rho v^2 C_D A = mg$:
$$v_t = \sqrt{\frac{2mg}{\rho C_D A}}$$`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Paracaidismo",
              body: r`Un paracaidista puede cambiar su resistencia cambiando de postura: extenderse boca abajo o lanzarse con la cabeza hacia abajo. Ajustar la masa y la postura. La línea discontinua representa caída libre sin aire.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 100, grid: 2, gridY: 20, height: 320, axes: { xlabel: "tiempo(s)", ylabel: "velocidad (m/s)" },
                params: {
                  m: { min: 50, max: 120, step: 5, value: 80, label: "masa", color: 'blue', format: (v) => `${v} kg` },
                  cda: { min: 0.15, max: 0.6, step: 0.05, value: 0.45, label: "postura $C_DA$", color: 'coral', format: (v) => `${v.toFixed(2)} m²` },
                },
                curves: [
                  { f: (t) => G * t, color: 'ink', dash: true },
                  { f: (t, p) => { const vt = Math.sqrt((2 * p.m * G) / (RHO * p.cda)); return vt * Math.tanh((G * t) / vt); }, color: 'blue', width: 4 },
                ],
                readout: (p) => {
                  const vt = Math.sqrt((2 * p.m * G) / (RHO * p.cda));
                  return r`velocidad terminal $v_t = ${f1(vt)}$ m/s $= ${Math.round(vt * 3.6)}$ km/h ${p.cda <= 0.25 ? "(inmersión cabeza abajo)" : p.cda >= 0.4 ? "(vientre a la tierra)" : ''}`;
                },
              },
              after: r`Con el vientre primero, un paracaidista típico alcanza un máximo de alrededor de 55 m/s (200 km/h) después de unos 12 segundos. Cabeza abajo, con menor superficie, pueden superar los 80 m/s. Un paracaídas aumenta $C_D A$ aproximadamente cien veces, reduciendo la velocidad a unos suaves 5 m/s aproximadamente.`,
            },
            {
              type: 'numeric',
              title: "Buceadores más pesados",
              prompt: r`Dos paracaidistas tienen la misma forma y postura, pero uno tiene 4 veces más masa. ¿Cómo se compara su velocidad terminal?`,
              unit: '×',
              answer: 2,
              wrong: [{ v: 4, why: r`$v_t \propto \sqrt{m}$: cuatro veces la masa da $\sqrt4$ veces la velocidad.` }, { v: 1, why: "Sin aire, todo cae junto, pero con arrastre, un objeto más pesado de la misma forma necesita más velocidad antes de que el arrastre equilibre su peso." }],
              explain: r`$v_t \propto \sqrt{m}$, entonces 4× la masa da a $\sqrt{4} = 2\times$ la velocidad terminal. La resistencia del aire es la razón por la que una pluma y un martillo caen de manera diferente en la Tierra, pero de manera idéntica en la Luna.`,
            },
            {
              type: 'numeric',
              title: "Velocidad terminal",
              prompt: r`Un paracaidista de 80 kg de masa cae boca abajo con un área de arrastre $C_d A = 0.5$ m² en aire de densidad 1,2 kg/m³. La velocidad terminal se alcanza cuando la resistencia es igual al peso: $v = \sqrt{\frac{2mg}{\rho C_d A}}$. ¿Cuánto es, en m/s? (Número entero más cercano).`,
              unit: 'm/s',
              answer: Math.sqrt(2 * 80 * 9.8 / (1.2 * 0.5)),
              tol: 0.6,
              explain: r`$v = \sqrt{\frac{2 \times 80 \times 9.8}{0.6}} \approx 51$ m/s, unos 185 km/h. Lanzarse de cabeza reduce el $C_d A$ a aproximadamente 0,1 m², más del doble de la velocidad.`,
            },
            {
              type: 'mcq',
              title: "Cómo funciona un paracaídas",
              prompt: r`Abrir un paracaídas reduce la velocidad terminal de un paracaidista de aproximadamente 55 m/s a aproximadamente 5 m/s. ¿Qué cambia?`,
              choices: [
                { t: r`El área de arrastre se vuelve aproximadamente cien veces mayor, por lo que el arrastre equilibra el peso a una décima parte de la velocidad.`, ok: true },
                { t: r`El paracaídas hace al buceador más ligero`, why: r`El peso no cambia; el arrastre es lo que cambia.` },
                { t: r`El aire empuja al buceador hacia arriba.`, why: r`El arrastre actúa hacia arriba mientras cae, pero solo equilibra el peso a la nueva velocidad más baja.` },
              ],
              explain: r`Velocidad terminal $\propto \sqrt{\frac{W}{C_dA}}$: un aumento de cien veces en el área de arrastre produce una caída de velocidad diez veces mayor. Aterrizar a 5 m/s es como saltar desde una pared de 1,3 m.`,
            },
            { /*anim:flight*/
              type: 'explain',
              kicker: "Explora",
              title: "Todo un salto",
              body: r`Un paracaidista de 80 kg salta, cae boca abajo y abre el paracaídas después de 20 s. Observa cómo el {coral:resistencia del aire} alcanza al {blue:peso} y el gráfico de velocidad.`,
              widget: {
                kind: 'graph', xmin: -14, xmax: 40, ymin: -4, ymax: 62, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 2.5, max: 40, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const st = SKY[Math.min(SKY.length - 1, Math.round(p.t / 0.01))], els = [], open = p.t >= 20;
                  // the diver, with force arrows (0.12 px per newton, capped at 150 px)
                  const cx = plot.X(-7), cy = plot.Y(34);
                  if (open) els.push(s('path', { d: `M${cx - 50} ${cy - 70}Q${cx} ${cy - 120} ${cx + 50} ${cy - 70}Z`, class: 'fl-amber', opacity: Math.min(1, (p.t - 20) / 3) }), s('path', { d: `M${cx - 50} ${cy - 70}L${cx} ${cy - 10}L${cx + 50} ${cy - 70}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1 }));
                  els.push(s('rect', { x: cx - 22, y: cy - 6, width: 44, height: 12, rx: 6, class: 'fl-ink' }));
                  const arrow = (len, up, col) => { const y2 = cy + (up ? -1 : 1) * (12 + len); return [s('line', { x1: cx + (up ? 14 : -14), x2: cx + (up ? 14 : -14), y1: cy, y2, stroke: `var(--${col})`, 'stroke-width': 5 }), s('path', { d: `M${cx + (up ? 14 : -14) - 8} ${y2 + (up ? 8 : -8)}L${cx + (up ? 14 : -14)} ${y2}L${cx + (up ? 14 : -14) + 8} ${y2 + (up ? 8 : -8)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 4 })]; };
                  els.push(arrow(Math.min(150, 0.12 * 784), false, 'blue'), arrow(Math.min(150, 0.12 * st.drag), true, 'coral'));
                  // speed against time
                  const X = (t) => plot.X(t), Y = (v) => plot.Y(v);
                  els.push(s('line', { x1: X(0), x2: X(40), y1: Y(0), y2: Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }), s('line', { x1: X(0), x2: X(0), y1: Y(0), y2: Y(60), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  for (const [v, lab] of [[55, '55 m/s'], [5, '5 m/s']]) els.push(s('line', { x1: X(0), x2: X(40), y1: Y(v), y2: Y(v), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '4 5' }), s('text', { x: X(39.5), y: Y(v) - 5, 'text-anchor': 'end', class: 'tick', text: lab }));
                  for (const t of [0, 20, 40]) els.push(s('text', { x: X(t), y: Y(0) + 16, 'text-anchor': 'middle', class: 'tick', text: `${t} s` }));
                  const pts = SKY.filter((o, i) => o.t <= p.t && i % 10 === 0);
                  els.push(s('path', { d: pts.map((o, i) => `${i ? 'L' : 'M'}${X(o.t).toFixed(1)} ${Y(o.v).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  return els;
                },
                readout: (p) => { const st = SKY[Math.min(SKY.length - 1, Math.round(p.t / 0.01))]; return `${fix(p.t, 1)} s · velocidad ${fix(st.v, 1)} m/s · {coral:drag ${fix(st.drag, 0)} N} contra {blue:peso 784 N}`; },
              },
              after: r`Al principio, el buceador acelera casi a $g$, pero la resistencia crece como $v^2$ hasta que iguala el peso, aproximadamente a 55 m/s: no hay fuerza neta, por lo que ya no acelera. Abrir la cubierta repentinamente hace que la resistencia sea mucho mayor que el peso, por lo que el buceador **disminuye la velocidad** (no sube, simplemente cae más lentamente) hasta que la resistencia y el peso se equilibran nuevamente a una velocidad suave de 5 m/s. Las marquesinas reales se abren en unos pocos segundos para mantener soportable esa desaceleración.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ratones cayendo",
              prompt: r`Un ratón puede sobrevivir a una caída por el profundo pozo de una mina, pero un caballo no. ¿Qué escala explica esto?`,
              choices: [
                { t: "El peso aumenta según el tamaño³, pero el área de arrastre depende del tamaño², por lo que los animales más pequeños tienen velocidades terminales mucho más bajas.", ok: true },
                { t: "Los ratones tienen huesos más fuertes", why: "La fuerza ósea no es el factor principal. Los ratones simplemente golpean el suelo mucho más lentamente." },
                { t: "La gravedad atrae menos las cosas pequeñas.", why: "La gravedad le da a cada objeto la misma aceleración. Es el arrastre lo que difiere." },
              ],
              explain: r`Reduzca la escala de un animal por un factor $k$: su masa cae como $k^3$ pero su área solo como $k^2$, por lo tanto $v_t \propto \sqrt{m/A} \propto \sqrt{k}$. La velocidad terminal de un ratón es lo suficientemente baja como para aterrizar de forma segura. Esta es nuevamente la ley del cuadrado-cubo, que el biólogo J. B. S. Haldane describió en su famoso ensayo *Sobre tener el tamaño correcto*.`,
            },
          ],
          recap: [
            r`Velocidad terminal: arrastre es igual a peso, $v_t = \sqrt{2mg/(\rho C_D A)}$.`,
            "Los paracaidistas alcanzan unos 55 m/s con el vientre primero. Los paracaídas reducen esa velocidad a unos 5 m/s.",
            r`$v_t \propto \sqrt{m/A}$: los animales pequeños caen lentamente.`,
          ],
        },
      ],
    },
    {
      title: "Alas",
      summary: "Ascensor, platea y deslizamiento.",
      lessons: [
        {
          id: 'lift',
          title: "Ascensor y puestos",
          summary: "La ecuación de sustentación y el ángulo de ataque.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "La ecuación de elevación",
              body: r`Un ala genera **ascensión** girando el aire que viene hacia abajo (como viste en el curso de Fluidos). Levantar tiene la misma forma que arrastrar:
$$L = \tfrac12 \rho v^2 C_L A$$
donde $A$ es ahora el **área del ala** y $C_L$, el **coeficiente de sustentación**, depende de la forma del ala y su **ángulo de ataque**: el ángulo entre el ala y el aire que se aproxima.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Inclinando el ala",
              body: r`Aumente el ángulo de ataque y observe el coeficiente de sustentación.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 25, ymin: 0, ymax: 2, grid: 5, gridY: 0.5, height: 300, axes: { xlabel: "ángulo de ataque (°)", ylabel: 'C_L' },
                params: { a: { min: 0, max: 25, step: 1, value: 8, label: "ángulo", color: 'blue', format: (v) => `${v}°` } },
                curves: [{ f: (a) => CL(a), color: 'blue', width: 3 }],
                points: [{ x: (p) => p.a, y: (p) => CL(p.a), color: 'coral' }],
                extra: ({ plot, s }) => [s('rect', { x: plot.X(15), y: plot.Y(2), width: plot.X(25) - plot.X(15), height: plot.Y(0) - plot.Y(2), class: 'fl-coral', opacity: 0.08 }), s('text', { x: plot.X(20), y: plot.Y(1.9), 'text-anchor': 'middle', class: 'lbl', text: "puesto" })],
                readout: (p) => (p.a > 15 ? r`$C_L = ${f2(CL(p.a))}$: **¡ESTALLADO!** El flujo de aire se separa de la parte superior del ala y el elevador colapsa.` : r`$C_L = ${f2(CL(p.a))}$: ángulo más pronunciado, más sustentación`),
              },
              after: r`Hasta aproximadamente 15°, al inclinar más el ala, el aire gira más y aumenta la sustentación de manera constante. Más allá de eso, el aire ya no puede seguir la superficie curvada de la superficie superior: se desintegra en remolinos turbulentos y levanta bruscamente las gotas. Eso es un **estancamiento**. No tiene nada que ver con el motor: una pérdida se debe únicamente al flujo de aire sobre el ala.`,
            },
            {
              type: 'numeric',
              title: "Velocidad de despegue",
              prompt: r`Un avión pequeño pesa 1.100 kg y tiene una superficie alar de 16 m². Con $C_L = 1.5$ en el despegue, ¿qué velocidad necesita para que la sustentación iguale su peso? (Utilice $\rho = 1.2$ kg/m³ y $g = 9.8$ m/s².)`,
              unit: 'm/s',
              answer: Math.sqrt((2 * 1100 * 9.8) / (1.2 * 1.5 * 16)),
              tol: 0.3,
              wrong: [{ v: 749, tol: 5, why: r`Ese es $v^2$. Saca la raíz cuadrada.` }, { v: 38.7, tol: 0.3, why: r`No olvides el $\tfrac12$ en la ecuación de elevación: $v = \sqrt{2mg / (\rho C_L A)}$.` }],
              explain: r`Ajusta $\tfrac12 \rho v^2 C_L A = mg$: $v = \sqrt{\dfrac{2 \times 1100 \times 9.8}{1.2 \times 1.5 \times 16}} \approx 27$ m/s (unos 53 nudos). Eso está muy cerca de la velocidad real de despegue de un Cessna 172.`,
            },
            {
              type: 'numeric',
              title: "Sosteniendo una avioneta",
              prompt: r`Un avión pequeño tiene un área alar de 16 m² y vuela a 30 m/s en aire con una densidad de 1,2 kg/m³ y un coeficiente de sustentación de 1,0. El ascensor es $L = \frac12 \rho v^2 S C_L$. ¿Qué masa puede soportar? ($m = L/g$; 10 kg más cercano).`,
              unit: 'kg',
              answer: 0.5 * 1.2 * 900 * 16 * 1.0 / 9.8,
              tol: 6,
              wrong: [{ v: 8640, tol: 20, why: r`Esa es la fuerza de sustentación en newtons. Divide por g para la masa.` }],
              explain: r`$L = \frac12 \times 1.2 \times 900 \times 16 \approx 8{,}640$ N, suficiente para unos **880 kg**: un típico avión de cuatro asientos cargado. Por eso estos aviones despegan a unos 100 km/h.`,
            },
            {
              type: 'numeric',
              title: "Giros bancarios",
              prompt: r`En un giro nivelado inclinado en un ángulo $\phi$, las alas deben producir $\frac{1}{\cos\phi}$ veces el peso del avión. ¿Cuántas "g" sienten los pasajeros en un ladeo de 60°?`,
              answer: 2,
              tol: 0.001,
              explain: r`$\frac{1}{\cos 60°} = 2$: todos sienten el doble de su peso y la velocidad de pérdida aumenta en $\sqrt2$. Por eso las curvas pronunciadas a baja velocidad son peligrosas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Caliente y alto",
              prompt: r`En un día caluroso en un aeropuerto de gran altitud, el aire es más fino ($\rho$ más bajo). ¿Qué necesita un avión para despegar?`,
              choices: [
                { t: "Una mayor velocidad y, por tanto, una pista más larga", ok: true },
                { t: "Una velocidad más baja", why: r`El aire menos denso produce menos sustentación a una velocidad determinada: $L \propto \rho v^2$.` },
                { t: "Nada cambia", why: "La elevación depende directamente de la densidad del aire." },
              ],
              explain: r`Con un $\rho$ más bajo, el mismo elevador necesita un $v^2$ más grande. En Denver (a unos 1.600 m de altura), el aire es aproximadamente un 15% menos denso, por lo que la velocidad de despegue aumenta aproximadamente un 8% y los motores también producen menos empuje. Es por eso que los aeropuertos altos y calurosos tienen pistas extralargas y a veces restringen la cantidad de aviones que pueden transportar.`,
            },
          ],
          recap: [
            r`Levante $L = \tfrac12\rho v^2 C_L A$, con $C_L$ establecido por el ángulo de ataque.`,
            "Por encima de aproximadamente 15°, el flujo de aire se separa y el ala entra en pérdida.",
            "El aire enrarecido significa despegues más rápidos y pistas más largas.",
          ],
        },
        {
          id: 'gliding',
          title: "Deslizamiento",
          summary: "Relación de elevación-arrastre",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Cambiando altura por distancia",
              body: r`Un planeador no tiene motor. Desciende suavemente, utilizando la gravedad para seguir moviéndose. La pendiente de su trayectoria de planeo está determinada por su **relación de sustentación y resistencia** $L/D$:
$$\text{distancia de planeo} = \text{altura} \times \frac{L}{D}$$
| Aviones | relación de planeo |
|---|---|
| Transbordador espacial (aterrizaje) | aproximadamente 4,5: 1 |
| Avión de pasajeros | alrededor de 15-20: 1 |
| planeador moderno | 40–60 : 1 |`,
            },
            {
              type: 'numeric',
              title: "¿Hasta dónde puede deslizarse?",
              prompt: r`Un planeador con una relación de planeo de 40:1 se encuentra a 1.500 m sobre el suelo en aire en calma. ¿Hasta dónde puede deslizarse?`,
              unit: 'km',
              answer: 60,
              wrong: [{ v: 37.5, why: "Multiplica la altura por la relación de planeo, en lugar de dividir." }, { v: 60000, why: "Eso son metros. Convertir a km." }],
              explain: r`$1500\ \text{m} \times 40 = 60{,}000$ m $= 60$ km. Los pilotos de planeadores llegan mucho más lejos dando vueltas en columnas ascendentes de aire caliente (**térmico**) para recuperar altura, y se han realizado vuelos de más de 1.000 km.`,
            },
            {
              type: 'numeric',
              title: "Hundiéndome lentamente",
              prompt: r`Un planeador vuela a 30 m/s con una relación de planeo de 40:1. ¿A qué velocidad se hunde, en m/s?`,
              unit: 'm/s',
              answer: 0.75,
              tol: 0.01,
              wrong: [{ v: 1200, why: "Divide la velocidad por la relación de planeo, en lugar de multiplicarla." }],
              explain: r`Por cada 40 m hacia adelante cae 1 m, por lo que desciende a $\frac{30}{40} = 0.75$ m/s. Cualquier aire que suba más rápido que eso (una térmica o aire desviado hacia arriba por una cresta) hace que el planeador **ascienda**.`,
            },
            {
              type: 'interactive',
              title: "Mejor velocidad de planeo",
              body: r`Vuela demasiado lento y la resistencia inducida aumenta; demasiado rápido y domina la resistencia del aire. La curva muestra la tasa de caída de este planeador a cada velocidad. Su relación de planeo es velocidad ÷ tasa de caída. Encuentra la velocidad que proporcione la **mejor** relación de planeo.`,
              widget: {
                kind: 'graph', xmin: 10, xmax: 55, ymin: 0, ymax: 5, grid: false, height: 280, axes: { xlabel: "velocidad del aire (m/s)", ylabel: "tasa de caída (m/s)", xticks: 5, yticks: 1, xAt: 10 },
                params: { v: { min: 12, max: 55, step: 0.5, value: 40, label: "velocidad del aire", color: 'coral', format: (v) => `${f1(v)} m/s (${Math.round(v * 3.6)} km/h)` } },
                curves: [{ f: (x) => sink(x), color: 'violet', width: 3 }, { f: (x, p) => (x * sink(p.v)) / p.v, color: 'teal', dash: true }],
                points: [{ x: (p) => p.v, y: (p) => sink(p.v), color: 'coral' }],
                readout: (p) => `hundimiento ${sink(p.v).toFixed(2)} m/s · índice de planeo **${(p.v / sink(p.v)).toFixed(1)} : 1**`,
                goal: (p) => Math.abs(p.v - Math.pow(12 / 2.5e-5, 0.25)) < 1,
                hint: "La mejor relación de planeo es donde la línea discontinua desde el origen apenas toca la curva.",
                solution: { v: 26.5 },
              },
              explain: r`Aproximadamente **26 m/s** (95 km/h) da la mejor relación, aproximadamente 29:1, donde una línea desde el origen es tangente a la curva. Esa no es la velocidad de hundimiento **más lento** (que es más baja, alrededor de 20 m/s): para permanecer en el aire por más tiempo, vuela más lento; para llegar más lejos, vuela con el mejor planeo. Los pilotos vuelan aún más rápido con viento en contra.`,
            },
            {
              type: 'numeric',
              title: "Tasa de hundimiento",
              prompt: r`Un planeador con una tasa de planeo de 40 vuela a 100 km/h. ¿A qué velocidad se hunde, en m/s? (2 decimales.)`,
              unit: 'm/s',
              answer: 100 / 3.6 / 40,
              tol: 0.01,
              explain: r`$\frac{27.8}{40} \approx 0.69$ m/s. El aire ascendente (térmico) más rápido que esto permite que el planeador ascienda sin motor.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El planeador Gimli",
              prompt: r`En 1983, un Boeing 767 de Air Canada se quedó sin combustible a 41.000 pies (unos 12,5 km), en parte debido a una confusión entre libras y kilogramos. Con una relación de planeo de aproximadamente 12:1, ¿a qué distancia aproximadamente podría deslizarse?`,
              choices: [
                { t: "Unos 150 kilómetros", ok: true },
                { t: "Unos 12 kilómetros", why: r`Esa es aproximadamente la altura. Multiplica por la relación de planeo: $12.5 \times 12$.` },
                { t: "Unos 1.500 kilómetros", why: r`$12.5\ \text{km} \times 12 = 150$ km.` },
              ],
              explain: r`$12.5\ \text{km} \times 12 \approx 150$ km. Los pilotos, uno de ellos un experimentado piloto de planeadores, aterrizaron de manera segura en una base aérea en desuso en Gimli, Manitoba, utilizando una técnica llamada deslizamiento hacia adelante para perder lo último de su exceso de altura. Todos sobrevivieron.`,
            },
          ],
          recap: [
            r`Distancia de planeo = altura × $L/D$.`,
            "Los planeadores alcanzan entre 40 y 60 : 1. Los aviones de pasajeros logran entre 15 y 20 : 1.",
            "Los planeadores permanecen despiertos durante horas ascendiendo en térmicas.",
          ],
        },
      ],
    },
    {
      title: "Despegar y flotar",
      summary: "Flaps, pistas y rotores.",
      lessons: [
        {
          id: 'flaps',
          title: "Flaps y pistas",
          summary: "Volando lo suficientemente lento como para aterrizar",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "Lo más lento que puede volar un ala",
              body: r`La sustentación de un ala es $L = \tfrac12 \rho v^2 S C_L$. Para levantarse del suelo (o permanecer arriba mientras aterriza), la sustentación debe ser al menos igual al peso $W$, por lo que la velocidad más lenta posible es
$$v = \sqrt{\frac{2W}{\rho S C_L}}$$
Los aviones vuelan de manera eficiente con un pequeño $C_L$, pero para el despegue y el aterrizaje extienden **flaps** y **slats**, cambiando la forma del ala para elevar el $C_L$ y volar con seguridad más lento.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Colocar las solapas",
              prompt: r`Un avión de pasajeros que pesa 686.000 N tiene 122,6 m² de ala. Elige el coeficiente de elevación (establecido por los flaps) que le permita despegar a **75 m/s** o menos, utilizando el menor flap posible.`,
              widget: {
                kind: 'graph', xmin: 0.5, xmax: 2.6, ymin: 40, ymax: 140, grid: 0.25, gridY: 10, height: 260, axes: { xlabel: "coeficiente de elevación", ylabel: "velocidad de despegue (m/s)", xAt: 0.5, yAt: 40 },
                params: { c: { min: 0.6, max: 2.5, step: 0.01, value: 1, slider: false } },
                curves: [{ f: (x) => liftoff(x), color: 'violet', width: 3 }, { f: () => 75, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.c, y: (p) => liftoff(p.c), drag: { x: 'c' }, color: 'teal' }],
                readout: (p) => r`$C_L = ${p.c.toFixed(2)}$: despegue a $${liftoff(p.c).toFixed(1)}$ m/s ($${(liftoff(p.c) * 3.6).toFixed(0)}$ km/h)`,
                goal: (p) => liftoff(p.c) <= 75 && liftoff(p.c - 0.01) > 75,
                hint: r`Resuelve $C_L = \frac{2W}{\rho S v^2}$.`,
                solution: { c: 1.63 },
              },
              explain: r`$C_L = \frac{2 \times 686{,}000}{1.225 \times 122.6 \times 75^2} \approx 1.63$. Sin flaps (aproximadamente 0,5) necesitaría unos 135 m/s, demasiado rápido para cualquier pista.`,
            },
            {
              type: 'numeric',
              title: "Velocidad y longitud de la pista.",
              prompt: r`La distancia necesaria para detener un avión crece con su energía cinética, es decir, con la velocidad al cuadrado. Si la velocidad de aterrizaje aumenta de 70 m/s a 84 m/s (20% más rápido), ¿cuántas veces mayor es la distancia de frenado? (2 decimales.)`,
              unit: '×',
              answer: 1.44,
              tol: 0.005,
              wrong: [{ v: 1.2, why: "La distancia crece con la velocidad al cuadrado." }],
              explain: r`$1.2^2 = 1.44$: 44% más de pista por sólo un 20% más de velocidad. Por eso los flaps son tan importantes y por eso aterrizar sin ellos (después de un fallo) necesita una pista muy larga.`,
            },
            {
              type: 'mcq',
              title: "Hacia el viento",
              prompt: r`Los aviones despegan y aterrizan contra el viento siempre que sea posible. ¿Por qué?`,
              choices: [
                { t: "La sustentación depende de la velocidad del aire, no de la velocidad del suelo; un viento en contra proporciona la velocidad aérea necesaria a una velocidad de avance más baja", ok: true },
                { t: "El viento empuja el avión hacia arriba.", why: "Un viento en contra no empuja hacia arriba; aumenta la velocidad del aire sobre las alas." },
                { t: "es solo tradicion", why: "Tiene una razón física clara: carreras de despegue y aterrizaje más cortas." },
              ],
              explain: r`Con un viento en contra de 20 m/s, un avión que necesita una velocidad de 75 m/s despega a sólo 55 m/s sobre el suelo: un recorrido mucho más corto. Los portaaviones navegan con el viento durante los lanzamientos por la misma razón.`,
            },
            {
              type: 'numeric',
              title: "Flaps y velocidad de pérdida",
              prompt: r`La velocidad de pérdida es proporcional a $\frac{1}{\sqrt{C_{L,\max}}}$. Si los flaps duplican el coeficiente máximo de sustentación, ¿en qué factor cambia la velocidad de pérdida? (3 decimales).`,
              answer: 1 / Math.sqrt(2),
              tol: 0.001,
              explain: r`$\frac{1}{\sqrt2} \approx 0.707$: aproximadamente un 30% más lento, lo que acorta las carreras de despegue y aterrizaje (proporcional a la velocidad al cuadrado) a la mitad.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Caliente y alto",
              prompt: r`En un aeropuerto de gran altitud, en un día caluroso, la densidad del aire es de 0,9 kg/m³ en lugar de 1,225. ¿En qué factor aumenta la velocidad de despegue? (2 decimales.)`,
              unit: '×',
              answer: Math.sqrt(1.225 / 0.9),
              tol: 0.005,
              wrong: [{ v: 1.225 / 0.9, tol: 0.01, why: r`La velocidad es como $1/\sqrt{\rho}$: saca la raíz cuadrada.` }],
              explain: r`$\sqrt{\frac{1.225}{0.9}} \approx 1.17$: 17% más rápido, lo que con la regla $v^2$ significa aproximadamente un 36% más de pista. Los aeropuertos "calientes y elevados", como el de La Paz (4.000 m), tienen pistas de aterrizaje muy largas y los aviones suelen transportar menos peso.`,
            },
          ],
          recap: [
            r`Velocidad mínima de vuelo $v = \sqrt{2W/(\rho S C_L)}$.`,
            "Los flaps aumentan el coeficiente de sustentación para despegues y aterrizajes lentos.",
            "La distancia de frenado crece a medida que la velocidad se eleva al cuadrado; Los vientos en contra y el aire denso ayudan.",
          ],
        },
        {
          id: 'hover',
          title: "Flotando",
          summary: "Por qué los helicópteros tienen rotores grandes",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Empujando aire hacia abajo",
              body: r`Un helicóptero o dron en vuelo estacionario se mantiene en el aire lanzando aire hacia abajo: su empuje es igual al impulso dado al aire cada segundo. La teoría del momento muestra que la potencia ideal necesaria para flotar con el empuje $T$ y el área del disco del rotor $A$ es
$$P = \sqrt{\frac{T^3}{2\rho A}}$$
Mover mucho aire lentamente (rotor grande) es mucho más económico que mover un poco de aire rápido (rotor pequeño).`,
            },
            {
              type: 'numeric',
              title: "Duplicar el rotor",
              prompt: r`Si el diámetro de un rotor se duplica (mismo empuje), el área de su disco se cuadriplica. ¿En qué factor cambia la potencia de vuelo estacionario ideal?`,
              unit: '×',
              answer: 0.5,
              wrong: [{ v: 0.25, why: r`$P \propto \frac{1}{\sqrt{A}}$: cuatro veces el área, la mitad de potencia.` }, { v: 2, why: "Los rotores más grandes necesitan menos potencia, no más." }],
              explain: r`$P \propto A^{-1/2}$, entonces $4\times$ el área da la mitad de potencia. Por eso los helicópteros tienen rotores enormes y lentos y por eso los colibríes, con alas diminutas, queman energía tan rápido.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Diseñar un dron",
              prompt: r`Un dron de 2 kg (empuje de 19,6 N) tiene un rotor y un motor que puede suministrar **100 W** de potencia ideal. Encuentra el diámetro del rotor **más pequeño** (hasta 1 cm) que le permita flotar.`,
              widget: {
                kind: 'graph', xmin: 0.1, xmax: 1.5, ymin: 0, ymax: 400, grid: 0.1, gridY: 50, height: 260, padL: 48, axes: { xlabel: "diámetro del rotor (m)", ylabel: "potencia de vuelo estacionario (W)", xAt: 0.1 },
                params: { d: { min: 0.15, max: 1.5, step: 0.01, value: 0.3, slider: false } },
                curves: [{ f: (x) => (x > 0.12 ? hoverPower(x) : NaN), color: 'violet', width: 3 }, { f: () => 100, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.d, y: (p) => Math.min(400, hoverPower(p.d)), drag: { x: 'd' }, color: 'teal' }],
                readout: (p) => r`rotor $${p.d.toFixed(2)}$ m: potencia estacionaria $${hoverPower(p.d).toFixed(0)}$ W`,
                goal: (p) => hoverPower(p.d) <= 100 && hoverPower(p.d - 0.01) > 100,
                hint: r`Resuelva $A = \frac{T^3}{2\rho P^2}$, luego $d = 2\sqrt{A/\pi}$.`,
                solution: { d: 0.64 },
              },
              explain: r`$A = \frac{19.6^3}{2 \times 1.2 \times 100^2} \approx 0.31$ m², entonces $d \approx 0.63$ m. Los drones reales dividen esta área entre cuatro rotores, y los rotores reales necesitan aproximadamente un 50% más de potencia que este ideal.`,
            },
            {
              type: 'mcq',
              title: "Flotando en altitud",
              prompt: r`Los helicópteros luchan por flotar en lo alto de las montañas. ¿Qué dice la fórmula?`,
              choices: [
                { t: "El aire más fino (ρ más pequeño) aumenta la potencia necesaria para flotar", ok: true },
                { t: "La gravedad es mucho más débil en las alturas, por lo que es más fácil.", why: "La gravedad apenas cambia en unos pocos kilómetros; La densidad del aire cambia mucho." },
                { t: "La altitud no hace ninguna diferencia", why: r`$P \propto 1/\sqrt{\rho}$: el aire enrarecido significa más potencia.` },
              ],
              explain: r`A 8.800 m, la densidad del aire es aproximadamente un tercio del nivel del mar, por lo que flotar necesita alrededor de $\sqrt3 \approx 1.7$ veces más potencia, con motores que también pierden potencia en el aire. Un helicóptero aterrizó por primera vez en la cima del Everest en 2005, una hazaña notable.`,
            },
            {
              type: 'numeric',
              title: "Un dron más pesado",
              prompt: r`La potencia de vuelo estacionario ideal crece como $T^{3/2}$ para los mismos rotores. Si el peso de un dron (y por tanto su empuje) se duplica, ¿en qué factor aumenta su potencia de vuelo estacionario? (2 decimales.)`,
              answer: Math.pow(2, 1.5),
              tol: 0.01,
              explain: r`$2^{1.5} \approx 2.83$. Transportar una carga útil es costoso, razón por la cual los drones de reparto tienen alcances cortos y por qué los rotores más grandes (más área) ayudan.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Helicóptero marte",
              prompt: r`El helicóptero Ingenuity de la NASA voló en Marte, donde la densidad del aire es de aproximadamente 0,017 kg/m³, aproximadamente 1/70 de la de la Tierra. Con el mismo empuje y tamaño de rotor, ¿cuántas veces más potencia se necesitaría para flotar que en la Tierra? (Ignore la gravedad más débil de Marte; el número entero más cercano).`,
              unit: '×',
              answer: Math.round(Math.sqrt(70)),
              tol: 0.6,
              wrong: [{ v: 70, why: "La potencia es 1/√ρ, no 1/ρ." }],
              explain: r`$\sqrt{70} \approx 8$ veces. La menor gravedad de Marte (38%) reduce el empuje necesario, lo que ayuda mucho ($P \propto T^{3/2}$), pero Ingenuity aún necesitaba rotores muy grandes y de giro rápido (1,2 m de ancho, aproximadamente 2500 rpm) para su cuerpo de 1,8 kg. Realizó 72 vuelos de 2021 a 2024.`,
            },
          ],
          recap: [
            r`Potencia de vuelo ideal $P = \sqrt{T^3/(2\rho A)}$.`,
            "Rotores más grandes y aire más denso abaratan el vuelo estacionario.",
            "El aire enrarecido en las montañas o en Marte exige mucha más energía.",
          ],
        },
        {
          id: 'propulsion',
          title: "¿Por qué los motores a reacción son tan grandes?",
          summary: "Eficiencia propulsora",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Empuja mucho aire suavemente",
              body: r`Un motor a reacción genera empuje lanzando aire hacia atrás. El empuje es la masa de aire por segundo multiplicada por la velocidad a la que se acelera: $F = \dot m\,(v_j - v)$, donde $v$ es la velocidad del avión y $v_j$ la velocidad de escape.

El mismo empuje puede provenir de una masa pequeña lanzada muy rápido o de una masa grande lanzada suavemente. La diferencia es la eficiencia: cualquier velocidad que quede en el escape es energía cinética desperdiciada. La **eficiencia propulsora** es
$$\eta = \frac{2}{1 + v_j/v}.$$`,
            },
            {
              type: 'numeric',
              title: "Un chorro rápido y delgado",
              prompt: r`Uno de los primeros motores a reacción volaba a 250 m/s con una velocidad de escape de 750 m/s. ¿Cuál fue su eficiencia propulsora? (Porcentaje).`,
              unit: '%',
              answer: 50,
              tol: 0.5,
              explain: r`$\eta = \frac{2}{1 + 3} = 0.5$: la mitad de la energía entregada al aire se desperdició en el rápido chorro de escape.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Diseñar el ventilador",
              prompt: r`Los **turbofans** modernos utilizan un ventilador enorme para empujar una gran masa de aire sólo un poco más rápido. Encuentra la relación entre la velocidad de escape y la velocidad de vuelo que da una eficiencia propulsora de **80%**.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 5, ymin: 0, ymax: 1, grid: false, height: 260, axes: { xlabel: "velocidad de escape ÷ velocidad de vuelo", ylabel: "eficiencia propulsora", xticks: 0.5, yticks: 0.2, xAt: 1, yAt: 0 },
                params: { k: { min: 1.05, max: 5, step: 0.01, value: 3, label: "relación de velocidad", color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => 2 / (1 + x), color: 'violet', width: 3 }, { f: () => 0.8, color: 'teal', dash: true }],
                points: [{ x: (p) => p.k, y: (p) => 2 / (1 + p.k), color: 'coral' }],
                readout: (p) => `eficiencia **${(200 / (1 + p.k)).toFixed(1)}%** · para el mismo empuje el motor debe mover ${(2 / (p.k - 1)).toFixed(1)}× el aire de un motor de relación 3`,
                goal: (p) => Math.abs(2 / (1 + p.k) - 0.8) < 0.003,
                hint: r`Resuelve $\frac{2}{1 + k} = 0.8$.`,
                solution: { k: 1.5 },
              },
              explain: r`$1 + k = 2.5$, por lo que el escape debe ser solo **1,5 veces** la velocidad de vuelo. Para obtener el mismo empuje con un empujón tan suave, el motor debe mover cuatro veces más aire que el motor de relación 3 (empuje $\propto \dot m(k - 1)$). Por eso los motores de los aviones tienen ventiladores de más de 3 m de diámetro.`,
            },
            {
              type: 'mcq',
              title: "El limite",
              prompt: r`La eficiencia se acerca al 100% a medida que la velocidad de escape se acerca a la velocidad de vuelo. ¿Por qué un motor no puede alcanzar eso?`,
              choices: [
                { t: "El empuje por kilogramo de aire llega a cero, por lo que necesitarías una masa de aire infinita", ok: true },
                { t: "El aire se incendiaría", why: "Es una cuestión de impulso: ninguna diferencia de velocidad significa que no hay empuje." },
                { t: "Puede, y las hélices lo hacen.", why: "Las hélices se acercan (mueven lentamente enormes masas de aire), pero nunca hasta el final." },
              ],
              explain: r`Empuje $= \dot m(v_j - v)$: sin diferencia de velocidad no hay empuje. Los ingenieros intercambian eficiencia con tamaño y peso: las hélices ganan a baja velocidad, los turbofan a velocidades de avión de pasajeros y los jets rápidos y estrechos en los cazas supersónicos.`,
            },
            {
              type: 'numeric',
              title: "Energía desperdiciada",
              prompt: r`Con una eficiencia de propulsión del 80%, ¿qué porcentaje de la energía entregada al aire queda como energía cinética en la estela?`,
              unit: '%',
              answer: 20,
              tol: 0.5,
              explain: r`$100 - 80 = 20\%$ permanece en el aire en movimiento detrás del avión. El resto hace un trabajo útil empujando el avión.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Mismo empuje, más aire",
              prompt: r`El motor A acelera el aire 500 m/s; El motor B acelera el aire sólo 100 m/s. Para el mismo empuje, ¿cuántas veces más aire por segundo debe mover el motor B?`,
              answer: 5,
              explain: r`Empuje $= \dot m \times \Delta v$, por lo que $\dot m$ debe ser $\frac{500}{100} = 5$ veces más grande. Pero la energía desperdiciada por segundo es $\frac12\dot m\,\Delta v^2$, que es 5 veces **menor** para el motor B: mover más aire suavemente es la opción eficiente.`,
            },
          ],
          recap: [
            "Empuje = flujo másico × aumento de velocidad.",
            r`Eficiencia propulsora $\eta = 2/(1 + v_j/v)$: mejor cuando el escape es sólo un poco más rápido que el avión.`,
            "Los grandes ventiladores mueven mucho aire suavemente, razón por la cual los motores a reacción modernos son enormes.",
          ],
        },
      ],
    },
  ],
};
