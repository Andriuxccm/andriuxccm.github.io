import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);

// spot width (mm) after distance L (m) for a beam starting D mm wide: start width plus diffraction spread
const spot = (D, L = 100, lam = 650e-9) => D + ((lam * L) / (D / 1000)) * 1000;
// mode-locked laser: intensity of N equal modes in phase, normalised to the peak
const modeLock = (t, N) => { const x = Math.PI * t; const sn = Math.sin(x); return Math.abs(sn) < 1e-9 ? 1 : (Math.sin(N * x) / (N * sn)) ** 2; };

// a toy laser: 36 atoms in a tube (0 < y < 1) between a full mirror (x = 0) and a 10% output mirror (x = 10). Photons move 0.25 per tick
// in their own direction and are lost if they leave the tube sideways. Passing an excited atom, a photon makes a copy of itself with
// chance 0.3; passing a ground atom, it's absorbed with chance 0.25. The pump re-excites ground atoms (chance 0.05 per tick), and
// excited atoms occasionally emit on their own (0.005 per tick), in a random direction.
let LASER_RUN = null;
const laserRun = () => {
  if (LASER_RUN) return LASER_RUN;
  let seed = 17;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const atoms = Array.from({ length: 36 }, (_, i) => ({ x: 0.3 + (9.4 * (i + rnd())) / 36, y: 0.15 + 0.7 * rnd(), up: rnd() < 0.5 }));
  let ph = [];
  const frames = [];
  let out = [];
  for (let f = 0; f < 700; f++) {
    for (const a of atoms) {
      if (!a.up && rnd() < 0.05) a.up = true;
      else if (a.up && rnd() < 0.005 && ph.length < 160) { const th = 2 * Math.PI * rnd(); a.up = false; ph.push({ x: a.x, y: a.y, d: Math.cos(th), e: Math.sin(th) }); }
    }
    const next = [];
    for (const q of ph) {
      const x0 = q.x;
      q.x += 0.25 * q.d; q.y += 0.25 * q.e;
      if (q.y < 0 || q.y > 1) continue; // escaped through the side of the tube
      // the mirrors are slightly curved, so a reflection steers a photon back towards the tube's axis
      if (q.x < 0) { q.x = -q.x; q.d = -q.d; q.e *= 0.3; }
      if (q.x > 10) { if (rnd() < 0.1) { out.push({ x: 10, y: q.y, d: q.d, e: q.e }); continue; } q.x = 20 - q.x; q.d = -q.d; q.e *= 0.3; }
      let alive = true;
      for (const a of atoms) {
        if (Math.min(x0, q.x) <= a.x && a.x < Math.max(x0, q.x) && Math.abs(a.y - q.y) < 0.5) {
          if (a.up && rnd() < 0.3 && ph.length + next.length < 160) { a.up = false; next.push({ x: Math.min(9.95, Math.max(0.05, q.x + 0.6 * (rnd() - 0.5))), y: Math.min(0.95, Math.max(0.05, q.y + 0.16 * (rnd() - 0.5))), d: q.d, e: q.e }); } // the copy appears beside its parent (spread out here so it can be seen)
          else if (!a.up && rnd() < 0.25) { a.up = true; alive = false; break; }
        }
      }
      if (alive) next.push(q);
    }
    ph = next;
    out = out.map((o) => ({ ...o, x: o.x + 0.25 * o.d, y: o.y + 0.25 * o.e })).filter((o) => o.x < 12.5);
    frames.push({ atoms: atoms.map((a) => a.up), ph: ph.map((q) => [q.x, q.y, q.d, q.e]), out: out.map((o) => [o.x, o.y, o.d, o.e]) });
  }
  return (LASER_RUN = { atoms, frames });
};
const laserFrame = (t) => Math.min(699, Math.floor(t * 22));

