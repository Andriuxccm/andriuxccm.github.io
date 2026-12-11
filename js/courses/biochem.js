import { fix } from '../lib/svg.js';
import { r, FS, bars, view } from './_chem.js';

// ---------- Michaelis–Menten ----------
const MM_DATA = [[0.5, 2.1], [1, 3.2], [2, 5.1], [4, 6.6], [8, 8.1], [16, 8.8]];
const mmErr = (V, K) => MM_DATA.reduce((t, [S, v]) => t + (v - (V * S) / (K + S)) ** 2, 0);

// ---------- DNA base pairing ----------
const BASES = ['A', 'T', 'G', 'C'];
const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
function dnaPuzzle(top) {
  const params = {};
  top.split('').forEach((_, i) => { params['b' + i] = { min: 0, max: 3, step: 1, value: 0, label: `Base ${i + 1}`, format: (v) => BASES[v], control: 'buttons' }; });
  const n = top.length;
  const COL = { A: 'var(--coral)', T: 'var(--amber)', G: 'var(--teal)', C: 'var(--blue)' };
  return {
    kind: 'graph', xmin: 0, xmax: n, ymin: 0, ymax: 4, grid: false, axes: false, height: 230, stackSliders: false,
    params,
    extra: ({ plot, p, s }) => {
      const out = [];
      out.push(s('path', { d: `M${plot.X(0.2)} ${plot.Y(3.3)}H${plot.X(n - 0.2)}M${plot.X(0.2)} ${plot.Y(0.7)}H${plot.X(n - 0.2)}`, stroke: 'var(--ink-3)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
      top.split('').forEach((b, i) => {
        const bot = BASES[p['b' + i]], ok = PAIR[b] === bot, x = plot.X(i + 0.5);
        const hb = ok ? (b === 'G' || b === 'C' ? 3 : 2) : 0;
        for (let k = 0; k < hb; k++) out.push(s('line', { x1: x - 8 * (hb - 1) + 16 * k, x2: x - 8 * (hb - 1) + 16 * k, y1: plot.Y(2.35), y2: plot.Y(1.65), stroke: 'var(--ink-3)', 'stroke-width': 2.5, 'stroke-dasharray': '3 4' }));
        if (!ok) out.push(s('text', { x, y: plot.Y(2) + 8, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--error);${FS(20)}`, text: '×' }));
        out.push(s('rect', { x: x - 20, y: plot.Y(3.3), width: 40, height: plot.Y(2.4) - plot.Y(3.3), rx: 8, style: `fill:${COL[b]}` }));
        out.push(s('text', { x, y: plot.Y(2.85) + 7, 'text-anchor': 'middle', style: `fill:#fff;font-weight:700;${FS(18)}`, text: b }));
        out.push(s('rect', { x: x - 20, y: plot.Y(1.6), width: 40, height: plot.Y(0.7) - plot.Y(1.6), rx: 8, style: `fill:${COL[bot]}` }));
        out.push(s('text', { x, y: plot.Y(1.15) + 7, 'text-anchor': 'middle', style: `fill:#fff;font-weight:700;${FS(18)}`, text: bot }));
      });
      return out;
    },
    readout: (p) => { const bad = top.split('').filter((b, i) => PAIR[b] !== BASES[p['b' + i]]).length; return bad ? `${bad} par no coincidente${bad > 1 ? 's' : ''}` : "Cada par coincide ✓"; },
    goal: (p) => (top.split('').every((b, i) => PAIR[b] === BASES[p['b' + i]]) ? true : { ok: false, msg: "Algunas bases no se emparejan. A se empareja con T, G con C." }),
    solution: Object.fromEntries(top.split('').map((b, i) => ['b' + i, BASES.indexOf(PAIR[b])])),
  };
}

// ---------- melting a stretch of DNA: the A–T end opens first, the G–C end holds on ----------
const MELT_SEQ = 'ATTATAATGCGGCC';
const MELT_PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
// each pair's local melting temperature: A–T stretch near 70 °C, G–C stretch near 89 °C, the very ends a little lower
const MELT_TM = [...MELT_SEQ].map((b, i) => (i < 8 ? 70 : 89) + (i === 0 || i === 13 ? -3 : 0) + ((i * 7) % 3) - 1);
const meltT = (t) => 50 + 50 * Math.min(1, Math.max(0, t / 10));
const meltOpen = (i, T) => 1 / (1 + Math.exp(-(T - MELT_TM[i]) / 1.3));
const MELT_COL = { A: 'var(--blue)', T: 'var(--amber)', G: 'var(--teal)', C: 'var(--coral)' };

// ---------- phospholipids scattered in water, settling into a bilayer ----------
const LIP_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const LIPIDS = (() => {
  let seed = 53;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const out = [];
  for (const top of [true, false]) for (let k = 0; k < 12; k++) {
    // target: heads out (up for the top sheet, down for the bottom one), tails meeting in the middle
    out.push({ tx: 0.95 + k * 0.735 + (top ? 0 : 0.37), ty: top ? 3.65 : 1.75, ta: top ? -90 : 90, sx: 0.6 + rnd() * 8.8, sy: 0.6 + rnd() * 4.6, sa: rnd() * 360, delay: rnd() * 3.2, ph: rnd() * 6.28 });
  }
  return out;
})();

// ---------- ATP synthase: protons turn a ring of 8; every third of a turn, the head releases one ATP ----------
const SYN_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
// rotor angle (degrees): 45° per proton, each step quick then a pause
const synAngle = (t) => { const k = Math.max(0, t) / 0.55, n = Math.floor(k); return 45 * (n + SYN_SM((k - n) / 0.5)); };

export default {
  id: 'biochem',
  subject: 'physics',
  title: "Las moléculas de la vida",
  level: "Intermedio",
  cover: 'biochem',
  tagline: "Doble una proteína, empareje ADN, ajuste la curva de velocidad de una enzima y siga la energía contenida en el azúcar y la grasa.",
  description: r`Los seres vivos están formados por un puñado de bloques de construcción moleculares ensartados en enormes cadenas. Descubra cómo los aminoácidos se unen a las proteínas y luego doble usted mismo las cadenas de proteínas en una rejilla, alejando las perlas aceitosas del agua como lo hacen las proteínas reales. Empareje las bases del ADN, ajuste la curva de velocidad de una enzima, vea por qué las moléculas parecidas al jabón construyen paredes celulares por sí mismas y rastree la energía en una molécula de azúcar hasta llegar al ATP.`,
  prereq: "Química orgánica, y Fuerzas intermoleculares",
  chapters: [
    {
      title: "Proteínas",
      summary: "Cadenas que se pliegan solas.",
      lessons: [
        {
          id: 'building-blocks',
          title: "Los componentes básicos de la vida",
          summary: "Piezas pequeñas, cadenas largas",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Cuatro familias",
              body: r`Casi todo lo que hay en una célula pertenece a cuatro familias de moléculas:
- **proteínas**, cadenas de aminoácidos (enzimas, músculo, cabello),
- **ácidos nucleicos**, cadenas de nucleótidos (ADN y ARN),
- **hidratos de carbono**, azúcares y sus cadenas (glucosa, almidón, celulosa),
- **lípidos**, grasas y aceites (membranas, depósitos de energía).

Los tres primeros son **polímeros** formados por **condensación**: cada enlace une dos piezas y libera una molécula de agua. La digestión hace lo contrario, agregando agua para romper los enlaces (hidrólisis).`,
            },
            {
              type: 'explain',
              title: "El enlace peptídico",
              body: r`Los aminoácidos tienen un grupo amino ($\mathrm{NH_2}$) en un extremo y un ácido carboxílico (COOH) en el otro. El ácido de uno se une a la amina del siguiente, perdiendo agua y formando un **enlace peptídico**, C(=O)–NH. Aquí se unen dos glicinas:`,
              widget: view('NCC(=O)NCC(=O)O', { h: 170, style: 'skeletal', bond: 62 }),
            },
            {
              type: 'numeric',
              title: "Contar el agua",
              prompt: r`¿Cuántas moléculas de agua se liberan cuando 100 aminoácidos se unen en una sola cadena proteica?`,
              answer: 99,
              wrong: [{ v: 100, why: "Una cadena de 100 cuentas tiene 99 eslabones entre sí." }],
              explain: r`99 enlaces, uno de agua cada uno. Una proteína típica tiene aproximadamente 300 aminoácidos; el más grande, la titina en el músculo, tiene alrededor de 34.000.`,
            },
            {
              type: 'order',
              title: "De pequeño a enorme",
              prompt: "Ordénelos por masa molar, el más pequeño primero.",
              items: ["Agua (18)", "Glucosa (180)", 'ATP (507)', "Hemoglobina (alrededor de 64.500)", "El ADN de un cromosoma humano (aproximadamente 10¹¹)"],
              explain: r`Las moléculas biológicas abarcan diez órdenes de magnitud, desde agua hasta moléculas de ADN de varios centímetros de largo si se estiran.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tantas proteínas",
              prompt: r`Con 20 tipos de aminoácidos, ¿cuántas secuencias diferentes de longitud 100 son posibles? Da la respuesta como una potencia de diez, $10^x$: ¿cuánto es $x$, redondeado al número entero más cercano?`,
              hint: r`Escribe 20 como una potencia de diez: $20 = 10^{\log_{10} 20} \approx 10^{1.30}$. Entonces $20^{100} = (10^{1.30})^{100}$.`,
              answer: 130,
              tol: 0.6,
              wrong: [{ v: 2000, why: "No 20 × 100: cada posición tiene 20 opciones de forma independiente, por lo que es 20 elevado a 100." }],
              explain: r`$20^{100} = 10^{100 \log_{10} 20} = 10^{130}$, mucho más que el número de átomos en el universo observable ($\sim 10^{80}$). La evolución ha explorado sólo un pequeño rincón del espacio de las proteínas.`,
            },
          ],
          recap: [
            "Proteínas, ácidos nucleicos, carbohidratos, lípidos.",
            "La condensación une monómeros (liberando agua); la hidrólisis los divide.",
          ],
        },
        {
          id: 'amino',
          title: "Aminoácidos",
          summary: "Veinte cadenas laterales",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Misma columna vertebral, diferentes cadenas laterales",
              body: r`Los 20 aminoácidos comparten la misma columna vertebral, $\mathrm{H_2N{-}CH(R){-}COOH}$, y se diferencian solo en la **cadena lateral** R. Algunas cadenas laterales son aceitosas (**hidrófobas**: leucina, valina, fenilalanina), algunas son polares o cargadas (**hidrófilas**: serina, lisina, aspartato). Esta mezcla de perlas aceitosas y acuosas es lo que hace que las proteínas se doblen.`,
              widget: view('CC(C)CC(N)C(=O)O', { h: 170, style: 'skeletal', bond: 60, extra: ({ s }) => [s('text', { x: 300, y: 160, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-3);${FS(13)}`, text: "leucina: una cadena lateral aceitosa y ramificada" })] }),
            },
            {
              type: 'multi',
              title: "¿Grasa o no?",
              prompt: "¿Cuáles de estas cadenas laterales son hidrofóbicas?",
              choices: [
                { t: r`Valina, $\mathrm{{-}CH(CH_3)_2}$`, ok: true },
                { t: r`Fenilalanina, un anillo de benceno.`, ok: true },
                { t: r`Leucina, $\mathrm{{-}CH_2CH(CH_3)_2}$`, ok: true },
                { t: r`Serina, $\mathrm{{-}CH_2OH}$`, why: "El OH puede formar enlaces de hidrógeno con el agua." },
                { t: r`Lisina, $\mathrm{{-}(CH_2)_4NH_3^+}$`, why: "Termina en un grupo cargado que ama el agua." },
              ],
              explain: r`Las cadenas laterales (y los anillos) de los hidrocarburos son aceitosos. Los grupos OH, $\mathrm{NH_3^+}$ y $\mathrm{COO^-}$ hacen que las cadenas laterales sean hidrófilas.`,
            },
            {
              type: 'order',
              title: "Niveles de estructura",
              prompt: "Ordene los niveles de estructura de las proteínas del más simple al más complejo.",
              items: ["Primario: la secuencia de aminoácidos.", "Secundario: hélices y láminas sostenidas por enlaces de hidrógeno principales.", "Terciario: toda la cadena doblada en forma 3D", "Cuaternario: varias cadenas plegadas que encajan entre sí."],
              explain: r`La hemoglobina muestra los cuatro: su secuencia se pliega en hélices, cada cadena se pliega en una globina compacta y cuatro globinas se ensamblan en la unidad transportadora de oxígeno.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una letra cambiada",
              prompt: "En la anemia falciforme, un único glutamato (cargado) de la hemoglobina se reemplaza por valina (aceitosa). ¿Por qué es importante un cambio tan pequeño?",
              choices: [
                { t: "La mancha aceitosa en la superficie hace que las moléculas de hemoglobina se unan formando fibras.", ok: true },
                { t: "Cambia la fórmula de la proteína para que no pueda transportar oxígeno en absoluto.", why: "Todavía transporta oxígeno; el problema es la agregación." },
                { t: "La valina es tóxica", why: "La valina es un aminoácido normal que se encuentra en todas las proteínas." },
              ],
              explain: r`Una cadena lateral aceitosa en el exterior de la proteína busca otras superficies aceitosas, por lo que las moléculas de hemoglobina desoxigenada se acumulan en fibras largas que doblan los glóbulos rojos hasta formar hoces. Un aminoácido de 146: química a escala de una sola cadena lateral.`,
            },
          ],
          recap: [
            "Todos los aminoácidos comparten una columna vertebral; las cadenas laterales difieren.",
            "Las cadenas laterales hidrofóbicas versus hidrofílicas impulsan el plegado.",
          ],
        },
        {
          id: 'folding',
          title: "Plegado de proteínas",
          summary: "Ocultar las cuentas aceitosas",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "El efecto hidrofóbico",
              body: r`Las moléculas de agua alrededor de una cadena lateral aceitosa no pueden formar enlaces de hidrógeno con ella, por lo que se ven obligadas a entrar en jaulas ordenadas, lo que supone un coste de entropía. Doblar la cadena de modo que las cadenas laterales aceitosas se agrupen en el medio, lejos del agua, libera esas moléculas de agua. Ese **efecto hidrofóbico** es la fuerza principal para plegar una proteína.

Un modelo de juguete clásico (el modelo HP) coloca la cadena en una cuadrícula: las cuentas naranjas son aceitosas (H), las azules son polares (P). Cada par de cuentas naranjas que se tocan, excepto las vecinas a lo largo de la cadena, es un **contacto** que vale un poco de energía. Toca una cuenta para doblar la cadena allí; toque nuevamente para doblarlo hacia el otro lado y una tercera vez para enderezarlo.`,
            },
            {
              type: 'interactive',
              title: "Un pequeño pliegue",
              prompt: r`Dobla esta cadena de siete cuentas para hacer **2** contactos aceitosos.`,
              widget: { kind: 'fold', seq: 'HPPHPPH', target: 2, solution: 'LLSRR', h: 280 },
              explain: r`Doblarlo en una forma compacta une las cuentas de los extremos con la cuenta aceitosa del medio. Incluso esta cadena corta tiene muchas formas posibles; sólo un par son los mejores.`,
            },
            {
              type: 'interactive',
              title: "Diez cuentas",
              prompt: r`Dobla esta cadena para hacer **4** contactos aceitosos.`,
              widget: { kind: 'fold', seq: 'HPHPPHHPHH', target: 4, solution: 'LSLLRSLL', h: 320 },
              explain: r`Las cuentas naranjas se juntan en un pequeño núcleo mientras que las azules permanecen en el exterior, en contacto con el agua. Las proteínas reales hacen esto con cientos de residuos, en milisegundos.`,
            },
            {
              type: 'mcq',
              title: "La paradoja de Levinthal",
              prompt: "Una proteína de 100 residuos podría tomar aproximadamente formas 3¹⁰⁰ ≈ 10⁴⁷. Probar una por picosegundo llevaría mucho más tiempo que la edad del universo, pero las proteínas se pliegan en milisegundos. ¿Cómo?",
              choices: [
                { t: "No buscan al azar: primero se forman pequeños pliegues locales que guían al resto cuesta abajo", ok: true },
                { t: "Las proteínas prueban todas las formas en paralelo.", why: "Una sola molécula sólo puede tener una forma a la vez." },
                { t: "La mayoría de las proteínas nunca se pliegan.", why: "La mayoría de las proteínas se pliegan de manera confiable en una sola forma." },
              ],
              explain: r`El panorama energético tiene forma de embudo: casi cada movimiento que entierra un residuo aceitoso o crea un enlace de hidrógeno va cuesta abajo hacia el pliegue nativo. Predecir la forma final a partir de la secuencia fue resuelto, en gran medida, por el programa AlphaFold en 2020 (Premio Nobel 2024).`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Un punto de referencia famoso",
              prompt: r`Esta secuencia de 20 cuentas es una prueba estándar para algoritmos de plegado; el mejor pliegue posible tiene 9 contactos. Obtenga al menos **8**.`,
              widget: { kind: 'fold', seq: 'HPHPPHHPHPPHPHHPPHPH', target: 8, solution: 'LSLLRRLSLLRLRRLLSL', h: 360 },
              explain: r`Los mejores pliegues envuelven la cadena alrededor de un núcleo aceitoso de unas diez cuentas de color naranja. Las computadoras los encuentran mediante búsqueda; Los científicos ciudadanos que juegan al juego **Foldit** incluso han superado a los algoritmos de proteínas reales.`,
            },
          ],
          recap: [
            "Las cadenas laterales aceitosas se agrupan en el interior; los polares se enfrentan al agua.",
            "El efecto hidrofóbico tiene que ver principalmente con la entropía del agua.",
            "Las proteínas despliegan un embudo de energía, no mediante una búsqueda aleatoria.",
          ],
        },
        {
          id: 'enzymes',
          title: "Enzimas",
          summary: "Catalizadores hechos de proteínas.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Un bolsillo que cabe",
              body: r`Las enzimas son catalizadores de proteínas. Su forma plegada deja un bolsillo, el **sitio activo**, que mantiene una molécula particular (el **sustrato**) en la posición y el entorno eléctrico correctos, lo que reduce la energía de activación de su reacción. Algunas aceleran las reacciones en un factor de $10^{17}$ (ver Reacciones químicas).

A medida que aumenta la concentración de sustrato, la velocidad aumenta y luego se estabiliza, una vez que cada molécula de enzima está ocupada. Michaelis y Menten (1913) lo describieron como
$$v = \frac{V_{\max}[S]}{K_m + [S]}$$`,
            },
            {
              type: 'interactive',
              title: "Ajustar la curva",
              prompt: r`Estas son tasas medidas. Ajusta $V_{\max}$ y $K_m$ hasta que la curva se ajuste a los datos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 17, ymin: 0, ymax: 12, height: 320, grid: false, stackSliders: true,
                axes: { xticks: 4, yticks: 2, xlabel: "[S] (mm)", ylabel: "tasa v", yAt: 0, xAt: 0 },
                params: {
                  V: { min: 4, max: 16, step: 0.2, value: 6, label: "Vmáx", color: 'violet' },
                  K: { min: 0.5, max: 6, step: 0.1, value: 4.5, label: 'Km', color: 'coral', format: (v) => `${fix(v, 1)} mM` },
                },
                curves: [{ f: (x, p) => (p.V * x) / (p.K + x), color: 'violet' }, { f: (x, p) => p.V, color: 'muted', dash: true }],
                points: MM_DATA.map(([x, y]) => ({ x: () => x, y: () => y, color: 'coral' })),
                readout: (p) => `inadaptado ${fix(mmErr(p.V, p.K), 2)}`,
                goal: (p) => (mmErr(p.V, p.K) < 0.35 ? true : { ok: false, msg: "A la curva le faltan algunos puntos: intente hacer coincidir primero la meseta (Vmax) y luego la pendiente (Km)." }),
                solution: { V: 10, K: 2 },
              },
              explain: r`$V_{\max} \approx 10$ y $K_m \approx 2$ mM. La línea discontinua es $V_{\max}$, el techo; $K_m$ es la concentración a la que la enzima funciona a la mitad de su velocidad, una medida de con qué fuerza agarra su sustrato ($K_m$ más pequeña, más apretada).`,
            },
            {
              type: 'numeric',
              title: "Media velocidad",
              prompt: r`En $[S] = K_m$, ¿qué fracción de $V_{\max}$ es la tasa?`,
              answer: 0.5,
              tol: 0.001,
              explain: r`$v = V_{\max}K_m/(K_m + K_m) = V_{\max}/2$. Ésa es la definición de $K_m$ en la práctica: léase como la concentración que da la mitad de la tasa máxima.`,
            },
            {
              type: 'mcq',
              title: "Un inhibidor competitivo",
              prompt: "Un fármaco que se parece al sustrato compite por el sitio activo. ¿Qué pasa con la curva de tipos?",
              choices: [
                { t: "Se eleva más lentamente (km aparentes más grandes), pero todavía hay suficiente sustrato que alcanza la misma Vmax.", ok: true },
                { t: "La Vmax baja y los Km se mantienen igual", why: "Se trata de inhibición no competitiva, en la que el inhibidor se une a otra parte." },
                { t: "Nada cambia", why: "Los sitios activos ocupados no pueden funcionar." },
              ],
              explain: r`Inunde la enzima con sustrato y superará al inhibidor, por lo que $V_{\max}$ no cambia, pero se necesita más sustrato para alcanzar la mitad de la velocidad. Muchos medicamentos funcionan de esta manera (consulte Diseño de medicamentos).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Demasiado caliente",
              prompt: "La mayoría de las enzimas humanas funcionan más rápidamente cerca de los 37 °C y disminuyen drásticamente por encima de los 45 °C. ¿Por qué, si las reacciones normalmente se aceleran con la temperatura?",
              choices: [
                { t: "El calor desdobla la proteína (desnaturalización), destruyendo el sitio activo.", ok: true },
                { t: "El sustrato se evapora", why: "El sustrato se disuelve y permanece ahí; la forma de la enzima es lo que falla." },
                { t: "Las enzimas solo funcionan a la temperatura corporal por definición", why: "Las bacterias de las aguas termales tienen enzimas que funcionan a 80 °C o más." },
              ],
              explain: r`El plegado se mantiene unido gracias a muchas interacciones débiles; demasiado calor los sacude. Las enzimas de las bacterias de las aguas termales son extra estables, razón por la cual una de ellas (Taq polimerasa, 72 °C) impulsa la prueba de PCR.`,
            },
          ],
          recap: [
            "Las enzimas reducen la energía de activación en un sitio activo moldeado.",
            "v = Vmáx[S]/(Km + [S]); Km = sustrato a media velocidad.",
            "El calor desnaturaliza las enzimas; los inhibidores competitivos aumentan los km.",
          ],
        },
      ],
    },
    {
      title: "Información y energía",
      summary: "ADN, membranas, combustible.",
      lessons: [
        {
          id: 'dna',
          title: "ADN",
          summary: "Un código escrito en pares.",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "Dos hilos, cuatro letras",
              body: r`El ADN consta de dos largas hebras retorcidas en una doble hélice. Cada hebra es una cadena de nucleótidos que transporta una de cuatro bases: adenina (A), timina (T), guanina (G) y citosina (C). Las hebras se mantienen unidas mediante enlaces de hidrógeno entre bases y las formas solo encajan de dos maneras: **A con T** (dos enlaces de hidrógeno) y **G con C** (tres). De modo que cada hebra fija a la otra: la base para copiar genes.`,
            },
            {
              type: 'interactive',
              title: "Escribe la cadena asociada.",
              prompt: r`Elige las bases del hilo inferior para que todos los pares coincidan.`,
              widget: dnaPuzzle('ATGCGT'),
              explain: r`ATGCGT se empareja con TACGCA. (Las hebras también corren en direcciones opuestas, por lo que convencionalmente el compañero se lee al revés: ACGCAT).`,
            },
            {
              type: 'numeric',
              title: "Contar los enlaces de hidrogeno",
              prompt: r`¿Cuántos enlaces de hidrógeno mantienen unidos los pares en el tramo de seis bases que acabas de construir (ATGCGT con su socio)?`,
              answer: 15,
              wrong: [{ v: 12, why: "Los pares G-C tienen tres enlaces de hidrógeno, no dos." }, { v: 18, why: "Los pares A-T tienen sólo dos." }],
              explain: r`Tres pares A – T (posiciones 1, 2 y 6) dan $3 \times 2 = 6$; tres pares G – C (posiciones 3, 4 y 5) dan $3 \times 3 = 9$. Total 15.`,
            },
            {
              type: 'numeric',
              title: "La regla de Chargaff",
              prompt: r`En una muestra de ADN bicatenario, el 30% de las bases son adenina. ¿Qué porcentaje son guanina?`,
              unit: '%',
              answer: 20,
              wrong: [{ v: 30, why: "La adenina se empareja con la timina, por lo que T también es del 30%. G y C comparten el resto." }, { v: 40, why: "Esos son G y C juntos; G es la mitad." }],
              explain: r`A = T = 30%, entonces G + C = 40% y G = C = 20%. Erwin Chargaff advirtió estas igualdades antes de que nadie conociera la estructura; fueron una pista clave para Watson y Crick (con la fotografía de rayos X de Rosalind Franklin).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Derritiendo ADN",
              prompt: "El calentamiento del ADN separa sus hebras (\"fusión\"). ¿Qué ADN se funde a una temperatura más alta?",
              choices: [
                { t: "ADN rico en pares G-C", ok: true },
                { t: "ADN rico en pares A-T", why: "Los pares A-T tienen sólo dos enlaces de hidrógeno (y se apilan con menos fuerza)." },
                { t: "Se derriten a la misma temperatura.", why: "La composición de la base marca una gran diferencia." },
              ],
              explain: r`Los pares G-C se mantienen unidos con más fuerza (tres enlaces de hidrógeno y apilamiento más fuerte), por lo que el ADN rico en G-C necesita más calor. Los microbios de las aguas termales tienen ARN ribosomal especialmente rico en G-C, que debe permanecer plegado a 80 °C y más.`,
            },
            { /*chemanim:biochem.dna*/
              type: 'explain',
              kicker: "Explora",
              title: "Sube el calor",
              body: r`Un tramo corto de ADN: principalmente pares A-T a la izquierda, pares G-C a la derecha. Caliéntalo lentamente de 50 °C a 100 °C. Debajo, la curva sigue la fracción de pares que se han separado, que los químicos miden a partir de la absorbancia UV (las hebras separadas absorben aproximadamente un 40% más a 260 nm).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.2, grid: false, axes: false, height: 330,
                animate: { param: 't', speed: 0.9, max: 11, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], T = meltT(p.t);
                  const xs = [...MELT_SEQ].map((b, i) => 0.9 + i * 0.63), mid = 4.35;
                  const open = xs.map((x, i) => meltOpen(i, T));
                  const yTop = open.map((o) => mid + 0.45 + 0.65 * o), yBot = open.map((o) => mid - 0.45 - 0.65 * o);
                  // hydrogen bonds (2 for A–T, 3 for G–C), fading as a pair opens
                  [...MELT_SEQ].forEach((b, i) => {
                    const nh = b === 'A' || b === 'T' ? 2 : 3, op = Math.max(0, 1 - 2 * open[i]);
                    if (op > 0) for (let h = 0; h < nh; h++) {
                      const dx = (h - (nh - 1) / 2) * 0.09;
                      out.push(s('line', { x1: X(xs[i] + dx), x2: X(xs[i] + dx), y1: Y(mid + 0.1), y2: Y(mid - 0.1), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '2 2', opacity: op }));
                    }
                  });
                  // bases as stubs from each backbone towards the middle
                  [...MELT_SEQ].forEach((b, i) => {
                    const pb = MELT_PAIR[b];
                    out.push(s('line', { x1: X(xs[i]), x2: X(xs[i]), y1: Y(yTop[i]), y2: Y(yTop[i] - 0.33), stroke: MELT_COL[b], 'stroke-width': 7, 'stroke-linecap': 'round' }));
                    out.push(s('line', { x1: X(xs[i]), x2: X(xs[i]), y1: Y(yBot[i]), y2: Y(yBot[i] + 0.33), stroke: MELT_COL[pb], 'stroke-width': 7, 'stroke-linecap': 'round' }));
                    out.push(s('text', { x: X(xs[i]), y: Y(yTop[i] + 0.22), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(10)}`, text: b }));
                    out.push(s('text', { x: X(xs[i]), y: Y(yBot[i] - 0.22) + 8, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(10)}`, text: pb }));
                  });
                  for (const ys of [yTop, yBot]) out.push(s('path', { d: xs.map((x, i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(ys[i]).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  // fraction of pairs open against temperature
                  const gx0 = 1.2, gx1 = 9.6, gy0 = 0.45, gy1 = 2.05, GX = (TT) => gx0 + ((gx1 - gx0) * (TT - 50)) / 50, GY = (f) => gy0 + (gy1 - gy0) * f;
                  const frac = (TT) => xs.reduce((a, x, i) => a + meltOpen(i, TT), 0) / xs.length;
                  out.push(s('path', { d: `M${X(gx0)} ${Y(gy1)}V${Y(gy0)}H${X(gx1)}`, fill: 'none', stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  let d = '';
                  for (let TT = 50; TT <= T + 1e-9; TT += 0.5) d += `${d ? 'L' : 'M'}${X(GX(TT)).toFixed(1)} ${Y(GY(frac(TT))).toFixed(1)}`;
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  for (const TT of [50, 75, 100]) out.push(s('text', { x: X(GX(TT)), y: Y(gy0) + 15, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-3);${FS(11)}`, text: `${TT} °C` }));
                  out.push(s('text', { x: X(gx0) + 4, y: Y(gy1) - 4, class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: "fracción de pares separados" }));
                  return out;
                },
                readout: (p) => {
                  const T = meltT(p.t), n = [...MELT_SEQ].filter((b, i) => meltOpen(i, T) > 0.5).length;
                  return `temperatura ${fix(T, 0)} °C · pares separados: ${n} de 14`;
                },
              },
              after: r`La fusión se produce en dos pasos. El tramo {blue:A}–{amber:T}, sostenido por dos enlaces de hidrógeno por par, se abre alrededor de los 70 °C; el tramo {teal:G}–{coral:C}, con tres por par y un apilamiento más fuerte, aguanta hasta casi los 90 °C. Los genes reales se funden exactamente de esta manera irregular, primero las regiones ricas en A-T, razón por la cual las células comienzan a copiar ADN en los puntos ricos en A-T. La PCR utiliza todo el efecto a propósito: aproximadamente 95 °C para separar las hebras y luego enfriar para que puedan emparejarse nuevos socios.`,
            },
          ],
          recap: [
            "A se empareja con T (2 enlaces H), G con C (3 enlaces H).",
            "Cada hebra modela a la otra.",
            "Chargaff: A = T y G = C.",
          ],
        },
        {
          id: 'membranes',
          title: "Grasas y membranas",
          summary: "Muros que se construyen solos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Moléculas de dos caras",
              body: r`Los lípidos de membrana (fosfolípidos) tienen una cabeza polar cargada y dos colas aceitosas, como el jabón pero más voluminosas. En el agua se organizan espontáneamente en una **bicapa**: dos láminas, las colas metidas en el interior y las cabezas mirando al agua por ambos lados. Cada celda, y cada compartimento dentro de ella, está envuelto en una de estas láminas autoensamblables, de sólo unos 5 nm de espesor.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 220,
                extra: ({ plot, s }) => {
                  const out = [s('rect', { x: 0, y: plot.Y(5), width: 600, height: plot.Y(3.6) - plot.Y(5), fill: 'var(--blue)', 'fill-opacity': 0.1 }), s('rect', { x: 0, y: plot.Y(1.4), width: 600, height: plot.Y(0) - plot.Y(1.4), fill: 'var(--blue)', 'fill-opacity': 0.1 })];
                  for (let k = 0; k < 16; k++) {
                    const x = 0.35 + k * 0.6;
                    for (const [y, dir] of [[3.5, -1], [1.5, 1]]) {
                      out.push(s('path', { d: `M${plot.X(x - 0.08)} ${plot.Y(y)}L${plot.X(x - 0.12)} ${plot.Y(y + dir * 0.9)}M${plot.X(x + 0.08)} ${plot.Y(y)}L${plot.X(x + 0.1)} ${plot.Y(y + dir * 0.9)}`, stroke: 'var(--amber)', 'stroke-width': 3, 'stroke-linecap': 'round' }));
                      out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 9, fill: 'var(--blue)' }));
                    }
                  }
                  out.push(s('text', { x: plot.X(9.9), y: plot.Y(4.4), 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--blue);${FS(13)}`, text: "agua afuera" }));
                  out.push(s('text', { x: plot.X(9.9), y: plot.Y(0.5), 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--blue);${FS(13)}`, text: "agua dentro" }));
                  return out;
                },
              },
            },
            { /*chemanim:biochem.membranes*/
              type: 'explain',
              kicker: "Explora",
              title: "Un muro que se construye solo",
              body: r`Agite los fosfolípidos en agua. Cada uno tiene una cabeza amante del agua (rosa) y dos colas aceitosas. Nada los dirige, pero cada disposición que oculta las colas del agua reduce la energía, por lo que encuentran una.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.6, grid: false, axes: false, height: 290,
                animate: { param: 't', speed: 1, max: 6.5, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t, u = X(1) - X(0), v = Y(0) - Y(1);
                  out.push(s('rect', { x: X(0.2), y: Y(5.4), width: X(9.8) - X(0.2), height: Y(0.2) - Y(5.4), rx: 8, fill: 'var(--blue)', opacity: 0.1 }));
                  const done = LIP_SM((t - 4.6) / 0.8);
                  if (done > 0) {
                    out.push(s('rect', { x: X(0.4), y: Y(3.5), width: X(9.6) - X(0.4), height: Y(1.9) - Y(3.5), fill: 'var(--amber)', opacity: 0.18 * done }));
                    out.push(s('text', { x: X(9.6), y: Y(1.1), 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--ink-2);opacity:${done};${FS(11)}`, text: "núcleo aceitoso ↑" }));
                  }
                  for (const L of LIPIDS) {
                    const f = LIP_SM((t - 0.4 - L.delay) / 1.4);
                    const wob = (1 - f) * 0.15;
                    const x = L.sx + (L.tx - L.sx) * f + wob * Math.sin(1.6 * t + L.ph), y = L.sy + (L.ty - L.sy) * f + wob * Math.cos(1.3 * t + L.ph);
                    // turn the short way round to the target angle
                    let da = (((L.ta - L.sa) % 360) + 540) % 360 - 180;
                    const a = ((L.sa + da * f + (1 - f) * 25 * Math.sin(t + L.ph)) * Math.PI) / 180;
                    const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
                    // tails run from the head in direction (dx, dy) (in plot units; y up)
                    for (const side of [-1, 1]) {
                      const bx = x + nx * 0.07 * side, by = y + ny * 0.07 * side;
                      out.push(s('line', { x1: X(bx), y1: Y(by), x2: X(bx + dx * 0.85), y2: Y(by + dy * 0.85), stroke: 'var(--warn)', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
                    }
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 0.14 * Math.min(u, v), fill: 'var(--pink)', opacity: 0.9 }));
                  }
                  return out;
                },
                readout: (p) => (p.t < 4.6 ? "Los lípidos dan vueltas; las colas siguen terminando al lado de otras colas." : "Una bicapa: las cabezas miran hacia el agua en ambos lados, las colas se esconden en el medio."),
              },
              after: r`Sin planos, sin maquinaria: la bicapa se forma porque las moléculas de agua se unen mejor entre sí que con las colas aceitosas, por lo que las colas se juntan, el mismo **efecto hidrofóbico** que pliega las proteínas. El resultado es una lámina de dos moléculas (aproximadamente 5 nm) de espesor que se sella si se rompe. Una bicapa tiene bordes, por lo que en la práctica se curva formando una burbuja cerrada: el comienzo de una célula.`,
            },
            {
              type: 'mcq',
              title: "¿Qué pasa?",
              prompt: "¿Cuál puede cruzar más fácilmente una bicapa lipídica desnuda?",
              choices: [
                { t: "Oxígeno (pequeño y no polar)", ok: true },
                { t: "iones de sodio", why: "Los iones cargados no pueden pasar el medio aceitoso; las células utilizan canales de proteínas para ellos." },
                { t: "glucosa", why: "La glucosa es grande y polar; necesita una proteína transportadora." },
              ],
              explain: r`El núcleo aceitoso bloquea las moléculas cargadas y polares. Pequeños gases apolares ($\mathrm{O_2}$, $\mathrm{CO_2}$) se deslizan directamente; todo lo demás necesita canales y bombas de proteínas, que es la forma en que las células controlan lo que entra y sale.`,
            },
            {
              type: 'numeric',
              title: "Combustible denso",
              prompt: r`Las grasas almacenan alrededor de 37 kJ por gramo, los carbohidratos alrededor de 17 kJ/g. ¿Cuántas veces más energía por gramo se almacena en la grasa? (Un decimal.)`,
              answer: 2.2,
              tol: 0.05,
              explain: r`$37 / 17 \approx 2.2$. Las cadenas de grasa son hidrocarburos casi puros y ya tienen poco oxígeno, por lo que quemarlas libera más energía por gramo; y la grasa se almacena sin agua, mientras que el glucógeno retiene aproximadamente tres veces su peso de agua.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Peces de agua fría",
              prompt: "Los peces que viven en agua helada tienen membranas con colas de ácidos grasos más insaturados (doble enlace cis). ¿Por qué?",
              choices: [
                { t: "Las colas retorcidas se empaquetan sueltas, manteniendo la membrana fluida en lugar de endurecerse como mantequilla.", ok: true },
                { t: "Los dobles enlaces hacen que las grasas sepan mejor para los depredadores", why: "Se trata de física: fluidez a baja temperatura." },
                { t: "Las grasas insaturadas almacenan más energía", why: "Almacenan un poco menos; la cuestión es la flexibilidad." },
              ],
              explain: r`Los dobles enlaces cis retuercen las colas (ver Estereoquímica), lo que reduce el punto de fusión para que la membrana permanezca fluida en el frío. Precisamente por esta razón los aceites de pescado son ricos en este tipo de grasas.`,
            },
          ],
          recap: [
            "Los fosfolípidos se autoensamblan en bicapas: colas aceitosas adentro, cabezas afuera.",
            "Las bicapas bloquean iones y moléculas polares; las proteínas los dejan pasar.",
            "La grasa almacena ~2 veces la energía por gramo de carbohidratos.",
          ],
        },
        {
          id: 'energy',
          title: "Azúcar a ATP",
          summary: "La moneda energética de la célula",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Quemar azúcar lentamente",
              body: r`La respiración es una combustión que se realiza en unos treinta cuidadosos pasos:
$$\mathrm{C_6H_{12}O_6 + 6O_2 \to 6CO_2 + 6H_2O} \qquad \Delta G \approx -2870 \text{ kJ/mol}$$
En lugar de liberar toda esa energía en forma de calor a la vez, las células la capturan en pequeños paquetes produciendo **ATP** (trifosfato de adenosina) a partir de ADP y fosfato. La división del ATP libera alrededor de 30,5 kJ/mol donde se necesita energía: contraer músculos, bombear iones, construir proteínas.`,
              widget: bars([["glucosa\n(por mol)", 2870, 'amber'], ["ATP hecho\n(alrededor de 30)", 915, 'teal'], ["perdido como\ncalor", 1955, 'coral']], { ymax: 3200, yticks: 800, ylabel: "energía (kJ)", height: 260, labelSize: 12 }),
            },
            { /*chemanim:biochem.energy*/
              type: 'explain',
              kicker: "Explora",
              title: "Una turbina en tus células",
              body: r`La mayor parte del ATP se produce mediante la **ATP sintasa**, un motor giratorio en la membrana interna de las mitocondrias. La respiración bombea protones a través de la membrana; sólo pueden regresar a través de esta enzima. Visto desde arriba: a la izquierda, el anillo de membrana de 8 subunidades en las que cada protón gira un paso; a la derecha, la cabeza con tres sitios activos, girados por un eje fijado al anillo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.6, grid: false, axes: false, height: 300, equal: true,
                animate: { param: 't', speed: 1, max: 13.2, loop: false, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], th = synAngle(p.t), rad = (d) => (d * Math.PI) / 180;
                  // the ring: 8 subunits; a proton rides each one from the entry (top) almost all the way round
                  const cx = 2.6, cy = 2.9, R = 1.35;
                  out.push(s('circle', { cx: X(cx), cy: Y(cy), r: X(R) - X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '3 5' }));
                  for (let k = 0; k < 8; k++) {
                    const a = th + 45 * k, rel = ((a % 360) + 360) % 360, x = cx + R * Math.cos(rad(a + 90)), y = cy + R * Math.sin(rad(a + 90));
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 0.36 * (X(1) - X(0)), fill: 'var(--teal-soft)', stroke: 'var(--teal)', 'stroke-width': 2 }));
                    // carrying a proton between entry (0°) and exit (315°)
                    if (rel > 2 && rel < 313) out.push(s('text', { x: X(x), y: Y(y) + 4.5, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--coral);${FS(12)}`, text: 'H⁺' }));
                  }
                  out.push(s('text', { x: X(cx), y: Y(cy + R + 0.75), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--coral);${FS(12)}`, text: "H⁺ en ↓" }));
                  out.push(s('text', { x: X(cx + 1.5), y: Y(cy + R + 0.45), class: 'lbl', style: `fill:var(--coral);${FS(12)}`, text: "↑ fuera" }));
                  out.push(s('text', { x: X(cx), y: Y(0.2), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "anillo de membrana" }));
                  // the head: three sites; the shaft's direction decides which is open, loose or tight
                  const hx = 7.4, hy = 2.9, names = ['open', "suelto", "apretado"];
                  out.push(s('line', { x1: X(hx), y1: Y(hy), x2: X(hx + 0.95 * Math.cos(rad(th + 90))), y2: Y(hy + 0.95 * Math.sin(rad(th + 90))), stroke: 'var(--ink)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
                  for (let i = 0; i < 3; i++) {
                    const sa = 90 + 120 * i, x = hx + 1.45 * Math.cos(rad(sa)), y = hy + 1.45 * Math.sin(rad(sa));
                    const st = Math.floor(((((th + 90 - sa) % 360) + 360) % 360) / 120) % 3, col = ['var(--ink-3)', 'var(--blue)', 'var(--violet)'][st];
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 0.62 * (X(1) - X(0)), fill: 'var(--card)', stroke: col, 'stroke-width': 3 }));
                    out.push(s('text', { x: X(x), y: Y(y) + (st ? -2 : 4), 'text-anchor': 'middle', class: 'lbl', style: `fill:${col};${FS(11)}`, text: names[st] }));
                    if (st) out.push(s('text', { x: X(x), y: Y(y) + 12, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(10)}`, text: st === 1 ? 'ADP + P' : 'ATP' }));
                  }
                  out.push(s('circle', { cx: X(hx), cy: Y(hy), r: 7, fill: 'var(--ink)' }));
                  out.push(s('text', { x: X(hx), y: Y(0.2), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "cabeza catalítica" }));
                  return out;
                },
                readout: (p) => {
                  const th = synAngle(p.t);
                  return `protones a través de: ${Math.floor(th / 45 + 1e-6)} · ATP liberado: ${Math.floor(th / 120 + 1e-6)}`;
                },
              },
              after: r`Cada protón que fluye empuja el anillo en una subunidad. El eje gira con él, y cada tercio de vuelta aprieta una parte de la cabeza de suelta a apretada (ADP y fosfato comprimidos en ATP) y abre otra para liberar ATP terminado. Una vuelta completa: 8 protones, 3 ATP. Un solo motor puede producir más de cien ATP por segundo; Paul Boyer y John Walker compartieron el Premio Nobel de 1997 por descubrir cómo lo hace.`,
            },
            {
              type: 'numeric',
              title: "Eficiencia",
              prompt: r`Si se producen alrededor de 30 ATP por glucosa y cada uno almacena 30,5 kJ/mol, ¿qué porcentaje de los 2870 kJ/mol de la glucosa se captura?`,
              unit: '%',
              answer: 32,
              tol: 1,
              explain: r`$30 \times 30.5 = 915$ kJ y $915/2870 \approx 32\%$; dentro de la celda, donde las concentraciones difieren de las estándar, la cifra real se acerca al 40%. Mejor que el motor de un automóvil; el resto te mantiene caliente.`,
            },
            {
              type: 'numeric',
              title: "Tu ATP diario",
              prompt: r`Una persona consume aproximadamente 8.000 kJ al día. Si todo pasara por ATP (30,5 kJ/mol, masa molar aproximadamente 507 g/mol), ¿cuántos kilogramos de ATP se dividirían por día?`,
              unit: 'kg',
              answer: 133,
              relTol: 0.04,
              wrong: [{ v: 0.133, why: "Convierte gramos a kilogramos correctamente: 262 mol × 507 g/mol = 133 000 g." }],
              explain: r`$8000/30.5 \approx 262$ mol, × 507 g/mol ≈ 133 kg. No toda la energía fluye a través del ATP, por lo que las estimaciones reales son aproximadamente la mitad: aproximadamente su propio peso corporal, todos los días. Sin embargo, en cualquier momento sólo disponemos de unos 250 g de ATP: cada molécula se recicla más de mil veces al día.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué no solo glucosa?",
              prompt: "¿Por qué las células utilizan ATP como intermediario en lugar de gastar glucosa directamente donde se necesita energía?",
              choices: [
                { t: "El ATP proporciona un paquete pequeño y estándar de energía libre que las enzimas pueden acoplar a casi cualquier reacción.", ok: true },
                { t: "La glucosa no contiene energía.", why: "La glucosa retiene mucha; el problema es entregarlo en cantidades utilizables." },
                { t: "El ATP es más barato de producir que la glucosa.", why: "Está elaborado a partir de la energía de la glucosa." },
              ],
              explain: r`Liberar 2870 kJ de una vez desperdiciaría la mayor parte en forma de calor. El ATP es el pequeño cambio de la célula: sus 30,5 kJ/mol son los adecuados para avanzar un paso cuesta arriba a la vez (ver Termoquímica, Conducir cuesta arriba).`,
            },
          ],
          recap: [
            "Respiración: glucosa + O₂ → CO₂ + H₂O, ΔG ≈ −2870 kJ/mol, capturado paso a paso.",
            "ATP: la moneda energética de la célula (~30,5 kJ/mol por división), reciclada constantemente.",
          ],
        },
      ],
    },
  ],
};
