import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);
const HC = 1240; // eV·nm

// particle in a box of width L: energy levels in eV for an electron, L in nm
const boxE = (n, L) => (0.376 * n * n) / (L * L);
// hydrogen-like atom energy in eV for an electron confined to radius r (nm): kinetic ħ²/2mr² minus Coulomb attraction
const atomE = (r, m = 1) => 0.0381 / (m * r * r) - 1.44 / r;

// an equal mix of the two lowest box states: |ψ|² = sin²(πx) + sin²(2πx) + 2 sin(πx) sin(2πx) cos φ, where φ = (E₂ − E₁)t/ħ
const sloshP = (x, ph) => { const a = Math.sin(Math.PI * x), b = Math.sin(2 * Math.PI * x); return a * a + b * b + 2 * a * b * Math.cos(ph); };
const sloshLeft = (ph) => { let s = 0; for (let i = 0; i < 200; i++) s += sloshP((i + 0.5) / 400, ph) / 400; return s; };

// 41 waves with wavenumbers 10 ± 3 (steps of 0.15), weighted by a bell curve of width σ
const PACKET_K = Array.from({ length: 41 }, (_, j) => 10 + 0.15 * (j - 20));
const packetSigma = (t) => 0.12 * Math.exp(Math.log(20) * (1 - Math.cos((Math.PI * t) / 7)) / 2); // 0.12 up to 2.4 and back, every 14 s
const packetW = (sg) => PACKET_K.map((k) => Math.exp(-((k - 10) ** 2) / (2 * sg * sg)));