export default {
  id: 'lasers',
  subject: 'physics',
  title: "Láseres",
  level: "Avanzado",
  cover: 'lasers',
  tagline: "Emisión estimulada, luz coherente, pulsos de femtosegundos y medición de la Luna.",
  description: r`Un láser produce luz como ninguna otra fuente: un único color puro, todas sus ondas al mismo tiempo, viajando en un haz estrecho. Aprenda cómo los átomos emiten luz, cómo la "emisión estimulada" de Einstein permite que la luz se clone a sí misma, por qué los rayos láser permanecen estrechos, cómo los láseres miden la distancia a la Luna con unos pocos milímetros, cómo los modos bloqueados generan pulsos de femtosegundos y cómo los interferómetros detectan movimientos mucho más pequeños que un átomo.`,
  prereq: "Física cuántica",
  chapters: [
    {
      title: "Cómo funcionan los láseres",
      summary: "Átomos, fotones y amplificación.",
      lessons: [
        {
          id: 'levels',
          title: "Átomos y luz",
          summary: "Absorción y emisión",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Niveles de energía",
              body: r`Los electrones de un átomo solo pueden tener ciertas energías: **niveles de energía**. Un átomo puede saltar entre niveles absorbiendo o emitiendo un fotón cuya energía coincide exactamente con el espacio:
$$E_{\text{fotón}} = E_{\text{superior}} - E_{\text{inferior}} = hf$$
- **Absorción**: un fotón con la energía adecuada eleva el átomo a un nivel superior.
- **Emisión espontánea**: un átomo excitado vuelve a caer por sí solo, en un momento aleatorio, enviando un fotón en una dirección aleatoria.

Las fuentes de luz ordinarias, como las bombillas y el Sol, dependen de una emisión espontánea: una mezcla de fotones aleatorios.`,
            },
            {
              type: 'numeric',
              title: "Un láser rojo",
              prompt: r`El clásico láser de helio-neón emite luz roja a 633 nm. ¿A qué brecha de energía corresponde eso, en electronvoltios? (Utilice $E \approx 1240 / \lambda$, con $\lambda$ en nm.)`,
              unit: 'eV',
              answer: 1240 / 633,
              tol: 0.01,
              wrong: [{ v: 0.51, tol: 0.01, why: r`Divide 1240 entre 633, y no al revés.` }, { v: 784920, why: "Divide, no multipliques." }],
              explain: r`$E \approx 1240 / 633 \approx 1.96$ eV. En el láser de helio-neón, los átomos de neón caen entre dos niveles específicos separados exactamente por esta energía.`,
            },
            {
              type: 'numeric',
              title: "Fotones por segundo",
              prompt: r`Un láser de helio-neón de 1 mW emite $10^{-3}$ julios por segundo, en fotones de 1,96 eV ($1\ \text{eV} = 1.6 \times 10^{-19}$ J). ¿Cuántos fotones por segundo es eso? (En unidades de $10^{15}$.)`,
              hint: r`Energía de un fotón: $1.96 \times 1.6 \times 10^{-19}$ J. Divide $10^{-3}$ J por eso.`,
              unit: r`$\times 10^{15}$ /s`,
              answer: 1e-3 / (1.96 * 1.602e-19) / 1e15,
              relTol: 0.03,
              wrong: [{ v: 1.96 * 1.602e-19 / 1e-3 / 1e15, relTol: 0.1, why: "Divide la potencia por la energía de un fotón, no al revés." }],
              explain: r`Fotones $\frac{10^{-3}}{1.96 \times 1.6 \times 10^{-19}} \approx 3.2 \times 10^{15}$ cada segundo, desde un láser de bolsillo. Los fotones individuales sólo importan en condiciones de luz muy tenue.`,
            },
            {
              type: 'numeric',
              title: "Un fotón verde",
              prompt: r`Un puntero láser verde emite a 532 nm. ¿Cuál es la energía de cada fotón? ($E = 1240/\lambda$ eV con $\lambda$ en nm; 2 decimales).`,
              unit: 'eV',
              answer: 1240 / 532,
              tol: 0.01,
              explain: r`$\frac{1240}{532} \approx 2.33$ eV. Los punteros verdes en realidad producen esta luz duplicando la frecuencia de un láser infrarrojo de 1064 nm en un cristal especial: dos fotones infrarrojos se combinan en uno verde.`,
            },
            {
              type: 'interactive',
              title: "¿Puede el calor hacerlo?",
              body: r`En equilibrio térmico, la relación entre los átomos de un nivel superior y uno inferior es $e^{-\Delta E / kT}$. Para una transición de láser rojo, $\Delta E = 1.96$ eV. Encuentra la temperatura a la que solo **1%** hay tantos átomos en el nivel superior como en el inferior.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, maxWidth: 440, height: 240,
                params: { T: { min: 300, max: 20000, step: 10, value: 3000, label: "temperatura", color: 'coral', format: (v) => `${v.toLocaleString('es-ES')} K` } },
                extra: ({ plot, p, s }) => { const r = Math.exp(-1.96 / (8.617e-5 * p.T)), up = Math.round(100 * r), out = [s('line', { x1: plot.X(0.5), x2: plot.X(9.5), y1: plot.Y(1), y2: plot.Y(1), stroke: 'var(--ink-2)', 'stroke-width': 3 }), s('line', { x1: plot.X(0.5), x2: plot.X(9.5), y1: plot.Y(4.2), y2: plot.Y(4.2), stroke: 'var(--ink-2)', 'stroke-width': 3 })]; for (let i = 0; i < 100; i++) out.push(s('circle', { cx: plot.X(0.8 + (i % 50) * 0.17), cy: plot.Y(1.3 + Math.floor(i / 50) * 0.35), r: 3.5, class: 'fl-blue' })); for (let i = 0; i < Math.min(up, 100); i++) out.push(s('circle', { cx: plot.X(0.8 + (i % 50) * 0.17), cy: plot.Y(4.5 + Math.floor(i / 50) * 0.35), r: 3.5, class: 'fl-coral' })); return out; },
                readout: (p) => { const r = Math.exp(-1.96 / (8.617e-5 * p.T)); return `superior: inferior = **${r < 1e-4 ? r.toExponential(1) : (100 * r).toFixed(2) + '%'}** (puntos por 100 en el nivel inferior)`; },
                goal: (p) => Math.abs(Math.exp(-1.96 / (8.617e-5 * p.T)) / 0.01 - 1) < 0.05,
                hint: "Resuelva ΔE / kT = ln 100 ≈ 4,6, con k = 8,6 × 10⁻⁵ eV/K.",
                solution: { T: 4940 },
              },
              explain: r`Aproximadamente **4900 K**, más caliente que la mayoría de los hornos, por solo el 1%. Y por muy caliente que sea, la proporción se acerca a 1 pero nunca la supera: el calentamiento nunca puede poner **más** átomos en el nivel superior. Un láser necesita esa inversión de población, por lo que debe bombearse por otros medios, como descargas eléctricas u otra luz.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Por qué los láseres de rayos X son difíciles",
              prompt: r`Einstein demostró que, en comparación con la emisión estimulada, la emisión **espontánea** crece como la frecuencia elevada al cubo, $f^3$. Un nivel excitado que emite a 4 veces la frecuencia de una línea láser roja (en el ultravioleta) se escapa por emisión espontánea, ¿cuántas veces más rápido, en relación con la emisión estimulada?`,
              answer: 64,
              wrong: [{ v: 4, why: r`La relación crece como $f^3$, no $f$: $4^3$.` }, { v: 16, why: r`Es $f^3$, no $f^2$: $4^3 = 64$.` }],
              explain: r`$4^3 = 64$. A altas frecuencias, los átomos excitados retroceden por sí solos casi al mismo tiempo, por lo que mantener una inversión de población requiere una enorme potencia de bombeo. Es por eso que los primeros láseres de rayos X (década de 1980) fueron bombeados mediante explosiones nucleares o pulsos láser gigantes, y por qué los láseres de rayos X actuales utilizan un truco completamente diferente: láseres de electrones libres, que producen luz a partir de haces de electrones que se mueven a través de imanes.`,
            },
          ],
          recap: [
            "Los átomos tienen niveles de energía discretos.",
            "Los fotones se absorben o emiten cuando los átomos saltan entre niveles.",
            "La luz ordinaria proviene de una emisión espontánea aleatoria.",
          ],
        },
        {
          id: 'stimulated',
          title: "Emisión estimulada",
          summary: "Luz que se clona a sí misma",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "El tercer proceso de Einstein",
              body: r`En 1917, Einstein se dio cuenta de que debía haber un tercer proceso. Si un fotón con exactamente la energía correcta pasa por un átomo que **ya está excitado**, puede hacer que el átomo caiga y emita un segundo fotón que es una **copia** exacta: la misma energía, dirección y fase.

Esta emisión **estimulado** es la "SE" en LASER: **L**ight **A**mplificación de **S**timulado **E**misión de **R**adiation. Un fotón se convierte en dos, dos se convierten en cuatro, y así lo hacen: la amplificación.`,
            },
            {
              type: 'mcq',
              title: "La captura",
              prompt: r`Normalmente, la mayoría de los átomos se encuentran en el nivel **inferior**. ¿Por qué eso impide que la luz se amplifique?`,
              choices: [
                { t: "Es más probable que los fotones sean absorbidos por los átomos en estado fundamental que estimular la emisión de los excitados.", ok: true },
                { t: "Los átomos de nivel inferior emiten fotones en la dirección equivocada", why: "Los átomos del nivel inferior no pueden emitir nada. Ellos absorben." },
                { t: "La emisión estimulada sólo funciona en el vacío.", why: "Funciona en gases, cristales, líquidos y semiconductores." },
              ],
              explain: r`Es igualmente probable que cada fotón cause absorción (de un átomo de nivel inferior) o emisión estimulada (de un átomo de nivel superior). Con más átomos debajo, gana la absorción y la luz se debilita. Un láser necesita una **inversión de población**: más átomos en el nivel superior que en el inferior, lo que se logra "bombeando" energía con una lámpara de destello, una corriente eléctrica u otro láser.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Ganancia o pérdida?",
              body: r`Un pulso de luz realiza repetidos pasos a través del medio. Cambia la fracción de átomos en el nivel **superior** y observe lo que sucede con la cantidad de fotones.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 100, grid: 2, gridY: 20, height: 300, axes: { xlabel: "pasa", ylabel: "fotones" },
                params: { u: { min: 0, max: 1, step: 0.05, value: 0.3, label: "fracción de nivel superior", color: 'coral', format: (v) => `${Math.round(v * 100)}%` } },
                curves: [{ f: (n, p) => 10 * (1 + 0.5 * (2 * p.u - 1)) ** n, color: 'coral', width: 3 }],
                readout: (p) => (p.u > 0.5 ? r`**Inversión de población**: cada pasada multiplica la luz por $${f2(1 + 0.5 * (2 * p.u - 1))}$, por lo que crece exponencialmente.` : p.u === 0.5 ? "Exactamente equilibrado: la absorción y la emisión estimulada se anulan." : r`Más átomos abajo que arriba: cada pasada multiplica la luz por $${f2(1 + 0.5 * (2 * p.u - 1))}$, por lo que es absorbida.`),
              },
              after: r`Por debajo del 50%, gana la absorción y la luz se desvanece. Por encima del 50%, gana la emisión estimulada y la luz crece exponencialmente: una **inversión poblacional** es la clave de todo láser.`,
            },
            {
              type: 'mcq',
              title: "¿Tres niveles o cuatro?",
              prompt: r`En un láser de rubí, la transición láser termina en el estado **tierra**. En un láser de neodimio, termina en un nivel justo **por encima** del estado fundamental, que se vacía rápidamente. ¿Por qué el diseño de neodimio es mucho más fácil de ejecutar?`,
              choices: [
                { t: "El nivel láser inferior está casi vacío, por lo que incluso unos pocos átomos excitados provocan una inversión de población.", ok: true },
                { t: "Los átomos de neodimio son más grandes.", why: "El tamaño no es el punto. Lo que importa es qué tan lleno está el nivel láser inferior." },
                { t: "No necesita bombeo", why: "Todo láser necesita bombeo. El esquema de cuatro niveles simplemente necesita mucho menos." },
              ],
              explain: r`En un láser de tres niveles como el rubí, más de **la mitad** de todos los átomos deben ser bombeados fuera del estado fundamental antes de que haya alguna ganancia. En un láser de cuatro niveles, el nivel inferior se drena casi instantáneamente, por lo que la inversión comienza con los primeros átomos excitados. La mayoría de los láseres actuales, incluidos los láseres de neodimio con punteros verdes, utilizan esquemas de cuatro niveles.`,
            },
            {
              type: 'mcq',
              title: "Una copia perfecta",
              prompt: r`¿Cómo se compara un fotón producido por emisión **estimulada** con el fotón que la desencadenó?`,
              choices: [
                { t: r`Es idéntico: misma frecuencia, dirección, fase y polarización.`, ok: true },
                { t: r`Tiene el doble de energía`, why: r`Cada fotón lleva la energía de la transición atómica; el nuevo coincide con el viejo.` },
                { t: r`Va en una dirección aleatoria`, why: r`Esa es una emisión espontánea. La emisión estimulada copia exactamente el fotón entrante.` },
              ],
              explain: r`Debido a que cada nuevo fotón es un clon, la luz se acumula en una única onda coherente: la "amplificación" en Amplificación de luz por emisión estimulada de radiación.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué los espejos?",
              prompt: r`El medio de ganancia de un láser se encuentra entre dos espejos, uno de los cuales deja pasar un poco de luz. ¿Qué hacen los espejos?`,
              choices: [
                { t: "Hacen rebotar la luz de un lado a otro a través del medio muchas veces, amplificándola en cada pasada; el espejo parcial deja salir el haz", ok: true },
                { t: "Enfocan la luz en un punto.", why: "Su trabajo principal es la retroalimentación: enviar luz a través del medio de ganancia una y otra vez." },
                { t: "Filtran los colores equivocados.", why: "El color lo establecen principalmente los niveles de energía. Los espejos proporcionan amplificación repetida." },
              ],
              explain: r`La luz que viaja a lo largo del eje pasa a través del medio invertido una y otra vez, provocando una emisión cada vez más estimulada. Sólo la luz alineada con los espejos sigue siendo amplificada, razón por la cual el haz de salida es tan recto. Theodore Maiman construyó el primer láser funcional, utilizando un cristal de rubí, en 1960.`,
            },
            { /*anim:lasers*/
              type: 'explain',
              kicker: "Explora",
              title: "Una avalancha entre espejos",
              body: r`Un láser de juguete. {coral:Eátomos excitados} se mantienen llenos mediante una bomba. De vez en cuando uno emite un fotón solo, en una dirección aleatoria. Un fotón que pasa por un átomo excitado puede desencadenar una copia perfecta de sí mismo; Al pasar un átomo no excitado, puede ser absorbido. El espejo izquierdo refleja todo; el de la derecha deja pasar el 10%. Ambos están ligeramente curvados y dirigen la luz reflejada hacia atrás a lo largo del tubo.`,
              widget: {
                kind: 'graph', xmin: -0.4, xmax: 12.6, ymin: -0.25, ymax: 1.25, grid: false, axes: false, height: 230, maxWidth: 680, clipExtra: true,
                animate: { param: 't', speed: 1, max: 32, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { atoms, frames } = laserRun(), f = frames[laserFrame(p.t)], els = [];
                  els.push(s('rect', { x: plot.X(-0.3), y: plot.Y(1.1), width: plot.X(0.3) - plot.X(0), height: plot.Y(-0.1) - plot.Y(1.1), class: 'fl-ink' }));
                  els.push(s('rect', { x: plot.X(10), y: plot.Y(1.1), width: plot.X(0.25) - plot.X(0), height: plot.Y(-0.1) - plot.Y(1.1), class: 'fl-ink', opacity: 0.45 }));
                  atoms.forEach((a, i) => els.push(s('circle', { cx: plot.X(a.x), cy: plot.Y(a.y), r: 6, class: f.atoms[i] ? 'fl-coral' : 'fl-muted', opacity: f.atoms[i] ? 0.85 : 0.5 })));
                  const seg = ([x, y, d, e]) => `M${plot.X(x - 0.12 * d).toFixed(1)} ${plot.Y(y - 0.12 * e).toFixed(1)}L${plot.X(x + 0.12 * d).toFixed(1)} ${plot.Y(y + 0.12 * e).toFixed(1)}`;
                  els.push(s('path', { d: f.ph.map(seg).join('') + f.out.map(seg).join(''), stroke: 'var(--amber)', 'stroke-width': 3, 'stroke-linecap': 'round' }));
                  return els;
                },
                readout: (p) => { const f = laserRun().frames[laserFrame(p.t)]; return `Fotones ${f.ph.length} entre los espejos · ${f.atoms.filter(Boolean).length} de 36 átomos excitados · ${f.out.length} en salida`; },
              },
              after: r`Al principio sólo hay unos pocos fotones perdidos, volando en todas direcciones. Pero los que viajan a lo largo del tubo siguen pasando átomos excitados y se copian, mientras que los demás pronto abandonan la imagen, por lo que gana una única dirección: una avalancha de fotones idénticos rebotando hacia adelante y hacia atrás. El recuento de fotones aumenta hasta que la copia apenas equilibra las pérdidas, y un haz constante se filtra a través del espejo derecho, mientras la bomba reemplaza la energía que se lleva.`,
            },
          ],
          recap: [
            "La emisión estimulada produce una copia idéntica de un fotón.",
            "La amplificación necesita una inversión de población, creada mediante bombeo.",
            "Los espejos brindan retroalimentación y crean un haz fuerte y recto.",
          ],
        },
      ],
    },
    {
      title: "Usando láseres",
      summary: "Vigas y aplicaciones.",
      lessons: [
        {
          id: 'beams',
          title: "Luz especial",
          summary: "Puro, coherente y estrecho.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Tres propiedades",
              body: r`La luz láser es:
- **Monocromático**: casi una única longitud de onda, porque todos los fotones provienen del mismo hueco de energía.
- **Coherente**: las ondas están al paso, porque los fotones estimulados copian la fase de los demás.
- **Colimado**: el haz permanece estrecho, difundiéndose sólo por difracción, en un ángulo de aproximadamente
$$\theta \approx \frac{\lambda}{D}$$
donde $D$ es el ancho del haz al inicio.`,
            },
            {
              type: 'numeric',
              title: "Un puntero láser",
              prompt: r`Un puntero láser rojo ($\lambda = 650$ nm) tiene un haz de 1 mm de ancho. Usando $\theta \approx \lambda / D$, ¿qué ancho aproximadamente tiene el punto (en cm) después de 100 m, ignorando el ancho inicial?`,
              hint: r`$\theta = \frac{650 \times 10^{-9}}{10^{-3}}$ radianes. Ancho del punto ≈ $\theta \times 100$ m. Luego convierta a cm.`,
              unit: 'cm',
              answer: (650e-9 / 1e-3) * 100 * 100,
              tol: 0.5,
              wrong: [{ v: 0.065, tol: 0.005, why: r`Radiación $\theta = 6.5 \times 10^{-4}$. Multiplica por 100 m para obtener 0,065 m, luego convierta a cm.` }, { v: 650, why: "Comprueba las unidades: 650 nm = 6,5 × 10⁻⁷ my 1 mm = 10⁻³ m." }],
              explain: r`Radiación $\theta \approx \dfrac{6.5 \times 10^{-7}}{10^{-3}} = 6.5 \times 10^{-4}$. A más de 100 m, la mancha crece hasta aproximadamente $0.065$ m $= 6.5$ cm. Para entonces el haz de una linterna tendría muchos metros de ancho. (Nunca apunte láseres a los ojos o a los aviones: incluso un rayo débil está lo suficientemente concentrado como para dañar la retina).`,
            },
            {
              type: 'interactive',
              title: "El mejor ancho inicial.",
              body: r`Un haz más estrecho comienza siendo más pequeño pero se propaga más rápido (ángulo de difracción $\lambda/D$); un haz más amplio se extiende lentamente pero comienza en grande. La curva muestra el ancho del punto después de 100 m para cada ancho inicial (luz de 650 nm). Encuentra el ancho inicial que proporcione el punto **más pequeño**.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 40, ymin: 0, ymax: 45, grid: false, height: 280, axes: { xlabel: "ancho inicial (mm)", ylabel: "ancho después de 100 m (mm)", xticks: 5, yticks: 10, xAt: 1 },
                params: { D: { min: 1, max: 40, step: 0.1, value: 4, label: "ancho inicial", color: 'coral', format: (v) => `${v.toFixed(1)} mm` } },
                curves: [{ f: (x) => spot(x), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.D, y: (p) => Math.min(45, spot(p.D)), color: 'coral' }],
                readout: (p) => `inicio ${p.D.toFixed(1)} mm → punto **${spot(p.D).toFixed(1)} mm** después de 100 m`,
                goal: (p) => Math.abs(p.D - Math.sqrt(650e-9 * 100) * 1000) < 0.4,
                hint: "Encuentra la parte inferior de la curva.",
                solution: { D: 8.1 },
              },
              explain: r`El mejor ancho inicial es de unos **8 mm**, lo que da una mancha de unos 16 mm. En el nivel óptimo, los dos efectos son iguales: $D = \frac{\lambda L}{D}$, por lo tanto $D = \sqrt{\lambda L}$. Para distancias más largas se necesitan haces más amplios, razón por la cual el láser se dispara a través de un telescopio.`,
            },
            {
              type: 'numeric',
              title: "Un rayo a la Luna",
              prompt: r`Un observatorio envía luz láser verde (532 nm) a la Luna a través de un telescopio de 1 m. Usando $\theta \approx \lambda/D$, ¿qué ancho tendría el haz en la Luna (a 384.000 km de distancia) si solo importara la difracción? (10 m más cercano)`,
              hint: r`$\theta = \frac{532 \times 10^{-9}}{1}$ radianes. Ancho ≈ $\theta \times 3.84 \times 10^8$ m.`,
              unit: 'm',
              answer: 532e-9 / 1 * 3.84e8,
              tol: 6,
              wrong: [{ v: 532e-9 / 1 * 3.84e5, tol: 0.5, why: "Convertir 384.000 km a metros: 3,84 × 10⁸ m." }],
              explain: r`$\frac{5.32 \times 10^{-7}}{1} \times 3.84 \times 10^8 \approx 200$m. En realidad, la turbulencia en la atmósfera terrestre la extiende a unos pocos kilómetros, por lo que sólo aproximadamente un fotón en $10^{17}$ regresa al telescopio. Una sincronización cuidadosa todavía los encuentra.`,
            },
            {
              type: 'numeric',
              title: "Un enlace láser a la órbita",
              prompt: r`Una estación terrestre envía luz láser de 1550 nm a un satélite a 1000 km de altura a través de un telescopio de 10 cm. Usando $\theta \approx \lambda / D$, ¿cuál es aproximadamente el ancho del haz en el satélite, en metros? (1 decimal).`,
              hint: r`$\theta = \frac{1550 \times 10^{-9}}{0.1}$ radianes. Ancho ≈ $\theta \times 10^6$ m.`,
              unit: 'm',
              answer: 1550e-9 / 0.1 * 1e6,
              tol: 0.2,
              wrong: [{ v: 1.55, tol: 0.02, why: "Comprueba el tamaño del telescopio: 10 cm son 0,1 m." }],
              explain: r`$\theta \approx \frac{1.55 \times 10^{-6}}{0.1} = 1.55 \times 10^{-5}$ rad, y sobre $10^6$ m el haz se extiende hasta unos **15,5 m**. Una antena parabólica del mismo tamaño extendería su haz a lo largo de cientos de kilómetros. Estos haces estrechos permiten que los enlaces láser transporten muchos más datos con mucha menos potencia y hacen que sea muy difícil escucharlos a escondidas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ver moteado láser",
              prompt: r`Al apuntar con un láser a una pared, el lugar se verá granulado, con puntos brillantes que cambian cuando mueves la cabeza. ¿Qué causa esta **mota**?`,
              choices: [
                { t: "La luz coherente dispersada desde la pared rugosa interfiere, creando un patrón aleatorio de puntos brillantes y oscuros.", ok: true },
                { t: "Polvo en el aire", why: "Aparecen manchas en cualquier superficie rugosa, incluso en aire limpio." },
                { t: "El láser parpadea", why: "El patrón es estable en el tiempo; cambia cuando cambia tu punto de vista, porque es un patrón de interferencia." },
              ],
              explain: r`Cada protuberancia en la pared dispersa la luz con una longitud de trayectoria ligeramente diferente. Debido a que la luz láser es **coherente**, estas ondas interfieren, dando un patrón granulado aleatorio. La luz ordinaria, un revoltijo de ondas incoherentes, lo promedia. Speckle es una demostración vívida y cotidiana de coherencia.`,
            },
          ],
          recap: [
            "La luz láser es monocromática, coherente y colimada.",
            r`Distribución del haz $\theta \approx \lambda / D$: haces más anchos se distribuyen menos.`,
            "Los rayos concentrados pueden dañar los ojos, así que maneje los láseres con seguridad.",
          ],
        },
        {
          id: 'applications',
          title: "Láseres en acción",
          summary: "De la Luna al cero absoluto",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Midiendo la Luna",
              body: r`Los astronautas del Apolo dejaron **retrorreflectores** en la Luna, paneles de espejos en forma de cubo que envían la luz directamente de regreso al lugar de donde proviene. Los observatorios les disparan potentes pulsos láser y miden los débiles ecos. Incluso con un telescopio lanzando el haz, tiene varios kilómetros de ancho cuando llega a la Luna, y sólo un puñado de fotones regresan de cada pulso. Sin embargo, cronometrarlos proporciona una distancia entre la Tierra y la Luna de unos pocos **milímetros**.`,
            },
            {
              type: 'numeric',
              title: "Eco de la luna",
              widget: {
                kind: 'figure', h: 180, label: "Un pulso láser viaja desde la Tierra hasta un espejo en la Luna y regresa", maxWidth: 500,
                draw: () => {
                  return [Dw.circle([80, 90], 50, { fill: 'blue', stroke: 'blue' }), Dw.label(80, 96, "tierra", { size: 14, weight: 700, halo: false }),
                    Dw.circle([520, 90], 24, { fill: 'surface-2', stroke: 'ink-2' }), Dw.label(520, 140, "luna", { size: 14, weight: 700 }),
                    Dw.pointer(140, 74, 490, 74, 'coral', 3), Dw.label(310, 62, "fuera", { size: 13, color: 'coral' }),
                    Dw.pointer(490, 106, 140, 106, 'coral', 3), Dw.label(310, 128, "y de regreso", { size: 13, color: 'coral' }),
                    Dw.label(310, 166, "los 2,56 s cubren el viaje en ambos sentidos", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`Un pulso láser regresa de la Luna 2,56 s después de su envío. ¿Cuál es la distancia a la Luna, en km? (Utilice $c = 3.00 \times 10^5$ km/s.)`,
              hint: r`En 2,56 s la luz va **y regresa**. Distancia unidireccional $= \frac{c \times t}{2}$.`,
              unit: 'km',
              answer: 384000,
              tol: 1000,
              wrong: [{ v: 768000, tol: 1000, why: "El pulso viaja de ida **y regresa**: reduce a la mitad la distancia total." }, { v: 384000000, tol: 1000000, why: "Eso está en metros. Da la respuesta en kilómetros." }],
              explain: r`Ida y vuelta: $2.56 \times 3.00 \times 10^5 = 768{,}000$ km, por lo que la Luna está a unos **384.000 km** de distancia. Décadas de mediciones muestran que la Luna se está alejando de la Tierra unos **3,8 cm por año**, a medida que las mareas transfieren el giro de la Tierra a la órbita de la Luna.`,
            },
            {
              type: 'numeric',
              title: 'Blu-ray',
              prompt: r`Un reproductor de CD lee su disco con un láser de 780 nm; un reproductor de Blu-ray utiliza 405 nm. El punto más pequeño que puede crear una lente tiene un ancho proporcional a la longitud de onda, por lo que su **área** es como $\lambda^2$. ¿Aproximadamente cuántas veces más datos caben en la misma área? (1 decimal).`,
              hint: r`El área puntual va como $\lambda^2$, por lo que los datos por área van como $\frac{1}{\lambda^2}$: $\left(\frac{780}{405}\right)^2$.`,
              unit: '×',
              answer: (780 / 405) ** 2,
              tol: 0.06,
              wrong: [{ v: 780 / 405, tol: 0.03, why: "El área es como el cuadrado del ancho." }],
              explain: r`$\left(\frac{780}{405}\right)^2 \approx 3.7$. Blu-ray también utiliza una lente con un ángulo más amplio y una capa protectora más delgada, que en conjunto contienen alrededor de 35 veces más datos que un CD (25 GB frente a 0,7 GB).`,
            },
            {
              type: 'numeric',
              title: "Radar láser",
              prompt: r`El lidar de un vehículo autónomo envía un pulso láser que regresa 200 ns ($2 \times 10^{-7}$ s) después. ¿A qué distancia está el objeto, en metros? ($c = 3 \times 10^8$ m/s.)`,
              hint: r`El pulso viaja hacia el objeto y regresa, por lo que la distancia es $\frac{c \times t}{2}$.`,
              unit: 'm',
              answer: 3e8 * 200e-9 / 2,
              tol: 0.1,
              wrong: [{ v: 60, why: r`La luz va allí **y atrás**. A la mitad.` }],
              explain: r`Ida y vuelta: $3 \times 10^8 \times 2 \times 10^{-7} = 60$ m, por lo que el objeto está a **30 m** de distancia. Lidar dispara hasta millones de pulsos por segundo para construir un mapa 3D del entorno, cronometrando cada uno de ellos en menos de un nanosegundo.`,
            },
            {
              type: 'interactive',
              title: "Una mancha en la Luna",
              body: r`Incluso un haz perfecto se propaga por difracción hasta un punto de diámetro aproximadamente $2.44\,\lambda L / D$ a una distancia $L$, donde $D$ es el ancho del telescopio que lo envía. Para obtener luz verde (532 nm) hacia la Luna (384 400 km), encuentre el telescopio más pequeño que mantenga el punto dentro de **2 km**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 150, ymin: 0, ymax: 20, grid: false, height: 260, axes: { xlabel: "apertura del telescopio D (cm)", ylabel: "punto en la Luna (km)", xticks: 25, yticks: 4 },
                params: { D: { min: 2, max: 150, step: 1, value: 10, label: "apertura", color: 'teal', format: (v) => `${v} cm` } },
                curves: [{ f: (x) => (2.44 * 532e-9 * 3.844e8) / (x / 100) / 1000, color: 'violet', width: 3, from: 2 }, { f: () => 2, color: 'teal', dash: true }],
                points: [{ x: (p) => p.D, y: (p) => (2.44 * 532e-9 * 3.844e8) / (p.D / 100) / 1000, color: 'coral' }],
                readout: (p) => `diámetro del punto **${((2.44 * 532e-9 * 3.844e8) / (p.D / 100) / 1000).toFixed(2)} km** · dispersión del haz en ${((2.44 * 532e-9) / (p.D / 100) * 206265).toFixed(2)} segundos de arco`,
                goal: (p) => p.D === 25,
                hint: 'D = 2.44 λ L / (2,000 m).',
                solution: { D: 25 },
              },
              explain: r`Un telescopio de **25 cm** da un punto de 2 km. En la práctica, la atmósfera difumina mucho más el haz, por lo que incluso los telescopios de 1,5 m envían un punto de varios kilómetros de ancho, y sólo aproximadamente un fotón en $10^{17}$ regresa al detector. Sin embargo, cronometrar esos pocos fotones mide la distancia de la Luna en milímetros.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Enfriamiento con luz",
              prompt: r`Los láseres pueden enfriar átomos hasta millonésimas de grado del cero absoluto. ¿Cómo puede la luz **enfriar** algo?`,
              choices: [
                { t: "Los láseres sintonizados ligeramente por debajo de una transición atómica empujan con mayor fuerza a los átomos que se mueven hacia ellos, ralentizándolos.", ok: true },
                { t: "Los láseres son muy fríos.", why: "La luz no tiene temperatura en ese sentido. El truco utiliza impulsos de fotones." },
                { t: "Los láseres eliminan electrones de los átomos.", why: "Los átomos permanecen intactos. Se ralentizan al absorber fotones que se oponen a su movimiento." },
              ],
              explain: r`Cada fotón absorbido da un pequeño impulso. Sintonizado justo por debajo de la resonancia, el láser se desplaza **a** resonancia mediante Doppler sólo para los átomos que se mueven hacia él, por lo que preferentemente choca contra su movimiento. Con rayos provenientes de todas direcciones, los átomos se vuelven lentos: la temperatura es simplemente un movimiento aleatorio, por lo que esto se está enfriando. El enfriamiento por láser ganó el Premio Nobel de Física en 1997 y hace posible los relojes atómicos más precisos de la actualidad.`,
            },
          ],
          recap: [
            "El alcance del láser mide la distancia entre la Tierra y la Luna en milímetros.",
            "La Luna retrocede unos 3,8 cm por año.",
            "El enfriamiento por láser ralentiza los átomos con impulsos de fotones, alcanzando temperaturas de microkelvin.",
          ],
        },
      ],
    },
    {
      title: "Dentro de la cavidad",
      summary: "Modos, pulsos y medición con luz.",
      lessons: [
        {
          id: 'modes',
          title: "Modos y pulsos",
          summary: "Ondas estacionarias y bloqueo de modo",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Ondas entre espejos",
              body: r`Entre dos espejos separados por una distancia $L$, la luz solo puede formarse como una **onda estacionaria** con un número entero de medias longitudes de onda a lo largo de la cavidad, como la cuerda de una guitarra. Las frecuencias permitidas, llamadas **modos longitudinales**, están espaciadas uniformemente:
$$\Delta f = \frac{c}{2L}$$
Un láser emite sólo aquellos modos que se encuentran dentro de la gama de colores de su medio de ganancia.`,
            },
            {
              type: 'numeric',
              title: "Espaciado de modos",
              prompt: r`Un láser de helio-neón tiene espejos separados 30 cm. ¿Cuál es el espacio entre sus modos, en MHz? ($c = 3 \times 10^8$ m/s.)`,
              hint: r`$\Delta f = \frac{c}{2L}$ con $L = 0.3$ m. Divide por $10^6$ para MHz.`,
              unit: 'MHz',
              answer: 500,
              tol: 1,
              wrong: [{ v: 1000, why: r`El viaje de ida y vuelta es $2L$:$\Delta f = \frac{c}{2L}$.` }],
              explain: r`$\frac{3 \times 10^8}{2 \times 0.3} = 5 \times 10^8$ Hz $= 500$ MHz. La ganancia del neón abarca alrededor de 1,5 GHz, por lo que aproximadamente caben tres modos: el láser emite tres colores extremadamente parecidos a la vez, a menos que la cavidad esté diseñada para seleccionar solo uno.`,
            },
            {
              type: 'interactive',
              title: "Bloquear los modos",
              body: r`Si muchos modos oscilan con sus fases **bloqueadas** juntas, sus ondas se suman en pulsos cortos e intensos: un láser **de modo bloqueado**. El gráfico muestra la potencia de salida en dos viajes de ida y vuelta para los modos bloqueados del $N$. ¿Cuántos modos se necesitan para que los pulsos sean más cortos que una décima parte del espacio entre ellos?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2, ymin: 0, ymax: 1.05, grid: false, height: 260, axes: { xlabel: "tiempo (ida y vuelta)", ylabel: "potencia (relativa al pico)", xticks: 0.5, yticks: 0.5 },
                params: { N: { min: 1, max: 30, step: 1, value: 3, label: "modos bloqueados", color: 'violet' } },
                curves: [{ f: (t, p) => modeLock(t, p.N), color: 'violet', width: 2.5, n: 1200 }],
                readout: (p) => `Modo ${p.N}${p.N === 1 ? '' : 's'}: ancho de pulso ≈ **${(1 / p.N).toFixed(3)}** de un viaje de ida y vuelta · potencia máxima ${p.N}× el promedio`,
                goal: (p) => 1 / p.N < 0.1,
                hint: "El ancho del pulso es aproximadamente 1/N del tiempo de ida y vuelta.",
                solution: { N: 11 },
              },
              explain: r`El ancho del pulso es aproximadamente $\frac1N$ del tiempo de ida y vuelta, por lo que 11 o más modos dan pulsos inferiores a una décima. Los láseres reales de titanio y zafiro bloquean alrededor de un **millón** de modos, generando pulsos de sólo unos pocos femtosegundos ($10^{-15}$ s) de duración, lo suficientemente cortos como para filmar las reacciones químicas a medida que ocurren. Es el análisis de Fourier en acción: muchas frecuencias espaciadas uniformemente se suman a pulsos agudos.`,
            },
            {
              type: 'numeric',
              title: "Luz en un femtosegundo",
              prompt: r`¿Qué distancia recorre la luz en 5 femtosegundos ($5 \times 10^{-15}$ s)? (En micrómetros).`,
              unit: 'µm',
              answer: 3e8 * 5e-15 * 1e6,
              tol: 0.01,
              wrong: [{ v: 3e8 * 5e-15, tol: 1e-7, why: "Eso está en metros. Convertir a micrómetros (× 10⁶)." }],
              explain: r`$3 \times 10^8 \times 5 \times 10^{-15} = 1.5 \times 10^{-6}$ m $= 1.5$ µm: el pulso es un copo de luz más delgado que un cabello de ancho, de sólo un par de longitudes de onda de largo. El Premio Nobel de Física de 2023 fue para pulsos de attosegundos, mil veces más cortos aún.`,
            },
            {
              type: 'numeric',
              title: "Pulsos más cortos",
              prompt: r`Un pulso no puede ser más corto que aproximadamente uno en su distribución de frecuencias. Un láser con un ancho de banda de 10 THz ($10^{13}$ Hz) puede generar pulsos aproximadamente ¿qué tan cortos, en femtosegundos?`,
              unit: 'fs',
              answer: 100,
              explain: r`$\frac{1}{10^{13}}$ s $= 100$ fs. Los láseres de titanio y zafiro tienen anchos de banda de aproximadamente 100 THz, lo que permite pulsos de tan solo unos pocos femtosegundos, lo suficientemente rápidos como para filmar reacciones químicas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una regla hecha de colores",
              prompt: r`El espectro de un láser de modo bloqueado es un "peine" de frecuencias perfectamente espaciadas uniformemente. ¿Por qué este **peine de frecuencia** (Premio Nobel 2005) revolucionó la medición de precisión?`,
              choices: [
                { t: "Sus dientes actúan como una regla para la luz, vinculando las frecuencias ópticas con las frecuencias de radio que la electrónica puede contar.", ok: true },
                { t: "Hace que los láseres sean mucho más potentes.", why: "Los peines tienen que ver con la precisión, no con la potencia." },
                { t: "Produce un solo color puro.", why: "Lo contrario: cientos de miles de colores equidistantes." },
              ],
              explain: r`Las frecuencias ópticas (cientos de terahercios) son demasiado rápidas para contarlas directamente. Los dientes de un peine están espaciados por una frecuencia de radio que se puede contar, por lo que medir con un láser contra el diente más cercano da su frecuencia a 18 dígitos. Los peines hacen posibles los relojes atómicos ópticos y ayudan a los astrónomos a detectar las pequeñas oscilaciones Doppler de las estrellas con los planetas.`,
            },
          ],
          recap: [
            r`Los modos de cavidad están espaciados por $c/2L$.`,
            "El bloqueo de N modos en fase produce pulsos de aproximadamente 1/N del tiempo de ida y vuelta.",
            "Los peines de frecuencia convierten los láseres de modo bloqueado en reglas para la luz.",
          ],
        },
        {
          id: 'interferometry',
          title: "Medición con ondas de luz",
          summary: "Interferómetros del taller a LIGO.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Interferómetro de Michelson",
              body: r`Divide un rayo láser en dos, envía las mitades por dos brazos hasta los espejos y recombínalas. Si los dos caminos difieren en un número entero de longitudes de onda, las ondas llegan al paso y suman: **brillantes**. Media longitud de onda más y se cancelan: **oscuro**. Mover un espejo media longitud de onda (la luz va y viene) desplaza el patrón una franja completa.`,
            },
            {
              type: 'interactive',
              title: "Contando flecos",
              body: r`Mueve un espejo (en nanómetros) y observe el brillo en el detector. Con luz de 633 nm, encuentre el movimiento del espejo **más pequeño** que oscurece completamente la salida brillante.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 700, ymin: 0, ymax: 1.1, grid: false, height: 260, axes: { xlabel: "movimiento del espejo (nm)", ylabel: "brillo", xticks: 100, yticks: 0.5 },
                params: { d: { min: 0, max: 700, step: 0.5, value: 60, label: "espejo movido", color: 'coral', format: (v) => `${v.toFixed(1)} nm` } },
                curves: [{ f: (x) => Math.cos((2 * Math.PI * 2 * x) / 633 / 2) ** 2, color: 'violet', width: 3, n: 400 }],
                points: [{ x: (p) => p.d, y: (p) => Math.cos((2 * Math.PI * p.d) / 633) ** 2, color: 'coral' }],
                readout: (p) => { const b = Math.cos((2 * Math.PI * p.d) / 633) ** 2; return `diferencia de trayectoria ${(2 * p.d).toFixed(1)} nm = longitudes de onda ${((2 * p.d) / 633).toFixed(3)} · brillo **${(100 * b).toFixed(0)}%**`; },
                goal: (p) => Math.cos((2 * Math.PI * p.d) / 633) ** 2 < 0.003 && p.d < 200,
                hint: "La luz viaja hacia el espejo y regresa, por lo que moverla d cambia el camino en 2 d.",
                solution: { d: 158.5 },
              },
              explain: r`Un cuarto de longitud de onda, aproximadamente **158 nm**, cambia la trayectoria en media longitud de onda y convierte el brillo en oscuro. Por lo tanto, un interferómetro resuelve movimientos mucho más pequeños que la longitud de onda de la luz misma, razón por la cual es la herramienta elegida para medir distancias diminutas.`,
            },
            {
              type: 'numeric',
              title: "Un milímetro de flecos",
              prompt: r`En el interferómetro de Michelson, un espejo se mueve 1 mm. ¿Cuántas franjas brillantes pasan por el detector con luz de 633 nm? (Número entero más cercano).`,
              hint: r`Cada franja significa que el espejo se movió media longitud de onda. Cuenta cuántas medias longitudes de onda (316,5 nm) caben en 1 mm $= 10^6$ nm.`,
              unit: "flecos",
              answer: Math.round((2 * 1e-3) / 633e-9),
              tol: 2,
              wrong: [{ v: Math.round(1e-3 / 633e-9), tol: 2, why: "El camino cambia el doble del movimiento del espejo." }],
              explain: r`Cambio de trayectoria $2 \times 1$ mm $= 2$ mm, y franjas $\frac{2 \times 10^{-3}}{633 \times 10^{-9}} \approx 3160$. Contar franjas electrónicamente convierte un láser en una regla extraordinariamente precisa: así se calibran las máquinas herramienta y los equipos de fabricación de chips.`,
            },
            {
              type: 'mcq',
              title: "LIGO otra vez",
              prompt: r`LIGO es un interferómetro de Michelson con brazos de 4 km. Una onda gravitacional cambia la longitud del brazo aproximadamente $4 \times 10^{-18}$ m. Eso es mucho más pequeño que una longitud de onda de luz. ¿Cómo se puede detectar?`,
              choices: [
                { t: "La luz rebota cientos de veces y el detector mide pequeñas fracciones de una franja con un láser muy potente y estable.", ok: true },
                { t: "Cuenta flecos enteros, como el ejemplo milimétrico.", why: "El cambio es de unas pocas billonésimas de longitud de onda. Detectarlo requiere una enorme potencia lumínica y repetidos rebotes." },
                { t: "Utiliza rayos X, que tienen longitudes de onda más cortas.", why: "LIGO utiliza luz infrarroja (1064 nm). La sensibilidad proviene de la potencia, los rebotes y el control del ruido." },
              ],
              explain: r`La luz se almacena en cada brazo durante cientos de viajes de ida y vuelta, multiplicando el efecto, y con cientos de kilovatios circulando, las estadísticas de fotones son lo suficientemente buenas como para detectar cambios de alrededor de una milmillonésima de franja. Había que controlar todas las fuentes de ruido, desde las sacudidas sísmicas hasta la vibración cuántica de la propia luz.`,
            },
            {
              type: 'numeric',
              title: "Leyendo los márgenes",
              prompt: r`Con una luz de 633 nm, 200 franjas brillantes pasan por el detector mientras se desliza un espejo. Cada franja significa que el espejo se movió media longitud de onda. ¿Qué distancia se movió el espejo, en micrómetros? (1 decimal).`,
              unit: 'µm',
              answer: 200 * 0.633 / 2,
              tol: 0.05,
              wrong: [{ v: 126.6, tol: 0.1, why: "Cada franja es media longitud de onda del movimiento del espejo, porque la luz viaja de ida y vuelta." }],
              explain: r`$200 \times \frac{633\ \text{nm}}{2} = 63.3$ µm, un poco menos que el ancho de un cabello, medido simplemente contando. La interpolación entre franjas reduce esto a nanómetros, que es como las etapas que posicionan las obleas de silicio en las fábricas de chips saben dónde están.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Luz exprimida",
              prompt: r`Con la sensibilidad de LIGO, los tiempos aleatorios de llegada de los fotones (**ruido de disparo**) limitan la medición. Desde 2019 LIGO inyecta "luz exprimida". ¿Qué hace apretar?`,
              choices: [
                { t: "Reduce la incertidumbre en la fase de la luz, que mide LIGO, al aumentar la incertidumbre en su amplitud, que importa menos.", ok: true },
                { t: "Elimina toda incertidumbre cuántica de la luz.", why: "El principio de incertidumbre lo prohíbe. La compresión mueve la incertidumbre de una cantidad a otra." },
                { t: "Aprieta los espejos para mantenerlos quietos.", why: "Es el estado cuántico de la luz lo que se exprime, no los espejos." },
              ],
              explain: r`El principio de Heisenberg limita el **producto** de las incertidumbres, no cada una por separado. La luz exprimida intercambia ruido de amplitud adicional por menos ruido de fase, mejorando la sensibilidad de LIGO y permitiéndole detectar muchas más fusiones de agujeros negros cada año: la óptica cuántica puesta a trabajar en la frontera de la astronomía.`,
            },
          ],
          recap: [
            "Un interferómetro convierte las diferencias de trayectoria en cambios de brillo.",
            "Al mover un espejo λ/2 se desplaza una franja, por lo que se pueden medir pequeños movimientos.",
            "LIGO combina alta potencia, muchos rebotes y luz reducida para detectar 10⁻¹⁸ m.",
          ],
        },
        {
          id: 'focusing',
          title: "Enfocando un láser",
          summary: "Pequeños puntos, enormes intensidades.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "¿Qué tan pequeño es un lugar?",
              body: r`Un rayo láser se puede enfocar con mucha más precisión que la luz ordinaria, pero la difracción aún establece un límite. Para un haz de radio $w$ que ingresa a una lente de distancia focal $f$, el punto enfocado (la **cintura del haz**) tiene un radio de aproximadamente
$$w_0 \approx \frac{\lambda f}{\pi w}.$$
Un haz más amplio o una distancia focal más corta dan como resultado un punto más pequeño. Concentrar el poder en un área pequeña proporciona **intensidades** enormes, suficientes para cortar acero.`,
            },
            {
              type: 'numeric',
              title: "Intensidad",
              prompt: r`Un haz de 1 W se enfoca en un punto de radio de 10 µm. ¿Cuál es la intensidad $\frac{P}{\pi w_0^2}$, en megavatios por centímetro cuadrado? (2 decimales.)`,
              hint: r`Área $= \pi w_0^2$ con $w_0 = 10$ µm $= 10^{-3}$ cm. $\frac{1\ \text{W}}{\text{área}}$ da W/cm²; divida por $10^6$ para MW/cm².`,
              unit: "megavatios/cm²",
              answer: 1 / (Math.PI * (10e-4) ** 2) / 1e6,
              tol: 0.01,
              explain: r`$\pi (10^{-3}\ \text{cm})^2 = 3.14 \times 10^{-6}$ cm², entonces $I \approx 3.2 \times 10^5$ W/cm² $= 0.32$ MW/cm²: aproximadamente 3.000 veces la intensidad de la luz solar enfocada por una gran lupa.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige la lente",
              prompt: r`Un rayo láser de 1.064 nm y 3 mm de radio se enfoca mediante una lente. Elige la distancia focal que proporcione un radio de punto de **10 µm**. El gráfico muestra el radio del haz cerca del foco.`,
              widget: {
                kind: 'graph', xmin: -1.5, xmax: 1.5, ymin: -60, ymax: 60, grid: false, height: 260, axes: { xlabel: "distancia desde el foco (mm)", ylabel: "radio del haz (μm)", xticks: 0.5, yticks: 20, xAt: -1.5, yAt: -60 },
                params: { f: { min: 20, max: 200, step: 0.1, value: 150, label: "distancia focal", color: 'coral', format: (v) => `${v.toFixed(1)} mm` } },
                curves: [{ f: () => 0, color: 'muted', width: 1.5 }, { f: (z, p) => { const w0 = (1.064e-3 * p.f) / (Math.PI * 3) * 1000, zr = (Math.PI * (w0 / 1000) ** 2) / 1.064e-3; return w0 * Math.sqrt(1 + (z / zr) ** 2); }, color: 'coral', width: 3 }, { f: (z, p) => { const w0 = (1.064e-3 * p.f) / (Math.PI * 3) * 1000, zr = (Math.PI * (w0 / 1000) ** 2) / 1.064e-3; return -w0 * Math.sqrt(1 + (z / zr) ** 2); }, color: 'coral', width: 3 }, { f: () => 10, color: 'teal', dash: true }, { f: () => -10, color: 'teal', dash: true }],
                readout: (p) => { const w0 = (1.064e-3 * p.f) / (Math.PI * 3) * 1000, zr = (Math.PI * (w0 / 1000) ** 2) / 1.064e-3; return `Radio del punto **${w0.toFixed(2)} µm** · permanece enfocado sobre ±${(zr * 1000).toFixed(0)} µm (rango Rayleigh)`; },
                goal: (p) => Math.abs((1.064e-3 * p.f) / (Math.PI * 3) * 1000 - 10) < 0.05,
                hint: r`$f = \frac{\pi w w_0}{\lambda} = \frac{\pi \times 3\ \text{mm} \times 10\ \mu\text{m}}{1.064\ \mu\text{m}}$.`,
                solution: { f: 88.6 },
              },
              explain: r`$f = \frac{\pi \times 3 \times 10^{-3} \times 10 \times 10^{-6}}{1.064 \times 10^{-6}} \approx 89$ mm. Observa la compensación en la trama: los puntos más estrechos se extienden nuevamente más rápidamente, por lo que el enfoque es nítido sólo en una distancia corta.`,
            },
            {
              type: 'mcq',
              title: "Aún más pequeño",
              prompt: r`Necesitas un punto la mitad de grande con la misma lente. ¿Qué podrías hacer?`,
              choices: [
                { t: "Expanda el haz al doble del radio anterior a la lente (o use luz de la mitad de la longitud de onda)", ok: true },
                { t: "Utiliza un láser más potente", why: "El poder no cambia el tamaño del spot, sólo su intensidad." },
                { t: "Utiliza una distancia focal más larga", why: r`$w_0 \propto f$: una distancia focal más larga hace que el punto sea más grande.` },
              ],
              explain: r`$w_0 \propto \frac{\lambda f}{w}$: duplicar el haz de entrada (con un "expansor de haz") reduce a la mitad el punto. Por eso también el Blu-ray utiliza una longitud de onda más corta que los DVD.`,
            },
            {
              type: 'numeric',
              title: "Profundidad de enfoque",
              prompt: r`El **rango Rayleigh** $z_R = \frac{\pi w_0^2}{\lambda}$ es la distancia a la que el haz permanece enfocado en cada lado de la cintura. Para $w_0 = 10$ µm y $\lambda = 1.064$ µm, ¿qué es $z_R$ en milímetros? (2 decimales.)`,
              unit: 'mm',
              answer: (Math.PI * (10e-6) ** 2) / 1.064e-6 * 1000,
              tol: 0.01,
              explain: r`$z_R = \frac{\pi \times (10^{-5})^2}{1.064 \times 10^{-6}} \approx 0.30$ mm. Una cortadora láser debe mantener la superficie de la hoja a una fracción de milímetro del foco.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Reducir el lugar a la mitad",
              prompt: r`Si el radio del punto $w_0$ se reduce a la mitad, ¿en qué factor cambia el alcance de Rayleigh? (Ingrese un decimal).`,
              answer: 0.25,
              tol: 0.001,
              wrong: [{ v: 0.5, why: r`$z_R \propto w_0^2$.` }],
              explain: r`$z_R \propto w_0^2$, por lo que reducir a la mitad el punto equivale a un cuarto de la profundidad de enfoque. El enfoque nítido y el enfoque prolongado van en direcciones opuestas, una limitación en todo, desde los microscopios hasta la cirugía ocular.`,
            },
          ],
          recap: [
            r`Radio de punto enfocado $w_0 \approx \lambda f / (\pi w)$: los haces más anchos se enfocan más estrechamente.`,
            "Los pequeños puntos dan enormes intensidades y se utilizan para cortar y soldar.",
            r`La profundidad de enfoque $z_R = \pi w_0^2/\lambda$ se reduce con el cuadrado del tamaño del punto.`,
          ],
        },
      ],
    },
  ],
};