export default {
  id: 'quantum',
  subject: 'physics',
  title: "Física cuántica",
  level: "Avanzado",
  cover: 'quantum',
  tagline: "Fotones, niveles de energía, ondas de materia, túneles y por qué los átomos son estables.",
  description: r`A la escala de los átomos, la naturaleza se rige por reglas extrañas. La luz llega en grumos, los átomos brillan sólo en ciertos colores, los electrones interfieren como ondas y las partículas pueden atravesar las paredes. Descubra los experimentos que obligaron a los físicos a repensar la realidad.`,
  prereq: "Luz y óptica, y Energía",
  chapters: [
    {
      title: "La luz viene en grumos",
      summary: "Fotones y niveles de energía atómica.",
      lessons: [
        {
          id: 'photons',
          title: "Fotones",
          summary: "El efecto fotoeléctrico",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Energía de fotones",
              body: r`En 1905, Einstein propuso que la luz viene en pequeños paquetes de energía llamados **fotones** y que un electrón absorbe un fotón a la vez. Un fotón de frecuencia $f$ transporta energía.
$$E = hf = \frac{hc}{\lambda}$$
donde $h = 6.63 \times 10^{-34}$ J·s es **constante de Planck**. Las energías de los fotones son pequeñas, por eso los físicos usan el **electronvoltio**: $1 \text{ eV} = 1.6 \times 10^{-19}$ J. Un atajo útil: $E\,[\text{eV}] \approx \dfrac{1240}{\lambda\,[\text{nm}]}$.`,
              widget: {
                kind: 'graph', xmin: 380, xmax: 720, ymin: 1.5, ymax: 3.4, grid: 50, gridY: 0.5, height: 260, axes: { xlabel: "longitud de onda (nm)", ylabel: "mi (eV)" },
                params: { L: { min: 400, max: 700, step: 10, value: 550, label: r`$\lambda$`, color: 'teal', format: (v) => `${v} nm` } },
                curves: [{ f: (x) => HC / x, color: 'ink', width: 2.5 }],
                extra: ({ plot, s }) => {
                  const els = [];
                  for (let w = 400; w < 700; w += 10) {
                    const hue = 270 - ((w - 400) / 300) * 270;
                    els.push(s('rect', { x: plot.X(w), y: plot.bottom - 10, width: plot.X(w + 10) - plot.X(w) + 0.5, height: 10, fill: `hsl(${hue} 85% 55%)` }));
                  }
                  return els;
                },
                points: [{ x: (p) => p.L, y: (p) => HC / p.L, color: 'teal' }],
                readout: (p) => r`$\lambda = ${p.L}$ nm: $\;E = \frac{1240}{${p.L}} = ${f2(HC / p.L)}$ eV`,
              },
            },
            {
              type: 'mcq',
              title: "Eliminando electrones",
              body: r`La luz brillante sobre ciertos metales puede arrancarles electrones. Los físicos de principios del siglo XX encontraron algo desconcertante: la luz tenue **azul** expulsa electrones, pero incluso la luz cegadoramente brillante **roja** no expulsa ninguno en absoluto.`,
              prompt: "¿Qué idea explica esto?",
              choices: [
                { t: "La luz viene en paquetes cuya energía depende del color, y un paquete libera un electrón.", ok: true },
                { t: "La luz roja es demasiado débil para empujar electrones", why: "La luz roja muy brillante transporta mucha energía total, pero aun así no expulsa electrones. La energía debe venir en paquetes." },
                { t: "La luz azul calienta más el metal.", why: "La calefacción funcionaría con cualquier color, siempre que haya suficiente brillo. No es así." },
              ],
              hint: "Cada electrón absorbe un fotón a la vez. La luz azul tiene una frecuencia más alta que la luz roja. ¿Los fotones de qué color transportan más energía cada uno?",
              explain: r`Ésta es la idea del fotón de Einstein. La energía de cada fotón depende de su frecuencia (su color), y un electrón absorbe un fotón a la vez. Un fotón azul transporta suficiente energía para liberar un electrón; uno rojo no lo hace, y hacer que la luz sea más brillante solo envía más fotones rojos, ninguno de los cuales es suficiente por sí solo.`,
            },
            {
              type: 'numeric',
              title: "Fotón violeta",
              prompt: "¿Cuál es la energía de un fotón de 400 nm (violeta), en eV?",
              hint: r`Utiliza el acceso directo de la primera diapositiva: $E\,[\text{eV}] \approx \frac{1240}{\lambda\,[\text{nm}]}$.`,
              unit: 'eV',
              answer: 3.1,
              tol: 0.02,
              wrong: [{ v: 0.32, tol: 0.01, why: r`$E = 1240/\lambda$: divide 1240 entre 400.` }],
              explain: r`$E = \frac{1240}{400} = 3.1$ eV. La luz roja (700 nm) transporta sólo unos 1,8 eV por fotón.`,
            },
            {
              type: 'mcq',
              title: "Sodio",
              body: r`Liberar un electrón del sodio requiere al menos 2,3 eV: su **función de trabajo**.`,
              prompt: "¿Qué luz expulsa electrones del sodio?",
              choices: [
                { t: "Luz azul de 450 nm (2,8 eV por fotón)", ok: true },
                { t: "Luz roja de 650 nm (1,9 eV por fotón), muy brillante", why: "Cada fotón rojo tiene muy poca energía (1,9 < 2,3 eV). Hacerlo más brillante agrega fotones, pero ningún fotón se vuelve más fuerte." },
                { t: "Cualquier luz, si es lo suficientemente brillante.", why: "Eso es lo que predijo la física clásica y los experimentos demostraron que estaba equivocado." },
              ],
              explain: r`Sólo los fotones con al menos 2,3 eV pueden liberar un electrón. La luz azul a 2,8 eV funciona y la energía sobrante se convierte en la energía cinética del electrón: $2.8 - 2.3 = 0.5$ eV. Einstein ganó el Premio Nobel en 1921 por esta explicación.`,
            },
            {
              type: 'numeric',
              title: "Umbral de sodio",
              prompt: r`La función de trabajo del sodio es de 2,3 eV. ¿Cuál es la longitud de onda de luz **más larga** que aún puede liberar un electrón? ($\lambda\,[\text{nm}] \approx 1240/E\,[\text{eV}]$; nm. más cercano)`,
              unit: 'nm',
              answer: 1240 / 2.3,
              tol: 3,
              wrong: [{ v: 2852, tol: 5, why: r`Divide 1240 por la energía, no multipliques.` }],
              explain: r`$\frac{1240}{2.3} \approx 539$ nm, en verde. Cualquier longitud de onda más larga (amarilla, naranja, roja) transporta muy poca energía por fotón, por brillante que sea. Las longitudes de onda más cortas liberan electrones y la energía sobrante se convierte en energía cinética. Ese umbral, que las ondas clásicas no pueden explicar, le valió a Einstein su Premio Nobel.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contando fotones",
              prompt: r`Un puntero láser de 1 mW emite luz roja a 650 nm (aproximadamente $3.06 \times 10^{-19}$ J por fotón). ¿Cuántos fotones emite aproximadamente por segundo? Da la respuesta en unidades de $10^{15}$.`,
              hint: r`1 mW es $10^{-3}$ J cada segundo. Dividir por la energía de un fotón, $3.06 \times 10^{-19}$ J.`,
              unit: r`$\times 10^{15}$ /s`,
              answer: 1e-3 / 3.06e-19 / 1e15,
              tol: 0.1,
              wrong: [{ v: 3.27e18 / 1e15, tol: 10, why: "Utiliza 1 mW = 0,001 W, que es 0,001 J por segundo." }],
              explain: r`$\frac{0.001 \text{ J/s}}{3.06 \times 10^{-19} \text{ J}} \approx 3.3 \times 10^{15}$ fotones por segundo. Eso son miles de billones por segundo, razón por la cual la luz suele parecer suave y continua.`,
            },
          ],
          recap: [
            r`La luz viene en fotones con $E = hf = hc/\lambda$. Utilice $E[\text{eV}] \approx 1240/\lambda[\text{nm}]$.`,
            "El brillo establece el número de fotones. El color marca la energía de cada uno.",
            "El efecto fotoeléctrico necesita fotones por encima de un umbral de energía.",
          ],
        },
        {
          id: 'energy-levels',
          title: "Átomos y luz",
          summary: "Niveles de energía y espectros.",
          icon: 'atom',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Letreros de neón",
              prompt: "Pase el brillo de un letrero de neón a través de un prisma y verá algunas líneas nítidas y brillantes, no un arco iris completo. ¿Qué te dice eso?",
              choices: [
                { t: "Los átomos de neón sólo pueden emitir ciertas energías específicas (colores)", ok: true },
                { t: "El prisma esta roto", why: "El mismo prisma difunde la luz del sol en un suave arco iris. La propia luz de neón contiene sólo determinados colores." },
                { t: "La luz es demasiado tenue", why: "No se trata de brillo: las líneas aparecen en longitudes de onda específicas, sea cual sea el brillo." },
              ],
              explain: r`Cada elemento emite su propio patrón de líneas nítidas, como un código de barras. Así sabemos de qué están hechas las estrellas distantes. Las líneas revelan que los electrones en los átomos sólo pueden tener ciertos **niveles de energía**.`,
            },
            {
              type: 'explain',
              title: "Niveles de energía",
              body: r`Un electrón en un átomo sólo puede ocupar ciertos niveles de energía. Para hidrógeno:
$$E_n = -\frac{13.6 \text{ eV}}{n^2}, \qquad n = 1, 2, 3, \ldots$$
Cuando un electrón cae de un nivel superior a uno inferior, emite un fotón que transporta exactamente la diferencia de energía. Sólo esas energías específicas y, por tanto, colores específicos, pueden salir.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -14.5, ymax: 1, grid: false, axes: false, height: 340,
                params: { u: { min: 3, max: 6, step: 1, value: 3, label: "de norte =", color: 'coral', format: (v) => `${v}` } },
                extra: ({ plot, p, s, arrow }) => {
                  const els = [];
                  // the upper levels crowd together, so their labels are spread out with short leader lines
                  let ly = -Infinity;
                  for (let n = 6; n >= 1; n--) {
                    const E = -13.6 / (n * n), y = plot.Y(E), row = Math.max(y, ly + 13);
                    ly = row;
                    els.push(s('line', { x1: plot.X(1), x2: plot.X(9), y1: y, y2: y, stroke: 'var(--ink-2)', 'stroke-width': n === 2 || n === p.u ? 3 : 1.5 }));
                    els.push(s('path', { d: `M${plot.X(1)} ${y} L${plot.X(1) - 10} ${row} M${plot.X(9)} ${y} L${plot.X(9) + 10} ${row}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1 }));
                    els.push(s('text', { x: plot.X(1) - 13, y: row + 4, 'text-anchor': 'end', class: 'tick', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', text: `n=${n}` }));
                    els.push(s('text', { x: plot.X(9) + 13, y: row + 4, class: 'tick', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', text: `${f2(E)} eV` }));
                  }
                  els.push(arrow(plot.X(5), plot.Y(-13.6 / (p.u * p.u)), plot.X(5), plot.Y(-13.6 / 4), { color: 'var(--coral)', width: 4, head: 12 }));
                  return els;
                },
                readout: (p) => {
                  const dE = 13.6 * (1 / 4 - 1 / (p.u * p.u));
                  return r`$n = ${p.u} \to 2$: fotón de $${f2(dE)}$ eV, $\;\lambda = ${Math.round(HC / dE)}$ nm`;
                },
              },
              after: r`Las gotas a $n = 2$ producen luz visible: 656 nm (rojo), 486 nm (azul-verde), 434 nm y 410 nm (violeta). Esta **serie Balmer** es la huella digital visible del hidrógeno.`,
            },
            {
              type: 'numeric',
              title: "La línea roja del hidrógeno",
              prompt: r`Un electrón cae de $n = 3$ a $n = 2$ en hidrógeno. ¿Qué energía transporta el fotón?`,
              hint: r`$E_3 = -\frac{13.6}{9}$ y $E_2 = -\frac{13.6}{4}$ eV. El fotón lleva la diferencia: $13.6\left(\frac14 - \frac19\right)$.`,
              unit: 'eV',
              answer: 13.6 * (1 / 4 - 1 / 9),
              tol: 0.02,
              wrong: [{ v: 1.51, tol: 0.02, why: r`Eso es solo $|E_3|$. El fotón lleva la diferencia $E_3 - E_2$.` }, { v: 3.4, tol: 0.02, why: r`Ese es $|E_2|$. Resta los dos niveles.` }],
              explain: r`$E_3 - E_2 = -\frac{13.6}{9} + \frac{13.6}{4} = -1.51 + 3.40 = 1.89$ eV. Eso le da a $\lambda = 1240/1.89 \approx 656$ nm, un rojo intenso.`,
            },
            {
              type: 'numeric',
              title: "Contando lineas",
              prompt: r`Un electrón comienza en el nivel $n = 4$ y puede descender a cualquier nivel inferior, en un salto o en varios. ¿Cuántas energías fotónicas diferentes (líneas espectrales) son posibles?`,
              hint: r`Cada línea espectral es un salto entre dos niveles diferentes. Cuenta las parejas que puedes formar a partir de los 4 niveles.`,
              unit: "lineas",
              answer: 6,
              wrong: [{ v: 3, why: "También puede saltar en etapas: 4→3, 3→2 y así sucesivamente. Cuenta cada par de niveles." }, { v: 4, why: "Cada par de los 4 niveles da una línea: cuenta los pares." }],
              explain: r`Cada par de niveles da una línea: 4→3, 4→2, 4→1, 3→2, 3→1, 2→1, eso es $\binom42 = 6$. Los átomos con más niveles producen ricos códigos de barras de líneas, y la posición de cada línea está fijada por los niveles de energía del átomo.`,
            },
            {
              type: 'mcq',
              title: "Líneas oscuras a la luz del sol.",
              prompt: r`Distribuya la luz del sol con suficiente precisión y verá cientos de líneas delgadas **oscuras** a lo largo del arco iris (líneas de Fraunhofer). ¿Qué los causa?`,
              choices: [
                { t: "El gas más frío en las capas exteriores del Sol absorbe exactamente las energías fotónicas que sus átomos pueden generar", ok: true },
                { t: "Huecos en la superficie del Sol", why: "La brillante superficie del Sol emite un espectro continuo. Las líneas provienen de la absorción a la salida." },
                { t: "El prisma absorbe esos colores.", why: "La luz de la lámpara a través del mismo prisma no muestra tales líneas. Están en la misma luz del sol." },
              ],
              explain: r`Los átomos absorben las mismas energías que emiten. La luz de la superficie caliente pasa a través de gas más frío, que elimina fotones en sus propias líneas espectrales, dejando espacios oscuros. En 1868, una línea desconocida en la luz solar reveló un nuevo elemento, llamado **helio** en honor al sol en griego, décadas antes de que fuera encontrado en la Tierra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ionizarlo",
              prompt: "¿Cuánta energía se necesita para eliminar completamente el electrón de un átomo de hidrógeno en su nivel más bajo (n = 1)?",
              unit: 'eV',
              answer: 13.6,
              wrong: [{ v: 10.2, tol: 0.05, why: "Eso solo eleva el electrón a n = 2. Eliminarlo por completo significa llegar hasta E = 0." }],
              explain: r`Gratis significa $E = 0$ (como $n \to \infty$). De $E_1 = -13.6$ eV, se necesitan 13,6 eV: la **energía de ionización** del hidrógeno. Se trata de un fotón de unos 91 nm, en el ultravioleta.`,
            },
          ],
          recap: [
            r`Los electrones de los átomos tienen niveles de energía discretos. Para hidrógeno, $E_n = -13.6/n^2$ eV.`,
            "Los saltos entre niveles emiten o absorben fotones exactamente con la diferencia de energía.",
            "Cada elemento tiene una huella espectral única.",
          ],
        },
      ],
    },
    {
      title: "La materia se comporta como ondas",
      summary: "Dualidad e incertidumbre.",
      lessons: [
        {
          id: 'duality',
          title: "La doble rendija",
          summary: "Partículas que interfieren",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Haz una predicción",
              body: r`Los electrones se disparan uno a la vez hacia una barrera con dos rendijas estrechas. Cada uno aparece como un único punto en una pantalla detrás de él.`,
              prompt: "Después de miles de electrones, ¿qué patrón esperas?",
              choices: [
                { t: "Muchas rayas brillantes y oscuras: un patrón de interferencia", ok: true },
                { t: "Dos bandas, una detrás de cada rendija.", why: "Eso es lo que harían las balas diminutas. Los electrones hacen algo más extraño. Pruébelo a continuación." },
                { t: "Una dispersión aleatoria sin patrón", why: "Los puntos son aleatorios individualmente, pero forman un patrón llamativo." },
              ],
              explain: r`Hagamos el experimento.`,
            },
            {
              type: 'explain',
              kicker: "Experimento",
              title: "Uno a la vez",
              body: r`Dispara electrones uno por uno, luego por cien. Observa dónde aterrizan y el histograma de la derecha. Dispara al menos 500.`,
              widget: { kind: 'doubleslit', needCount: 500 },
              gate: true,
              after: r`Cada electrón aterriza como una sola partícula, en un lugar aleatorio. Pero juntos forman **rayas de interferencia**, como si cada electrón pasara a través de **ambas** rendijas como una onda e interfiriera consigo mismo. Esto se demostró con electrones individuales en 1989.`,
            },
            {
              type: 'explain',
              kicker: "Experimento",
              title: "Mira las rendijas",
              body: r`Ahora agregue detectores que registren por qué rendija pasa cada electrón. Enciéndelos y luego dispara.`,
              widget: { kind: 'doubleslit', detector: true, needCount: 300 },
              gate: true,
              after: r`Observar qué rendija usa cada electrón **destruye** las rayas. Obtienes dos bandas simples. Obtener información sobre "qué camino" elimina la interferencia. Ése es un misterio central de la mecánica cuántica.`,
            },
            {
              type: 'explain',
              title: "Ondas de materia",
              body: r`En 1924, Louis de Broglie propuso que cada partícula tiene una longitud de onda:
$$\lambda = \frac{h}{p} = \frac{h}{mv}$$
Debido a que $h$ es tan pequeño, sólo las partículas lentas y muy ligeras tienen longitudes de onda lo suficientemente grandes como para notarlas.`,
            },
            {
              type: 'numeric',
              title: "Longitud de onda del electrón",
              prompt: r`¿Cuál es la longitud de onda de De Broglie de un electrón ($m = 9.11 \times 10^{-31}$ kg) que se mueve a $10^6$ m/s? Da la respuesta en nanómetros.`,
              hint: r`$\lambda = \frac{h}{mv}$ con $h = 6.63 \times 10^{-34}$ J·s. Eso da metros; 1 nm $= 10^{-9}$ m.`,
              unit: 'nm',
              answer: 6.63e-34 / (9.11e-31 * 1e6) * 1e9,
              tol: 0.01,
              wrong: [{ v: 7.28e-10, tol: 1e-11, why: "Eso está en metros. Convertir a nanómetros (1 nm = 10⁻⁹ m)." }],
              explain: r`$\lambda = \frac{6.63 \times 10^{-34}}{9.11 \times 10^{-31} \times 10^6} \approx 7.3 \times 10^{-10}$ m $= 0.73$ nm, sobre el espaciado de los átomos en un cristal. Por eso los electrones se difractan de los cristales y por eso los microscopios electrónicos pueden ver átomos individuales.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Olas de beisbol",
              prompt: "¿Por qué no vemos una pelota de béisbol difractándose e interfiriendo como un electrón?",
              choices: [
                { t: "Su longitud de onda (alrededor de 10⁻³⁴ m) es inimaginablemente más pequeña que cualquier cosa por la que pasa.", ok: true },
                { t: "Los objetos grandes no están hechos de partículas cuánticas", why: "¡Lo son! Pero su longitud de onda de De Broglie es tan pequeña que los efectos de las ondas son completamente invisibles." },
                { t: "Las pelotas de béisbol se mueven demasiado lentamente.", why: r`Más lento en realidad significa una longitud de onda *más larga*. La verdadera razón es la enorme masa de la pelota de béisbol en comparación con un electrón.` },
              ],
              explain: r`Una pelota de 0,145 kg a 40 m/s tiene $\lambda = \frac{6.63 \times 10^{-34}}{5.8} \approx 10^{-34}$ m, mucho más pequeña que un protón. Los efectos de las ondas cuánticas siempre están ahí, pero a escalas cotidianas son completamente insignificantes.`,
            },
          ],
          recap: [
            "Las partículas aterrizan como puntos pero construyen patrones de interferencia: se comportan como ondas y partículas.",
            "Medir qué camino sigue una partícula destruye la interferencia.",
            r`Longitud de onda de De Broglie $\lambda = h/(mv)$: significativa sólo para masas pequeñas.`,
          ],
        },
        {
          id: 'uncertainty',
          title: "Incertidumbre y túneles",
          summary: "Límites y lagunas",
          icon: 'question',
          steps: [
            { /*anim2:quantum*/
              type: 'explain',
              kicker: "Explora",
              title: "Construyendo un paquete de ondas",
              body: r`Una onda pura con una longitud de onda exacta (un impulso exacto) se extiende para siempre: no está en ningún lugar en particular. Para hacer un **bulto**, agrega ondas de longitudes de onda ligeramente diferentes. Las barras inferiores muestran la cantidad de cada longitud de onda que entra; la parte superior muestra su suma.`,
              widget: {
                kind: 'graph', xmin: -10, xmax: 10, ymin: -3.4, ymax: 1.25, grid: false, axes: false, height: 340, maxWidth: 620,
                animate: { param: 't', speed: 1, max: 14, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const sg = packetSigma(p.t), w = packetW(sg), tot = w.reduce((a, b) => a + b, 0), pts = [], env = [], els = [];
                  for (let i = 0; i <= 500; i++) {
                    const x = -10 + (20 * i) / 500;
                    let y = 0;
                    PACKET_K.forEach((k, j) => { y += w[j] * Math.cos(k * x); });
                    pts.push(`${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y / tot).toFixed(1)}`);
                  }
                  els.push(s('line', { x1: plot.X(-10), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1 }));
                  els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2 }));
                  // the mixture of wavenumbers, drawn along the bottom (k from 7 to 13 across the width)
                  const base = -3.1, top = -1.7;
                  els.push(s('line', { x1: plot.X(-9.5), x2: plot.X(9.5), y1: plot.Y(base), y2: plot.Y(base), stroke: 'var(--axis)', 'stroke-width': 1 }));
                  PACKET_K.forEach((k, j) => { const x = -9.5 + (19 * j) / 40, h = base + (top - base) * w[j]; els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(base), y2: plot.Y(h), stroke: 'var(--coral)', 'stroke-width': 3 })); });
                  els.push(s('text', { x: plot.X(0), y: plot.Y(base) + 16, 'text-anchor': 'middle', class: 'tick', text: "longitudes de onda mezcladas (impulso)" }));
                  return els;
                },
                readout: (p) => { const sg = packetSigma(p.t); return `dispersión de longitudes de onda (momento) ${fix(sg, 2)} · ancho del bulto alrededor de ${fix(1 / sg, 1)}`; },
              },
              after: r`Una estrecha distribución de longitudes de onda produce una onda larga y extendida; una extensión amplia da un bulto corto y afilado. Las ondas coinciden sólo cerca del centro y se cancelan en el resto, y cuanto más diferentes son, antes se desfasan. El ancho en posición multiplicado por el ancho en impulso permanece aproximadamente igual: no se pueden hacer ambos pequeños. Ése es el principio de Heisenberg, como un hecho sobre las ondas.`,
            },
            {
              type: 'mcq',
              title: "Fijando una ola",
              prompt: "Una onda que se comprime en un pulso muy corto (para que sepas dónde está)...",
              choices: [
                { t: "debe estar compuesto de una amplia mezcla de longitudes de onda, por lo que su impulso es incierto", ok: true },
                { t: "tiene una longitud de onda única y exacta", why: "Una única longitud de onda pura dura eternamente. Un pulso corto necesita la suma de muchas longitudes de onda." },
                { t: "deja de ser una ola", why: "Sigue siendo una onda, sólo una combinación de muchas longitudes de onda." },
              ],
              explain: r`Una onda pura de una sola longitud de onda se extiende eternamente, por lo que su posición es completamente incierta. Para crear un pulso corto y localizado, se deben agregar muchas longitudes de onda, lo que hace que el impulso ($p = h/\lambda$) sea incierto. La posición y el impulso se compensan.`,
            },
            {
              type: 'explain',
              title: "El principio de incertidumbre de Heisenberg",
              body: r`En 1927, Werner Heisenberg demostró que las incertidumbres en posición y momento obedecen
$$\Delta x \, \Delta p \ge \frac{\hbar}{2}, \qquad \hbar = \frac{h}{2\pi}$$
Esto no es un defecto de nuestros instrumentos. Está integrado en la naturaleza, porque las partículas son ondas. Cuanto más precisamente se determina dónde está algo, con menos precisión se puede definir su impulso.

También es la razón por la que los átomos no colapsan: apretar un electrón dentro del núcleo le daría un enorme impulso y, por tanto, una enorme energía.`,
            },
            {
              type: 'mcq',
              title: "Hendidura estrecha",
              prompt: "La luz pasa a través de una rendija. ¿Qué sucede al estrechar la hendidura?",
              choices: [
                { t: "La luz se esparce más al otro lado.", ok: true },
                { t: "El haz se vuelve más estrecho y más nítido.", why: "Eso sucede al principio, pero una vez que la rendija es muy estrecha, apretarla más hace que la luz se *extienda* más." },
                { t: "Nada cambia", why: "La difracción se intensifica a medida que la rendija se estrecha." },
              ],
              explain: r`Una rendija más estrecha significa un $\Delta x$ más pequeño, por lo que un $\Delta p$ más grande hacia los lados: el haz se abre en abanico. Esto es la difracción y el principio de incertidumbre visto desde dos lados.`,
            },
            {
              type: 'explain',
              title: "Túnel",
              body: r`Clásicamente, una pelota que carece de energía para rodar por una colina nunca puede llegar al otro lado. Pero la onda de una partícula cuántica no se detiene en seco ante una barrera. Se desvanece en su interior. Si la barrera es lo suficientemente delgada, una pequeña parte de la onda se filtra, por lo que existe una pequeña posibilidad de que la partícula aparezca en el otro lado. Esto es **túnel cuántico**.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 6, ymin: -1.3, ymax: 1.6, grid: false, axes: false, height: 240,
                params: { w: { min: 0.2, max: 2, step: 0.1, value: 0.8, label: "ancho de barrera", color: 'violet', format: (v) => v.toFixed(1) } },
                extra: ({ plot, p, s }) => {
                  const k = 3, kappa = 1.6;
                  const T = Math.exp(-2 * kappa * p.w);
                  const amp = Math.sqrt(T);
                  const pts = [];
                  for (let i = 0; i <= 300; i++) {
                    const x = -4 + (10 * i) / 300;
                    let y;
                    if (x < 0) y = Math.cos(k * x);
                    else if (x < p.w) y = Math.exp(-kappa * x);
                    else y = amp * Math.cos(k * (x - p.w));
                    pts.push(`${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`);
                  }
                  return [
                    s('rect', { x: plot.X(0), y: plot.Y(1.5), width: plot.X(p.w) - plot.X(0), height: plot.Y(-1.2) - plot.Y(1.5), class: 'fl-violet', opacity: 0.25 }),
                    s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }),
                  ];
                },
                readout: (p) => r`probabilidad de túnel $\approx ${(100 * Math.exp(-2 * 1.6 * p.w)).toFixed(1)}\%$`,
              },
              after: "La posibilidad disminuye exponencialmente con el ancho de la barrera: una barrera ligeramente más gruesa hace que la construcción de túneles sea mucho menos probable.",
            },
            {
              type: 'numeric',
              title: "Electrón confinado",
              prompt: r`Un electrón está confinado en una región de 0,1 nm de ancho. Su impulso es entonces incierto al menos en $\frac{\hbar}{2\Delta x}$, por lo que su velocidad es aproximadamente $\frac{\hbar}{2m\Delta x}$ ($\hbar = 1.05 \times 10^{-34}$ J·s, $m = 9.11 \times 10^{-31}$ kg). ¿Aproximadamente qué tan grande es esa incertidumbre sobre la velocidad, en km/s? (10 más cercano.)`,
              unit: 'km/s',
              answer: 1.0546e-34 / (2 * 1e-10) / 9.109e-31 / 1000,
              tol: 10,
              explain: r`Unos 580 km/s. Un electrón, comprimido en un átomo, no puede quedarse quieto: este movimiento de "punto cero" es la razón por la que los átomos tienen tamaño.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Túneles en acción",
              prompt: "¿Cuál de estos depende del túnel cuántico?",
              choices: [
                { t: "Fusión nuclear en el sol", ok: true },
                { t: "un arcoiris", why: "Los arcoíris surgen de la refracción y el reflejo de las gotas de lluvia, que es una óptica ordinaria." },
                { t: "Un imán pegado a una nevera.", why: "Eso es magnetismo, no túneles." },
              ],
              explain: r`Los protones en el núcleo del Sol se repelen fuertemente entre sí. Clásicamente, incluso a 15 millones de Kelvin, casi nunca se acercan lo suficiente como para fusionarse. La construcción de túneles les permite atravesar la barrera de repulsión con la frecuencia suficiente para alimentar el Sol. La formación de túneles también explica la radiactividad alfa y hace posibles los microscopios de efecto túnel (que obtienen imágenes de átomos individuales) y la memoria flash.`,
            },
          ],
          recap: [
            r`Principio de incertidumbre: $\Delta x\,\Delta p \ge \hbar/2$. Está integrado en la naturaleza, no es un defecto de medición.`,
            "Las partículas cuánticas pueden atravesar barreras que clásicamente no podían cruzar.",
            "Los túneles alimentan al Sol y permiten microscopios electrónicos y memoria flash.",
          ],
        },
      ],
    },
    {
      title: "Olas en una caja",
      summary: "Energías cuantificadas y por qué los átomos son estables.",
      lessons: [
        {
          id: 'box',
          title: "Una partícula en una caja",
          summary: "De dónde provienen los niveles de energía",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Ondas estacionarias",
              body: r`¿Por qué un electrón en un átomo puede tener sólo ciertas energías? El modelo más simple es un electrón atrapado en una caja de ancho $L$. Su onda de materia debe desaparecer en ambas paredes, por lo que, como la cuerda de una guitarra, sólo puede formar **ondas estacionarias** con un número entero de medias longitudes de onda: $\lambda_n = \frac{2L}{n}$.

Usando el $p = h/\lambda$ de De Broglie, cada onda permitida tiene una energía definida:
$$E_n = \frac{n^2 h^2}{8 m L^2}, \qquad n = 1, 2, 3, \ldots$$
El confinamiento **fuerza** a la cuantificación.`,
            },
            {
              type: 'interactive',
              title: "Olas en la caja",
              body: r`La curva violeta es la función de onda $\psi$; la curva sombreada es $|\psi|^2$, la probabilidad de encontrar el electrón en cada punto. Los puntos donde la probabilidad es cero, dentro del cuadro, son **nodos**. Encuentra el estado con exactamente **4 nodos**.`,
              widget: {
                kind: 'graph', xmin: -0.1, xmax: 1.1, ymin: -1.3, ymax: 2.3, grid: false, axes: false, height: 280,
                params: { n: { min: 1, max: 8, step: 1, value: 2, label: '$n$', color: 'violet' } },
                curves: [{ f: (x, p) => (x >= 0 && x <= 1 ? Math.sin(p.n * Math.PI * x) : NaN), color: 'violet', width: 3, n: 400 }],
                extra: ({ plot, p, s }) => { let d = `M${plot.X(0)} ${plot.Y(0)}`; for (let i = 0; i <= 300; i++) { const x = i / 300; d += `L${plot.X(x).toFixed(1)} ${plot.Y(2 * Math.sin(p.n * Math.PI * x) ** 2 * 0.5 + 0).toFixed(1)}`; } d += `L${plot.X(1)} ${plot.Y(0)}Z`; const els = [s('path', { d, class: 'fl-coral-soft', opacity: 0.8 }), s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.25), y2: plot.Y(2.25), stroke: 'var(--ink)', 'stroke-width': 5 }), s('line', { x1: plot.X(1), x2: plot.X(1), y1: plot.Y(-1.25), y2: plot.Y(2.25), stroke: 'var(--ink)', 'stroke-width': 5 }), s('line', { x1: plot.X(0), x2: plot.X(1), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1 })]; for (let k = 1; k < p.n; k++) els.push(s('circle', { cx: plot.X(k / p.n), cy: plot.Y(0), r: 5, class: 'fl-ink' })); return els; },
                readout: (p) => `$n = ${p.n}$: ${p.n - 1} nodo${p.n === 2 ? '' : 's'} · energía $E_${p.n} = ${p.n * p.n}\\,E_1$`,
                goal: (p) => p.n === 5,
                hint: "Cada media longitud de onda adicional agrega un nodo.",
                solution: { n: 5 },
              },
              explain: r`El estado $n = 5$ tiene 4 nodos ($n - 1$ en general). En un nodo, el electrón **nunca** se encuentra, sin embargo, se encuentra en ambos lados: el electrón no es una pequeña bola que va y viene, es una onda que se propaga a través de la caja. Las ondas onduladas significan longitudes de onda cortas, alto impulso y alta energía, razón por la cual $E \propto n^2$.`,
            },
            { /*anim:quantum*/
              type: 'explain',
              kicker: "Explora",
              title: "Una superposición chapotea",
              body: r`Cada nivel de energía es una onda **estacionaria**: su probabilidad (sombreada) nunca cambia. Ahora coloque el electrón en una mezcla igual de los dos niveles más bajos. Las dos partes vibran a ritmos diferentes, determinados por sus energías, por lo que siguen entrando y saliendo del sincronismo.`,
              widget: {
                kind: 'graph', xmin: -0.05, xmax: 1.05, ymin: -0.15, ymax: 3.1, grid: false, axes: false, height: 300, maxWidth: 520,
                animate: { param: 't', speed: 1.2, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const ph = p.t, pts = [], els = [];
                  for (let i = 0; i <= 120; i++) { const x = i / 120; pts.push(`${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(sloshP(x, ph)).toFixed(1)}`); }
                  els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(0)}` + pts.join('').replace(/^M/, 'L') + `L${plot.X(1)} ${plot.Y(0)}Z`, class: 'fl-violet', opacity: 0.35 }));
                  els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  els.push(s('line', { x1: plot.X(0.5), x2: plot.X(0.5), y1: plot.Y(0), y2: plot.Y(3), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '4 5' }));
                  for (const x of [0, 1]) els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(0), y2: plot.Y(3.05), stroke: 'var(--ink)', 'stroke-width': 4 }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(1), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  return els;
                },
                readout: (p) => `${fix((3.67 * p.t) / (2 * Math.PI), 2)} fs (en un cuadro de 1 nm) · probabilidad de que esté en la mitad izquierda: ${fix(100 * sloshLeft(p.t), 0)}%`,
              },
              after: r`La probabilidad salta de un lado de la caja al otro y viceversa, una vez cada $\frac{h}{E_2 - E_1}$: para una caja de 1 nm, eso equivale a aproximadamente 3,7 femtosegundos. Sólo se mueven mezclas de diferentes energías; un estado con una energía definida está congelado. Este chapoteo es también la forma en que los átomos emiten luz: un electrón atrapado entre dos niveles tiene una carga que oscila hacia adelante y hacia atrás exactamente a la frecuencia $\frac{E_2 - E_1}{h}$ del fotón que emite.`,
            },
            {
              type: 'numeric',
              title: "Subiendo la escalera",
              prompt: r`¿Cuántas veces la energía del estado fundamental tiene el estado $n = 3$?`,
              hint: r`En una caja las energías van como $n^2$: $E_n = n^2 E_1$.`,
              unit: '× E₁',
              answer: 9,
              wrong: [{ v: 3, why: r`La energía crece como $n^2$, no $n$.` }, { v: 8, why: r`Eso es $E_3 - E_1$ en unidades de $E_1$. La pregunta se refiere al propio $E_3$: $3^2$.` }],
              explain: r`$E_3 = 3^2 E_1 = 9E_1$. Las brechas se amplían a medida que se asciende: $E_2 - E_1 = 3E_1$, $E_3 - E_2 = 5E_1$. (En el hidrógeno, las brechas se **encogen**, porque la "caja" del electrón es un potencial $1/r$ inclinado que se amplía con la energía).`,
            },
            {
              type: 'numeric',
              title: "Una caja nanométrica",
              prompt: r`Para un electrón en una caja de 1 nm, $E_1 \approx 0.376$ eV. Cuando cae de $n = 2$ a $n = 1$, ¿qué longitud de onda de luz emite? ($\lambda = 1240/E$ con $E$ en eV y $\lambda$ en nm; 10 nm más cercano).`,
              hint: r`$E_2 = 4E_1$, por lo que la caída libera $E_2 - E_1 = 3E_1 = 3 \times 0.376$ eV. Entonces $\lambda = \frac{1240}{E}$.`,
              unit: 'nm',
              answer: 1240 / (3 * 0.376),
              tol: 8,
              wrong: [{ v: 1240 / 0.376, relTol: 0.02, why: r`El fotón lleva $E_2 - E_1 = 3E_1$, no $E_1$.` }, { v: 1240 / (4 * 0.376), relTol: 0.02, why: r`$E_2 = 4E_1$, pero el fotón sólo lleva la diferencia: $3E_1$.` }],
              explain: r`$E_2 - E_1 = 3 \times 0.376 = 1.13$ eV, entonces $\lambda = \frac{1240}{1.13} \approx 1100$ nm, en el infrarrojo cercano. Reduce la caja y las energías crecen como $1/L^2$, empujando la luz hacia el azul.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Puntos cuánticos",
              body: r`Los **puntos cuánticos** son cristales semiconductores de unos pocos nanómetros de diámetro que atrapan electrones como una caja. Su color lo establece su **tamaño**, no su química. Encoge la caja y observa el color emitido.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4, grid: false, axes: false, height: 180,
                params: { L: { min: 2, max: 8, step: 0.1, value: 5, label: "tamaño de punto", color: 'violet', format: (v) => `${v.toFixed(1)} nm` } },
                extra: ({ plot, p, s }) => { const E = 1.74 + 3.4 / (p.L * p.L), lam = 1240 / E; const hue = lam < 440 ? 270 : lam > 680 ? 0 : 270 - ((lam - 440) / 240) * 270; return [s('circle', { cx: plot.X(5), cy: plot.Y(2), r: 8 + p.L * 9, fill: `hsl(${hue.toFixed(0)}, 85%, 55%)`, stroke: 'var(--ink-3)' })]; },
                readout: (p) => { const E = 1.74 + 3.4 / (p.L * p.L); return `fotón emitido: **${E.toFixed(2)} eV**, longitud de onda **${Math.round(1240 / E)} nm**`; },
              },
              after: r`Los puntos pequeños brillan en azul, los puntos grandes en rojo, todos del mismo material (este modelo utiliza seleniuro de cadmio: su brecha masiva de 1,74 eV más una energía de confinamiento que crece como $1/L^2$). Los puntos cuánticos colorean los píxeles de los televisores "QLED", y sus descubridores (Moungi Bawendi, Louis Brus y Alexei Ekimov) ganaron el Premio Nobel de Química 2023.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Nunca en reposo",
              prompt: r`La energía más baja en la caja es $E_1$, no cero. ¿Por qué el electrón atrapado no puede simplemente quedarse quieto con energía cero?`,
              choices: [
                { t: "Estar confinado a un ancho L significa una dispersión del impulso de al menos aproximadamente h/L, por lo que debe seguir moviéndose.", ok: true },
                { t: "Las paredes siguen empujándolo", why: "Las paredes sólo le impiden salir. La energía mínima proviene del propio confinamiento." },
                { t: "Podría, si la caja estuviera lo suficientemente fría.", why: "Incluso en el cero absoluto, el estado fundamental mantiene esta energía de punto cero." },
              ],
              explain: r`Un electrón de energía cero tendría impulso cero y, por lo tanto (según el principio de incertidumbre), una posición completamente extendida, que no cabe en la caja. La **energía de punto cero** sobrante es real: es por eso que el helio líquido nunca se congela a presión normal, ni siquiera al cero absoluto.`,
            },
          ],
          recap: [
            r`Las ondas confinadas forman ondas estacionarias: $E_n = \frac{n^2h^2}{8mL^2}$.`,
            "El estado n tiene n - 1 nodos; la energía crece como n².",
            "Cajas más pequeñas significan energías más grandes: los puntos cuánticos cambian de color con el tamaño.",
          ],
        },
        {
          id: 'atomsize',
          title: "Por qué los átomos son estables",
          summary: "El principio de incertidumbre establece el tamaño de los átomos.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Un tira y afloja dentro del átomo",
              body: r`El protón atrae al electrón. Cuanto más se acerca el electrón, menor es su **energía potencial**: $-\dfrac{ke^2}{r}$ a la distancia $r$.

Pero la mecánica cuántica se defiende. Según el principio de incertidumbre, un electrón confinado a una región de tamaño $r$ debe tener un momento de al menos aproximadamente $\dfrac{\hbar}{r}$ y, por lo tanto, una **energía cinética** de aproximadamente $\dfrac{\hbar^2}{2mr^2}$. Apriétalo en la mitad del espacio y esa energía cinética aumentará **cuatro** veces, mientras que la atracción solo se duplica.

Entonces la energía total
$$E(r) \approx \frac{\hbar^2}{2mr^2} - \frac{ke^2}{r}$$
es grande cuando $r$ es muy pequeño (el término cinético gana) y cercano a cero cuando $r$ es grande. En el medio hay un punto más bajo. El electrón se asienta allí y eso determina el tamaño del átomo.`,
            },
            {
              type: 'mcq',
              title: "Un desastre clásico",
              hint: "Pensemos en el principio de incertidumbre: ¿qué sucede con el momento de un electrón, y por tanto con su energía, si se lo comprime en un espacio cada vez más pequeño?",
              prompt: r`En la física clásica, un electrón que orbita alrededor de un núcleo se acelera, por lo que debería irradiar luz, perder energía y girar en espiral hacia adentro. Los cálculos sitúan el colapso en unos $10^{-11}$ segundos. ¿Por qué no sucede?`,
              choices: [
                { t: "Apretar el electrón más cerca aumentaría su energía cinética más de lo que reduciría su energía potencial.", ok: true },
                { t: "El núcleo repele al electrón a corta distancia.", why: "El protón atrae al electrón hasta el fondo. La resistencia proviene de la mecánica cuántica." },
                { t: "Los electrones orbitan demasiado rápido para caer", why: "En la física clásica, una órbita más rápida irradiaría aún más." },
              ],
              explain: r`Un electrón confinado a una región de tamaño $r$ debe tener impulso alrededor de $\hbar/r$ (el principio de incertidumbre), es decir, energía cinética alrededor de $\frac{\hbar^2}{2mr^2}$. Eso crece más rápido de lo que cae la atracción $-\frac{ke^2}{r}$ a medida que $r$ se contrae, por lo que hay un tamaño de energía mínimo por debajo del cual el átomo no puede pasar.`,
            },
            {
              type: 'interactive',
              title: "Encuentra el tamaño del hidrógeno.",
              body: r`La energía total de un electrón comprimido hasta el radio $r$ es aproximadamente
$$E(r) = \frac{\hbar^2}{2mr^2} - \frac{ke^2}{r} = \frac{0.0381}{r^2} - \frac{1.44}{r} \text{ eV} \quad (r \text{ in nm})$$
Encuentra el radio donde la energía es **más baja**: el tamaño de un átomo de hidrógeno.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.3, ymin: -16, ymax: 12, grid: false, height: 300, padL: 52, axes: { xlabel: "radio r (nm)", ylabel: "energía (eV)", xticks: 0.05, yticks: 4, xfmt: (v) => v.toFixed(2) },
                params: { r: { min: 0.015, max: 0.3, step: 0.0005, value: 0.12, label: '$r$', color: 'coral', format: (v) => `${v.toFixed(4)} nm` } },
                curves: [{ f: (x) => (x > 0.008 ? atomE(x) : NaN), color: 'violet', width: 3, n: 400 }, { f: (x) => (x > 0.008 ? 0.0381 / (x * x) : NaN), color: 'blue', dash: true }, { f: (x) => (x > 0.008 ? -1.44 / x : NaN), color: 'teal', dash: true }],
                points: [{ x: (p) => p.r, y: (p) => atomE(p.r), color: 'coral' }],
                readout: (p) => `cinético ${(0.0381 / (p.r * p.r)).toFixed(2)} eV · potencial ${(-1.44 / p.r).toFixed(2)} eV · total **${atomE(p.r).toFixed(2)} eV**`,
                goal: (p) => Math.abs(p.r - 0.0529) < 0.0015,
                hint: "Encuentra el fondo del valle violeta.",
                solution: { r: 0.053 },
              },
              explain: r`El mínimo está en $r \approx 0.053$ nm, con $E = -13.6$ eV: exactamente el radio de Bohr y la energía del estado fundamental del hidrógeno. Este argumento aproximado, que utiliza únicamente el principio de incertidumbre, acierta en ambos casos. El tamaño de cada átomo está determinado por este equilibrio entre confinamiento y atracción.`,
            },
            {
              type: 'numeric',
              title: "El punto de equilibrio",
              prompt: r`Establecer la pendiente de $E(r) = \frac{A}{r^2} - \frac{B}{r}$ en cero da el mínimo en $r = \frac{2A}{B}$. Con $A = 0.0381$ eV·nm² y $B = 1.44$ eV·nm, ¿qué es $r$? (4 decimales, en nm.)`,
              unit: 'nm',
              answer: (2 * 0.0381) / 1.44,
              tol: 0.0003,
              wrong: [{ v: 0.0381 / 1.44, tol: 0.0003, why: "No olvides el factor 2." }],
              explain: r`$r = \frac{0.0762}{1.44} \approx 0.0529$ nm, el **radio de Bohr**. Volviendo a enchufar, $E = -\frac{B^2}{4A} = -13.6$ eV.`,
            },
            {
              type: 'mcq',
              title: "Electrones más pesados",
              prompt: r`Un **muón** es como un electrón pero unas 207 veces más pesado. En el "hidrógeno muónico", un muón orbita alrededor de un protón en lugar de un electrón. ¿Cómo se compara su tamaño con el del hidrógeno ordinario?`,
              choices: [
                { t: "Aproximadamente 200 veces más pequeño, porque el término de energía cinética es 200 veces más débil.", ok: true },
                { t: "Aproximadamente 200 veces más grande", why: r`El término cinético $\frac{\hbar^2}{2mr^2}$ se reduce a medida que $m$ crece, por lo que el punto de equilibrio se mueve hacia adentro.` },
                { t: "el mismo tamaño", why: "El tamaño depende de la masa a través del término de energía cinética." },
              ],
              explain: r`El radio $\frac{2A}{B}$ es proporcional a $\frac1m$, por lo que el muón se encuentra unas 200 veces más cerca, lo suficientemente cerca del protón como para sondear su tamaño. Las mediciones de hidrógeno muónico en 2010 encontraron que el protón era ligeramente más pequeño de lo esperado, el "enigma del radio del protón", que desde entonces se resolvió mediante mejores mediciones de hidrógeno ordinario.`,
            },
            {
              type: 'numeric',
              title: "Línea ultravioleta del hidrógeno",
              prompt: r`Con $E_n = -\frac{13.6\ \text{eV}}{n^2}$, un electrón que cae de $n = 2$ a $n = 1$ libera $13.6 - 3.4 = 10.2$ eV. ¿Qué longitud de onda es ese fotón, en nm? ($\lambda \approx 1240/E$; 1 decimal.)`,
              unit: 'nm',
              answer: 1240 / 10.2,
              tol: 0.3,
              wrong: [{ v: 1240 / 13.6, tol: 0.3, why: "Esa es la energía de ionización (hasta el final). El salto de 2 a 1 libera 10,2 eV." }],
              explain: r`$\frac{1240}{10.2} \approx 121.6$ nm: la línea **Lyman-alfa**, en el ultravioleta. Es la línea más brillante del átomo más común del universo, y en galaxias distantes llega estirada hasta el infrarrojo, que es como las detecta el Telescopio Espacial James Webb.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Por qué la materia tiene volumen?",
              prompt: r`Si la masa del electrón fuera el doble, sus átomos se encogerían. ¿En qué factor cambiaría el **volumen** de un átomo de hidrógeno? (Dé un decimal).`,
              hint: r`El punto de equilibrio es $r = \frac{2A}{B}$ y $A = \frac{\hbar^2}{2m}$ tiene la masa en la parte inferior: el doble de la masa es la mitad del radio. El volumen es como el radio al cubo.`,
              unit: '×',
              answer: 0.125,
              tol: 0.001,
              wrong: [{ v: 0.5, why: "Ese es el cambio de radio. El volumen es como un radio al cubo." }, { v: 8, why: "Un electrón más pesado hace que los átomos sean más pequeños, no más grandes." }],
              explain: r`El radio se reduce a la mitad, por lo que el volumen se reduce en $\left(\frac12\right)^3 = \frac18$. El hecho de que no se pueda atravesar paredes y de que un vaso de agua ocupe espacio se reduce a este equilibrio cuántico (junto con el principio de exclusión de Pauli, que impide que los electrones se amontonen en el mismo estado).`,
            },
          ],
          recap: [
            "Confinar un electrón aumenta su energía cinética (principio de incertidumbre).",
            "Al equilibrar eso con la atracción se obtiene el radio de Bohr, 0,053 nm y −13,6 eV.",
            "El tamaño atómico se escala como 1/(masa del electrón): la mecánica cuántica es la razón por la que la materia es estable.",
          ],
        },
        {
          id: 'spin',
          title: 'El espín y el experimento de Stern–Gerlach',
          summary: "Midiendo una flecha cuántica",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Dos manchas, ni una mancha",
              body: r`En 1922, Otto Stern y Walther Gerlach dispararon átomos de plata a través de un campo magnético no uniforme. Cada átomo actúa como un pequeño imán, por lo que el campo lo desvía según cómo apunte su imán. Clásicamente, los imanes apuntarían en todas direcciones y se extenderían formando una banda continua.

En lugar de eso, vieron exactamente **dos** puntos: "arriba" y "abajo". El **giro** del átomo a lo largo de cualquier dirección medida toma sólo dos valores.`,
            },
            {
              type: 'mcq',
              title: "Ordenando de nuevo",
              prompt: r`Toma sólo los átomos "arriba" de un imán vertical de Stern-Gerlach y páselos a través de un segundo imán **vertical**. ¿Qué sale?`,
              choices: [
                { t: "todos ellos suben", ok: true },
                { t: "Mitad arriba, mitad abajo", why: "Una medición repetida en la misma dirección da la misma respuesta." },
                { t: "una mancha", why: "Las mediciones de giro siempre dan uno de dos resultados y el mismo eje repite el mismo resultado." },
              ],
              explain: r`Medir lo mismo dos veces da el mismo resultado. Lo interesante es lo que sucede cuando se inclina el segundo imán.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Incline el segundo imán",
              prompt: r`Los átomos preparados "arriba" a lo largo de la vertical entran en un imán inclinado en el ángulo $\theta$. La mecánica cuántica predice que saldrán "arriba" (a lo largo del nuevo eje) con probabilidad $\cos^2\frac{\theta}{2}$. Encuentra la inclinación para la cual solo sale **25%** hacia arriba.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.2, xmax: 4.6, ymin: -1.6, ymax: 1.6, grid: false, axes: false, maxWidth: 520, pad: 6,
                params: { th: { min: 0, max: 180, step: 0.5, value: 60, label: "inclinación θ", color: 'violet', format: (v) => `${fix(v, 1)}°` } },
                extra: ({ plot, p, s, arrow }) => { const t = (p.th * Math.PI) / 180, P = Math.cos(t / 2) ** 2; return [arrow(plot.X(-1), plot.Y(-1.1), plot.X(-1), plot.Y(1.1), { color: 'var(--coral)', width: 4 }), s('line', { x1: plot.X(-1 - 1.2 * Math.sin(t)), y1: plot.Y(-1.2 * Math.cos(t)), x2: plot.X(-1 + 1.2 * Math.sin(t)), y2: plot.Y(1.2 * Math.cos(t)), stroke: 'var(--violet)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }), s('rect', { x: plot.X(1.6), y: plot.Y(1.2 * P), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1.2 * P), class: 'fl-teal' }), s('rect', { x: plot.X(3), y: plot.Y(1.2 * (1 - P)), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1.2 * (1 - P)), class: 'fl-coral' }), s('text', { x: plot.X(2.1), y: plot.Y(-0.25), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: "arriba" }), s('text', { x: plot.X(3.5), y: plot.Y(-0.25), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: "abajo" })]; },
                readout: (p) => { const P = Math.cos((p.th * Math.PI) / 360) ** 2; return `arriba a lo largo del eje inclinado: **${(100 * P).toFixed(1)}%** · abajo: ${(100 * (1 - P)).toFixed(1)}%`; },
                goal: (p) => Math.abs(p.th - 120) < 0.6,
                hint: r`Necesitas $\cos\frac{\theta}{2} = \frac12$.`,
                solution: { th: 120 },
              },
              explain: r`$\cos\frac{\theta}{2} = \frac12$ da $\frac{\theta}{2} = 60°$, entonces $\theta = 120°$. Tenga en cuenta el **medio ángulo**: un átomo hacia arriba tiene cero posibilidades de ser encontrado solo cuando el imán está completamente invertido (180°), no a 90°. Ese semiángulo es la firma de las partículas de espín ½.`,
            },
            {
              type: 'numeric',
              title: "De lado",
              prompt: r`¿Qué porcentaje de átomos verticalmente "arriba" salen "arriba" de un imán **horizontal** ($\theta = 90°$)?`,
              unit: '%',
              answer: 50,
              tol: 0.5,
              explain: r`$\cos^2 45° = \frac12$: un lanzamiento de moneda perfecto. Conocer el giro vertical no te dice nada sobre el giro horizontal.`,
            },
            {
              type: 'mcq',
              title: "Arriba, de lado, arriba",
              prompt: r`Los átomos pasan por un imán vertical (manténgase "arriba"), luego por un imán horizontal (mantenga "derecha") y luego nuevamente por un imán vertical. ¿Qué fracción de los átomos que llegan al último imán salen "hacia arriba"?`,
              choices: [
                { t: "Mitad: la medida horizontal borró la información vertical", ok: true },
                { t: "Todos: fueron seleccionados como arriba al inicio", why: "La medición del giro horizontal altera el giro vertical. Ya no es definitivo." },
                { t: "Ninguno", why: "El descenso tampoco es forzado; es 50/50." },
              ],
              explain: r`El giro a lo largo de diferentes ejes no se puede conocer al mismo tiempo: medir uno codifica el otro, de manera muy similar a la posición y el impulso. Este experimento es una clara demostración de la medición cuántica.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos pequeñas vueltas",
              prompt: r`Los átomos "arriba" pasan por un imán inclinado 60° (mantener "arriba"), luego uno inclinado 120° (60° más; mantener "arriba"). ¿Qué porcentaje sobrevive a ambos? (Porcentaje, 2 decimales.)`,
              hint: r`Cada giro de 60° deja pasar $\cos^2 30° = 0.75$ de los átomos. Dos turnos seguidos: $0.75 \times 0.75$.`,
              unit: '%',
              answer: 56.25,
              tol: 0.05,
              wrong: [{ v: 25, why: r`Eso es un solo giro de 120°. Aquí hay dos pasos de 60°: $\cos^2 30° \times \cos^2 30°$.` }],
              explain: r`Cada paso de 60° pasa por $\cos^2 30° = \frac34$, por lo que ambos pasan por $\frac34 \times \frac34 = 56.25\%$, más del 25% de un único salto de 120°. Con muchos pequeños pasos, casi todos los átomos pueden girar en la nueva dirección: una versión cuántica del truco de los tres polarizadores.`,
            },
          ],
          recap: [
            "Las mediciones de giro dan sólo dos resultados, hacia arriba o hacia abajo, a lo largo de cualquier eje.",
            r`Un átomo arriba a lo largo de un eje está arriba a lo largo de un eje inclinado $\theta$ con probabilidad $\cos^2(\theta/2)$.`,
            "Al medir el giro a lo largo de un eje, se codifica a lo largo de los demás.",
          ],
        },
      ],
    },
  ],
};
